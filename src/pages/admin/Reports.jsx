import { useMemo, useState } from "react";
import StudentTable from "../../components/admin/studentTable";

export default function Reports() {
  const [reports] = useState([
    {
      id: 1,
      student: "Ali Hassan",
      tutor: "Ahmed",
      totalLectures: 20,
      attended: 18,
      missed: 2,
      performance: "Good",
    },
    {
      id: 2,
      student: "Sara Khan",
      tutor: "Usman",
      totalLectures: 20,
      attended: 15,
      missed: 5,
      performance: "Average",
    },
    {
      id: 3,
      student: "Usman Ali",
      tutor: "Ahmed",
      totalLectures: 20,
      attended: 20,
      missed: 0,
      performance: "Excellent",
    },
  ]);

  const [loading] = useState(false);

  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 5,
  });

  const [search, setSearch] = useState("");

  // 🔍 MEMOIZED FILTER (IMPORTANT FIX)
  const filteredData = useMemo(() => {
    const keyword = search.toLowerCase();

    return reports.filter((r) => {
      return (
        r.student.toLowerCase().includes(keyword) ||
        r.tutor.toLowerCase().includes(keyword) ||
        r.performance.toLowerCase().includes(keyword)
      );
    });
  }, [reports, search]);

  // 📊 MEMOIZED COLUMNS (IMPORTANT FIX)
  const columns = useMemo(() => [
    { header: "Student", accessorKey: "student" },
    { header: "Tutor", accessorKey: "tutor" },
    { header: "Total Lectures", accessorKey: "totalLectures" },
    { header: "Attended", accessorKey: "attended" },
    { header: "Missed", accessorKey: "missed" },

    {
      header: "Performance",
      accessorKey: "performance",
      cell: ({ row }) => {
        const value = row.original.performance;

        let color = "";

        if (value === "Excellent") color = "text-green-600";
        else if (value === "Good") color = "text-blue-600";
        else color = "text-yellow-600";

        return <span className={`font-semibold ${color}`}>{value}</span>;
      },
    },
  ], []);

  return (
    <div className="min-h-screen bg-gray-50 p-4 space-y-4">

      {/* HEADER */}
      <div className="flex items-center justify-between bg-white p-3 rounded-lg shadow-sm">
        <h1 className="text-xl font-bold text-gray-800">
          Reports
        </h1>
      </div>

      {/* TABLE */}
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