import React, { useState } from "react";
import { DataProvider } from "./contexts/DataContext";
import Sidebar from "./components/SideBar";
import Dashboard from "./pages/DashBoard";
import TaskBoard from "./pages/TaskBoard";
import FileRepository from "./pages/FileRepository";
import ProjectList from "./pages/ProjectList";

function App() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <DataProvider>
      <div className="flex flex-col h-screen w-full bg-[#F5F6FA] overflow-hidden">
        {/* 1. TOPBAR (Thanh điều hướng) */}
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

        {/* 2. MAIN CONTENT (Nội dung chính) */}
        <main className="flex-1 w-full h-full overflow-hidden relative">
          {/* Header Mobile (Chỉ hiện ở màn hình nhỏ) */}
          <div className="md:hidden h-14 bg-white border-b flex items-center px-4 shrink-0 shadow-sm">
            <span className="font-bold text-gray-800">WorkOS Mobile</span>
          </div>

          {/* Container render nội dung */}
          <div className="w-full h-full overflow-hidden relative">
            {/* Trang Dashboard Tổng quan */}
            {activeTab === "dashboard" && <Dashboard />}

            {/* Trang Quản lý công việc */}
            {activeTab === "tasks" && <TaskBoard />}

            {/* Trang Kho tài liệu */}
            {activeTab === "files" && <FileRepository />}

            {/* TRANG QUẢN LÝ DỰ ÁN (MỚI) */}
            {/* Khi người dùng chọn 1 dự án, ta chuyển họ về dashboard */}
            {activeTab === "projects" && (
              <ProjectList onSelectProject={() => setActiveTab("dashboard")} />
            )}
          </div>
        </main>
      </div>
    </DataProvider>
  );
}

export default App;
