export type TaskStatus = "todo" | "in-progress" | "done";

export interface Task {
  id: number;
  title: string;
  status: TaskStatus;
}

export function addTask(tasks: Task[], title: string): Task[] {
  const uniqueId = tasks.reduce((highestId, task) => Math.max(highestId, task.id), 0) + 1;

  return [...tasks, { id: uniqueId, title, status: "todo" }];
}

export function completeTask(tasks: Task[], id: number): Task[] {
  return tasks.map(task =>
    task.id === id ? { ...task, status: "done" } : task
  );
}

export function filterByStatus(tasks: Task[], status: TaskStatus): Task[] {
  return tasks.filter(task => task.status === status);
}

export function advanceTask(tasks: Task[], id: number): Task[] {
  return tasks.map(task => {
    if (task.id !== id) {
      return task;
    }

    const status: TaskStatus =
      task.status === "todo"
        ? "in-progress"
        : task.status === "in-progress"
          ? "done"
          : "done";

    return { ...task, status };
  });
}
