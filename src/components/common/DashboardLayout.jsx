import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";
import { useState } from "react";

export default function DashboardLayout({ role }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#f8f5f0] overflow-hidden">

      {/* Sidebar */}
      <div
        className={`
          fixed md:static z-40
          transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        <Sidebar role={role} setOpen={setOpen} />
      </div>

      {/* Right Side */}
      <div className="flex-1 flex flex-col ml-0 md:ml-[220px]">

        {/* Page Content */}
       <main className="p-6 flex-1 overflow-hidden">
          <Outlet />
        </main>

      </div>

    </div>
  );
}