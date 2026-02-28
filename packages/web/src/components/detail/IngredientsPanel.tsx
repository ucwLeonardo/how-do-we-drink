import { useMemo } from 'react';
import type { RecipeStep } from '@how-do-we-drink/core';
import { DualSprite } from '../sprites/DualSprite';
import { ingredientSpriteMap, ingredientBottleMap } from '../../data/sprites';
import { ingredientSpriteNames, bottleSpriteNames } from '../../data/spriteNames';
import styles from './SidePanel.module.css';

interface IngredientsPanelProps {
  steps: RecipeStep[];
}

export function IngredientsPanel({ steps }: IngredientsPanelProps) {
  const ingredients = useMemo(() => {
    const seen = new Set<string>();
    return steps
      .filter((s) => s.ingredient && !seen.has(s.ingredient) && seen.add(s.ingredient))
      .map((s) => s.ingredient!);
  }, [steps]);

  if (ingredients.length === 0) return null;

  return (
    <section className={styles.panel}>
      <h3 className={styles.title}>Ingredients</h3>
      <div className={styles.grid}>
        {ingredients.map((name) => {
          const key = name.toLowerCase();
          const sprite = ingredientSpriteMap[key] ?? ingredientBottleMap[key];
          const spriteName = ingredientSpriteNames[key] ?? bottleSpriteNames[key];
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
