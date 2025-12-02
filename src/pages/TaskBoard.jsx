import React, { useState, useRef } from "react";
import { useData } from "../contexts/DataContext";

const TaskBoard = () => {
  // Lấy dữ liệu và các hàm thao tác từ Context
  const contextData = useData();

  // --- SAFETY CHECK (KIỂM TRA AN TOÀN) ---
  if (!contextData) {
    return (
      <div className="p-8 text-red-500">Lỗi: Chưa tìm thấy DataContext.</div>
    );
  }
  const {
    tasks,
    updateTaskStatus,
    addTask,
    addFileToTask,
    removeFileFromTask,
  } = contextData;
  if (!tasks) {
    return <div className="p-8 text-gray-500">Đang tải dữ liệu...</div>;
  }
  // ----------------------------------------

  const [draggedTaskId, setDraggedTaskId] = useState(null);

  // State cho Modal thêm mới
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");

  // State cho Modal chi tiết (Xem task & File)
  const [selectedTask, setSelectedTask] = useState(null);
  const fileInputRef = useRef(null);

  // Phân loại task vào 3 cột
  const columns = {
    todo: tasks.filter((t) => t.status === "todo"),
    doing: tasks.filter((t) => t.status === "doing"),
    done: tasks.filter((t) => t.status === "done"),
  };

  // --- LOGIC KÉO THẢ (DRAG & DROP) ---
  const handleDragStart = (e, taskId) => {
    setDraggedTaskId(taskId);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDrop = (e, newStatus) => {
    e.preventDefault();
    if (draggedTaskId) {
      updateTaskStatus(draggedTaskId, newStatus);
      setDraggedTaskId(null);
    }
  };

  // --- LOGIC THÊM CÔNG VIỆC MỚI ---
  const handleAddTask = (e) => {
    e.preventDefault();
    if (newTaskTitle.trim()) {
      addTask({
        title: newTaskTitle,
        status: "todo",
        priority: "medium",
        assignee: "Me",
        date: new Date().toISOString().split("T")[0],
        description: "",
        files: [],
      });
      setNewTaskTitle("");
      setIsAddModalOpen(false);
    }
  };

  // --- LOGIC UPLOAD FILE GIẢ LẬP ---
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file || !selectedTask) return;

    // Giả lập upload: Tạo Object URL để xem trước ngay tại trình duyệt
    const newFile = {
      id: `f-${Date.now()}`,
      name: file.name,
      size: (file.size / 1024 / 1024).toFixed(2) + " MB",
      type: file.type || "unknown",
      date: new Date().toISOString().split("T")[0],
      url: URL.createObjectURL(file),
    };

    // Lưu vào context
    addFileToTask(selectedTask.id, newFile);

    // Cập nhật lại UI modal ngay lập tức
    setSelectedTask((prev) => ({
      ...prev,
      files: [...prev.files, newFile],
    }));
  };

  const handleDeleteFile = (fileId) => {
    if (!selectedTask) return;
    removeFileFromTask(selectedTask.id, fileId);
    setSelectedTask((prev) => ({
      ...prev,
      files: prev.files.filter((f) => f.id !== fileId),
    }));
  };

  // Mở modal chi tiết
  const openTaskDetail = (task) => {
    const currentTaskData = tasks.find((t) => t.id === task.id) || task;
    setSelectedTask(currentTaskData);
  };

  return (
    <div className="p-6 h-full overflow-hidden flex flex-col bg-[#F5F6FA]">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Quản lý công việc</h1>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium shadow-lg shadow-indigo-200 transition-all flex items-center gap-2"
        >
          <span>+</span> Thêm việc mới
        </button>
      </div>

      {/* Board Kanban */}
      <div className="flex-1 overflow-x-auto overflow-y-hidden custom-scroll pb-4">
        <div className="flex h-full gap-6 min-w-full">
          {Object.entries(columns).map(([status, items]) => (
            <div
              key={status}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => handleDrop(e, status)}
              className="w-[320px] shrink-0 flex flex-col bg-gray-100/50 rounded-xl border border-gray-200"
            >
              {/* Cột Header */}
              <div className="p-4 flex justify-between items-center">
                <h3 className="font-bold text-gray-700 uppercase text-sm tracking-wide">
                  {status}
                </h3>
                <span className="bg-white px-2 py-1 rounded-md text-xs font-bold shadow-sm">
                  {items.length}
                </span>
              </div>

              {/* Danh sách thẻ trong cột */}
              <div className="flex-1 overflow-y-auto px-3 pb-3 space-y-3 custom-scroll">
                {items.map((task) => (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task.id)}
                    onClick={() => openTaskDetail(task)}
                    className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 cursor-pointer hover:shadow-md hover:border-indigo-300 transition-all group relative"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span
                        className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                          task.priority === "high"
                            ? "bg-red-100 text-red-600"
                            : "bg-blue-100 text-blue-600"
                        }`}
                      >
                        {task.priority}
                      </span>
                      {/* Icon file đính kèm nếu có */}
                      {task.files && task.files.length > 0 && (
                        <span className="text-xs text-gray-400 flex items-center gap-1 bg-gray-100 px-1.5 py-0.5 rounded">
                          📎 {task.files.length}
                        </span>
                      )}
                    </div>
                    <p className="text-gray-800 font-medium text-sm mb-3">
                      {task.title}
                    </p>
                    <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        📅 {task.date}
                      </div>
                      <div className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-xs font-bold">
                        {/* FIX QUAN TRỌNG: Kiểm tra assignee trước khi gọi charAt */}
                        {task.assignee ? task.assignee.charAt(0) : "?"}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- MODAL THÊM CÔNG VIỆC --- */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 backdrop-blur-sm">
          <div className="bg-white p-6 rounded-2xl w-96 shadow-2xl animate-[fadeIn_0.2s_ease-out]">
            <h3 className="text-lg font-bold mb-4">Thêm công việc mới</h3>
            <form onSubmit={handleAddTask}>
              <input
                autoFocus
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                className="w-full border p-3 rounded-lg mb-4 outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Tên công việc..."
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-gray-500 hover:bg-gray-100 rounded-lg"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  Lưu
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- MODAL CHI TIẾT & FILE UPLOAD --- */}
      {selectedTask && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-[scaleIn_0.2s_ease-out]">
            {/* Modal Header */}
            <div className="p-6 border-b border-gray-100 flex justify-between items-start bg-gray-50">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span
                    className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                      selectedTask.priority === "high"
                        ? "bg-red-100 text-red-600"
                        : "bg-blue-100 text-blue-600"
                    }`}
                  >
                    {selectedTask.priority}
                  </span>
                  <span className="text-gray-400 text-xs">
                    ID: {selectedTask.id}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-gray-800 leading-snug">
                  {selectedTask.title}
                </h2>
              </div>
              <button
                onClick={() => setSelectedTask(null)}
                className="text-gray-400 hover:text-gray-600 p-1 hover:bg-gray-200 rounded-full transition-colors"
              >
                ✖
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto custom-scroll">
              {/* Description */}
              <div className="mb-6">
                <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide mb-2">
                  Mô tả
                </h3>
                <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 text-gray-600 text-sm min-h-[80px]">
                  {selectedTask.description ||
                    "Chưa có mô tả chi tiết cho công việc này."}
                </div>
              </div>

              {/* Files Section */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wide flex items-center gap-2">
                    📂 Tệp đính kèm ({selectedTask.files?.length || 0})
                  </h3>
                  {/* Input File Ẩn */}
                  <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    onChange={handleFileUpload}
                  />
                  <button
                    onClick={() => fileInputRef.current.click()}
                    className="text-indigo-600 text-sm font-medium hover:bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 border border-indigo-100"
                  >
                    + Thêm tập tin
                  </button>
                </div>

                {!selectedTask.files || selectedTask.files.length === 0 ? (
                  <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center text-gray-400 text-sm">
                    Chưa có tệp đính kèm nào.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedTask.files.map((file) => (
                      <div
                        key={file.id}
                        className="flex items-center p-3 border border-gray-200 rounded-xl hover:border-indigo-300 hover:shadow-sm transition-all bg-white group"
                      >
                        <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center text-xl mr-3 shrink-0">
                          {file.type.includes("image") ? "🖼️" : "📄"}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p
                            className="text-sm font-medium text-gray-800 truncate"
                            title={file.name}
                          >
                            {file.name}
                          </p>
                          <p className="text-xs text-gray-400">
                            {file.size} • {file.date}
                          </p>
                        </div>
                        <div className="flex gap-1">
                          <a
                            href={file.url}
                            download={file.name}
                            className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                            title="Tải xuống"
                          >
                            ⬇
                          </a>
                          <button
                            onClick={() => handleDeleteFile(file.id)}
                            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Xóa file"
                          >
                            🗑
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskBoard;
