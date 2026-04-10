import { createContext, useMemo, useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { useCallback } from "react";

const TaskContext = createContext();

function TaskProvider({ children }) {
  const [taskText, setTaskText] = useState("");
  const [tasks, setTasks] = useLocalStorage("tasks", []);
  const [filter, setFilter] = useState("all");
  const [theme, setTheme] = useState("dark");

  const handleAddTask = useCallback(() => {
    if (taskText.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
    };

    setTasks([newTask, ...tasks]);
    setTaskText("");
  }, [taskText, tasks, setTasks]);

  const handleToggleTask =useCallback(
     (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );

    setTasks(updatedTasks);
  },
    [tasks, setTasks]
  )

  const handleDeleteTask = useCallback((id) => {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
  }, [tasks, setTasks]);

  const filteredTasks =useMemo(() => {return tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  })}, [tasks, filter]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "dark" ? "light" : "dark"));
  }
  return (
    <TaskContext.Provider
      value={{
        taskText,
        setTaskText,
        tasks,
        setTasks,
        filter,
        setFilter,
        handleAddTask,
        handleToggleTask,
        handleDeleteTask,
        filteredTasks,
        theme, 
        toggleTheme
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export { TaskProvider, TaskContext };