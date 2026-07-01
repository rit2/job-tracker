import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();

  // Don't render the nav on auth pages
  const isAuthPage =
    location.pathname === '/login' || location.pathname === '/register';

  return (
    <header className={styles.navbar}>
      <div className={styles.inner}>
        <Link to="/" className={styles.brand}>
          <span className={styles.brandIcon} aria-hidden="true">💼</span>
          Job Tracker
        </Link>

        {user && !isAuthPage && (
          <div className={styles.actions}>
            <span className={styles.userName}>
              {user.name}
            </span>
            <button onClick={logout} className={styles.logoutBtn}>
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
