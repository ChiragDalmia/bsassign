import React, { useState, useEffect, useCallback, useRef } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import FilterBar from './components/FilterBar';
import Notification from './components/Notification';
import { useNotification } from './hooks/useNotification';
import {
  fetchTasks,
  createTask,
  updateTask,
  deleteTask,
} from './services/taskService';

const INITIAL_FILTERS = {
  status: 'all',
  priority: 'all',
  sort: 'newest',
  search: '',
};

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formLoading, setFormLoading] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const { notification, notify, dismiss } = useNotification();

  const searchTimeout = useRef(null);
  const activeFilters = useRef(INITIAL_FILTERS);

  const loadTasks = useCallback(async (queryFilters) => {
    setLoading(true);
    try {
      const params = {};
      if (queryFilters.status !== 'all') params.status = queryFilters.status;
      if (queryFilters.priority !== 'all') params.priority = queryFilters.priority;
      if (queryFilters.sort) params.sort = queryFilters.sort;
      if (queryFilters.search.trim()) params.search = queryFilters.search.trim();

      const result = await fetchTasks(params);
      setTasks(result.data);
    } catch {
      notify('Failed to load tasks. Is the server running?', 'error');
    } finally {
      setLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    loadTasks(INITIAL_FILTERS);
  }, [loadTasks]);

  useEffect(() => {
    return () => {
      if (searchTimeout.current) clearTimeout(searchTimeout.current);
    };
  }, []);

  const handleFilterChange = (name, value) => {
    const updated = { ...activeFilters.current, [name]: value };
    activeFilters.current = updated;
    setFilters(updated);

    if (name === 'search') {
      clearTimeout(searchTimeout.current);
      searchTimeout.current = setTimeout(() => loadTasks(updated), 400);
    } else {
      loadTasks(updated);
    }
  };

  const handleSubmit = async (formData) => {
    setFormLoading(true);
    try {
      if (editingTask) {
        await updateTask(editingTask._id, formData);
        setEditingTask(null);
        notify('Task updated successfully!', 'success');
      } else {
        await createTask(formData);
        notify('Task created successfully!', 'success');
      }
      await loadTasks(activeFilters.current);
      return true;
    } catch (err) {
      const apiErrors = err.response?.data?.errors;
      if (apiErrors?.length) {
        notify(apiErrors[0].msg, 'error');
      } else {
        notify(err.response?.data?.message || 'Something went wrong', 'error');
      }
      return false;
    } finally {
      setFormLoading(false);
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      notify('Task deleted.', 'success');
      await loadTasks(activeFilters.current);
    } catch {
      notify('Failed to delete task.', 'error');
    }
  };

  const handleToggleComplete = async (task) => {
    const nextStatus = task.status === 'completed' ? 'pending' : 'completed';
    try {
      await updateTask(task._id, { status: nextStatus });
      await loadTasks(activeFilters.current);
    } catch {
      notify('Failed to update task status.', 'error');
    }
  };

  return (
    <div className="app">
      <header className="header">
        <div className="container">
          <div className="header__inner">
            <div className="header__brand">
              <svg className="header__logo" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="32" height="32" rx="8" fill="currentColor" />
                <path d="M10 16.5l4 4 8-8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <h1 className="header__title">Task Tracker</h1>
            </div>
            <p className="header__subtitle">Stay organized, stay productive</p>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="container">
          <div className="layout">
            <aside className="layout__sidebar">
              <TaskForm
                onSubmit={handleSubmit}
                editingTask={editingTask}
                onCancelEdit={handleCancelEdit}
                loading={formLoading}
              />
            </aside>

            <section className="layout__content">
              <FilterBar
                filters={filters}
                onFilterChange={handleFilterChange}
                taskCount={tasks.length}
              />
              <TaskList
                tasks={tasks}
                loading={loading}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onToggleComplete={handleToggleComplete}
              />
            </section>
          </div>
        </div>
      </main>

      <Notification notification={notification} onDismiss={dismiss} />
    </div>
  );
}

export default App;
