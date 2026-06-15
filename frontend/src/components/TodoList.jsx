import TodoItem from './TodoItem';

export default function TodoList({ todos, filter, search, onToggle, onEdit, onDelete }) {
  if (todos.length === 0) {
    const message = search
      ? `No todos match "${search}".`
      : filter === 'active'
      ? 'No active todos. Great job! 🎉'
      : filter === 'completed'
      ? 'No completed todos yet.'
      : 'No todos yet. Add one above!';

    return <div className="todo-list__empty">{message}</div>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
