import { useMemo, useState, useCallback } from "react";
import StudentTable from "../../components/admin/studentTable";
import AddEditModal from "../../components/common/AddEditModal";
import ConfirmDialog from "../../components/common/ConfirmDialog";
import { FaEdit, FaTrash } from "react-icons/fa";

export default function LeaveRequests() {
  const [requests, setRequests] = useState([
    {
      id: 1,
      requestDate: "2026-06-18",
      leaveFrom: "2026-06-20",
      leaveTo: "2026-06-22",
      reason: "Family function",
      status: "Pending",
    },
    {
      id: 2,
      requestDate: "2026-06-10",
      leaveFrom: "2026-06-12",
      leaveTo: "2026-06-13",
      reason: "Medical",
      status: "Approved",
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
  const filteredRequests = useMemo(() => {
    const key = search.toLowerCase();

    return requests.filter(
      (r) =>
        r.requestDate.toLowerCase().includes(key) ||
        r.leaveFrom.toLowerCase().includes(key) ||
        r.leaveTo.toLowerCase().includes(key) ||
        r.reason.toLowerCase().includes(key) ||
        r.status.toLowerCase().includes(key)
    );
  }, [requests, search]);

  // ➕ ADD / EDIT
  const handleSubmit = useCallback(
    (data) => {
      setRequests((prev) => {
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
    setRequests((prev) => prev.filter((r) => r.id !== deleteId));
    setConfirmOpen(false);
  }, [deleteId]);

  // 📊 COLUMNS
  const columns = useMemo(
    () => [
      { header: "Request Date", accessorKey: "requestDate" },
      { header: "Leave From", accessorKey: "leaveFrom" },
      { header: "Leave To", accessorKey: "leaveTo" },
      { header: "Reason", accessorKey: "reason" },

      {
        header: "Status",
        accessorKey: "status",
        cell: ({ getValue }) => (
          <span
            className={`px-2 py-1 text-xs rounded ${
              getValue() === "Approved"
                ? "bg-green-100 text-green-700"
                : getValue() === "Rejected"
                ? "bg-red-100 text-red-700"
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
      { name: "requestDate", label: "Request Date", type: "date", required: true },
      { name: "leaveFrom", label: "Leave From", type: "date", required: true },
      { name: "leaveTo", label: "Leave To", type: "date", required: true },
      { name: "reason", label: "Reason", required: true },

      {
        name: "status",
        label: "Status",
        type: "select",
        required: true,
        options: [
          { label: "Pending", value: "Pending" },
          { label: "Approved", value: "Approved" },
          { label: "Rejected", value: "Rejected" },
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
          Leave Requests
        </h1>

        <button
          onClick={handleAdd}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          + Add Request
        </button>

      </div>

      {/* TABLE */}
      <div className="bg-white p-2 rounded shadow-sm">

        <StudentTable
          columns={columns}
          data={filteredRequests}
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
        title={editData ? "Edit Leave Request" : "Add Leave Request"}
        initialData={editData}
        fields={formFields}
      />

      {/* CONFIRM */}
      <ConfirmDialog
        isOpen={confirmOpen}
        title="Delete Request"
        message="Are you sure?"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={confirmDelete}
      />

    </div>
  );
}