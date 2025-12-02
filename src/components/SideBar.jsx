import React from "react";

const Sidebar = ({ activeTab, onTabChange }) => {
  const menuItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: "M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z",
    },
    {
      id: "tasks",
      label: "Công việc",
      icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
    },
    {
      id: "files",
      label: "Kho tài liệu",
      icon: "M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 01-2 2z",
    },
  ];

  return (
    <div className="w-full h-16 bg-[#111827] text-white flex items-center justify-between px-6 shrink-0 shadow-md z-50">
      {/* 1. Logo Section (Clickable -> Về Danh sách dự án) */}
      <div
        className="flex items-center cursor-pointer hover:opacity-80 transition-opacity group"
        onClick={() => onTabChange("projects")}
        title="Quay về danh sách dự án"
      >
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center mr-3 font-bold shadow-lg shadow-indigo-500/50 group-hover:scale-105 transition-transform">
          W
        </div>
        <h1 className="font-bold text-lg tracking-wide hidden sm:block">
          WorkOS
        </h1>
      </div>

      <nav className="flex items-center gap-1 sm:gap-4 overflow-x-auto no-scrollbar mx-4">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
              activeTab === item.id
                ? "bg-gray-800 text-white shadow-sm ring-1 ring-gray-700"
                : "text-gray-400 hover:text-white hover:bg-gray-800/50"
            }`}
          >
            <svg
              className="w-5 h-5 sm:mr-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={item.icon}
              />
            </svg>
            <span className="hidden sm:inline">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* 3. User Profile (Bên phải) */}
      <div className="flex items-center gap-3 pl-4 border-l border-gray-700">
        <div className="text-right hidden md:block">
          <p className="text-sm font-medium leading-none">Admin User</p>
          <p className="text-[10px] text-gray-400 mt-1">Quản trị viên</p>
        </div>
        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-yellow-400 to-orange-500 border-2 border-gray-700 shadow-sm cursor-pointer hover:border-white transition-colors"></div>
      </div>
    </div>
  );
};

export default Sidebar;
