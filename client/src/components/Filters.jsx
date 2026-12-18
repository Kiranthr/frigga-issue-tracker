export default function Filters({ filters, onChange }) {
  const set = (key) => (e) => onChange({ ...filters, [key]: e.target.value });
  return (
    <div className="filters">
      <label className="search-field">
        <span aria-hidden="true">⌕</span>
        <span className="sr-only">Search issues</span>
        <input placeholder="Search issues…" value={filters.search} onChange={set('search')} />
      </label>
      <label className="sr-only" htmlFor="filter-status">Filter by status</label>
      <select id="filter-status" value={filters.status} onChange={set('status')}>
        <option value="">All statuses</option>
        <option>Open</option>
        <option>In Progress</option>
        <option>Done</option>
      </select>
      <label className="sr-only" htmlFor="filter-priority">Filter by priority</label>
      <select id="filter-priority" value={filters.priority} onChange={set('priority')}>
        <option value="">All priorities</option>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
      {(filters.search || filters.status || filters.priority) && (
        <button
          className="clear-filters"
          type="button"
          onClick={() => onChange({ search: '', status: '', priority: '' })}
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
