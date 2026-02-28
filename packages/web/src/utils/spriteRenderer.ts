type SpriteData = string[][];

export function renderSpriteToCanvas(
  ctx: CanvasRenderingContext2D,
  sprite: SpriteData,
  scale: number = 3,
): { width: number; height: number } {
  const rows = sprite.length;
  const cols = rows > 0 ? sprite[0].length : 0;

  const width = cols * scale;
  const height = rows * scale;

  ctx.canvas.width = width;
  ctx.canvas.height = height;
  ctx.clearRect(0, 0, width, height);

  for (let y = 0; y < rows; y++) {
    const row = sprite[y];
    for (let x = 0; x < row.length; x++) {
      const color = row[x];
      if (color !== '') {
        ctx.fillStyle = color;
        ctx.fillRect(x * scale, y * scale, scale, scale);
      }
    }
  }

  return { width, height };
}
