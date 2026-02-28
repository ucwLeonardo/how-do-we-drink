import { useMemo } from 'react';
import type { RecipeStep } from '@how-do-we-drink/core';
import { DualSprite } from '../sprites/DualSprite';
import { toolSpriteMap, machineSpriteMap } from '../../data/sprites';
import { toolSpriteNames, machineSpriteNames } from '../../data/spriteNames';
import styles from './SidePanel.module.css';

interface ToolsPanelProps {
  steps: RecipeStep[];
}

export function ToolsPanel({ steps }: ToolsPanelProps) {
  const tools = useMemo(() => {
    const seen = new Set<string>();
    return steps
      .filter((s) => s.tool && !seen.has(s.tool) && seen.add(s.tool))
      .map((s) => s.tool!);
  }, [steps]);

  if (tools.length === 0) return null;

  return (
    <section className={styles.panel}>
      <h3 className={styles.title}>Tools</h3>
      <div className={styles.grid}>
        {tools.map((name) => {
          const key = name.toLowerCase();
          const sprite = toolSpriteMap[key] ?? machineSpriteMap[key];
          const spriteName = toolSpriteNames[key] ?? machineSpriteNames[key];
          return (
            <div key={name} className={styles.item}>
              {sprite && (
                <DualSprite sprite={sprite} spriteName={spriteName} scale={2} label={name} />
              )}
              <span className={styles.label}>{name}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
