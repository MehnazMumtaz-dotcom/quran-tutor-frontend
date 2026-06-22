import { useMemo } from "react";
import StatCard from "../../components/common/StatCard";
import {
  FaUserGraduate,
  FaChalkboardTeacher,
  FaBookOpen,
  FaTimesCircle,
  FaCalendarAlt,
} from "react-icons/fa";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function AdminDashboard() {

  const chartData = useMemo(() => [
    { name: "Students", value: 120 },
    { name: "Tutors", value: 25 },
    { name: "Lectures", value: 18 },
    { name: "Missed", value: 3 },
    { name: "Schedules", value: 10 },
  ], []);

  const stats = useMemo(() => [
    {
      title: "Students",
      value: "120",
      icon: <FaUserGraduate className="text-xl text-amber-600" />,
    },
    {
      title: "Tutors",
      value: "25",
      icon: <FaChalkboardTeacher className="text-xl text-amber-600" />,
    },
    {
      title: "Lectures",
      value: "18",
      icon: <FaBookOpen className="text-xl text-amber-600" />,
    },
    {
      title: "Missed",
      value: "3",
      icon: <FaTimesCircle className="text-xl text-red-400" />,
    },
    {
      title: "Schedules",
      value: "10",
      icon: <FaCalendarAlt className="text-xl text-amber-600" />,
    },
  ], []);

  return (
    <div className="p-4 space-y-4">

      {/* HEADER */}
      <div className="bg-gradient-to-r from-amber-50 to-white border border-amber-200 p-4 rounded-lg shadow-sm">
        <h2 className="text-xl font-bold text-amber-900">
          Admin Dashboard
        </h2>
        <p className="text-amber-700 text-xs mt-1">
          Manage system activity efficiently
        </p>
      </div>

      {/* STATS GRID */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">

        {stats.map((item) => (
          <StatCard
            key={item.title}
            title={item.title}
            value={item.value}
            icon={item.icon}
          />
        ))}

      </div>

      {/* CHART */}
      <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">

        <h3 className="text-sm font-semibold text-gray-600 mb-2">
          Overview
        </h3>

        {/* FIX 1: height fix for Recharts */}
        <div className="w-full h-56">

          <ResponsiveContainer width="100%" height="100%">

            {/* FIX 2: remove invalid cursor prop */}
            <BarChart data={chartData}>

              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />

              {/* FIX 3: cursor must be removed */}
              <Tooltip
                contentStyle={{
                  borderRadius: "6px",
                  border: "none",
                  fontSize: "12px",
                }}
              />

              <Bar
                dataKey="value"
                fill="#C19A6B"
                radius={[8, 8, 0, 0]}
                barSize={32}
              />

            </BarChart>

          </ResponsiveContainer>
        </div>

      </div>

    </div>
  );
}