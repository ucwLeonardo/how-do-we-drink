import { useRef, useEffect } from 'react';
import { renderSpriteToCanvas } from '../utils/spriteRenderer';

type SpriteData = string[][];

export function usePixelSprite(sprite: SpriteData | undefined, scale: number = 3) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !sprite) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    renderSpriteToCanvas(ctx, sprite, scale);
  }, [sprite, scale]);

  return canvasRef;
}
