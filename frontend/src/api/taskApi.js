// File: frontend/src/api/taskApi.js

const API_URL = "http://localhost:5000/api/tasks";

// Reads the server's reply. If the server sent an error, throw it so the screen can show it.
async function handleResponse(response) {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }
  return data;
}

// params example: { status: "Pending", search: "report" } (we use this in Step 14)
export async function fetchTasks(params = {}) {
  const query = new URLSearchParams(params).toString();
  const response = await fetch(query ? `${API_URL}?${query}` : API_URL);
  return handleResponse(response);
}

export async function createTask(task) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task),
  });
  return handleResponse(response);
}

// We use these two in Step 13
export async function updateTask(id, changes) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(changes),
  });
  return handleResponse(response);
}

export async function deleteTask(id) {
  const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  return handleResponse(response);
}