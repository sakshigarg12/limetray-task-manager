import AddTaskForm from "./components/AddTaskForm";
import FilterTabs from "./components/FilterTabs";
import TaskList from "./components/TaskList";
import ThemeToggle from "./components/ThemeToggle";
import useTasks from "./hooks/useTasks";

function App() {
  const { theme } = useTasks();
  return (
    <div
      className={`min-h-screen px-4 py-8 ${
        theme === "dark" ? "bg-slate-900 text-white" : "bg-gray-100 text-black"
      }`}
    >
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">Task Manager</h1>
        <div className="flex justify-end mb-4">
          <ThemeToggle />
        </div>
        <AddTaskForm />
        <FilterTabs />
        <TaskList />
      </div>
    </div>
  );
}

export default App;
