import React, { useState } from "react";

const Modal = ({ isOpen, onClose, onSubmit, type, title }) => {
  // State cho Task
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDesc, setTaskDesc] = useState("");
  const [priority, setPriority] = useState("medium");

  // State cho Column
  const [colName, setColName] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (type === "column") {
      if (colName.trim()) onSubmit(colName);
    } else {
      if (taskTitle.trim()) {
        onSubmit({ title: taskTitle, description: taskDesc, priority });
      }
    }
    // Reset form
    setColName("");
    setTaskTitle("");
    setTaskDesc("");
    setPriority("medium");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-gray-900/40 flex justify-center items-center z-50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl animate-[fadeIn_0.2s_ease-out]">
        <h3 className="text-xl font-bold mb-5 text-gray-800 border-b pb-2">
          {title}
        </h3>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {type === "column" ? (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tên cột
              </label>
              <input
                autoFocus
                type="text"
                className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                placeholder="Nhập tên cột..."
                value={colName}
                onChange={(e) => setColName(e.target.value)}
              />
            </div>
          ) : (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tiêu đề
                </label>
                <input
                  autoFocus
                  type="text"
                  className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="Ví dụ: Thiết kế Database..."
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mô tả
                </label>
                <textarea
                  className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  rows="3"
                  placeholder="Chi tiết công việc..."
                  value={taskDesc}
                  onChange={(e) => setTaskDesc(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mức độ ưu tiên
                </label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                >
                  <option value="low">Thấp (Xanh)</option>
                  <option value="medium">Trung bình (Vàng)</option>
                  <option value="high">Cao (Đỏ)</option>
                </select>
              </div>
            </>
          )}

          <div className="flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium transition-colors"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-md transition-colors"
            >
              Thêm mới
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Modal;
