const form = document.getElementById("task-form");
const titleInput = document.getElementById("title");
const descriptionInput = document.getElementById("description");
const priorityInput = document.getElementById("priority");
const dueDateInput = document.getElementById("dueDate");
const importantInput = document.getElementById("important");
const cancelButton = document.getElementById("cancel-button");
const tasksList = document.getElementById("tasks-list");
const taskCount = document.getElementById("task-count");

let editingTaskId = null;

async function fetchTasks() {
  const response = await fetch("/api/tasks");
  const data = await response.json();
  if (!data.ok) return console.error("Failed to load tasks.");
  renderTasks(data.tasks);
}

function renderTasks(tasks) {
  taskCount.textContent = `${tasks.length} task${tasks.length === 1 ? "" : "s"}`;
  tasksList.innerHTML = "";

  if (tasks.length === 0) {
    tasksList.innerHTML = '<p class="empty-state">No tasks yet. Add one to get started.</p>';
    return;
  }

  tasks.forEach((task) => {
    const card = document.createElement("article");
    card.className = "task-card";

    const title = document.createElement("h3");
    title.textContent = task.title;

    const description = document.createElement("p");
    description.textContent = task.description || "No description provided.";

    const meta = document.createElement("div");
    meta.className = "task-meta";
    meta.innerHTML = `
      <span class="task-chip">Priority: ${task.priority}</span>
      <span>Due: ${task.dueDate || "No due date"}</span>
      <span>${task.important ? "Important" : "Normal"}</span>
    `;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "edit";
    editButton.textContent = "Edit";
    editButton.onclick = () => loadTaskForEdit(task);

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete";
    deleteButton.textContent = "Delete";
    deleteButton.onclick = () => deleteTask(task.id);

    actions.append(editButton, deleteButton);
    card.append(title, description, meta, actions);
    tasksList.appendChild(card);
  });
}

function resetForm() {
  editingTaskId = null;
  form.reset();
  titleInput.focus();
}

function loadTaskForEdit(task) {
  editingTaskId = task.id;
  titleInput.value = task.title;
  descriptionInput.value = task.description;
  priorityInput.value = task.priority;
  dueDateInput.value = task.dueDate;
  importantInput.checked = task.important;
}

async function saveTask(event) {
  event.preventDefault();

  const taskData = {
    title: titleInput.value,
    description: descriptionInput.value,
    priority: priorityInput.value,
    dueDate: dueDateInput.value,
    important: importantInput.checked,
  };

  const url = editingTaskId ? `/api/tasks/${editingTaskId}` : "/api/tasks";
  const method = editingTaskId ? "PUT" : "POST";

  const response = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(taskData),
  });

  const result = await response.json();
  if (!result.ok) {
    alert(result.error || "Unable to save task.");
    return;
  }

  resetForm();
  fetchTasks();
}

async function deleteTask(id) {
  if (!confirm("Delete this task?")) return;
  const response = await fetch(`/api/tasks/${id}`, { method: "DELETE" });
  const result = await response.json();
  if (!result.ok) {
    alert(result.error || "Unable to delete task.");
    return;
  }
  fetchTasks();
}

cancelButton.addEventListener("click", resetForm);
form.addEventListener("submit", saveTask);
fetchTasks();
