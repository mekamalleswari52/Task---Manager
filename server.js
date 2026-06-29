const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(express.json());
app.use(cors());

// Serve frontend files
app.use(express.static(path.join(__dirname, "../frontend")));

let tasks = [];

// Home page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

// Add task
app.post("/tasks", (req, res) => {
    const task = {
        id: Date.now(),
        title: req.body.title
    };

    tasks.push(task);
    res.json(task);
});

// Get tasks
app.get("/tasks", (req, res) => {
    res.json(tasks);
});

// Delete task
app.delete("/tasks/:id", (req, res) => {
    tasks = tasks.filter(task => task.id != req.params.id);
    res.json({ message: "Task deleted" });
});

app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});