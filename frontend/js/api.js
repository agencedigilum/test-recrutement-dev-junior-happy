const API_URL = "http://localhost:8000/tasks";

/**
 * The above functions utilize asynchronous requests to interact with an API for tasks, including
 * getting, creating, deleting, and updating tasks.
 */
async function request(url, options = {}) {
  try {
    const res = await fetch(url, options);
    return await res.json();
  } catch (error) {
    throw new Error("API unreachable");
  }
}

export const getTasks = () => request(API_URL);

export const createTask = (title) =>
  request(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });

export const deleteTask = (id) =>
  request(`${API_URL}?id=${id}`, {
    method: "DELETE",
  });

export const updateTask = (id, data) =>
  request(`${API_URL}?id=${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
