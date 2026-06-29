import React from 'react';

function FilterBar({ filters, onFilterChange, taskCount }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onFilterChange(name, value);
  };

  return (
    <div className="filter-bar">
      <div className="filter-bar__search">
        <svg className="filter-bar__search-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" />
          <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <input
          type="text"
          name="search"
          className="form-input filter-bar__search-input"
          placeholder="Search tasks..."
          value={filters.search}
          onChange={handleChange}
        />
      </div>

      <div className="filter-bar__controls">
        <select
          name="status"
          className="form-input form-select filter-bar__select"
          value={filters.status}
          onChange={handleChange}
        >
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <select
          name="priority"
          className="form-input form-select filter-bar__select"
          value={filters.priority}
          onChange={handleChange}
        >
          <option value="all">All Priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>

        <select
          name="sort"
          className="form-input form-select filter-bar__select"
          value={filters.sort}
          onChange={handleChange}
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="title-asc">Title A–Z</option>
          <option value="title-desc">Title Z–A</option>
        </select>
      </div>

      <p className="filter-bar__count">
        {taskCount} {taskCount === 1 ? 'task' : 'tasks'} found
      </p>
    </div>
  );
}

export default FilterBar;
