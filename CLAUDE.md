# HowDoWeDrink

Music-reactive cocktail & coffee pixel art animator. Detects music genre from system audio (or mic) and animates the preparation of genre-appropriate drinks in 2D pixel art, with beat-synced glass bouncing, liquid sloshing, and visual effects.

## Quick Start

```bash
npm install --cache /tmp/npm-cache  # Use cache flag in WSL2
npm run build:core                   # Build the core library first
```

## Architecture

Monorepo with npm workspaces:
- `packages/core` (@how-do-we-drink/core) — PixiJS v8 renderer + Matter.js physics + audio analysis + game logic
- `packages/electron` (@how-do-we-drink/electron) — Electron desktop app with system audio capture
- `packages/vscode` (how-do-we-drink-vscode) — VS Code extension with mic-based audio fallback

## Key Technologies

- **PixiJS v8** — WebGL rendering, metaball liquid shader
- **Matter.js** — 2D rigid body physics for liquid particles
- **GSAP** — Timeline-based drink recipe choreography
- **Meyda** — Audio feature extraction (spectralCentroid, ZCR, MFCC, energy)
- **EventEmitter3** — Typed event bus for audio → visual pipeline

## Data Flow

```
Audio → AudioBus → BeatDetector/FeatureExtractor/GenreClassifier
  → BeatReactor (visual params) + GenreStyler (colors) + DrinkSelector (recipe)
  → GameController → SceneManager (PixiJS) + PhysicsWorld (Matter.js)
```

## Genre → Drink Mapping

| Genre | Drink |
|---|---|
| Jazz | Old Fashioned |
| Pop | Margarita / Latte Art |
| Rock | Long Island Iced Tea / Espresso |
| Reggae | Mojito |
| Electronic | Espresso Martini |
| Classical | Pour Over V60 |

## Development

- Core library compiles with `npx tsc --noEmit` (zero errors)
- Sprites use `SpriteData = string[][]` format (hex colors, '' for transparent)
- Physics uses fixed timestep (16.67ms) with accumulator
- Beat detection: bass energy (60-200Hz) onset with 1.5x threshold
- Genre classification: Gaussian scoring on BPM + spectral features, 3-frame consistency gate

## File Structure

- `src/audio/` — Audio pipeline (analyzer, beat detection, feature extraction, genre classification)
- `src/sprites/` — Sprite system (atlas, registry, colorize) + definitions/ (pixel art)
- `src/physics/` — Matter.js wrapper, glass body, liquid particles, spill detection
- `src/rendering/` — PixiJS scenes (table, drink, tool, effects, beat overlays, HUD)
- `src/drinks/` — Recipes, timeline builder, step executor, genre→drink selector
- `src/reactivity/` — Beat reactor, genre styler, intensity tracker
- `src/interaction/` — Drag manager, hit tester, drink interaction (tilt-to-drink)
- `src/game/` — Game loop, state, controller (main orchestrator), constants
- `src/platform/` — Platform bridges (Electron IPC, VS Code postMessage)
