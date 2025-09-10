const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory storage for tasks
let tasks = [];
let nextId = 1;

// Task Model Example:
// {
//   id: 1,
//   title: 'Sample Task',
//   description: 'Details about the task',
//   status: 'To Do'
// }

// Create a new task
app.post('/tasks', (req, res) => {
  const { title, description, status } = req.body;
  if (!title || !status) {
    return res.status(400).json({ error: 'Title and status are required.' });
  }
  const task = {
    id: nextId++,
    title,
    description: description || '',
    status
  };
  tasks.push(task);
  res.status(201).json(task);
});

// Get all tasks
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// Get a single task by ID
app.get('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found.' });
  }
  res.json(task);
});

// Update a task
app.put('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { title, description, status } = req.body;
  const task = tasks.find(t => t.id === id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found.' });
  }
  if (!title || !status) {
    return res.status(400).json({ error: 'Title and status are required.' });
  }
  task.title = title;
  task.description = description || '';
  task.status = status;
  res.json(task);
});

// Delete a task
app.delete('/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = tasks.findIndex(t => t.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Task not found.' });
  }
  tasks.splice(index, 1);
  res.status(204).send();
});

// Error handling for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found.' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
