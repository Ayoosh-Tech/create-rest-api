const express = require("express");
const router = express.Router();

//Store tasks in memory
let tasks = [
  {
    id: 1,
    title: "Learn Express"
  }
];

//GET all tasks
router.get("/", (req, res) => {
  res.status(200).json(tasks);
});

//GET one task by ID
router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const task = tasks.find(task => task.id === id);

  if (!task) {
    return res.status(404).json({
      message: "Task not found"
    });
  }

  res.status(200).json(task);
});

//POST create a new task
router.post("/", (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({
      message: "Title is required"
    });
  }

  const newTask = {
    id: tasks.length + 1,
    title
  };

  tasks.push(newTask);

  res.status(201).json(newTask);
});

//PUT update a task
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { title } = req.body;

  const task = tasks.find(task => task.id === id);
   
  if (!task) {
    return res.status(404).json({
      message: "Task not found"
    });
  }

  task.title = title;

  res.status(200).json(task);
});

//DELETE a task
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const taskIndex = tasks.findIndex(task => task.id === id);

  if (taskIndex === -1){ 
    return res.status(404).json({
      message: "Task not found"
    });
  }

  tasks.splice(taskIndex, 1);

  res.status(200).json({
    message: "Task deleted successfully"
  });
});

module.exports = router;


  