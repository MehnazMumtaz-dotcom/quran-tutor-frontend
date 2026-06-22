import { Navigate, Outlet } from "react-router-dom";
import React from "react";

const ProtectedRoute = ({ allowedRoles }) => {
  // role frontend storage se (abhi mock / later backend token se aayega)
  const role = localStorage.getItem("role");

  // ❌ agar login hi nahi hai
  if (!role) {
    return <Navigate to="/" replace />;
  }

  // ❌ agar role allowed list me nahi hai
  if (!allowedRoles.includes(role)) {
    return <Navigate to="/not-authorized" replace />;
  }

  // ✅ allow access
  return <Outlet />;
};

export default ProtectedRoute;