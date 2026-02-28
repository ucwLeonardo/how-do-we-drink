import type { GlassType } from '@how-do-we-drink/core';
import { DualSprite } from '../sprites/DualSprite';
import { glassSpriteMap } from '../../data/sprites';
import { glassSpriteNames } from '../../data/spriteNames';
import styles from './SidePanel.module.css';

interface GlassInfoProps {
  glassType: GlassType;
}

const glassLabels: Record<GlassType, string> = {
  rocks: 'Rocks Glass',
  martini: 'Martini Glass',
  tall: 'Tall Glass',
  mug: 'Coffee Mug',
  v60: 'V60 Dripper',
  coupe: 'Coupe Glass',
};

export function GlassInfo({ glassType }: GlassInfoProps) {
  const sprite = glassSpriteMap[glassType];

  return (
    <section className={styles.panel}>
      <h3 className={styles.title}>Glassware</h3>
      <div className={styles.centered}>
        {sprite && (
          <DualSprite
            sprite={sprite}
            spriteName={glassSpriteNames[glassType]}
            scale={3}
            label={glassLabels[glassType]}
          />
        )}
        <span className={styles.label}>{glassLabels[glassType]}</span>
      </div>
    </section>
  );
}
