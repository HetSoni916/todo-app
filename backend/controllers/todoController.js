const store = require('../models/todoStore');

const getTodos = (req, res) => {
  res.json(store.getAll());
};

const createTodo = (req, res) => {
  const { text } = req.body;
  if (!text || !text.trim()) {
    return res.status(400).json({ error: 'Todo text is required.' });
  }
  if (text.trim().length > 200) {
    return res.status(400).json({ error: 'Todo text must be 200 characters or fewer.' });
  }
  const todo = store.create(text);
  res.status(201).json(todo);
};

const updateTodo = (req, res) => {
  const id = Number(req.params.id);
  const { text, completed } = req.body;

  if (text !== undefined && (!text.trim() || text.trim().length > 200)) {
    return res.status(400).json({ error: 'Todo text must be between 1 and 200 characters.' });
  }

  const fields = {};
  if (text !== undefined) fields.text = text.trim();
  if (completed !== undefined) fields.completed = Boolean(completed);

  const todo = store.update(id, fields);
  if (!todo) return res.status(404).json({ error: 'Todo not found.' });
  res.json(todo);
};

const deleteTodo = (req, res) => {
  const id = Number(req.params.id);
  const deleted = store.remove(id);
  if (!deleted) return res.status(404).json({ error: 'Todo not found.' });
  res.status(204).send();
};

module.exports = { getTodos, createTodo, updateTodo, deleteTodo };
