import { useMemo, useState } from "react";

export default function NotificationCenter({ role }) {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      role: "admin",
      title: "New Student Registered",
      message: "Ali Hassan has joined the system.",
      type: "user",
      read: false,
      date: "2026-06-20",
    },
    {
      id: 2,
      role: "admin",
      title: "Lecture Conflict Detected",
      message: "Two lectures overlap at 5:00 PM.",
      type: "lecture",
      read: false,
      date: "2026-06-20",
    },
    {
      id: 3,
      role: "tutor",
      title: "New Lecture Assigned",
      message: "You have a class at 6:00 PM with Ahmed.",
      type: "lecture",
      read: false,
      date: "2026-06-20",
    },
    {
      id: 4,
      role: "tutor",
      title: "Schedule Updated",
      message: "Your weekly schedule has been changed.",
      type: "schedule",
      read: true,
      date: "2026-06-19",
    },
    {
      id: 5,
      role: "student",
      title: "Class Reminder",
      message: "Your Quran class starts in 30 minutes.",
      type: "reminder",
      read: false,
      date: "2026-06-20",
    },
  ]);

  // 🎯 filter by role
  const filtered = useMemo(() => {
    return notifications.filter((n) => n.role === role);
  }, [notifications, role]);

  // ✅ MARK AS READ ON CLICK
  const handleClick = (id) => {
    setNotifications((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, read: true } : n
      )
    );
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-2xl font-bold mb-5 capitalize">
        {role} Notifications
      </h2>

      <div className="space-y-3">
        {filtered.map((n) => (
          <div
            key={n.id}
            onClick={() => handleClick(n.id)}
            className="p-4 rounded-lg bg-[#f3e7d3] border cursor-pointer hover:shadow-md transition"
          >

            {/* TITLE (bold only if unread) */}
            <h3 className={`text-base ${n.read ? "font-normal text-gray-700" : "font-bold text-black"}`}>
              {n.title}
            </h3>

            {/* MESSAGE */}
            <p className="text-sm text-gray-600 mt-1">
              {n.message}
            </p>

            {/* FOOTER */}
            <div className="flex justify-between items-center mt-2">

              <span className="text-xs text-gray-400">
                {n.date}
              </span>

              {/* STATUS */}
              {n.read && (
                <span className="text-xs text-green-700 font-medium">
                  Read ✓
                </span>
              )}

            </div>

          </div>
        ))}
      </div>
    </div>
  );
}