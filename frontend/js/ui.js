/**
 * The `renderTasks` function takes an array of tasks, updates the HTML list element with the tasks,
 * and handles cases where there are no tasks to display.
 * @param tasks - The `tasks` parameter is an array of task objects. Each task object contains
 * properties like `id`, `title`, and `status` indicating whether the task is done or not. The
 * `renderTasks` function takes this array of tasks and renders them on the webpage dynamically. If
 * there are no
 * @returns The `renderTasks` function returns either a message indicating that there are no tasks if
 * the `tasks` array is empty, or it dynamically renders a list of tasks with checkboxes, task titles,
 * and delete buttons based on the `tasks` array provided as input.
 */
export function renderTasks(tasks) {
  const list = document.getElementById("list");

  list.innerHTML = "";

  if (!tasks.length) {
    list.innerHTML = `
      <li class="list-group-item text-center text-muted">
        Aucune tâche
      </li>
    `;
    return;
  }

  tasks.forEach((task) => {
    const isDone = task.status;

    const li = document.createElement("li");
    li.className =
      "list-group-item d-flex justify-content-between align-items-center";

    li.innerHTML = `
      <div class="d-flex align-items-center gap-2">

        <input type="checkbox"
          class="toggle"
          data-id="${task.id}"
          ${isDone ? "checked" : ""}
        >

        <span class="${isDone ? "text-decoration-line-through text-muted" : ""}">
          ${task.title}
        </span>

      </div>

      <button class="btn btn-sm btn-danger delete" data-id="${task.id}">
        <i class="fa fa-trash"></i>
      </button>
    `;

    list.appendChild(li);
  });
}