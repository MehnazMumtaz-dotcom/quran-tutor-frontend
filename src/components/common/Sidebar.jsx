import { Link, useLocation } from "react-router-dom";
import React from "react";
import {
  FaTachometerAlt,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaCalendarAlt,
  FaClipboardCheck,
  FaChartBar,
  FaBell,
  FaUserShield,
} from "react-icons/fa";

// MENU (role-based)
const menuItems = {
super_admin: [
  // 👨‍💼 ADMIN PART
  { name: "Admin Dashboard", path: "/admin/dashboard", icon: <FaTachometerAlt /> },
  { name: "Students (Admin)", path: "/admin/students", icon: <FaUserGraduate /> },
  { name: "Tutors (Admin)", path: "/admin/tutors", icon: <FaChalkboardTeacher /> },
  { name: "Schedule (Admin)", path: "/admin/schedule", icon: <FaCalendarAlt /> },
  { name: "Attendance (Admin)", path: "/admin/attendance", icon: <FaClipboardCheck /> },
  { name: "Reports", path: "/admin/reports", icon: <FaChartBar /> },
  { name: "Staff Management", path: "/admin/staff", icon: <FaUserShield /> },

  // 👨‍🏫 TUTOR PART (FIXED)
  { name: "Tutor Dashboard", path: "/tutor/dashboard", icon: <FaTachometerAlt /> },
  { name: "My Students", path: "/tutor/students", icon: <FaUserGraduate /> },
  { name: "My Schedule", path: "/tutor/schedule", icon: <FaCalendarAlt /> },
  { name: "Availability", path: "/tutor/availability", icon: <FaClipboardCheck /> },
  { name: "Leave Request", path: "/tutor/leaverequest", icon: <FaChartBar /> },
  { name: "Attendance History", path: "/tutor/attendance", icon: <FaClipboardCheck /> },

  // 🎓 STUDENT PART (FIXED)
  { name: "Student Dashboard", path: "/student/dashboard", icon: <FaTachometerAlt /> },
  { name: "My Classes", path: "/student/classes", icon: <FaUserGraduate /> },
  { name: "My Schedule", path: "/student/schedule", icon: <FaCalendarAlt /> },
  { name: "Attendance History", path: "/student/attendance", icon: <FaClipboardCheck /> },

  // 🔔 COMMON
  { name: "Notifications", path: "/admin/notifications", icon: <FaBell /> },
],
  admin: [
    { name: "Dashboard", path: "/admin/dashboard", icon: <FaTachometerAlt /> },
    { name: "Students", path: "/admin/students", icon: <FaUserGraduate /> },
    { name: "Tutors", path: "/admin/tutors", icon: <FaChalkboardTeacher /> },
    { name: "Schedule", path: "/admin/schedule", icon: <FaCalendarAlt /> },
    { name: "Attendance", path: "/admin/attendance", icon: <FaClipboardCheck /> },
    { name: "Reports", path: "/admin/reports", icon: <FaChartBar /> },
    { name: "Notifications", path: "/admin/notifications", icon: <FaBell /> },
  ],

  tutor: [
    { name: "Dashboard", path: "/tutor/dashboard", icon: <FaTachometerAlt /> },
    { name: "My Students", path: "/tutor/students", icon: <FaUserGraduate /> },
    { name: "My Schedule", path: "/tutor/schedule", icon: <FaCalendarAlt /> },
    { name: "Availability", path: "/tutor/availability", icon: <FaClipboardCheck /> },
    { name: "Leave Request", path: "/tutor/leaverequest", icon: <FaChartBar /> },
    { name: "Attendance History", path: "/tutor/attendance", icon: <FaClipboardCheck /> },
    { name: "Notifications", path: "/tutor/notifications", icon: <FaBell /> },
  ],

  student: [
    { name: "Dashboard", path: "/student/dashboard", icon: <FaTachometerAlt /> },
    { name: "My Classes", path: "/student/classes", icon: <FaUserGraduate /> },
    { name: "My Schedule", path: "/student/schedule", icon: <FaCalendarAlt /> },
    { name: "Attendance History", path: "/student/attendance", icon: <FaClipboardCheck /> },
    { name: "Notifications", path: "/student/notifications", icon: <FaBell /> },
  ],
};

const Sidebar = ({ role }) => {
  const location = useLocation();

  const menu = menuItems[role] || menuItems.admin;

  return (
    <div className="w-[200px] h-screen bg-[#C19A6B] text-white fixed top-0 left-0 flex flex-col shadow-lg">

      {/* LOGO */}
      <div className="flex items-center gap-3 px-4 py-4 border-b border-[#a67c52]">
        <img
          src="/quranlogo.png"
          alt="logo"
          className="w-10 h-10 object-contain"
          onError={(e) => (e.target.style.display = "none")}
        />

        <div className="leading-tight">
          <h2 className="text-lg font-bold text-amber-900 tracking-wide">
            Quran Academy
          </h2>
        </div>
      </div>

      {/* MENU */}
      <ul className="flex-1 px-2 py-3 space-y-1 overflow-y-auto">

        {menu.map((item) => {
          const isActive = location.pathname.startsWith(item.path);

          return (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-all
                  ${
                    isActive
                      ? "bg-[#a67c52] shadow"
                      : "hover:bg-[#a67c52]/70"
                  }`}
              >
                <span className="text-sm">{item.icon}</span>
                <span className="truncate">{item.name}</span>
              </Link>
            </li>
          );
        })}

      </ul>

      {/* FOOTER */}
      <div className="px-3 py-3 text-[10px] text-center border-t border-[#a67c52] opacity-80">
        © 2026 Quran Academy
      </div>

    </div>
  );
};

export default React.memo(Sidebar);