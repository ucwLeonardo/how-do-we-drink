import { Link, useLocation } from 'react-router';
import styles from './Header.module.css';

export function Header() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        {!isHome && (
          <Link to="/" className={styles.back} aria-label="Back to menu">
            &larr;
          </Link>
        )}
        <Link to="/" className={styles.title}>
          How Do We Drink
        </Link>
      </div>
    </header>
  );
}
