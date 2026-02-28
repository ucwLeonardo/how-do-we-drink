# Idle Animations

Specs for post-drink-completion ambient animations. These run in the `complete` phase and give the finished drink a living, realistic feel.

## Ice Melting

- **Frame count**: 4 per ice type (large block + small cube)
- **Total duration**: ~60s, advance one frame every 15s
- **Large block** (`ICE_MELT_LARGE_0..3`): edges round progressively, surface area shrinks ~15% per frame, small water pool forms beneath by frame 3
- **Small cube** (`ICE_MELT_SMALL_0..3`): corners soften, size reduces ~20% per frame, disappears at frame 3 (replaced by liquid tint shift)
- **Visual**: slight liquid-level rise of 1-2px over full cycle to simulate dilution
- **Applies to**: Old Fashioned (large), Mojito (crushed), Long Island (small), Margarita (residual from shaker)

## Foam / Crema Reduction

- **Frame count**: 4
- **Total duration**: ~45s, advance one frame every ~11s
- **Behavior**: `CREMA_LAYER` height reduces from 3px to 2px to 1px to 0px; color darkens slightly each frame as crema integrates into the drink
- **Foam variant**: `FOAM_LINE` width stays constant but opacity drops 100% -> 75% -> 50% -> 25%
- **Applies to**: Espresso Martini (crema), Espresso (crema), Latte Art (milk foam), Mojito (slight foam from soda)

## Carbonation Bubbles

- **Spawn interval**: random 3-8s between bursts
- **Burst size**: 1-3 bubbles per spawn
- **Sizes**: `BUBBLE_SM` (2x2), `BUBBLE_MD` (4x4, existing `BUBBLE`), `BUBBLE_LG` (6x6)
- **Motion**: rise from random x within glass inner width, y velocity 8-15 px/s, slight x wobble (sine wave, amplitude 2px, period 0.8s)
- **Lifetime**: ~2-4s, pop (fade out over 0.2s) when reaching liquid surface
- **Applies to**: Mojito (soda water), Long Island (cola carbonation)

## Condensation Drops

- **Form interval**: random 10-15s per drop
- **Sprite**: `CONDENSATION_DROP` (2x4), semi-transparent (#D0E8F0 at 60% alpha)
- **Behavior**: spawns on glass exterior wall at random y between 30%-80% of glass height. Stays still for 3-5s, then slides down at 4 px/s. Fades out at glass base.
- **Max concurrent**: 3 drops per glass
- **Applies to**: all cold drinks (Old Fashioned, Margarita, Mojito, Long Island, Espresso Martini)

## Per-Drink Idle Properties

| Drink | Ice Melt | Foam/Crema | Bubbles | Condensation | Steam |
|---|---|---|---|---|---|
| Old Fashioned | large block | -- | -- | yes | -- |
| Margarita | small (residual) | foam fade | -- | yes | -- |
| Mojito | crushed | slight foam | yes (soda) | yes | -- |
| Long Island | small cubes | -- | yes (cola) | yes | -- |
| Espresso Martini | -- | crema reduce | -- | yes | -- |
| Espresso | -- | crema reduce | -- | -- | yes (fading) |
| Latte Art | -- | foam reduce | -- | -- | yes (fading) |
| Pour Over V60 | -- | -- | -- | -- | yes (fading) |

## Steam (Hot Drinks Idle)

- Reuses existing `STEAM_FRAMES` (3 frames, 6x10)
- Spawn rate decays: every 2s initially, slowing to every 8s over 60s
- Opacity fades from 80% to 30% over the 60s idle period
- Applies to: Espresso, Latte Art, Pour Over V60
