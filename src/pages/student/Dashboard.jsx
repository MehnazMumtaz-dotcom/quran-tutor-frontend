import {
  FaBookOpen,
  FaVideo,
  FaClipboardCheck,
  FaCalendarAlt,
} from "react-icons/fa";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function StudentDashboard() {

  const cards = [
    { title: "Upcoming Lectures", value: 4, icon: <FaBookOpen /> },
    { title: "Join Lecture", value: "Available", icon: <FaVideo /> },
    { title: "Attendance History", value: "92%", icon: <FaClipboardCheck /> },
    { title: "Schedule Overview", value: "Weekly", icon: <FaCalendarAlt /> },
  ];

  const data = [
    { name: "Lectures", value: 4 },
    { name: "Completed", value: 10 },
    { name: "Attendance", value: 92 },
    { name: "Schedule", value: 6 },
  ];

  return (
    <div className="h-[100vh] overflow-hidden flex flex-col bg-[#f8f5f0]">

      {/* HEADER */}
      <div className="shrink-0 px-4 py-2">
        <div className="bg-white border border-amber-200 rounded-xl shadow-sm px-4 py-3">
          <h2 className="text-xl font-bold text-amber-900">
            Student Dashboard
          </h2>
          <p className="text-xs text-amber-700 mt-1">
            View your lectures, attendance and schedule easily.
          </p>
        </div>
      </div>

      {/* CARDS */}
      <div className="shrink-0 px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">

          {cards.map((c, i) => (
            <div
              key={i}
              className="bg-white border border-amber-200 rounded-xl p-4 shadow-sm"
            >
              <div className="flex items-center justify-between text-amber-800">
                <p className="text-sm font-medium">{c.title}</p>
                <span className="text-xl text-amber-700">{c.icon}</span>
              </div>

              <h3 className="text-xl font-semibold text-[#C19A6B] mt-2">
                {c.value}
              </h3>
            </div>
          ))}

        </div>
      </div>

      {/* CHART SECTION */}
      <div className="flex-1 min-h-0 px-4 py-2">
        <div className="h-full bg-white border border-amber-200 rounded-xl shadow-sm p-3 flex flex-col">

          <div className="shrink-0 mb-2">
            <h3 className="text-sm font-semibold text-amber-900">
              Performance Overview
            </h3>
            <p className="text-xs text-gray-500">
              Student activity distribution
            </p>
          </div>

          {/* CHART */}
          <div className="flex-1 min-h-0 h-[180px]">
            <ResponsiveContainer width="100%" height="100%">

              <BarChart data={data}>

                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />

                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />

                {/* FIXED: removed invalid cursor */}
                <Tooltip />

                <Bar
                  dataKey="value"
                  fill="#C19A6B"
                  radius={[5, 5, 0, 0]}
                  barSize={38}
                />

              </BarChart>

            </ResponsiveContainer>
          </div>

        </div>
      </div>

    </div>
  );
}