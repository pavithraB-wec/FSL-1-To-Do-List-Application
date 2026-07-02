const express = require("express");
const path = require("path");
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let tasks = [];
let nextId = 1;

function findTask(id) {
  return tasks.find((task) => task.id === Number(id));
}

app.get("/api/tasks", (req, res) => {
  res.json({ ok: true, tasks });
});

app.post("/api/tasks", (req, res) => {
  const { title, description, priority, dueDate, important } = req.body;
  if (!title || typeof title !== "string" || title.trim().length < 2) {
    return res.status(400).json({ ok: false, error: "Task title is required." });
  }

  const newTask = {
    id: nextId++,
    title: title.trim(),
    description: typeof description === "string" ? description.trim() : "",
    priority: ["Low", "Medium", "High"].includes(priority) ? priority : "Medium",
    dueDate: typeof dueDate === "string" ? dueDate : "",
    important: Boolean(important),
    createdAt: new Date().toISOString(),
  };

  tasks.unshift(newTask);
  res.status(201).json({ ok: true, task: newTask });
});

app.put("/api/tasks/:id", (req, res) => {
  const task = findTask(req.params.id);
  if (!task) return res.status(404).json({ ok: false, error: "Task not found." });

  const { title, description, priority, dueDate, important } = req.body;
  if (!title || typeof title !== "string" || title.trim().length < 2) {
    return res.status(400).json({ ok: false, error: "Task title is required." });
  }

  task.title = title.trim();
  task.description = typeof description === "string" ? description.trim() : "";
  task.priority = ["Low", "Medium", "High"].includes(priority) ? priority : "Medium";
  task.dueDate = typeof dueDate === "string" ? dueDate : "";
  task.important = Boolean(important);
  res.json({ ok: true, task });
});

app.delete("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) return res.status(404).json({ ok: false, error: "Task not found." });

  tasks.splice(index, 1);
  res.json({ ok: true });
});

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(port, () => {
  console.log(`To-Do app listening at http://localhost:${port}`);
});
