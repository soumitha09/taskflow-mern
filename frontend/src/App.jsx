// File: frontend/src/App.jsx

import { useState, useEffect } from "react";
import "./App.css";
import { fetchTasks, createTask, updateTask, deleteTask } from "./api/taskApi";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FilterBar from "./components/FilterBar";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({ search: "", status: "", priority: "" });

  // Runs on first load AND whenever the filters change
  useEffect(() => {
    let ignore = false; // becomes true if this request is outdated

    const timer = setTimeout(async () => {
      try {
        // Send only the filters that have a value
        const params = {};
        if (filters.search.trim()) params.search = filters.search.trim();
        if (filters.status) params.status = filters.status;
        if (filters.priority) params.priority = filters.priority;

        const data = await fetchTasks(params);
        if (!ignore) {
          setTasks(data);
          setError("");
        }
      } catch (err) {
        if (!ignore) setError("Could not load tasks. Is the backend running?");
      } finally {
        if (!ignore) setLoading(false);
      }
    }, 400); // wait 400 ms after the last change

    // Cleanup: cancel the timer and ignore the old request
    return () => {
      ignore = true;
      clearTimeout(timer);
    };
  }, [filters]);

  const handleAdd = async (taskData) => {
    await createTask(taskData);
    // Reload through the same filters so the list stays correct
    setFilters((current) => ({ ...current }));
  };

  const handleUpdate = async (id, changes) => {
    await updateTask(id, changes);
    setFilters((current) => ({ ...current }));
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    setFilters((current) => ({ ...current }));
  };

  const hasFilters = Object.values(filters).some((v) => v !== "");

  return (
    <div className="container">
      <h1>TaskFlow</h1>
      <TaskForm onAdd={handleAdd} />
      <FilterBar filters={filters} onChange={setFilters} />
      {error && <p className="error" role="alert">{error}</p>}
      {loading ? (
        <p>Loading...</p>
      ) : tasks.length === 0 && hasFilters ? (
        <p className="empty">No tasks match your search or filters.</p>
      ) : (
        <TaskList tasks={tasks} onUpdate={handleUpdate} onDelete={handleDelete} />
      )}
    </div>
  );
}

export default App;