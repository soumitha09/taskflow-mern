// File: frontend/src/components/FilterBar.jsx

function FilterBar({ filters, onChange }) {
  // Update only the field that changed, keep the others
  const handleChange = (field) => (e) => {
    onChange({ ...filters, [field]: e.target.value });
  };

  return (
    <div className="filter-bar">
      <input
        type="text"
        placeholder="Search tasks..."
        value={filters.search}
        onChange={handleChange("search")}
      />
      <select value={filters.status} onChange={handleChange("status")}>
        <option value="">All statuses</option>
        <option value="Pending">Pending</option>
        <option value="Completed">Completed</option>
      </select>
      <select value={filters.priority} onChange={handleChange("priority")}>
        <option value="">All priorities</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>
    </div>
  );
}

export default FilterBar;