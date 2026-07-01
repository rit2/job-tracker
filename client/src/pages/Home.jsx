import { useState, useEffect, useCallback } from 'react';
import { apiFetch } from '../api.js';
import Dashboard from '../components/Dashboard.jsx';
import FilterBar from '../components/FilterBar.jsx';
import ApplicationCard from '../components/ApplicationCard.jsx';
import ApplicationForm from '../components/ApplicationForm.jsx';
import styles from './Home.module.css';

export default function Home() {
  const [applications, setApplications] = useState([]);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Modal state
  const [showForm, setShowForm] = useState(false);
  const [editingApp, setEditingApp] = useState(null); // null = add mode
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState('');

  // Deletion in progress: track which id is being deleted
  const [deletingId, setDeletingId] = useState(null);

  // ── Fetch all applications ──────────────────────────────────
  const fetchApplications = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await apiFetch('/api/applications');
      setApplications(data);
    } catch (err) {
      setError(err.message || 'Could not load applications.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchApplications();
  }, [fetchApplications]);

  // ── Filtered list ───────────────────────────────────────────
  const filtered =
    filter === 'All'
      ? applications
      : applications.filter((a) => a.status === filter);

  // ── Add ─────────────────────────────────────────────────────
  const openAddForm = () => {
    setEditingApp(null);
    setFormError('');
    setShowForm(true);
  };

  // ── Edit ─────────────────────────────────────────────────────
  const openEditForm = (app) => {
    setEditingApp(app);
    setFormError('');
    setShowForm(true);
  };

  // ── Close modal ──────────────────────────────────────────────
  const closeForm = () => {
    setShowForm(false);
    setEditingApp(null);
    setFormError('');
  };

  // ── Submit (add or update) ───────────────────────────────────
  const handleFormSubmit = async (formData) => {
    setFormLoading(true);
    setFormError('');
    try {
      if (editingApp) {
        // Update
        const updated = await apiFetch(`/api/applications/${editingApp._id}`, {
          method: 'PUT',
          body: JSON.stringify(formData),
        });
        setApplications((prev) =>
          prev.map((a) => (a._id === updated._id ? updated : a))
        );
      } else {
        // Create
        const created = await apiFetch('/api/applications', {
          method: 'POST',
          body: JSON.stringify(formData),
        });
        setApplications((prev) => [created, ...prev]);
      }
      closeForm();
    } catch (err) {
      setFormError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setFormLoading(false);
    }
  };

  // ── Delete ───────────────────────────────────────────────────
  const handleDelete = async (id) => {
    if (!window.confirm('Delete this application? This cannot be undone.')) return;
    setDeletingId(id);
    try {
      await apiFetch(`/api/applications/${id}`, { method: 'DELETE' });
      setApplications((prev) => prev.filter((a) => a._id !== id));
    } catch (err) {
      alert(err.message || 'Could not delete application.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        {/* Stats */}
        <Dashboard applications={applications} />

        {/* Toolbar */}
        <div className={styles.toolbar}>
          <FilterBar activeFilter={filter} onFilterChange={setFilter} />
          <button className={styles.addBtn} onClick={openAddForm}>
            + Add Application
          </button>
        </div>

        {/* Error banner */}
        {error && (
          <div className={styles.errorBanner} role="alert">
            {error}{' '}
            <button className={styles.retryBtn} onClick={fetchApplications}>
              Retry
            </button>
          </div>
        )}

        {/* Content */}
        {loading ? (
          <p className={styles.loadingText}>Loading your applications…</p>
        ) : filtered.length === 0 ? (
          <div className={styles.emptyState}>
            {filter === 'All' ? (
              <>
                <p className={styles.emptyIcon}>📋</p>
                <p className={styles.emptyTitle}>No applications yet</p>
                <p className={styles.emptySubtitle}>
                  Click <strong>+ Add Application</strong> to start tracking.
                </p>
              </>
            ) : (
              <>
                <p className={styles.emptyIcon}>🔍</p>
                <p className={styles.emptyTitle}>No &ldquo;{filter}&rdquo; applications</p>
                <p className={styles.emptySubtitle}>
                  Try a different filter or add a new application.
                </p>
              </>
            )}
          </div>
        ) : (
          <div className={styles.grid}>
            {filtered.map((app) => (
              <ApplicationCard
                key={app._id}
                application={app}
                onEdit={openEditForm}
                onDelete={handleDelete}
                deleting={deletingId === app._id}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {showForm && (
        <ApplicationForm
          initial={editingApp}
          onSubmit={handleFormSubmit}
          onClose={closeForm}
          loading={formLoading}
          serverError={formError}
        />
      )}
    </main>
  );
}
