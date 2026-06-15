import { useState, useEffect, useCallback } from 'react';
import * as api from '../api/todoApi';

export const FILTERS = { ALL: 'all', ACTIVE: 'active', COMPLETED: 'completed' };

export default function useTodos() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState(FILTERS.ALL);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const withError = async (fn) => {
    try {
      setError(null);
      await fn();
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    withError(async () => {
      const data = await api.fetchTodos();
      setTodos(data);
      setLoading(false);
    });
  }, []);

  const addTodo = useCallback((text) =>
    withError(async () => {
      const todo = await api.createTodo(text);
      setTodos((prev) => [...prev, todo]);
    }), []);

  const editTodo = useCallback((id, text) =>
    withError(async () => {
      const updated = await api.updateTodo(id, { text });
      setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
    }), []);

  const toggleTodo = useCallback((id) =>
    withError(async () => {
      const todo = todos.find((t) => t.id === id);
      const updated = await api.updateTodo(id, { completed: !todo.completed });
      setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
    }), [todos]);

  const removeTodo = useCallback((id) =>
    withError(async () => {
      await api.deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
    }), []);

  const filteredTodos = todos
    .filter((t) => {
      if (filter === FILTERS.ACTIVE) return !t.completed;
      if (filter === FILTERS.COMPLETED) return t.completed;
      return true;
    })
    .filter((t) => t.text.toLowerCase().includes(search.toLowerCase().trim()));

  const counts = {
    all: todos.length,
    active: todos.filter((t) => !t.completed).length,
    completed: todos.filter((t) => t.completed).length,
  };

  return {
    filteredTodos, filter, setFilter, search, setSearch,
    loading, error, counts, addTodo, editTodo, toggleTodo, removeTodo,
  };
}
