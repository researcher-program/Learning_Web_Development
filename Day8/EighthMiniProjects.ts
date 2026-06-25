/*
MINI PROJECT — Type-Safe TODO Item
*/

interface Task {
  title: string;
  completed: boolean;
}

let tasks: Task[] = [];

function addTask(title: string) {
  let task: Task = { title, completed: false };
  tasks.push(task);
}

addTask("Learn TypeScript");
console.log(tasks);