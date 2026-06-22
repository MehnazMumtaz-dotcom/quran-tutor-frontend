import { useMemo, useState } from "react";
import StudentTable from "../../components/admin/studentTable";

export default function AttendanceHistory() {
  const [attendance] = useState([
    {
      id: 1,
      date: "2026-06-18",
      tutor: "Ahmed Ali",
      status: "Present",
      timeIn: "10:00 AM",
      timeOut: "11:00 AM",
    },
    {
      id: 2,
      date: "2026-06-19",
      tutor: "Usman Khan",
      status: "Absent",
      timeIn: "-",
      timeOut: "-",
    },
    {
      id: 3,
      date: "2026-06-20",
      tutor: "Ali Hassan",
      status: "Present",
      timeIn: "09:30 AM",
      timeOut: "10:30 AM",
    },
  ]);

  const [search, setSearch] = useState("");

  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 5,
  });

  // 🔍 FILTER
  const filteredAttendance = useMemo(() => {
    const key = search.toLowerCase();

    return attendance.filter(
      (a) =>
        a.date.toLowerCase().includes(key) ||
        a.tutor.toLowerCase().includes(key) ||
        a.status.toLowerCase().includes(key) ||
        a.timeIn.toLowerCase().includes(key) ||
        a.timeOut.toLowerCase().includes(key)
    );
  }, [attendance, search]);

  // 📊 COLUMNS
  const columns = useMemo(
    () => [
      {
        header: "Date",
        accessorKey: "date",
      },
      {
        header: "Tutor Name",
        accessorKey: "tutor",
      },
      {
        header: "Status",
        accessorKey: "status",
        cell: ({ getValue }) => {
          const value = getValue();

          return (
            <span
              className={`px-2 py-1 text-xs rounded ${
                value === "Present"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {value}
            </span>
          );
        },
      },
      {
        header: "Time In",
        accessorKey: "timeIn",
      },
      {
        header: "Time Out",
        accessorKey: "timeOut",
      },
    ],
    []
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4 space-y-4">

      {/* HEADER */}
      <div className="bg-white p-4 rounded-lg shadow-sm border">
        <h1 className="text-xl font-bold text-gray-800">
          Attendance History
        </h1>
        <p className="text-sm text-gray-500">
          View your class attendance records
        </p>
      </div>

      {/* TABLE */}
      <div className="bg-white p-3 rounded-lg shadow-sm border">

        <StudentTable
          columns={columns}
          data={filteredAttendance}
          onSearch={setSearch}
          pagination={pagination}
          setPagination={setPagination}
        />

      </div>

    </div>
  );
}