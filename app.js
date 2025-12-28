const { v4: uuidv4 } = require("uuid");
const tasks = require("./tasks");
const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Task Manager API");
});

app.post("/tasks", (req, res) => {
  const body = req.body;

  const task = {
    id: uuidv4(),
    title: body.title
  };

  tasks.push(task);
  res.json(task);
});

app.get("/tasks", (req, res) => {
  res.json(tasks);
});

app.get("/tasks/:id", (req, res) => {
  const id = req.params.id;

  const task = tasks.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  res.json(task);
});

app.delete("/tasks/:id", (req, res) => {
  const id = req.params.id;

  const index = tasks.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Task not found" });
  }

  tasks.splice(index, 1);
  res.json({ message: "Task deleted" });
});

app.put("/tasks/:id", (req, res) => {
  const id = req.params.id;
  const { title } = req.body;

  const task = tasks.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }

  task.title = title;
  res.json(task);
});

module.exports = app;