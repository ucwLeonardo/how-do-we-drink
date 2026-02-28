import type { DrinkRecipe } from '@how-do-we-drink/core';
import { DualSprite } from '../sprites/DualSprite';
import { GenreTag } from '../menu/GenreTag';
import { glassSpriteMap } from '../../data/sprites';
import { glassSpriteNames } from '../../data/spriteNames';
import styles from './HeroSection.module.css';

interface HeroSectionProps {
  recipe: DrinkRecipe;
}

export function HeroSection({ recipe }: HeroSectionProps) {
  const glassSprite = glassSpriteMap[recipe.glass];

  return (
    <section className={styles.hero}>
      <div className={styles.spriteWrap}>
        {glassSprite && (
          <DualSprite
            sprite={glassSprite}
            spriteName={glassSpriteNames[recipe.glass]}
            scale={6}
            label={`${recipe.name} glass`}
          />
        )}
      </div>
      <div className={styles.info}>
        <h1 className={styles.name}>{recipe.name}</h1>
        <GenreTag genre={recipe.genre} />
        <p className={styles.meta}>
          {recipe.steps.length} steps &middot; {recipe.glass} glass
          {recipe.garnish && <> &middot; garnished with {recipe.garnish}</>}
        </p>
      </div>
    </section>
  );
}
