export default function StatCard({ title, value, icon }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow border border-[#E6D3B3]">

      {/* 🔥 Title + Icon same line */}
      <div className="flex items-center justify-between">

        <h4 className="text-sm text-[#92400e] font-medium">
          {title}
        </h4>

        <span className="text-[#92400e] text-lg">
          {icon}
        </span>

      </div>

      <p className="text-xl font-bold text-[#C19A6B] mt-2">
        {value}
      </p>

    </div>
  );
}