import { useMemo, useState, useCallback } from "react";
import StudentTable from "../../components/admin/studentTable";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import AddEditModal from "../../components/common/AddEditModal";
import { FaEdit, FaTrash } from "react-icons/fa";

export default function MyStudents() {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Ali Hassan",
      email: "ali@gmail.com",
      contact: "03001234567",
      assignedClasses: "Quran Basics",
      status: "Active",
    },
    {
      id: 2,
      name: "Sara Khan",
      email: "sara@gmail.com",
      contact: "03001112233",
      assignedClasses: "Tajweed",
      status: "Inactive",
    },
  ]);

  const [loading] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [search, setSearch] = useState("");

  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 5,
  });

  // 🔍 FILTER
  const filteredStudents = useMemo(() => {
    const key = search.toLowerCase();

    return students.filter(
      (s) =>
        s.name.toLowerCase().includes(key) ||
        s.email.toLowerCase().includes(key) ||
        s.contact.toLowerCase().includes(key) ||
        s.assignedClasses.toLowerCase().includes(key)
    );
  }, [students, search]);

  // ➕ ADD / EDIT
  const handleSubmit = useCallback(
    (data) => {
      setStudents((prev) => {
        if (editData) {
          return prev.map((item) =>
            item.id === editData.id ? { ...item, ...data } : item
          );
        }

        return [...prev, { id: Date.now(), ...data }];
      });

      setIsModalOpen(false);
      setEditData(null);
    },
    [editData]
  );

  // ✏️ EDIT
  const handleEdit = useCallback((row) => {
    setEditData(row);
    setIsModalOpen(true);
  }, []);

  // ➕ ADD
  const handleAdd = useCallback(() => {
    setEditData(null);
    setIsModalOpen(true);
  }, []);

  // 🗑 DELETE
  const handleDelete = useCallback((row) => {
    setDeleteId(row.id);
    setConfirmOpen(true);
  }, []);

  const confirmDelete = useCallback(() => {
    setStudents((prev) => prev.filter((s) => s.id !== deleteId));
    setConfirmOpen(false);
  }, [deleteId]);

  // 📊 COLUMNS
  const columns = useMemo(
    () => [
      { header: "Student Name", accessorKey: "name" },
      { header: "Email", accessorKey: "email" },
      { header: "Contact", accessorKey: "contact" },
      { header: "Assigned Classes", accessorKey: "assignedClasses" },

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

  // 📦 FORM FIELDS
  const formFields = useMemo(
    () => [
      { name: "name", label: "Student Name", required: true },
      { name: "email", label: "Email", type: "email", required: true },
      { name: "contact", label: "Contact", required: true },
      { name: "assignedClasses", label: "Assigned Classes", required: true },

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
    ],
    []
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4 space-y-4">

      {/* HEADER */}
      <div className="flex justify-between items-center bg-white p-3 rounded shadow-sm">

        <h1 className="text-lg font-bold text-gray-800">
          My Students
        </h1>

        <button
          onClick={handleAdd}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          + Add Student
        </button>

      </div>

      {/* TABLE */}
      <div className="bg-white p-2 rounded shadow-sm">

        <StudentTable
          columns={columns}
          data={filteredStudents}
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
        title={editData ? "Edit Student" : "Add Student"}
        initialData={editData}
        fields={formFields}
      />

      {/* CONFIRM */}
      <ConfirmDialog
        isOpen={confirmOpen}
        title="Delete Student"
        message="Are you sure?"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={confirmDelete}
      />

    </div>
  );
}