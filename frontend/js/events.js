import { addTask, removeTask, toggleTask, loadTasks } from "./tasks.js";
import { validateTitle } from "./validators.js";
import { getTasks } from "./api.js";

export function setupEvents() {

  const list = document.getElementById("list");


/* This code snippet is adding a click event listener to the element with the id "addBtn". When the
"addBtn" element is clicked, the following actions are performed asynchronously: */
  document.getElementById("addBtn").addEventListener("click", async () => {
    const input = document.getElementById("taskInput");
    const error = document.getElementById("errorMsg");

    const value = input.value.trim();

    const res = await getTasks();
    const tasks = res?.data ?? [];

    const errorMsg = validateTitle(value, tasks);

    if (errorMsg) {
      error.textContent = errorMsg;
      return;
    }

    error.textContent = "";
    await addTask(value);

    input.value = "";
  });


/* This code snippet is adding a click event listener to the `list` element. When a click event occurs
within the `list`, it checks if the target element of the click event has a class of `delete` or
`toggle`. */
list.addEventListener("click", async (e) => {
  const btn = e.target.closest(".delete");
  const toggle = e.target.closest(".toggle");

  if (btn) {
    const id = btn.dataset.id;
    await removeTask(id);
  }

  if (toggle) {
    const id = toggle.dataset.id;
    await toggleTask(id, toggle.checked);
  }
});
}