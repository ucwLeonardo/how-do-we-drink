# Sprite Assets

Two display modes with fallback to inline SpriteData when PNGs are missing.

## Directory Structure

```
sprites/
  pixel/           # 64x64 pixel art PNGs (transparent bg)
  realistic/       # Cropped product photo PNGs (transparent bg)
```

Each mode has identical subdirectories:
- `glassware/` — rocks-glass, martini-glass, tall-glass, coffee-mug, v60-dripper, coupe-glass
- `tools/` — muddler, bar-spoon, shaker, tamper, milk-jug, steam-wand, jigger, paring-knife, hawthorne-strainer, citrus-juicer, ice-tongs, cutting-board, lewis-bag
- `bottles/` — whiskey, tequila, rum, vodka, kahlua, triple-sec, gin, bitters, simple-syrup, cola, soda-water
- `ingredients/` — ice-cube, large-ice-block, crushed-ice, sugar-cube, lime, lime-half, lime-wedge, lemon, lemon-half, lemon-wedge, mint-leaf, coffee-beans, cinnamon-stick, maraschino-cherry
- `machines/` — espresso-machine, coffee-grinder, kettle, gooseneck-kettle, dripper-stand
- `garnishes/` — orange-peel, lime-wheel, lemon-wheel, lemon-wedge, coffee-beans, mint-sprig, cinnamon-stick, cherry

## Naming Convention

File names use kebab-case matching the keys in `packages/web/src/data/spriteNames.ts`.
Example: `pixel/glassware/rocks-glass.png`

## Pixel Art Specs

- 64x64 pixels, transparent background
- Limited color palette, clean pixel grid, no anti-aliasing
- Front view, centered in frame

## Realistic Photo Specs

- ~200-300px height, maintain aspect ratio
- Transparent background (use rembg or manual cutout)
- Clean product photos from manufacturers or stock
