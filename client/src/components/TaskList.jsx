import React from 'react';
import TaskItem from './TaskItem';

function TaskList({ tasks, loading, onEdit, onDelete, onToggleComplete }) {
  if (loading) {
    return (
      <div className="task-list__state">
        <div className="spinner" aria-label="Loading tasks" />
        <p>Loading tasks...</p>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="task-list__state task-list__empty">
        <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="task-list__empty-icon">
          <rect x="8" y="8" width="48" height="48" rx="8" stroke="currentColor" strokeWidth="2" />
          <path d="M22 32h20M22 22h20M22 42h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <p className="task-list__empty-title">No tasks yet</p>
        <p className="task-list__empty-subtitle">Use the form to add your first task.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggleComplete={onToggleComplete}
        />
      ))}
    </div>
  );
}

export default TaskList;
