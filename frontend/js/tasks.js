import {
  getTasks,
  createTask,
  deleteTask,
  updateTask,
} from "./api.js";

import { renderTasks } from "./ui.js";


/**
 * The function `loadTasks` fetches tasks data, checks for validity, and renders the tasks on a webpage
 * or displays an error message if there is an issue.
 * @returns The `loadTasks` function is returning either an error message indicating "Données
 * invalides" if the tasks data is not an array, or an error message indicating "Serveur indisponible"
 * if there is an error while fetching tasks from the server. If the tasks data is an array, the
 * function will render the tasks on the webpage.
 */
export async function loadTasks() {
  const list = document.getElementById("list");

  try {
    const res = await getTasks();

    const tasks = res?.data;

    if (!Array.isArray(tasks)) {
      list.innerHTML = errorHTML("Données invalides");
      return;
    }

    renderTasks(tasks);

  } catch (error) {
    console.error(error);
    list.innerHTML = errorHTML("Serveur indisponible");
  }
}


/**
 * These functions handle adding, removing, and toggling tasks in a task management system
 * asynchronously.
 * @param title - The `title` parameter is a string that represents the title of a task to be added.
 */
export async function addTask(title) {
  await createTask(title);
  await loadTasks();
}


export async function removeTask(id) {
  await deleteTask(id);
  await loadTasks();
}


export async function toggleTask(id, status) {
  await updateTask(id, { status });
  await loadTasks();
}


/**
 * The function `errorHTML` returns an HTML list item with a specified error message in red text
 * centered within it.
 * @param message - The `message` parameter is a string that represents the error message that will be
 * displayed in the HTML list item element.
 * @returns The function `errorHTML` is returning an HTML list item (`<li>`) with the class
 * `list-group-item text-center text-danger` and the message passed as an argument displayed inside the
 * list item.
 */
function errorHTML(message) {
  return `
    <li class="list-group-item text-center text-danger">
      ${message}
    </li>
  `;
}