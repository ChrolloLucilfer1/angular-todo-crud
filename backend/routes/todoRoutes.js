const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');

// GET /api/todos - list all todos
router.get('/', async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.status(200).json(todos);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch todos', error: err.message });
  }
});

// GET /api/todos/:id - get a single todo
router.get('/:id', async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }
    res.status(200).json(todo);
  } catch (err) {
    res.status(400).json({ message: 'Invalid todo id', error: err.message });
  }
});

// POST /api/todos - create a new todo
router.post('/', async (req, res) => {
  try {
    const { title, description, priority } = req.body;
    const todo = new Todo({ title, description, priority });
    const savedTodo = await todo.save();
    res.status(201).json(savedTodo);
  } catch (err) {
    res.status(400).json({ message: 'Failed to create todo', error: err.message });
  }
});

// PUT /api/todos/:id - update a todo
router.put('/:id', async (req, res) => {
  try {
    const { title, description, completed, priority } = req.body;
    const updatedTodo = await Todo.findByIdAndUpdate(
      req.params.id,
      { title, description, completed, priority },
      { new: true, runValidators: true }
    );
    if (!updatedTodo) {
      return res.status(404).json({ message: 'Todo not found' });
    }
    res.status(200).json(updatedTodo);
  } catch (err) {
    res.status(400).json({ message: 'Failed to update todo', error: err.message });
  }
});

// PATCH /api/todos/:id/toggle - toggle completed status
router.patch('/:id/toggle', async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }
    todo.completed = !todo.completed;
    await todo.save();
    res.status(200).json(todo);
  } catch (err) {
    res.status(400).json({ message: 'Failed to toggle todo', error: err.message });
  }
});

// DELETE /api/todos/:id - delete a todo
router.delete('/:id', async (req, res) => {
  try {
    const deletedTodo = await Todo.findByIdAndDelete(req.params.id);
    if (!deletedTodo) {
      return res.status(404).json({ message: 'Todo not found' });
    }
    res.status(200).json({ message: 'Todo deleted successfully', todo: deletedTodo });
  } catch (err) {
    res.status(400).json({ message: 'Failed to delete todo', error: err.message });
  }
});

module.exports = router;
