import styles from './StatusBadge.module.css';

const STATUS_CLASS = {
  Applied: 'applied',
  Interview: 'interview',
  Offer: 'offer',
  Rejected: 'rejected',
  Withdrawn: 'withdrawn',
};

export default function StatusBadge({ status }) {
  const cls = STATUS_CLASS[status] || 'applied';
  return (
    <span className={`${styles.badge} ${styles[cls]}`}>
      {status}
    </span>
  );
}
