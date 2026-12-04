import { addTask, advanceTask, filterByStatus, } from "./model.js";
let tasks = [];
let activeFilter = "all";
const form = document.getElementById("task-form");
const titleInput = document.getElementById("title");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const filterButtons = document.querySelectorAll(".filter");
function statusLabel(status) {
    if (status === "in-progress")
        return "In progress";
    if (status === "done")
        return "Done";
    return "To do";
}
function visibleTasks() {
    return activeFilter === "all"
        ? tasks
        : filterByStatus(tasks, activeFilter);
}
function render() {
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
    if (title.length === 0)
        return;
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
//# sourceMappingURL=app.js.map