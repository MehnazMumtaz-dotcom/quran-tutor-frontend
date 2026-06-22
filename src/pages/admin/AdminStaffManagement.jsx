import { useMemo, useState, useCallback } from "react";
import StudentTable from "../../components/admin/studentTable";
import AddEditModal from "../../components/common/AddEditModal";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import { FaEdit, FaTrash } from "react-icons/fa";

export default function StaffManagement() {
  const [staff, setStaff] = useState([
    {
      id: 1,
      name: "Ali Hassan",
      email: "ali@admin.com",
      role: "Super Admin",
      status: "Active",
      createdAt: "2026-06-01",
      permissions: ["students.read", "staff.write"],
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 5,
  });

  const [search, setSearch] = useState("");

  // 🔍 FILTER
  const filteredStaff = useMemo(() => {
    const key = search.toLowerCase();

    return staff.filter(
      (s) =>
        s.name.toLowerCase().includes(key) ||
        s.email.toLowerCase().includes(key) ||
        s.role.toLowerCase().includes(key) ||
        s.status.toLowerCase().includes(key)
    );
  }, [staff, search]);

  // ➕ ADD / EDIT
  const handleSubmit = useCallback(
    (data) => {
      setStaff((prev) => {
        if (editData) {
          return prev.map((item) =>
            item.id === editData.id ? { ...item, ...data } : item
          );
        }

        return [
          ...prev,
          {
            id: Date.now(),
            ...data,
            createdAt: new Date().toISOString().split("T")[0],
          },
        ];
      });

      setIsModalOpen(false);
      setEditData(null);
    },
    [editData]
  );

  // EDIT
  const handleEdit = useCallback((row) => {
    setEditData(row);
    setIsModalOpen(true);
  }, []);

  // ADD
  const handleAdd = useCallback(() => {
    setEditData(null);
    setIsModalOpen(true);
  }, []);

  // DELETE
  const handleDelete = useCallback((row) => {
    setDeleteId(row.id);
    setConfirmOpen(true);
  }, []);

  const confirmDelete = useCallback(() => {
    setStaff((prev) => prev.filter((s) => s.id !== deleteId));
    setConfirmOpen(false);
  }, [deleteId]);

  // 📊 COLUMNS
  const columns = useMemo(
    () => [
      { header: "Name", accessorKey: "name" },
      { header: "Email", accessorKey: "email" },

      {
        header: "Role",
        accessorKey: "role",
        cell: ({ getValue }) => (
          <span className="px-2 py-1 text-xs bg-purple-100 text-purple-700 rounded">
            {getValue()}
          </span>
        ),
      },

      {
        header: "Status",
        accessorKey: "status",
        cell: ({ getValue }) => (
          <span
            className={`px-2 py-1 text-xs rounded ${
              getValue() === "Active"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {getValue()}
          </span>
        ),
      },

      // 🔐 PERMISSIONS (REAL FIELD)
      {
        header: "Permissions",
        cell: ({ row }) => (
          <span className="text-xs text-gray-600">
            {row.original.permissions?.length
              ? row.original.permissions.join(", ")
              : "No permissions"}
          </span>
        ),
      },

      {
        header: "Created Date",
        accessorKey: "createdAt",
      },

      // ACTIONS
      {
        header: "Actions",
        cell: ({ row }) => (
          <div className="flex gap-2">

            <button
              onClick={() => handleEdit(row.original)}
              className="p-1.5 bg-blue-100 text-blue-600 rounded"
            >
              <FaEdit size={14} />
            </button>

            <button
              onClick={() => handleDelete(row.original)}
              className="p-1.5 bg-red-100 text-red-600 rounded"
            >
              <FaTrash size={14} />
            </button>

          </div>
        ),
      },
    ],
    [handleEdit, handleDelete]
  );

  // 📦 FORM FIELDS (NOW COMPLETE)
  const formFields = useMemo(
    () => [
      { name: "name", label: "Full Name", required: true },
      { name: "email", label: "Email", type: "email", required: true },

      {
        name: "role",
        label: "Role",
        type: "select",
        required: true,
        options: [
          { label: "Admin", value: "Admin" },
          { label: "Super Admin", value: "Super Admin" },
        ],
      },

      {
        name: "status",
        label: "Status",
        type: "select",
        required: true,
        options: [
          { label: "Active", value: "Active" },
          { label: "Inactive", value: "Inactive" },
        ],
      },

      // 🔐 PERMISSIONS FIELD (NEW)
      {
        name: "permissions",
        label: "Permissions",
        type: "multiselect",
        options: [
          { label: "Students Read", value: "students.read" },
          { label: "Students Write", value: "students.write" },
          { label: "Staff Read", value: "staff.read" },
          { label: "Staff Write", value: "staff.write" },
          { label: "Reports View", value: "reports.view" },
        ],
      },
    ],
    []
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4 space-y-4">

      {/* HEADER */}
      <div className="flex justify-between items-center bg-white p-3 rounded shadow-sm">

        <h1 className="text-lg font-bold text-gray-800">
          Staff Management
        </h1>

        <button
          onClick={handleAdd}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          + Add Staff
        </button>

      </div>

      {/* TABLE */}
      <div className="bg-white p-2 rounded shadow-sm">

        <StudentTable
          columns={columns}
          data={filteredStaff}
          onSearch={setSearch}
          pagination={pagination}
          setPagination={setPagination}
        />

      </div>

      {/* MODAL */}
      <AddEditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        title={editData ? "Edit Staff" : "Add Staff"}
        initialData={editData}
        fields={formFields}
      />

      {/* CONFIRM */}
      <ConfirmDialog
        isOpen={confirmOpen}
        title="Delete Staff"
        message="Are you sure?"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={confirmDelete}
      />

    </div>
  );
}