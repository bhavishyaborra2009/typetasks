import {
  addTask,
  advanceTask,
  filterByStatus,
  type Task,
  type TaskStatus,
} from "./model.js";

let tasks: Task[] = [];
let activeFilter: "all" | TaskStatus = "all";

const form = document.getElementById("task-form") as HTMLFormElement;
const titleInput = document.getElementById("title") as HTMLInputElement;
const taskList = document.getElementById("task-list") as HTMLUListElement;
const taskCount = document.getElementById("task-count") as HTMLSpanElement;
const filterButtons = document.querySelectorAll<HTMLButtonElement>(".filter");

function statusLabel(status: TaskStatus): string {
  if (status === "in-progress") return "In progress";
  if (status === "done") return "Done";
  return "To do";
}

function visibleTasks(): Task[] {
  return activeFilter === "all"
    ? tasks
    : filterByStatus(tasks, activeFilter);
}

function render(): void {
  const shownTasks = visibleTasks();
  taskCount.textContent = `${tasks.length} ${tasks.length === 1 ? "task" : "tasks"}`;
  taskList.replaceChildren();

  if (shownTasks.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "Nothing here — enjoy the breathing room.";
    taskList.append(empty);
    return;
  }

  for (const task of shownTasks) {
    const item = document.createElement("li");
    item.className = "task-item";

    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title;

    const badge = document.createElement("span");
    badge.className = `status ${task.status}`;
    badge.textContent = statusLabel(task.status);

    const advanceButton = document.createElement("button");
    advanceButton.type = "button";
    advanceButton.className = "advance-button";
    advanceButton.textContent = task.status === "done" ? "Completed" : "Advance";
    advanceButton.disabled = task.status === "done";
    advanceButton.addEventListener("click", () => {
      tasks = advanceTask(tasks, task.id);
      render();
    });

    item.append(title, badge, advanceButton);
    taskList.append(item);
  }
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const title = titleInput.value.trim();
  if (title.length === 0) return;

  tasks = addTask(tasks, title);
  titleInput.value = "";
  render();
});

for (const button of filterButtons) {
  button.addEventListener("click", () => {
    const status = button.dataset.status;
    if (status !== "all" && status !== "todo" && status !== "in-progress" && status !== "done") {
      return;
    }

    activeFilter = status;
    for (const filterButton of filterButtons) {
      filterButton.classList.toggle("active", filterButton === button);
    }
    render();
  });
}

render();
