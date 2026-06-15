import { FILTERS } from '../hooks/useTodos';

export default function FilterBar({ filter, setFilter, search, setSearch, counts }) {
  const tabs = [
    { key: FILTERS.ALL, label: 'All', count: counts.all },
    { key: FILTERS.ACTIVE, label: 'Active', count: counts.active },
    { key: FILTERS.COMPLETED, label: 'Completed', count: counts.completed },
  ];

  return (
    <div className="filter-bar">
      <div className="filter-bar__tabs">
        {tabs.map(({ key, label, count }) => (
          <button
            key={key}
            className={`filter-bar__tab ${filter === key ? 'filter-bar__tab--active' : ''}`}
            onClick={() => setFilter(key)}
          >
            {label}
            <span className="filter-bar__badge">{count}</span>
          </button>
        ))}
      </div>
      <div className="filter-bar__search">
        <span className="filter-bar__search-icon">🔍</span>
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search todos..."
          className="filter-bar__input"
        />
        {search && (
          <button className="filter-bar__clear" onClick={() => setSearch('')} aria-label="Clear search">
            ✕
          </button>
        )}
      </div>
    </div>
  );
}
