import { useMemo, useState } from "react";
import StudentTable from "../../components/admin/studentTable";

export default function MyClasses() {
  const [classes] = useState([
    {
      id: 1,
      title: "Quran Basics",
      tutor: "Ahmed Ali",
      classType: "One-on-One",
      status: "Active",
    },
    {
      id: 2,
      title: "Tajweed Course",
      tutor: "Usman Khan",
      classType: "Group",
      status: "Upcoming",
    },
    {
      id: 3,
      title: "Hifz Program",
      tutor: "Ali Hassan",
      classType: "One-on-One",
      status: "Completed",
    },
  ]);

  const [search, setSearch] = useState("");

  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 5,
  });

  // 🔍 FILTER
  const filteredClasses = useMemo(() => {
    const key = search.toLowerCase();

    return classes.filter(
      (c) =>
        c.title.toLowerCase().includes(key) ||
        c.tutor.toLowerCase().includes(key) ||
        c.classType.toLowerCase().includes(key) ||
        c.status.toLowerCase().includes(key)
    );
  }, [classes, search]);

  // 📊 COLUMNS
  const columns = useMemo(
    () => [
      {
        header: "Class Title",
        accessorKey: "title",
      },
      {
        header: "Tutor Name",
        accessorKey: "tutor",
      },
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
        cell: ({ getValue }) => {
          const value = getValue();

          return (
            <span
              className={`px-2 py-1 text-xs rounded ${
                value === "Active"
                  ? "bg-green-100 text-green-700"
                  : value === "Upcoming"
                  ? "bg-yellow-100 text-yellow-700"
                  : "bg-gray-200 text-gray-700"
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
          My Classes
        </h1>
        <p className="text-sm text-gray-500">
          View all your enrolled classes
        </p>
      </div>

      {/* TABLE */}
      <div className="bg-white p-3 rounded-lg shadow-sm border">

        <StudentTable
          columns={columns}
          data={filteredClasses}
          onSearch={setSearch}
          pagination={pagination}
          setPagination={setPagination}
        />

      </div>

    </div>
  );
}