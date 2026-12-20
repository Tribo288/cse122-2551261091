const form = document.getElementById("form-cong-viec");
const input = document.getElementById("nhap-cong-viec");
const list = document.getElementById("danh-sach-cong-viec");
const counter = document.getElementById("thong-ke");

let tasks = [];
let nextId = 1;

function updateCounter() {
  const remaining = tasks.filter((task) => !task.done).length;
  counter.textContent = `Còn ${remaining} việc chưa hoàn thành`;
}

function renderTasks() {
  list.replaceChildren();

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.dataset.id = String(task.id);
    item.className = task.done ? "done" : "";

    const checkbox = document.createElement("span");
    checkbox.className = "o-kiem";
    checkbox.setAttribute("aria-hidden", "true");

    const name = document.createElement("span");
    name.className = "ten-viec";
    name.textContent = task.name;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "nut-xoa";
    deleteButton.dataset.action = "delete";
    deleteButton.textContent = "Xoá";

    item.append(checkbox, name, deleteButton);
    list.appendChild(item);
  });

  updateCounter();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = input.value.trim();

  if (!name) {
    input.focus();
    return;
  }

  tasks.push({ id: nextId, name, done: false });
  nextId += 1;
  input.value = "";
  renderTasks();
  input.focus();
});

list.addEventListener("click", (event) => {
  const item = event.target.closest("li");
  if (!item) return;

  const id = Number(item.dataset.id);

  if (event.target.closest("[data-action='delete']")) {
    tasks = tasks.filter((task) => task.id !== id);
  } else {
    const task = tasks.find((entry) => entry.id === id);
    if (task) task.done = !task.done;
  }

  renderTasks();
});
