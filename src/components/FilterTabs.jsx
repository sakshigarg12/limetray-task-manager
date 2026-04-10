import  useTasks  from "../hooks/useTasks";

function FilterTabs() {
  const { filter, setFilter } = useTasks();

  return (
    <div className="flex gap-3 mb-6 ">
      <button
        onClick={() => setFilter("all")}
        className={`px-4 py-2 rounded-lg text-white cursor-pointer transition ${
          filter === "all" ? "bg-blue-600" : "bg-slate-800"
        }`}
      >
        All
      </button>

      <button
        onClick={() => setFilter("completed")}
        className={`px-4 py-2 rounded-lg text-white cursor-pointer transition ${
          filter === "completed" ? "bg-blue-600" : "bg-slate-800"
        }`}
      >
        Completed
      </button>

      <button
        onClick={() => setFilter("pending")}
        className={`px-4 py-2 rounded-lg text-white cursor-pointer transition ${
          filter === "pending" ? "bg-blue-600" : "bg-slate-800"
        }`}
      >
        Pending
      </button>
    </div>
  );
}

export default FilterTabs;