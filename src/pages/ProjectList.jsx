import React from "react";

const ProjectList = ({ onSelectProject }) => {
  // Dữ liệu giả lập các dự án
  const projects = [
    {
      id: 1,
      name: "Website Thương Mại Điện Tử",
      desc: "Phát triển nền tảng bán hàng trực tuyến với React & Node.js",
      members: 5,
      progress: 75,
      color: "bg-blue-600",
    },
    {
      id: 2,
      name: "Mobile App Booking",
      desc: "Ứng dụng đặt lịch khám bệnh cho bệnh viện đa khoa.",
      members: 8,
      progress: 30,
      color: "bg-purple-600",
    },
    {
      id: 3,
      name: "Hệ thống HRM nội bộ",
      desc: "Phần mềm quản lý nhân sự và chấm công.",
      members: 3,
      progress: 90,
      color: "bg-emerald-600",
    },
    {
      id: 4,
      name: "Marketing Campaign Q4",
      desc: "Chiến dịch quảng cáo cuối năm 2023.",
      members: 12,
      progress: 15,
      color: "bg-orange-500",
    },
  ];

  return (
    <div className="p-8 h-full overflow-y-auto custom-scroll bg-[#F5F6FA]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Dự án của tôi</h1>
            <p className="text-gray-500 mt-1">
              Quản lý và theo dõi tiến độ các dự án đang thực hiện.
            </p>
          </div>
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-medium shadow-lg shadow-indigo-200 flex items-center gap-2 transition-all">
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            Tạo dự án mới
          </button>
        </div>

        {/* Grid Dự Án */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-indigo-100 transition-all cursor-pointer group flex flex-col h-full"
              onClick={() => onSelectProject()} // Giả lập chọn dự án -> Về Dashboard
            >
              <div className="flex justify-between items-start mb-4">
                <div
                  className={`w-12 h-12 rounded-xl ${project.color} flex items-center justify-center text-white font-bold text-xl shadow-md`}
                >
                  {project.name.charAt(0)}
                </div>
                <button className="text-gray-400 hover:text-gray-600 p-1">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                    />
                  </svg>
                </button>
              </div>

              <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors line-clamp-1">
                {project.name}
              </h3>
              <p className="text-gray-500 text-sm mb-6 line-clamp-2 flex-1">
                {project.desc}
              </p>

              <div>
                <div className="flex justify-between text-xs font-semibold text-gray-500 mb-2">
                  <span>Tiến độ</span>
                  <span>{project.progress}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2 mb-4">
                  <div
                    className={`h-2 rounded-full ${project.color} transition-all duration-1000`}
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>

                <div className="flex items-center justify-between border-t border-gray-50 pt-4">
                  <div className="flex -space-x-2">
                    {[...Array(3)].map((_, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center text-xs font-medium text-gray-600"
                      >
                        {String.fromCharCode(65 + i)}
                      </div>
                    ))}
                    {project.members > 3 && (
                      <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-xs font-medium text-gray-500">
                        +{project.members - 3}
                      </div>
                    )}
                  </div>
                  <span className="text-xs text-gray-400 font-medium">
                    Cập nhật 2h trước
                  </span>
                </div>
              </div>
            </div>
          ))}

          {/* Card Thêm Nhanh */}
          <button className="border-2 border-dashed border-gray-200 rounded-2xl p-6 flex flex-col items-center justify-center text-gray-400 hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50/30 transition-all h-full min-h-[280px]">
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-3 group-hover:bg-indigo-100">
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
            </div>
            <span className="font-medium">Tạo dự án mới</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectList;
