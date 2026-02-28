import { useState, useEffect } from 'react';
import { useSpriteMode } from '../../context/SpriteModeContext';
import { PixelSprite } from './PixelSprite';

type SpriteData = string[][];

interface DualSpriteProps {
  sprite: SpriteData;
  spriteName?: string;
  scale?: number;
  label?: string;
  className?: string;
}

export function DualSprite({ sprite, spriteName, scale = 3, label, className }: DualSpriteProps) {
  const { mode } = useSpriteMode();
  const [imgFailed, setImgFailed] = useState(false);

  // Reset error state when mode changes
  useEffect(() => {
    setImgFailed(false);
  }, [mode]);

  if (!spriteName || imgFailed) {
    return <PixelSprite sprite={sprite} scale={scale} label={label} className={className} />;
  }

  const src = `/sprites/${mode}/${spriteName}.png`;
  const width = (sprite[0]?.length ?? 0) * scale;
  const height = sprite.length * scale;

  return (
    <img
      key={`${mode}-${spriteName}`}
      src={src}
      alt={label ?? 'Sprite'}
      className={className}
      style={{
        width,
        height,
        imageRendering: mode === 'pixel' ? 'pixelated' : 'auto',
        objectFit: 'contain',
      }}
      onError={() => setImgFailed(true)}
    />
  );
}
