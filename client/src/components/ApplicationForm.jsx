import { useState, useEffect } from 'react';
import styles from './ApplicationForm.module.css';

const STATUS_OPTIONS = ['Applied', 'Interview', 'Offer', 'Rejected', 'Withdrawn'];

const EMPTY_FORM = {
  company: '',
  jobTitle: '',
  jobUrl: '',
  dateApplied: new Date().toISOString().slice(0, 10), // YYYY-MM-DD
  status: 'Applied',
  notes: '',
};

export default function ApplicationForm({ initial, onSubmit, onClose, loading, serverError }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');

  // Show server-side errors passed down from Home
  const displayError = error || serverError || '';

  // Pre-fill when editing
  useEffect(() => {
    if (initial) {
      setForm({
        company: initial.company || '',
        jobTitle: initial.jobTitle || '',
        jobUrl: initial.jobUrl || '',
        dateApplied: initial.dateApplied
          ? new Date(initial.dateApplied).toISOString().slice(0, 10)
          : new Date().toISOString().slice(0, 10),
        status: initial.status || 'Applied',
        notes: initial.notes || '',
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [initial]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.company.trim()) {
      setError('Company name is required.');
      return;
    }
    if (!form.jobTitle.trim()) {
      setError('Job title is required.');
      return;
    }
    onSubmit(form);
  };

  // Close on backdrop click
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className={styles.overlay}
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-label={initial ? 'Edit application' : 'Add application'}
    >
      <div className={styles.modal}>
        <header className={styles.modalHeader}>
          <h2 className={styles.modalTitle}>
            {initial ? 'Edit Application' : 'Add Application'}
          </h2>
          <button
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close"
          >
            ✕
          </button>
        </header>

        {displayError && (
          <div className={styles.errorBanner} role="alert">
            {displayError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="company">
                Company Name <span aria-hidden="true">*</span>
              </label>
              <input
                id="company"
                type="text"
                name="company"
                value={form.company}
                onChange={handleChange}
                placeholder="Acme Corp"
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="jobTitle">
                Job Title <span aria-hidden="true">*</span>
              </label>
              <input
                id="jobTitle"
                type="text"
                name="jobTitle"
                value={form.jobTitle}
                onChange={handleChange}
                placeholder="Software Engineer"
                required
              />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="jobUrl">Job URL (optional)</label>
            <input
              id="jobUrl"
              type="url"
              name="jobUrl"
              value={form.jobUrl}
              onChange={handleChange}
              placeholder="https://company.com/jobs/123"
            />
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="dateApplied">Date Applied</label>
              <input
                id="dateApplied"
                type="date"
                name="dateApplied"
                value={form.dateApplied}
                onChange={handleChange}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="status">Status</label>
              <select
                id="status"
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="notes">Notes (optional)</label>
            <textarea
              id="notes"
              name="notes"
              value={form.notes}
              onChange={handleChange}
              placeholder="Recruiter name, interview format, salary range…"
              rows={3}
            />
          </div>

          <footer className={styles.formFooter}>
            <button
              type="button"
              className={styles.cancelBtn}
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={styles.submitBtn}
              disabled={loading}
            >
              {loading
                ? initial
                  ? 'Saving…'
                  : 'Adding…'
                : initial
                ? 'Save Changes'
                : 'Add Application'}
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
}
