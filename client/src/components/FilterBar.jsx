import styles from './FilterBar.module.css';

const FILTERS = ['All', 'Applied', 'Interview', 'Offer', 'Rejected', 'Withdrawn'];

export default function FilterBar({ activeFilter, onFilterChange }) {
  return (
    <nav className={styles.filterBar} aria-label="Filter applications by status">
      {FILTERS.map((filter) => (
        <button
          key={filter}
          className={`${styles.btn} ${activeFilter === filter ? styles.active : ''}`}
          onClick={() => onFilterChange(filter)}
          aria-pressed={activeFilter === filter}
        >
          {filter}
        </button>
      ))}
    </nav>
  );
}
