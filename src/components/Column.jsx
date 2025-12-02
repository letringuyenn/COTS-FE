import React, { useState } from "react";
import TaskCard from "./TaskCard";
import { useBoard } from "../contexts/DataContext";

const Column = ({ column, onAddClick }) => {
  const { deleteColumn, onDrop } = useBoard();
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={(e) => {
        setIsDragOver(false);
        onDrop(e, column.id);
      }}
      className={`
        shrink-0 w-[272px] flex flex-col max-h-full rounded-xl bg-[#F1F2F4] shadow-sm
        transition-colors duration-200 border border-transparent
        ${isDragOver ? "ring-2 ring-blue-500 bg-blue-50" : ""}
      `}
      style={{ maxHeight: "calc(100vh - 100px)" }}
    >
      {/* Header */}
      <div className="p-3 pl-4 pr-2 flex justify-between items-center cursor-pointer handle">
        <h2 className="font-semibold text-[#172b4d] text-sm">{column.title}</h2>
        <div className="flex items-center gap-1">
          <span className="bg-gray-300/50 text-xs px-2 py-0.5 rounded-full text-gray-700 font-semibold">
            {column.tasks.length}
          </span>
          <button
            onClick={() => deleteColumn(column.id)}
            className="p-1 text-gray-400 hover:text-red-500 hover:bg-gray-200 rounded"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              🗑️
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Task List (Dọc) */}
      <div className="flex-1 overflow-y-auto px-2 mx-1 mb-1 column-scroll min-h-[50px]">
        {column.tasks.map((task) => (
          <TaskCard key={task.id} task={task} colId={column.id} />
        ))}
        {column.tasks.length === 0 && (
          <div className="h-16 border-2 border-dashed border-gray-300/50 rounded-lg flex items-center justify-center text-gray-400 text-sm">
            Thả thẻ vào đây
          </div>
        )}
      </div>

      {/* Footer Add */}
      <div className="p-2 pt-0">
        <button
          onClick={() => onAddClick(column.id)}
          className="flex items-center gap-1.5 text-gray-600 hover:bg-gray-200 w-full p-2 rounded-lg transition-colors text-sm font-medium text-left"
        >
          <span className="text-lg leading-none">+</span> Thêm thẻ
        </button>
      </div>
    </div>
  );
};

export default Column;
