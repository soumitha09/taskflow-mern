// File: frontend/src/components/TaskItem.jsx

import { useState } from "react";

// Formats a date from the database for an <input type="date"> (needs YYYY-MM-DD)
const toInputDate = (isoString) => (isoString ? isoString.slice(0, 10) : "");

function TaskItem({ task, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || "");
  const [priority, setPriority] = useState(task.priority);
  const [deadline, setDeadline] = useState(toInputDate(task.deadline));
  const [itemError, setItemError] = useState("");

  const isCompleted = task.status === "Completed";

  // Switch between Pending and Completed
  const handleToggleStatus = async () => {
    try {
      setItemError("");
      await onUpdate(task._id, { status: isCompleted ? "Pending" : "Completed" });
    } catch (error) {
      setItemError(error.message);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    try {
      setItemError("");
      await onDelete(task._id);
    } catch (error) {
      setItemError(error.message);
    }
  };

  const handleSave = async () => {
    if (!title.trim()) {
      setItemError("Title is required");
      return;
    }
    try {
      setItemError("");
      await onUpdate(task._id, {
        title,
        description,
        priority,
        // An empty string tells the backend to clear the deadline
        deadline: deadline || null,
      });
      setIsEditing(false);
    } catch (error) {
      setItemError(error.message);
    }
  };

  // Throw away unsaved changes and go back to normal view
  const handleCancel = () => {
    setTitle(task.title);
    setDescription(task.description || "");
    setPriority(task.priority);
    setDeadline(toInputDate(task.deadline));
    setItemError("");
    setIsEditing(false);
  };

  // ---------- Edit mode ----------
  if (isEditing) {
    return (
      <li className="task-item editing">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={100}
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={500}
        />
        <div className="form-row">
          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
          <input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          />
        </div>
        {itemError && <p className="error">{itemError}</p>}
        <div className="actions">
          <button onClick={handleSave}>Save</button>
          <button className="secondary" onClick={handleCancel}>Cancel</button>
        </div>
      </li>
    );
  }

  // ---------- Normal view ----------
  return (
    <li className={`task-item ${isCompleted ? "completed" : ""}`}>
      <div>
        <strong className="task-title">{task.title}</strong>
        {task.description && <p>{task.description}</p>}
        <small>
          <span className={`badge ${task.priority.toLowerCase()}`}>{task.priority}</span>{" "}
          | Status: {task.status}
          {task.deadline && ` | Due: ${new Date(task.deadline).toLocaleDateString()}`}
        </small>
      </div>
      {itemError && <p className="error">{itemError}</p>}
      <div className="actions">
        <button onClick={handleToggleStatus}>
          {isCompleted ? "Reopen" : "Complete"}
        </button>
        <button className="secondary" onClick={() => setIsEditing(true)}>Edit</button>
        <button className="danger" onClick={handleDelete}>Delete</button>
      </div>
    </li>
  );
}

export default TaskItem;