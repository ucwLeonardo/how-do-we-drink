import { useState, useRef, useEffect } from 'react';
import type { DrinkRecipe } from '@how-do-we-drink/core';
import { useGameController } from '../../hooks/useGameController';
import styles from './AnimationPreview.module.css';

interface AnimationPreviewProps {
  recipe: DrinkRecipe;
}

export function AnimationPreview({ recipe }: AnimationPreviewProps) {
  const [active, setActive] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { start, dispose } = useGameController();

  useEffect(() => {
    return () => dispose();
  }, [dispose]);

  const handlePlay = async () => {
    if (!containerRef.current) return;
    // Clear any previous canvas
    containerRef.current.innerHTML = '';
    setActive(true);
    await start(containerRef.current, recipe);
  };

  const handleRestart = async () => {
    dispose();
    if (!containerRef.current) return;
    containerRef.current.innerHTML = '';
    await start(containerRef.current, recipe);
  };

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Animation Preview</h2>
      <div className={styles.preview}>
        <div ref={containerRef} className={styles.container} />
        {!active && (
          <div className={styles.overlay}>
            <button className={styles.playBtn} onClick={handlePlay}>
              Play Animation
            </button>
          </div>
        )}
      </div>
      {active && (
        <div className={styles.controls}>
          <button className={styles.controlBtn} onClick={handleRestart}>
            Restart
          </button>
        </div>
      )}
    </section>
  );
}
