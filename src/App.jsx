import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "./components/common/DashboardLayout";

// ADMIN
import AdminDashboard from "./pages/admin/Dashboard";
import AdminStudents from "./pages/admin/Students";
import AdminTutors from "./pages/admin/Tutors";
import AdminSchedule from "./pages/admin/Schedule";
import AdminAttendance from "./pages/admin/Attendance";
import Reports from "./pages/admin/Reports";
import AdminStaffManagement from "./pages/admin/AdminStaffManagement";

// NOTIFICATIONS
import NotificationCenter from "./pages/notifications/NotificationCenter";

// TUTOR
import TutorDashboard from "./pages/tutor/Dashboard";
import MyStudents from "./pages/tutor/MyStudents";
import MySchedule from "./pages/tutor/MySchedule";
import Availability from "./pages/tutor/Availability";
import LeaveRequest from "./pages/tutor/LeaveRequest";
import TutorAttendanceHistory from "./pages/tutor/AttendanceHistory";

// STUDENT
import StudentDashboard from "./pages/student/Dashboard";
import MyClasses from "./pages/student/MyClasses";
import Schedule from "./pages/student/Schedule";
import AttendanceHistory from "./pages/student/AttendanceHistory";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* DEFAULT */}
        <Route path="/" element={<Navigate to="/admin/dashboard" />} />

        {/* ADMIN */}
        <Route path="/admin/*" element={<DashboardLayout role="admin" />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="students" element={<AdminStudents />} />
          <Route path="tutors" element={<AdminTutors />} />
          <Route path="schedule" element={<AdminSchedule />} />
          <Route path="attendance" element={<AdminAttendance />} />
          <Route path="staff" element={<AdminStaffManagement />} />
          <Route path="reports" element={<Reports />} />
          <Route path="notifications" element={<NotificationCenter role="admin" />} />
        </Route>

        {/* TUTOR */}
        <Route path="/tutor/*" element={<DashboardLayout role="tutor" />}>
          <Route path="dashboard" element={<TutorDashboard />} />
          <Route path="students" element={<MyStudents />} />
          <Route path="schedule" element={<MySchedule />} />
          <Route path="availability" element={<Availability />} />
          <Route path="leaverequest" element={<LeaveRequest />} />
          <Route path="attendance" element={<TutorAttendanceHistory />} />
          <Route path="notifications" element={<NotificationCenter role="tutor" />} />
        </Route>

        {/* STUDENT */}
        <Route path="/student/*" element={<DashboardLayout role="student" />}>
          <Route path="dashboard" element={<StudentDashboard />} />
          <Route path="classes" element={<MyClasses />} />
          <Route path="schedule" element={<Schedule />} />
          <Route path="attendance" element={<AttendanceHistory />} />
          <Route path="notifications" element={<NotificationCenter role="student" />} />
        </Route>

        {/* SUPER ADMIN = FULL ACCESS (NO DUPLICATE ROUTES) */}
        <Route path="/super-admin/*" element={<DashboardLayout role="super_admin" />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="students" element={<AdminStudents />} />
          <Route path="tutors" element={<AdminTutors />} />
          <Route path="schedule" element={<AdminSchedule />} />
          <Route path="attendance" element={<AdminAttendance />} />
          <Route path="staff" element={<AdminStaffManagement />} />
          <Route path="reports" element={<Reports />} />
          <Route path="notifications" element={<NotificationCenter role="super_admin" />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<h1>404 Page Not Found</h1>} />

      </Routes>
    </BrowserRouter>
  );
} 