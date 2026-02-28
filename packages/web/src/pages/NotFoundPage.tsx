import { Link } from 'react-router';
import styles from './NotFoundPage.module.css';

export function NotFoundPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.code}>404</h1>
      <p className={styles.message}>This drink isn't on the menu.</p>
      <Link to="/" className={styles.link}>Back to the bar</Link>
    </div>
  );
}
