import type { DrinkRecipe } from '@how-do-we-drink/core';
import { DualSprite } from '../sprites/DualSprite';
import { GenreTag } from './GenreTag';
import { glassSpriteMap } from '../../data/sprites';
import { glassSpriteNames } from '../../data/spriteNames';
import styles from './DrinkCard.module.css';

interface DrinkCardProps {
  recipe: DrinkRecipe;
}

export function DrinkCard({ recipe }: DrinkCardProps) {
  const glassSprite = glassSpriteMap[recipe.glass];

  return (
    <div className={styles.card}>
      <div className={styles.spriteWrap}>
        {glassSprite && (
          <DualSprite
            sprite={glassSprite}
            spriteName={glassSpriteNames[recipe.glass]}
            scale={4}
            label={`${recipe.name} glass`}
          />
        )}
      </div>
      <div className={styles.info}>
        <h2 className={styles.name}>{recipe.name}</h2>
        <GenreTag genre={recipe.genre} />
      </div>
    </div>
  );
}
