import React, { useState, useRef, useEffect } from 'react';

const STATUS_LABELS = {
  pending: 'Pending',
  'in-progress': 'In Progress',
  completed: 'Completed',
};

const PRIORITY_LABELS = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
};

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function TaskItem({ task, onEdit, onDelete, onToggleComplete }) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const confirmTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (confirmTimerRef.current) clearTimeout(confirmTimerRef.current);
    };
  }, []);

  const handleDeleteClick = () => {
    if (confirmDelete) {
      if (confirmTimerRef.current) clearTimeout(confirmTimerRef.current);
      onDelete(task._id);
    } else {
      setConfirmDelete(true);
      confirmTimerRef.current = setTimeout(() => setConfirmDelete(false), 3000);
    }
  };

  const isCompleted = task.status === 'completed';

  return (
    <div className={`task-item task-item--${task.priority} ${isCompleted ? 'task-item--completed' : ''}`}>
      <div className="task-item__header">
        <div className="task-item__title-row">
          <button
            className="task-item__toggle"
            onClick={() => onToggleComplete(task)}
            title={isCompleted ? 'Mark as pending' : 'Mark as completed'}
            aria-label={isCompleted ? 'Mark as pending' : 'Mark as completed'}
          >
            <span className={`checkbox ${isCompleted ? 'checkbox--checked' : ''}`}>
              {isCompleted && (
                <svg viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 5l3.5 3.5L11 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
          </button>
          <h3 className="task-item__title">{task.title}</h3>
        </div>

        <div className="task-item__badges">
          <span className={`badge badge--status badge--${task.status}`}>
            {STATUS_LABELS[task.status]}
          </span>
          <span className={`badge badge--priority badge--priority-${task.priority}`}>
            {PRIORITY_LABELS[task.priority]}
          </span>
        </div>
      </div>

      {task.description && (
        <p className="task-item__description">{task.description}</p>
      )}

      <div className="task-item__footer">
        <span className="task-item__date">Created {formatDate(task.createdAt)}</span>

        <div className="task-item__actions">
          <button
            className="btn btn--sm btn--outline"
            onClick={() => onEdit(task)}
            aria-label="Edit task"
          >
            Edit
          </button>
          <button
            className={`btn btn--sm ${confirmDelete ? 'btn--danger-confirm' : 'btn--danger'}`}
            onClick={handleDeleteClick}
            aria-label="Delete task"
          >
            {confirmDelete ? 'Confirm?' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskItem;
