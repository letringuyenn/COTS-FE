import React, { createContext, useContext, useState, useEffect } from "react";

const DataContext = createContext();
export const useData = () => useContext(DataContext);

// Dữ liệu mẫu ban đầu (Có thêm trường 'files')
const INITIAL_TASKS = [
  {
    id: "t1",
    title: "Phân tích yêu cầu",
    status: "done",
    priority: "high",
    assignee: "Alex",
    date: "2023-11-20",
    description: "Phân tích kỹ các yêu cầu từ phía khách hàng về performance.",
    files: [
      {
        id: "f1",
        name: "Requirement_v1.pdf",
        size: "2.5 MB",
        type: "pdf",
        date: "2023-11-20",
        url: "#",
      },
    ],
  },
  {
    id: "t2",
    title: "Thiết kế Database",
    status: "done",
    priority: "high",
    assignee: "Jen",
    date: "2023-11-21",
    description: "Vẽ ERD và chốt schema.",
    files: [],
  },
  {
    id: "t3",
    title: "Dựng khung React",
    status: "doing",
    priority: "medium",
    assignee: "Alex",
    date: "2023-11-25",
    description: "Setup Vite, Tailwind và Context API.",
    files: [
      {
        id: "f2",
        name: "Architecture_Diagram.png",
        size: "1.2 MB",
        type: "image",
        date: "2023-11-25",
        url: "#",
      },
    ],
  },
  {
    id: "t4",
    title: "Viết API Login",
    status: "todo",
    priority: "high",
    assignee: "Dave",
    date: "2023-11-26",
    description: "",
    files: [],
  },
  {
    id: "t5",
    title: "Design UI Dashboard",
    status: "doing",
    priority: "medium",
    assignee: "Jen",
    date: "2023-11-25",
    description: "",
    files: [],
  },
  {
    id: "t6",
    title: "Fix bug CSS",
    status: "todo",
    priority: "low",
    assignee: "Dave",
    date: "2023-11-27",
    description: "",
    files: [],
  },
];

export const DataProvider = ({ children }) => {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [stats, setStats] = useState({
    total: 0,
    todo: 0,
    doing: 0,
    done: 0,
    completionRate: 0,
    monthlyPerformance: [],
  });

  // Tự động tính toán hiệu suất
  useEffect(() => {
    const total = tasks.length;
    const todo = tasks.filter((t) => t.status === "todo").length;
    const doing = tasks.filter((t) => t.status === "doing").length;
    const done = tasks.filter((t) => t.status === "done").length;
    const completionRate = total === 0 ? 0 : Math.round((done / total) * 100);

    const monthlyPerformance = [
      { month: "T8", value: 45 },
      { month: "T9", value: 60 },
      { month: "T10", value: 75 },
      { month: "T11", value: completionRate },
    ];

    setStats({ total, todo, doing, done, completionRate, monthlyPerformance });
  }, [tasks]);

  const updateTaskStatus = (taskId, newStatus) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
    );
  };

  const addTask = (task) => {
    setTasks((prev) => [
      ...prev,
      { ...task, id: `t-${Date.now()}`, files: [] },
    ]);
  };

  const deleteTask = (taskId) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
  };

  // --- MỚI: Hàm thêm file vào task ---
  const addFileToTask = (taskId, fileObj) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === taskId) {
          // Ensure files array exists
          const currentFiles = t.files || [];
          return { ...t, files: [...currentFiles, fileObj] };
        }
        return t;
      })
    );
  };

  // --- MỚI: Hàm xóa file khỏi task ---
  const removeFileFromTask = (taskId, fileId) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === taskId) {
          const currentFiles = t.files || [];
          return { ...t, files: currentFiles.filter((f) => f.id !== fileId) };
        }
        return t;
      })
    );
  };

  return (
    <DataContext.Provider
      value={{
        tasks,
        stats,
        updateTaskStatus,
        addTask,
        deleteTask,
        addFileToTask,
        removeFileFromTask,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};
