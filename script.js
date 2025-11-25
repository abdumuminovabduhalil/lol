let parent = document.getElementById("tasks");
let add = document.getElementById("add");
let input = document.querySelector("input");

let tasks = [
  { taskName: "Task 1", isDone: false },
  { taskName: "Task 2", isDone: false },
  { taskName: "Task 3", isDone: false },
];

function renderTask(task) {
  let li = document.createElement("li");

  let deleteBtn = document.createElement("button");
  let editBtn = document.createElement("button");

  deleteBtn.textContent = "Delete";
  editBtn.textContent = "Edit";

  li.innerHTML = `<span>${task.taskName}</span>`;
  li.appendChild(deleteBtn);
  li.appendChild(editBtn);

  parent.appendChild(li);

  deleteBtn.addEventListener("click", () => {
    parent.removeChild(li);
  });

  editBtn.addEventListener("click", () => {
    let newName = prompt("Edit task:", task.taskName);
    if (newName) {
      task.taskName = newName;
      li.querySelector("span").textContent = newName;
    }
  });
}

function renderData() {
  tasks.forEach(renderTask);
}

renderData();

add.addEventListener("click", () => {
  let text = input.value.trim();
  if (!text) return;

  let newTask = { taskName: text, isDone: false };
  tasks.push(newTask);

  renderTask(newTask);

  input.value = "";
});
