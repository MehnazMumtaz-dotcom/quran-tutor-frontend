import { useMemo, useState } from "react";
import StudentTable from "../../components/admin/studentTable";

export default function MySchedule() {
  const [schedule] = useState([
    {
      id: 1,
      className: "Quran Basics",
      tutor: "Ahmed Ali",
      date: "2026-06-21",
      time: "10:00 AM",
      status: "Scheduled",
    },
    {
      id: 2,
      className: "Tajweed Course",
      tutor: "Usman Khan",
      date: "2026-06-22",
      time: "11:30 AM",
      status: "Upcoming",
    },
    {
      id: 3,
      className: "Hifz Program",
      tutor: "Ali Hassan",
      date: "2026-06-23",
      time: "09:00 AM",
      status: "Completed",
    },
  ]);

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
        s.className.toLowerCase().includes(key) ||
        s.tutor.toLowerCase().includes(key) ||
        s.date.toLowerCase().includes(key) ||
        s.time.toLowerCase().includes(key) ||
        s.status.toLowerCase().includes(key)
    );
  }, [schedule, search]);

  // 📊 COLUMNS
  const columns = useMemo(
    () => [
      {
        header: "Class / Student Name",
        accessorKey: "className",
      },
      {
        header: "Tutor Name",
        accessorKey: "tutor",
      },
      {
        header: "Date",
        accessorKey: "date",
      },
      {
        header: "Time",
        accessorKey: "time",
      },
      {
        header: "Status",
        accessorKey: "status",
        cell: ({ getValue }) => {
          const value = getValue();

          return (
            <span
              className={`px-2 py-1 text-xs rounded ${
                value === "Scheduled"
                  ? "bg-blue-100 text-blue-700"
                  : value === "Upcoming"
                  ? "bg-yellow-100 text-yellow-700"
                  : value === "Ongoing"
                  ? "bg-green-100 text-green-700"
                  : value === "Completed"
                  ? "bg-gray-200 text-gray-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {value}
            </span>
          );
        },
      },
    ],
    []
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4 space-y-4">

      {/* HEADER */}
      <div className="bg-white p-4 rounded-lg shadow-sm border">
        <h1 className="text-xl font-bold text-gray-800">
          My Schedule
        </h1>
        <p className="text-sm text-gray-500">
          View your upcoming and past classes
        </p>
      </div>

      {/* TABLE */}
      <div className="bg-white p-3 rounded-lg shadow-sm border">

        <StudentTable
          columns={columns}
          data={filteredSchedule}
          onSearch={setSearch}
          pagination={pagination}
          setPagination={setPagination}
        />

      </div>

    </div>
  );
}