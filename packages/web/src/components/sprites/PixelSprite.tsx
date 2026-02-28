import { usePixelSprite } from '../../hooks/usePixelSprite';
import styles from './PixelSprite.module.css';

type SpriteData = string[][];

interface PixelSpriteProps {
  sprite: SpriteData;
  scale?: number;
  label?: string;
  className?: string;
}

export function PixelSprite({ sprite, scale = 3, label, className }: PixelSpriteProps) {
  const canvasRef = usePixelSprite(sprite, scale);

  return (
    <canvas
      ref={canvasRef}
      className={`${styles.canvas} ${className ?? ''}`}
      role="img"
      aria-label={label ?? 'Pixel art sprite'}
    />
  );
}
