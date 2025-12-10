import React from "react";
import Sidebar from "../components/sidebar";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

export default function RootLayout() {
  return (
    <div className="flex">

      {/* Sidebar */}
      <aside className="hidden md:block fixed left-0 top-0 h-full w-64 bg-gray-800 text-white">
        <Sidebar />
      </aside>

      {/* Main content */}
      <main className="flex-1 md:ml-64 w-full">
        <Navbar />
        <div className="p-6">
          <Outlet />
        </div>
      </main>

    </div>
  );
}
