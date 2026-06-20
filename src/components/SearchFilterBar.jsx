import { SearchIcon } from './Icons.jsx'

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'completed', label: 'Completed' },
]

export default function SearchFilterBar({ search, onSearchChange, filter, onFilterChange }) {
  return (
    <div className="search-filter-bar">
      <div className="search-input-wrap">
        <SearchIcon className="search-icon" aria-hidden="true" />
        <input
          type="text"
          placeholder="Search tasks by title or subject…"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search tasks"
        />
      </div>
      <div className="filter-tabs" role="tablist" aria-label="Filter tasks">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            role="tab"
            aria-selected={filter === f.key}
            className={`filter-tab ${filter === f.key ? 'active' : ''}`}
            onClick={() => onFilterChange(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  )
}
