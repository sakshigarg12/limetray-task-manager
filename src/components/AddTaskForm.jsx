import { useState } from "react";
import useTasks from "../hooks/useTasks";

function AddTaskForm() {
  const [error, setError] = useState("");
  const { theme, taskText, setTaskText, handleAddTask } = useTasks();

  const onSubmit = () => {
    if (taskText.trim() === "") {
      setError("Task cannot be empty");
      return;
    }

    handleAddTask();
    setError("");
  };

  return (
    <div className="mb-6">
      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Enter a task..."
          value={taskText}
          onChange={(e) => {
            setTaskText(e.target.value);
            if (e.target.value.trim()) setError("");
          }}
          className={`flex-1 px-4 py-3 rounded-lg border outline-none ${
            theme === "dark"
              ? "bg-slate-800 text-white border-slate-700"
              : "bg-white text-black border-gray-300"
          }`}
        />

        <button
          onClick={onSubmit}
          className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg text-white cursor-pointer transition"
        >
          Add
        </button>
      </div>

      {error && <p className="text-red-400 mt-2">{error}</p>}
    </div>
  );
}

export default AddTaskForm;
