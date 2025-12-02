import React from "react";
import { useData } from "../contexts/DataContext";

const StatCard = ({ title, value, subtext, color, icon }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between h-32 hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-gray-500 text-sm font-medium mb-1">{title}</p>
        <h3 className="text-3xl font-bold text-gray-800">{value}</h3>
      </div>
      <div className={`p-2 rounded-xl ${color}`}>{icon}</div>
    </div>
    <p className="text-xs text-gray-400 flex items-center gap-1">{subtext}</p>
  </div>
);

const Dashboard = () => {
  const contextData = useData();

  if (!contextData) {
    return (
      <div className="p-8 text-red-500">Lỗi: Chưa tìm thấy DataContext.</div>
    );
  }

  const { stats, tasks } = contextData;

  if (!stats) {
    return <div className="p-8 text-gray-500">Đang tải báo cáo...</div>;
  }

  return (
    <div className="p-8 h-full overflow-y-auto custom-scroll bg-[#F5F6FA]">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Xin chào, Alex! 👋</h1>
        <p className="text-gray-500">
          Đây là báo cáo hiệu suất làm việc của team hôm nay.
        </p>
      </div>

      {/* 1. Cards Tổng quan */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Tổng công việc"
          value={stats.total}
          subtext="Tất cả task trong hệ thống"
          color="bg-blue-50 text-blue-600"
          icon={
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
              />
            </svg>
          }
        />
        <StatCard
          title="Đang thực hiện"
          value={stats.doing}
          subtext="Các task đang chạy"
          color="bg-yellow-50 text-yellow-600"
          icon={
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          }
        />
        <StatCard
          title="Đã hoàn thành"
          value={stats.done}
          subtext="+12% so với tháng trước"
          color="bg-green-50 text-green-600"
          icon={
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          }
        />
        <StatCard
          title="Hiệu suất"
          value={`${stats.completionRate}%`}
          subtext="Tỷ lệ hoàn thành tổng thể"
          color="bg-purple-50 text-purple-600"
          icon={
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
              />
            </svg>
          }
        />
      </div>

      {/* 2. Biểu đồ & Danh sách (Layout 2 cột) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cột trái: Biểu đồ */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg text-gray-800">
              Tiến độ theo tháng
            </h3>
            <div className="text-sm text-gray-500">6 tháng qua</div>
          </div>

          <div className="h-64 flex items-end justify-between px-4 gap-4">
            {stats.monthlyPerformance.map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center flex-1 group"
              >
                <div className="relative w-full flex justify-center h-full items-end">
                  <div
                    className="peer w-12 bg-indigo-500 rounded-t-lg hover:bg-indigo-600 transition-all cursor-pointer chart-bar"
                    style={{ height: `${item.value * 2}px` }}
                  ></div>
                  <div className="absolute -top-10 bg-black text-white text-xs py-1 px-2 rounded opacity-0 peer-hover:opacity-100 transition-opacity whitespace-nowrap z-10 pointer-events-none">
                    {item.value}%
                  </div>
                </div>
                <span className="text-gray-500 text-sm mt-3 font-medium">
                  {item.month}
                </span>
              </div>
            ))}
            <div className="flex flex-col items-center flex-1">
              <div
                className="w-12 bg-gray-100 rounded-t-lg"
                style={{ height: "140px" }}
              ></div>
              <span className="text-gray-400 text-sm mt-3">T12</span>
            </div>
          </div>
        </div>

        {/* Cột phải: Top Task */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-lg text-gray-800 mb-4">Ưu tiên cao</h3>
          <div className="space-y-4">
            {tasks
              .filter((t) => t.priority === "high")
              .slice(0, 4)
              .map((task) => (
                <div
                  key={task.id}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100"
                >
                  <div
                    className={`w-2 h-10 rounded-full ${
                      task.status === "done" ? "bg-green-500" : "bg-red-500"
                    }`}
                  ></div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-800 text-sm truncate">
                      {task.title}
                    </h4>
                    <p className="text-xs text-gray-500">
                      Phụ trách: {task.assignee || "Chưa giao"}
                    </p>
                  </div>
                  <span
                    className={`text-xs px-2 py-1 rounded-md font-medium ${
                      task.status === "done"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {task.status}
                  </span>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* 3. Bảng dữ liệu chi tiết */}
      <div className="mt-8 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h3 className="font-bold text-lg text-gray-800">
            Danh sách công việc gần đây
          </h3>
          <button className="text-indigo-600 text-sm font-medium hover:underline">
            Xem tất cả
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-50 text-gray-800 font-semibold">
              <tr>
                <th className="p-4">Tên công việc</th>
                <th className="p-4">Người phụ trách</th>
                <th className="p-4">Ngày tạo</th>
                <th className="p-4">Trạng thái</th>
                <th className="p-4 text-right">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {tasks.slice(0, 5).map((task) => (
                <tr
                  key={task.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="p-4 font-medium text-gray-800">
                    {task.title}
                  </td>
                  <td className="p-4 flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold">
                      {/* FIX LỖI: Kiểm tra assignee có tồn tại không trước khi gọi charAt */}
                      {task.assignee ? task.assignee.charAt(0) : "?"}
                    </div>
                    {task.assignee || "Chưa giao"}
                  </td>
                  <td className="p-4">{task.date}</td>
                  <td className="p-4">
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold 
                                    ${
                                      task.status === "done"
                                        ? "bg-green-100 text-green-700"
                                        : task.status === "doing"
                                        ? "bg-yellow-100 text-yellow-700"
                                        : "bg-gray-100 text-gray-700"
                                    }`}
                    >
                      {task.status ? task.status.toUpperCase() : "UNKNOWN"}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button className="text-gray-400 hover:text-indigo-600">
                      ...
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
