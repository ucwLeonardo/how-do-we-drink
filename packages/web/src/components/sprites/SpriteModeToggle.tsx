import { useSpriteMode } from '../../context/SpriteModeContext';
import styles from './SpriteModeToggle.module.css';

export function SpriteModeToggle() {
  const { mode, toggle } = useSpriteMode();

  return (
    <button
      className={styles.toggle}
      onClick={toggle}
      title={`Switch to ${mode === 'pixel' ? 'realistic' : 'pixel'} sprites`}
      aria-label={`Current mode: ${mode}. Click to switch.`}
    >
      {mode === 'pixel' ? (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <rect x="2" y="2" width="7" height="7" fill="currentColor" opacity="0.9" />
          <rect x="11" y="2" width="7" height="7" fill="currentColor" opacity="0.5" />
          <rect x="2" y="11" width="7" height="7" fill="currentColor" opacity="0.5" />
          <rect x="11" y="11" width="7" height="7" fill="currentColor" opacity="0.9" />
        </svg>
      ) : (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="10" cy="10" r="4" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="10" cy="10" r="1.5" fill="currentColor" />
        </svg>
      )}
      <span className={styles.label}>{mode === 'pixel' ? 'Pixel' : 'Real'}</span>
    </button>
  );
}
