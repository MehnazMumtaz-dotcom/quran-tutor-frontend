import { useMemo, useState, useCallback } from "react";
import StudentTable from "../../components/admin/studentTable";
import AddEditModal from "../../components/common/AddEditModal";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import { FaEdit, FaTrash } from "react-icons/fa";

export default function Students() {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Ali Hassan",
      email: "ali@gmail.com",
      phone: "03001234567",
      tutor: "Ahmed",
      status: "Active",
    },
    {
      id: 2,
      name: "Sara Khan",
      email: "sara@gmail.com",
      phone: "03001112233",
      tutor: "Usman",
      status: "Active",
    },
  ]);

  const [loading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 5,
  });

  const [search, setSearch] = useState("");

  // 🔍 MEMOIZED FILTER (IMPORTANT FIX)
  const filteredStudents = useMemo(() => {
    const keyword = search.toLowerCase();

    return students.filter((s) =>
      s.name.toLowerCase().includes(keyword) ||
      s.email.toLowerCase().includes(keyword)
    );
  }, [students, search]);

  // ➕ ADD / EDIT (stable)
  const handleSubmit = useCallback((data) => {
    setStudents((prev) => {
      if (editData) {
        return prev.map((item) =>
          item.id === editData.id ? { ...item, ...data } : item
        );
      } else {
        return [...prev, { id: Date.now(), ...data }];
      }
    });
  }, [editData]);

  const handleEdit = useCallback((row) => {
    setEditData(row);
    setIsModalOpen(true);
  }, []);

  const handleAdd = useCallback(() => {
    setEditData(null);
    setIsModalOpen(true);
  }, []);

  const handleDelete = useCallback((row) => {
    setDeleteId(row.id);
    setConfirmOpen(true);
  }, []);

  const confirmDelete = useCallback(() => {
    setStudents((prev) =>
      prev.filter((item) => item.id !== deleteId)
    );
    setConfirmOpen(false);
  }, [deleteId]);

  // 📊 MEMOIZED COLUMNS (IMPORTANT FIX)
  const columns = useMemo(() => [
    { header: "Name", accessorKey: "name" },
    { header: "Email", accessorKey: "email" },
    { header: "Phone", accessorKey: "phone" },
    { header: "Tutor", accessorKey: "tutor" },
    { header: "Status", accessorKey: "status" },
    {
      header: "Actions",
      cell: ({ row }) => (
        <div className="flex items-center gap-2">

          <button
            onClick={() => handleEdit(row.original)}
            className="p-1.5 bg-blue-100 text-blue-600 rounded hover:bg-blue-200"
          >
            <FaEdit size={14} />
          </button>

          <button
            onClick={() => handleDelete(row.original)}
            className="p-1.5 bg-red-100 text-red-600 rounded hover:bg-red-200"
          >
            <FaTrash size={14} />
          </button>

        </div>
      ),
    },
  ], [handleEdit, handleDelete]);

  // 📦 MEMOIZED MODAL FIELDS (IMPORTANT FIX)
  const formFields = useMemo(() => [
    { name: "name", label: "Full Name", required: true },
    { name: "email", label: "Email", type: "email", required: true },
    { name: "phone", label: "Phone", required: true },
    { name: "tutor", label: "Tutor", required: true },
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
  ], []);

  return (
    <div className="min-h-screen w-full bg-gray-50 p-4 sm:p-6 lg:p-8 space-y-4">

      <div className="flex items-center justify-between bg-white p-3 rounded-lg shadow-sm border border-gray-100">

        <h1 className="text-lg sm:text-xl font-bold text-gray-800">
          Students
        </h1>

        <button
          onClick={handleAdd}
          className="bg-amber-600 text-white px-3 py-2 text-sm rounded-md hover:bg-amber-700"
        >
          + Add
        </button>

      </div>

      <div className="bg-white rounded-xl shadow-md border border-gray-100 p-2">

        <StudentTable
          columns={columns}
          data={filteredStudents}
          loading={loading}
          onSearch={setSearch}
          pagination={pagination}
          setPagination={setPagination}
        />

      </div>

      <AddEditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        title={editData ? "Edit Student" : "Add Student"}
        initialData={editData}
        fields={formFields}
      />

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