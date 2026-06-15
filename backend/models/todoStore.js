// In-memory store — swap this module for a DB adapter without touching controllers
let todos = [];
let nextId = 1;

const getAll = () => todos;

const getById = (id) => todos.find((t) => t.id === id);

const create = (text) => {
  const todo = {
    id: nextId++,
    text: text.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  };
  todos.push(todo);
  return todo;
};

const update = (id, fields) => {
  const todo = getById(id);
  if (!todo) return null;
  Object.assign(todo, fields);
  return todo;
};

const remove = (id) => {
  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) return false;
  todos.splice(index, 1);
  return true;
};

module.exports = { getAll, getById, create, update, remove };
