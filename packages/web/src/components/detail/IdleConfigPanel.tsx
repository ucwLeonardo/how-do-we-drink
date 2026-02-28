import type { DrinkIdleConfig } from '@how-do-we-drink/core';
import styles from './SidePanel.module.css';

interface IdleConfigPanelProps {
  config: DrinkIdleConfig;
}

export function IdleConfigPanel({ config }: IdleConfigPanelProps) {
  const badges: string[] = [];

  if (config.hasIce && config.iceType) {
    const iceLabels: Record<string, string> = {
      large_block: 'Large Ice Block',
      small_cubes: 'Small Ice Cubes',
      crushed: 'Crushed Ice',
    };
    badges.push(iceLabels[config.iceType] ?? config.iceType);
  }
  if (config.hasFoam) badges.push('Foam');
  if (config.isCarbonated) badges.push('Carbonated');

  if (badges.length === 0) return null;

  return (
    <section className={styles.panel}>
      <h3 className={styles.title}>Idle Effects</h3>
      <div className={styles.badges}>
        {badges.map((b) => (
          <span key={b} className={styles.badge}>{b}</span>
        ))}
      </div>
    </section>
  );
}
