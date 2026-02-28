import type { RecipeStep } from '@how-do-we-drink/core';
import { DualSprite } from '../sprites/DualSprite';
import { findSprite } from '../../data/sprites';
import { findSpriteName } from '../../data/spriteNames';
import styles from './RecipeStepCard.module.css';

interface RecipeStepCardProps {
  step: RecipeStep;
  index: number;
}

const stepLabels: Record<string, string> = {
  pour: 'Pour',
  muddle: 'Muddle',
  stir: 'Stir',
  shake: 'Shake',
  strain: 'Strain',
  'add-ice': 'Add Ice',
  garnish: 'Garnish',
  grind: 'Grind',
  tamp: 'Tamp',
  extract: 'Extract',
  bloom: 'Bloom',
  'pour-over': 'Pour Over',
  'steam-milk': 'Steam Milk',
  'pour-milk': 'Pour Milk',
  'add-sugar': 'Add Sugar',
  squeeze: 'Squeeze',
  fill: 'Fill',
  layer: 'Layer',
};

export function RecipeStepCard({ step, index }: RecipeStepCardProps) {
  const itemName = step.tool ?? step.ingredient;
  const sprite = itemName ? findSprite(itemName) : undefined;
  const spriteName = itemName ? findSpriteName(itemName) : undefined;

  return (
    <div className={styles.card}>
      <div className={styles.number}>{index + 1}</div>
      <div className={styles.content}>
        <div className={styles.header}>
          <span className={styles.type}>{stepLabels[step.type] ?? step.type}</span>
          <span className={styles.duration}>{step.duration}s</span>
        </div>
        <p className={styles.description}>{step.description}</p>
        <div className={styles.meta}>
          {step.ingredient && (
            <span className={styles.ingredient}>{step.ingredient}</span>
          )}
          {step.tool && <span className={styles.tool}>{step.tool}</span>}
          {step.liquidColor && (
            <span
              className={styles.colorSwatch}
              style={{ backgroundColor: step.liquidColor }}
              title={step.liquidColor}
            />
          )}
        </div>
      </div>
      {sprite && (
        <div className={styles.spriteWrap}>
          <DualSprite
            sprite={sprite}
            spriteName={spriteName}
            scale={2}
            label={itemName ?? ''}
          />
        </div>
      )}
    </div>
  );
}
