import { useState } from 'react';
import TodoForm from './TodoForm';

export default function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  const [editing, setEditing] = useState(false);

  const handleEdit = (text) => {
    onEdit(todo.id, text);
    setEditing(false);
  };

  if (editing) {
    return (
      <li className="todo-item todo-item--editing">
        <TodoForm
          initialValue={todo.text}
          onSubmit={handleEdit}
          onCancel={() => setEditing(false)}
          autoFocus
        />
      </li>
    );
  }

  return (
    <li className={`todo-item ${todo.completed ? 'todo-item--completed' : ''}`}>
      <button
        className={`todo-item__checkbox ${todo.completed ? 'todo-item__checkbox--checked' : ''}`}
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? 'Mark incomplete' : 'Mark complete'}
      >
        {todo.completed && (
          <svg viewBox="0 0 12 10" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="1,5 4,9 11,1" />
          </svg>
        )}
      </button>

      <span className="todo-item__text">{todo.text}</span>

      <div className="todo-item__actions">
        <button
          className="btn btn--icon"
          onClick={() => setEditing(true)}
          aria-label="Edit todo"
          title="Edit"
        >
          ✏️
        </button>
        <button
          className="btn btn--icon btn--danger"
          onClick={() => onDelete(todo.id)}
          aria-label="Delete todo"
          title="Delete"
        >
          🗑️
        </button>
      </div>
    </li>
  );
}
