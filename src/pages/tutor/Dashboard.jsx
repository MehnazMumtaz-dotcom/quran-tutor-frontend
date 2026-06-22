import StatCard from "../../components/common/StatCard";
import {
  FaUserGraduate,
  FaChalkboardTeacher,
  FaBookOpen,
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

export default function TutorDashboard() {

  const chartData = [
    { name: "Students", value: 70 },
    { name: "Classes", value: 12 },
    { name: "Courses", value: 5 },
    { name: "Schedule", value: 8 },
  ];

  return (
    <div className="flex flex-col gap-4 h-full overflow-hidden">

      {/* HEADER */}
      <div className="bg-white border border-[#E6D3B3] p-4 rounded-xl shadow-sm shrink-0">
        <h2 className="text-2xl font-bold text-[#92400e]">
          Tutor Dashboard
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Overview of your teaching performance
        </p>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 shrink-0">
        <StatCard title="Students" value="70" icon={<FaUserGraduate />} />
        <StatCard title="Active Classes" value="12" icon={<FaChalkboardTeacher />} />
        <StatCard title="Courses" value="5" icon={<FaBookOpen />} />
        <StatCard title="Schedule" value="8" icon={<FaCalendarAlt />} />
      </div>

      {/* CHART */}
      <div className="bg-white border border-[#E6D3B3] rounded-xl shadow-sm p-4 flex-1 overflow-hidden">

        <h3 className="text-lg font-semibold text-[#92400e] mb-2 shrink-0">
          Performance Overview
        </h3>

        <div className="w-full h-[220px]">
          <ResponsiveContainer width="100%" height="100%">

            {/* FIX: removed cursor prop */}
            <BarChart
              data={chartData}
              margin={{ top: 10, right: 10, left: 0, bottom: 10 }}
            >

              <CartesianGrid strokeDasharray="3 3" opacity={0.2} />

              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />

              {/* FIX: removed cursor={false} */}
              <Tooltip />

              <Bar
                dataKey="value"
                fill="#C19A6B"
                radius={[6, 6, 0, 0]}
                barSize={35}
              />

            </BarChart>

          </ResponsiveContainer>
        </div>

      </div>

    </div>
  );
}