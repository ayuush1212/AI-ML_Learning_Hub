function FilterBar({ filters, onChange, onReset }) {
  return (
    <div className="filters">
      <input
        type="text"
        name="search"
        placeholder="Search by name..."
        value={filters.search}
        onChange={onChange}
      />

      <select name="type" value={filters.type} onChange={onChange}>
        <option value="all">All types</option>
        <option value="algorithm">Algorithms</option>
        <option value="dataset">Datasets</option>
      </select>

      <select name="category" value={filters.category} onChange={onChange}>
        <option value="all">All categories</option>
        <option value="supervised">Supervised</option>
        <option value="unsupervised">Unsupervised</option>
        <option value="reinforcement">Reinforcement</option>
      </select>

      <select name="difficulty" value={filters.difficulty} onChange={onChange}>
        <option value="all">All levels</option>
        <option value="beginner">Beginner</option>
        <option value="intermediate">Intermediate</option>
        <option value="advanced">Advanced</option>
      </select>

      <select name="sortBy" value={filters.sortBy} onChange={onChange}>
        <option value="default">Default order</option>
        <option value="name">Name A to Z</option>
        <option value="difficulty">Easiest first</option>
      </select>

      <button className="btn btn-secondary" onClick={onReset}>
        Reset
      </button>
    </div>
  );
}

export default FilterBar;