import useTasks from "../hooks/useTasks";

function ThemeToggle() {
  const { theme, toggleTheme } = useTasks();

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full bg-slate-700 text-white hover:bg-slate-600 transition duration-300"
    >
      {theme === "dark" ? "☀️" : "🌙"}
    </button>
  );
}

export default ThemeToggle;
