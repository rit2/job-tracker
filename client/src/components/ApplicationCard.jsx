import StatusBadge from './StatusBadge.jsx';
import styles from './ApplicationCard.module.css';

export default function ApplicationCard({ application, onEdit, onDelete, deleting }) {
  const { company, jobTitle, jobUrl, dateApplied, status, notes } = application;

  const formattedDate = dateApplied
    ? new Date(dateApplied).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : '—';

  return (
    <article className={styles.card}>
      <header className={styles.header}>
        <div className={styles.titleGroup}>
          <h3 className={styles.company}>{company}</h3>
          <p className={styles.jobTitle}>{jobTitle}</p>
        </div>
        <StatusBadge status={status} />
      </header>

      <div className={styles.meta}>
        <span className={styles.metaItem}>
          <span aria-hidden="true">📅</span> Applied {formattedDate}
        </span>
        {jobUrl && (
          <a
            href={jobUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.jobLink}
          >
            View posting ↗
          </a>
        )}
      </div>

      {notes && (
        <p className={styles.notes} title={notes}>
          {notes.length > 120 ? notes.slice(0, 120) + '…' : notes}
        </p>
      )}

      <footer className={styles.actions}>
        <button
          className={styles.editBtn}
          onClick={() => onEdit(application)}
          aria-label={`Edit application for ${jobTitle} at ${company}`}
        >
          Edit
        </button>
        <button
          className={styles.deleteBtn}
          onClick={() => onDelete(application._id)}
          disabled={deleting}
          aria-label={`Delete application for ${jobTitle} at ${company}`}
        >
          {deleting ? 'Deleting…' : 'Delete'}
        </button>
      </footer>
    </article>
  );
}
