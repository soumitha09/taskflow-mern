// File: frontend/src/components/TaskForm.jsx

import { useState } from "react";

function TaskForm({ onAdd }) {
  // One piece of state for each input box
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [deadline, setDeadline] = useState("");
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault(); // stops the browser from reloading the page
    setFormError("");

    // Quick check in the browser (the backend checks again, which is the real protection)
    if (!title.trim()) {
      setFormError("Title is required");
      return;
    }

    try {
      setSubmitting(true);
      await onAdd({
        title,
        description,
        priority,
        deadline: deadline || undefined, // leave it out if empty
      });
      // Clear the form after success
      setTitle("");
      setDescription("");
      setPriority("Medium");
      setDeadline("");
    } catch (error) {
      setFormError(error.message); // shows the backend's message, e.g. "Deadline cannot be in the past"
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>Add a task</h2>

      <input
        type="text"
        placeholder="Task title *"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        maxLength={100}
      />

      <textarea
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        maxLength={500}
      />

      <div className="form-row">
        <label>
          Priority
          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </label>

        <label>
          Deadline
          <input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          />
        </label>
      </div>

      {formError && <p className="error">{formError}</p>}

      <button type="submit" disabled={submitting}>
        {submitting ? "Adding..." : "Add Task"}
      </button>
    </form>
  );
}

export default TaskForm;