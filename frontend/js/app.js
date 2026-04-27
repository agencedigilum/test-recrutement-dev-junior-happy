import { loadTasks } from "./tasks.js";
import { setupEvents } from "./events.js";

/**
 * The `init` function asynchronously loads tasks and sets up events when called.
 */
async function init() {
  await loadTasks();
  setupEvents();
}

document.addEventListener("DOMContentLoaded", init);