import { useMemo, useState, useCallback } from "react";
import StudentTable from "../../components/admin/studentTable";
import AddEditModal from "../../components/common/AddEditModal";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import { FaEdit, FaTrash } from "react-icons/fa";

export default function MySchedule() {
  const [schedule, setSchedule] = useState([
    {
      id: 1,
      student: "Ali Hassan",
      date: "2026-06-21",
      time: "10:00 AM",
      classType: "One-on-One",
      status: "Scheduled",
    },
    {
      id: 2,
      student: "Sara Khan",
      date: "2026-06-22",
      time: "12:00 PM",
      classType: "Group",
      status: "Completed",
    },
  ]);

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
  const filteredSchedule = useMemo(() => {
    const key = search.toLowerCase();

    return schedule.filter(
      (s) =>
        s.student.toLowerCase().includes(key) ||
        s.date.toLowerCase().includes(key) ||
        s.classType.toLowerCase().includes(key) ||
        s.status.toLowerCase().includes(key)
    );
  }, [schedule, search]);

  // ➕ ADD / EDIT
  const handleSubmit = useCallback(
    (data) => {
      setSchedule((prev) => {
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
    setSchedule((prev) => prev.filter((s) => s.id !== deleteId));
    setConfirmOpen(false);
  }, [deleteId]);

  // 📊 COLUMNS
  const columns = useMemo(
    () => [
      { header: "Student", accessorKey: "student" },
      { header: "Date", accessorKey: "date" },
      { header: "Time", accessorKey: "time" },

      {
        header: "Class Type",
        accessorKey: "classType",
        cell: ({ getValue }) => (
          <span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded">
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
              getValue() === "Completed"
                ? "bg-green-100 text-green-700"
                : "bg-yellow-100 text-yellow-700"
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
      { name: "student", label: "Student", required: true },
      { name: "date", label: "Date", type: "date", required: true },
      { name: "time", label: "Time", required: true },

      {
        name: "classType",
        label: "Class Type",
        type: "select",
        required: true,
        options: [
          { label: "One-on-One", value: "One-on-One" },
          { label: "Group", value: "Group" },
        ],
      },

      {
        name: "status",
        label: "Status",
        type: "select",
        required: true,
        options: [
          { label: "Scheduled", value: "Scheduled" },
          { label: "Completed", value: "Completed" },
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
          My Schedule
        </h1>

        <button
          onClick={handleAdd}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          + Add Schedule
        </button>

      </div>

      {/* TABLE */}
      <div className="bg-white p-2 rounded shadow-sm">

        <StudentTable
          columns={columns}
          data={filteredSchedule}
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
        title={editData ? "Edit Schedule" : "Add Schedule"}
        initialData={editData}
        fields={formFields}
      />

      {/* CONFIRM */}
      <ConfirmDialog
        isOpen={confirmOpen}
        title="Delete Schedule"
        message="Are you sure?"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={confirmDelete}
      />

    </div>
  );
}