import React from "react";
import useTasks from "../hooks/useTasks";

const TaskItem = React.memo(
  function TaskItem({ task }) {
  const { filter,theme, handleToggleTask, handleDeleteTask } = useTasks();

  return (
    <div
      className={`flex justify-between items-center px-4 py-3 rounded-lg ${
        theme === "dark" ? "bg-slate-800 text-white" : "bg-white text-black"
      }`}
    >
      <div className="flex items-center gap-3 justify-between px-4 py-3 rounded-lg bg-slate-800 transition-all duration-300 ease-in-out hover:scale-[1.02]">
        <input
          type="checkbox"
          checked={filter === "completed" ? true : filter === "pending" ? false : task.completed}
          onChange={() => handleToggleTask(task.id)}
        />
        <p className={`transition-all duration-300 text-white ${filter === "completed" ? " text-slate-400" : filter === "pending" ? "" : task.completed ? " text-slate-400" : ""}`}>
          {task.text}
        </p>
      </div>

      <button
        onClick={() => handleDeleteTask(task.id)}
        className="text-red-400"
      >
        Delete
      </button>
    </div>
  );
}

)
export default TaskItem;
