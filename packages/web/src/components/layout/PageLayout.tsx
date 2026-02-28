import { Outlet } from 'react-router';
import { Header } from './Header';
import { SpriteModeToggle } from '../sprites/SpriteModeToggle';
import styles from './PageLayout.module.css';

export function PageLayout() {
  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.main}>
        <Outlet />
      </main>
      <SpriteModeToggle />
    </div>
  );
}
