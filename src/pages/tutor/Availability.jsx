import { useMemo, useState, useCallback } from "react";
import StudentTable from "../../components/admin/studentTable";
import AddEditModal from "../../components/common/AddEditModal";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import { FaEdit, FaTrash } from "react-icons/fa";

export default function Availability() {
  const [availability, setAvailability] = useState([
    {
      id: 1,
      day: "Monday",
      timeSlots: "10:00 AM - 12:00 PM",
      status: "Available",
    },
    {
      id: 2,
      day: "Wednesday",
      timeSlots: "02:00 PM - 04:00 PM",
      status: "Not Available",
    },
    {
      id: 3,
      day: "Tuesday",
      timeSlots: "09:00 AM - 11:00 AM",
      status: "Available",
    },
    {
      id: 4,
      day: "Thursday",
      timeSlots: "01:00 PM - 03:00 PM",
      status: "Available",
    },
    {
      id: 5,
      day: "Friday",
      timeSlots: "11:00 AM - 01:00 PM",
      status: "Not Available",
    },
    {
      id: 6,
      day: "Saturday",
      timeSlots: "03:00 PM - 05:00 PM",
      status: "Available",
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
  const filteredAvailability = useMemo(() => {
    const key = search.toLowerCase();

    return availability.filter(
      (a) =>
        a.day.toLowerCase().includes(key) ||
        a.timeSlots.toLowerCase().includes(key) ||
        a.status.toLowerCase().includes(key)
    );
  }, [availability, search]);

  // ➕ ADD / EDIT
  const handleSubmit = useCallback(
    (data) => {
      setAvailability((prev) => {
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
    setAvailability((prev) => prev.filter((a) => a.id !== deleteId));
    setConfirmOpen(false);
  }, [deleteId]);

  // 📊 COLUMNS
  const columns = useMemo(
    () => [
      { header: "Day", accessorKey: "day" },
      { header: "Available Time Slots", accessorKey: "timeSlots" },
      {
        header: "Status",
        accessorKey: "status",
        cell: ({ getValue }) => (
          <span
            className={`px-2 py-1 text-xs rounded ${
              getValue() === "Available"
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
      {
        name: "day",
        label: "Day",
        type: "select",
        required: true,
        options: [
          { label: "Monday", value: "Monday" },
          { label: "Tuesday", value: "Tuesday" },
          { label: "Wednesday", value: "Wednesday" },
          { label: "Thursday", value: "Thursday" },
          { label: "Friday", value: "Friday" },
          { label: "Saturday", value: "Saturday" },
          { label: "Sunday", value: "Sunday" },
        ],
      },
      {
        name: "timeSlots",
        label: "Available Time Slots",
        required: true,
      },
      {
        name: "status",
        label: "Status",
        type: "select",
        required: true,
        options: [
          { label: "Available", value: "Available" },
          { label: "Not Available", value: "Not Available" },
        ],
      },
    ],
    []
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4 space-y-4">
      {/* HEADER */}
      <div className="flex justify-between items-center bg-white p-3 rounded shadow-sm">
        <h1 className="text-lg font-bold text-gray-800">Availability</h1>

        <button
          onClick={handleAdd}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          + Add Availability
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-white p-2 rounded shadow-sm">
        <StudentTable
          columns={columns}
          data={filteredAvailability}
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
        title={editData ? "Edit Availability" : "Add Availability"}
        initialData={editData}
        fields={formFields}
      />

      {/* CONFIRM */}
      <ConfirmDialog
        isOpen={confirmOpen}
        title="Delete Availability"
        message="Are you sure?"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}