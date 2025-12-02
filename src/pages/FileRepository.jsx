import React from "react";
import { useData } from "../contexts/DataContext";

const FileRepository = () => {
  const { tasks } = useData();

  // Safety check: Nếu chưa có tasks thì chưa render
  if (!tasks)
    return <div className="p-8 text-gray-500">Đang tải dữ liệu...</div>;

  // Gom tất cả file từ các task lại thành 1 mảng duy nhất
  const allFiles = tasks.flatMap((task) =>
    // FIX QUAN TRỌNG: Thêm (task.files || []) để nếu task không có files thì dùng mảng rỗng, không báo lỗi
    (task.files || []).map((file) => ({
      ...file,
      taskName: task.title,
      taskId: task.id,
      assignee: task.assignee,
    }))
  );

  const getFileIcon = (type) => {
    // Safety check cho type
    if (!type) return "📦";
    if (type.includes("image")) return "🖼️";
    if (type.includes("pdf")) return "📄";
    return "📦";
  };

  return (
    <div className="p-8 h-full overflow-y-auto custom-scroll bg-[#F5F6FA]">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Kho tài liệu dự án
          </h1>
          <p className="text-gray-500">
            Tổng hợp tất cả {allFiles.length} tập tin trong dự án.
          </p>
        </div>
        <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 flex items-center gap-2">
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
              d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
            />
          </svg>
          Lọc tài liệu
        </button>
      </div>

      {allFiles.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 bg-white rounded-2xl border-2 border-dashed border-gray-200">
          <div className="text-4xl mb-2">📂</div>
          <p className="text-gray-400 font-medium">
            Chưa có tài liệu nào trong dự án
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-50 text-gray-800 font-semibold border-b border-gray-100">
              <tr>
                <th className="p-4 w-12">#</th>
                <th className="p-4">Tên tập tin</th>
                <th className="p-4">Thuộc công việc</th>
                <th className="p-4">Người tải lên</th>
                <th className="p-4">Kích thước</th>
                <th className="p-4">Ngày tải</th>
                <th className="p-4 text-right">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {allFiles.map((file, idx) => (
                <tr
                  key={file.id}
                  className="hover:bg-gray-50 transition-colors group"
                >
                  <td className="p-4 text-gray-400">{idx + 1}</td>
                  <td className="p-4 font-medium text-gray-800 flex items-center gap-3">
                    <span className="text-xl">{getFileIcon(file.type)}</span>
                    {file.name}
                  </td>
                  <td className="p-4">
                    <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs font-medium border border-blue-100">
                      {file.taskName}
                    </span>
                  </td>
                  <td className="p-4 flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold">
                      {file.assignee ? file.assignee.charAt(0) : "U"}
                    </div>
                    {file.assignee || "Unassigned"}
                  </td>
                  <td className="p-4 font-mono text-xs">{file.size}</td>
                  <td className="p-4 text-gray-500">{file.date}</td>
                  <td className="p-4 text-right">
                    <a
                      href={file.url}
                      download={file.name}
                      className="text-indigo-600 hover:bg-indigo-50 px-3 py-1.5 rounded-md font-medium transition-colors"
                    >
                      Tải xuống
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default FileRepository;
