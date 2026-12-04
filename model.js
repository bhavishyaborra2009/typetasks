export function addTask(tasks, title) {
    const uniqueId = tasks.reduce((highestId, task) => Math.max(highestId, task.id), 0) + 1;
    return [...tasks, { id: uniqueId, title, status: "todo" }];
}
export function completeTask(tasks, id) {
    return tasks.map(task => task.id === id ? { ...task, status: "done" } : task);
}
export function filterByStatus(tasks, status) {
    return tasks.filter(task => task.status === status);
}
export function advanceTask(tasks, id) {
    return tasks.map(task => {
        if (task.id !== id) {
            return task;
        }
        const status = task.status === "todo"
            ? "in-progress"
            : task.status === "in-progress"
                ? "done"
                : "done";
        return { ...task, status };
    });
}
//# sourceMappingURL=model.js.map