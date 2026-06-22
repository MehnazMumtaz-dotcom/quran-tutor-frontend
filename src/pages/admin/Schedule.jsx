import { useMemo, useState, useCallback } from "react";
import StudentTable from "../../components/admin/studentTable";
import AddEditModal from "../../components/common/AddEditModal";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import { FaEdit, FaTrash } from "react-icons/fa";

export default function Schedule() {
  const [schedules, setSchedules] = useState([
    {
      id: 1,
      student: "Ali Hassan",
      tutor: "Ahmed Khan",
      date: "2026-06-20",
      time: "10:00 AM",
      classType: "One-on-One",
      status: "Scheduled",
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
  const filteredSchedules = useMemo(() => {
    const keyword = search.toLowerCase();

    return schedules.filter((s) =>
      s.student.toLowerCase().includes(keyword) ||
      s.tutor.toLowerCase().includes(keyword) ||
      s.status.toLowerCase().includes(keyword)
    );
  }, [schedules, search]);

  // ➕ ADD / EDIT (stable)
  const handleSubmit = useCallback((data) => {
    setSchedules((prev) => {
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
    setSchedules((prev) =>
      prev.filter((item) => item.id !== deleteId)
    );
    setConfirmOpen(false);
  }, [deleteId]);

  // 📊 MEMOIZED COLUMNS (IMPORTANT FIX)
  const columns = useMemo(() => [
    { header: "Student", accessorKey: "student" },
    { header: "Tutor", accessorKey: "tutor" },
    { header: "Date", accessorKey: "date" },
    { header: "Time", accessorKey: "time" },
    { header: "Class Type", accessorKey: "classType" },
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

  // 📦 MEMOIZED FORM FIELDS (IMPORTANT for AddEditModal)
  const formFields = useMemo(() => [
    { name: "student", label: "Student Name", required: true },
    { name: "tutor", label: "Tutor Name", required: true },
    { name: "date", label: "Date", type: "date", required: true },
    { name: "time", label: "Time", type: "text", required: true },
    {
      name: "classType",
      label: "Class Type",
      type: "select",
      required: true,
      options: [
        { label: "One-on-One", value: "One-on-One" },
        { label: "Group Class", value: "Group Class" },
      ],
    },
    {
      name: "status",
      label: "Status",
      type: "select",
      required: true,
      options: [
        { label: "Scheduled", value: "Scheduled" },
        { label: "Upcoming", value: "Upcoming" },
        { label: "Ongoing", value: "Ongoing" },
        { label: "Completed", value: "Completed" },
        { label: "Missed", value: "Missed" },
        { label: "Cancelled", value: "Cancelled" },
      ],
    },
  ], []);

  return (
    <div className="min-h-screen bg-gray-50 p-4 space-y-4">

      <div className="flex items-center justify-between bg-white p-3 rounded-lg shadow-sm border">

        <h1 className="text-xl font-bold text-gray-800">
          Schedule Management
        </h1>

        <button
          onClick={handleAdd}
          className="bg-amber-600 text-white px-3 py-2 rounded-md text-sm hover:bg-amber-700"
        >
          + Add Schedule
        </button>

      </div>

      <div className="bg-white rounded-lg shadow-sm border p-2">

        <StudentTable
          columns={columns}
          data={filteredSchedules}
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
        title={editData ? "Edit Schedule" : "Add Schedule"}
        initialData={editData}
        fields={formFields}
      />

      <ConfirmDialog
        isOpen={confirmOpen}
        title="Delete Schedule"
        message="Are you sure you want to delete this schedule?"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={confirmDelete}
      />

    </div>
  );
}