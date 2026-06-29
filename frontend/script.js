const API = "http://localhost:5000";

async function addTask() {
  const input = document.getElementById("task");

  await fetch(API + "/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: input.value })
  });

  input.value = "";
  loadTasks();
}

async function loadTasks() {
  const res = await fetch(API + "/tasks");
  const data = await res.json();

  const list = document.getElementById("list");
  list.innerHTML = "";

  data.forEach(task => {
    list.innerHTML += `
      <li>
        ${task.title}
        <button onclick="deleteTask(${task.id})">Delete</button>
      </li>`;
  });
}

async function deleteTask(id) {
  await fetch(API + "/tasks/" + id, { method: "DELETE" });
  loadTasks();
}

loadTasks();