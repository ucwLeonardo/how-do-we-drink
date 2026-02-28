# Latte Art

**Genre:** Pop | **Glass:** Wide ceramic latte cup (glass type: `mug`)

## Glass

A wide, round ceramic cup (240-300ml), white interior to showcase the art. The wide
mouth gives room for the milk pour pattern. Preheat the cup on the machine's cup
warmer or with hot water. A warm cup keeps the milk fluid longer, giving more time
for the art to form.

## Ingredients

| Ingredient | Amount | Color (hex) | Density | Notes |
|---|---|---|---|---|
| Whole coffee beans | 18-20g | -- | -- | For a double espresso base. |
| Espresso | ~30ml (double) | `#3C1503` | 0.7 | Freshly pulled with thick crema -- the crema is the canvas. |
| Whole milk | 150-180ml | `#FFF8E7` | 0.25 | Full-fat for best microfoam. Cold from the fridge. |

## Tools Required

- **Burr grinder** -- Espresso-fine grind setting.
- **Tamper** -- For compressing the espresso puck.
- **Espresso machine** -- Pulls the double shot that forms the base.
- **Steam wand** -- Attached to the espresso machine. Injects steam into milk to heat and texture it.
- **Stainless steel milk pitcher** -- 12oz (350ml) pitcher with a pointed spout for precise pouring.
- **Portafilter** -- Holds the espresso grounds in the machine.

## Steps

### 1. Grind (3.0s)

Whole beans feed into the grinder. Fine espresso-grade grounds collect in the
portafilter basket.

- **Visible:** grinder sprite, beans entering, portafilter below
- **Audio cue:** grinding buzz

### 2. Tamp (2.0s)

The tamper presses down on the grounds with firm, level pressure. A brief twist
polishes the puck surface. The portafilter is ready for the machine.

- **Visible:** portafilter, tamper descending
- **Visual state:** grounds compress to a flat puck

### 3. Extract double shot (5.0s)

The portafilter locks into the group head. Espresso flows in two thin streams
into the wide latte cup -- deep brown with tiger stripes. The cup fills about
one-fifth full. A thick layer of golden crema settles on the surface. This
crema is the "canvas" for the latte art.

- **Visible:** espresso machine, portafilter, latte cup below, two streams
- **Liquid:** `#3C1503`, density 0.7 -- pooling in the bottom of the cup
- **Key detail:** Thick crema is essential; it holds the milk pattern

### 4. Steam milk (5.0s)

Cold milk is poured into the stainless pitcher. The steam wand tip is positioned
just below the milk surface. Steam engages with a hiss. Phase 1 (stretching,
~2s): the wand tip sits at the surface, introducing air. The milk volume expands
by about one-third. Tiny "chirping" sounds indicate air incorporation. Phase 2
(texturing, ~3s): the wand plunges deeper, creating a whirlpool that folds the
foam into the milk. The milk spins in a vortex. Final texture: glossy, smooth
microfoam with the consistency of wet paint -- no visible bubbles.

- **Visible:** milk pitcher, steam wand inserted, milk swirling, volume rising
- **Visual state:** milk goes from flat liquid to glossy, slightly thicker foam
- **Audio cue:** chirping then a smooth humming as texture refines
- **Key detail:** Ideal milk temp is 140-150F (60-65C). Scorched milk cannot hold art.

### 5. Pour -- base fill (5.0s)

The milk pitcher tilts and pours from about 3 inches above the cup. The thin
stream of milk penetrates the crema and dives below the surface, mixing with the
espresso underneath. The cup gradually fills with a uniform brown. The crema
remains visually intact on top. This high pour is intentional -- pouring from
height pushes milk under the crema rather than painting on top.

- **Visible:** pitcher tilting, thin stream into cup, cup filling
- **Liquid:** `#FFF8E7`, density 0.25 -- enters below crema surface
- **Visual state:** cup fills; surface stays brown (crema)
- **Key detail:** No art appears yet. This phase is about building volume.

### 6. Pour -- draw the pattern (2.0s)

When the cup is about two-thirds full, the pitcher drops close to the surface
(within 1cm). The pour slows. The stream now lands on top of the crema instead
of sinking through. White microfoam appears on the surface. The pitcher wiggles
side to side in a quick oscillation while moving backward toward the far edge of
the cup. This creates the layered "leaves" of a rosetta (fern) pattern. At the
very end, the pitcher pulls forward through the center in one swift stroke,
drawing a stem through the leaves.

- **Visible:** pitcher very close to cup surface, wiggling, white pattern forming
- **Liquid:** `#FFF8E7`, density 0.25 -- now floating on surface
- **Visual state:** white rosetta/heart pattern appears on brown crema
- **Key detail:** The contrast between white foam and brown crema creates the art

### 7. Garnish -- pattern reveal (2.0s)

The pitcher withdraws. The latte art pattern settles into its final form -- a
symmetrical heart or rosetta in white against the brown crema. No physical garnish
is added; the art itself is the garnish. A brief moment of stillness to admire.

- **Visible:** cup with completed latte art pattern, no other tools
- **Visual state:** crisp white pattern on brown surface

## Post-Completion Idle State

A wide ceramic cup filled nearly to the brim. The surface displays a latte art
heart or rosetta pattern: white microfoam (`#FFF8E7`) on a brown crema background
(`#C4956A`). The pattern is symmetrical, with fine lines visible in the "leaves."
Thin steam wisps rise from the surface. No saucer decorations. Beat-reactive: cup
bounces gently, the liquid surface wobbles causing the art pattern to subtly shift
and sway.

## Idle Properties

```ts
hasIce: false
iceType: undefined
hasFoam: true        // Microfoam milk layer on top
isCarbonated: false
```
