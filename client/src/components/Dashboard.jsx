import styles from './Dashboard.module.css';

export default function Dashboard({ applications }) {
  const total = applications.length;
  const interviews = applications.filter((a) => a.status === 'Interview').length;
  const offers = applications.filter((a) => a.status === 'Offer').length;
  const rejected = applications.filter((a) => a.status === 'Rejected').length;

  const stats = [
    { label: 'Total Applications', value: total, colorClass: styles.total },
    { label: 'Interviews', value: interviews, colorClass: styles.interview },
    { label: 'Offers', value: offers, colorClass: styles.offer },
    { label: 'Rejected', value: rejected, colorClass: styles.rejected },
  ];

  return (
    <section className={styles.dashboard} aria-label="Application summary">
      {stats.map((stat) => (
        <div key={stat.label} className={`${styles.card} ${stat.colorClass}`}>
          <span className={styles.value}>{stat.value}</span>
          <span className={styles.label}>{stat.label}</span>
        </div>
      ))}
    </section>
  );
}
