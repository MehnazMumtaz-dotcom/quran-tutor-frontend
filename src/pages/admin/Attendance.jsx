import { useMemo, useState } from "react";
import StudentTable from "../../components/admin/studentTable";

export default function Attendance() {
  const [attendance] = useState([
    {
      id: 1,
      student: "Ali Hassan",
      tutor: "Ahmed",
      date: "2026-06-19",
      status: "Present",
      timeIn: "10:00 AM",
      timeOut: "10:30 AM",
    },
    {
      id: 2,
      student: "Sara Khan",
      tutor: "Usman",
      date: "2026-06-19",
      status: "Absent",
      timeIn: "-",
      timeOut: "-",
    },
  ]);

  const [loading] = useState(false);

  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 5,
  });

  const [search, setSearch] = useState("");

  // 🔍 FILTER DATA
  const filteredData = useMemo(() => {
    return attendance.filter((a) =>
      a.student.toLowerCase().includes(search.toLowerCase()) ||
      a.tutor.toLowerCase().includes(search.toLowerCase())
    );
  }, [attendance, search]);

  // 📊 COLUMNS (NO ACTION COLUMN)
  const columns = useMemo(
    () => [
      { header: "Student", accessorKey: "student" },
      { header: "Tutor", accessorKey: "tutor" },
      { header: "Date", accessorKey: "date" },
      { header: "Status", accessorKey: "status" },
      { header: "Time In", accessorKey: "timeIn" },
      { header: "Time Out", accessorKey: "timeOut" },
    ],
    []
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4 space-y-4">

      <div className="flex items-center justify-between bg-white p-3 rounded-lg shadow-sm">
        <h1 className="text-xl font-bold text-gray-800">
          Attendance
        </h1>
      </div>

      <div className="bg-white rounded-lg shadow-sm border p-2">

        <StudentTable
          columns={columns}
          data={filteredData}
          loading={loading}
          onSearch={setSearch}
          pagination={pagination}
          setPagination={setPagination}
        />

      </div>

    </div>
  );
}