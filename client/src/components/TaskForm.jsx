import React, { useState, useEffect } from 'react';

const INITIAL_FORM = {
  title: '',
  description: '',
  status: 'pending',
  priority: 'medium',
};

function TaskForm({ onSubmit, editingTask, onCancelEdit, loading }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title || '',
        description: editingTask.description || '',
        status: editingTask.status || 'pending',
        priority: editingTask.priority || 'medium',
      });
      setErrors({});
    } else {
      setForm(INITIAL_FORM);
      setErrors({});
    }
  }, [editingTask]);

  const validate = () => {
    const newErrors = {};
    const title = form.title.trim();
    if (!title) {
      newErrors.title = 'Title is required';
    } else if (title.length < 2) {
      newErrors.title = 'Title must be at least 2 characters';
    } else if (title.length > 100) {
      newErrors.title = 'Title cannot exceed 100 characters';
    }
    if (form.description.trim().length > 500) {
      newErrors.description = 'Description cannot exceed 500 characters';
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    const success = await onSubmit({
      title: form.title.trim(),
      description: form.description.trim(),
      status: form.status,
      priority: form.priority,
    });
    if (success && !editingTask) {
      setForm(INITIAL_FORM);
      setErrors({});
    }
  };

  const handleCancel = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    onCancelEdit();
  };

  const isEditing = Boolean(editingTask);

  return (
    <div className="card task-form-card">
      <h2 className="card__title">{isEditing ? 'Edit Task' : 'Add New Task'}</h2>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="title" className="form-label">
            Title <span className="required">*</span>
          </label>
          <input
            id="title"
            name="title"
            type="text"
            className={`form-input ${errors.title ? 'form-input--error' : ''}`}
            placeholder="Enter task title..."
            value={form.title}
            onChange={handleChange}
            maxLength={100}
            disabled={loading}
          />
          {errors.title && <p className="form-error">{errors.title}</p>}
          <p className="form-hint">{form.title.length}/100</p>
        </div>

        <div className="form-group">
          <label htmlFor="description" className="form-label">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            className={`form-input form-textarea ${errors.description ? 'form-input--error' : ''}`}
            placeholder="Enter task description (optional)..."
            value={form.description}
            onChange={handleChange}
            maxLength={500}
            rows={3}
            disabled={loading}
          />
          {errors.description && <p className="form-error">{errors.description}</p>}
          <p className="form-hint">{form.description.length}/500</p>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="status" className="form-label">Status</label>
            <select
              id="status"
              name="status"
              className="form-input form-select"
              value={form.status}
              onChange={handleChange}
              disabled={loading}
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="priority" className="form-label">Priority</label>
            <select
              id="priority"
              name="priority"
              className="form-input form-select"
              value={form.priority}
              onChange={handleChange}
              disabled={loading}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        <div className="form-actions">
          {isEditing && (
            <button
              type="button"
              className="btn btn--secondary"
              onClick={handleCancel}
              disabled={loading}
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            className="btn btn--primary"
            disabled={loading}
          >
            {loading ? 'Saving...' : isEditing ? 'Update Task' : 'Add Task'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default TaskForm;
