import React from "react";
import { useBoard } from "../contexts/DataContext";

const TaskCard = ({ task, colId }) => {
  const { deleteTask, onDragStart } = useBoard();

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case "high":
        return (
          <span className="px-2 py-0.5 bg-red-50 text-red-600 text-[11px] font-semibold rounded border border-red-100">
            Cao
          </span>
        );
      case "medium":
        return (
          <span className="px-2 py-0.5 bg-yellow-50 text-yellow-600 text-[11px] font-semibold rounded border border-yellow-100">
            TB
          </span>
        );
      case "low":
        return (
          <span className="px-2 py-0.5 bg-green-50 text-green-600 text-[11px] font-semibold rounded border border-green-100">
            Thấp
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, task, colId)}
      className="w-full bg-white p-3 rounded-lg shadow-sm border border-gray-200 group relative cursor-grab hover:border-blue-300 hover:shadow-md transition-all mb-2"
    >
      <div className="flex justify-between items-start mb-1">
        <h3 className="font-medium text-gray-800 text-sm leading-tight pr-5">
          {task.title}
        </h3>
        <button
          onClick={(e) => {
            e.stopPropagation();
            deleteTask(colId, task.id);
          }}
          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-500 transition-opacity"
        >
          <svg
            className="w-3.5 h-3.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      {task.description && (
        <p className="text-xs text-gray-500 mb-2 line-clamp-2">
          {task.description}
        </p>
      )}

      <div className="flex items-center gap-2 mt-1">
        {getPriorityBadge(task.priority)}
      </div>
    </div>
  );
};

export default TaskCard;
