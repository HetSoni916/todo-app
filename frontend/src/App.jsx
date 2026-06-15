import useTodos from './hooks/useTodos';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import FilterBar from './components/FilterBar';

export default function App() {
  const {
    filteredTodos, filter, setFilter, search, setSearch,
    loading, error, counts, addTodo, editTodo, toggleTodo, removeTodo,
  } = useTodos();

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">
          <span className="app__title-icon">✅</span> Groovy Todo
        </h1>
        <p className="app__subtitle">Stay organised, get things done.</p>
      </header>

      <main className="app__main">
        <TodoForm onSubmit={addTodo} autoFocus />

        {error && (
          <div className="alert alert--error" role="alert">
            ⚠️ {error}
          </div>
        )}

        <FilterBar
          filter={filter}
          setFilter={setFilter}
          search={search}
          setSearch={setSearch}
          counts={counts}
        />

        {loading ? (
          <div className="loading">
            <span className="loading__spinner" />
            Loading todos...
          </div>
        ) : (
          <TodoList
            todos={filteredTodos}
            filter={filter}
            search={search}
            onToggle={toggleTodo}
            onEdit={editTodo}
            onDelete={removeTodo}
          />
        )}
      </main>

      <footer className="app__footer">
        {counts.active > 0 && (
          <span>{counts.active} item{counts.active !== 1 ? 's' : ''} left</span>
        )}
      </footer>
    </div>
  );
}
