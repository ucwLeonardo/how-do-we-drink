import type { RecipeStep } from '@how-do-we-drink/core';
import { RecipeStepCard } from './RecipeStepCard';
import styles from './RecipeTimeline.module.css';

interface RecipeTimelineProps {
  steps: RecipeStep[];
}

export function RecipeTimeline({ steps }: RecipeTimelineProps) {
  const totalDuration = steps.reduce((sum, s) => sum + s.duration, 0);

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>Recipe Timeline</h2>
        <span className={styles.total}>{totalDuration}s total</span>
      </div>
      <div className={styles.list}>
        {steps.map((step, i) => (
          <RecipeStepCard key={i} step={step} index={i} />
        ))}
      </div>
    </section>
  );
}
