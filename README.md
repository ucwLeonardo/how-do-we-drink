# HowDoWeDrink

Music-reactive cocktail & coffee pixel art animator. Detects music genre from system audio (or mic) and animates the preparation of genre-appropriate drinks in 2D pixel art, with beat-synced glass bouncing, liquid sloshing, and visual effects.

## Genre → Drink Mapping

| Genre | Drink |
|---|---|
| Jazz | Old Fashioned |
| Pop | Margarita / Latte Art |
| Rock | Long Island Iced Tea / Espresso |
| Reggae | Mojito |
| Electronic | Espresso Martini |
| Classical | Pour Over V60 |

## Getting Started

**Prerequisites:** Node.js >= 18

```bash
npm install --cache /tmp/npm-cache   # use cache flag in WSL2
npm run build:core                    # build the core library
```

### Electron (Desktop App)

Captures system audio for genre detection.

```bash
npm run build:electron
npm run dev:electron
```

### VS Code Extension

Uses microphone audio as a fallback.

```bash
npm run build:vscode
```

Then install the built extension in VS Code.

## Architecture

Monorepo with npm workspaces:

```
packages/
  core/       @how-do-we-drink/core — PixiJS v8 renderer + Matter.js physics + audio analysis + game logic
  electron/   @how-do-we-drink/electron — Electron desktop app with system audio capture
  vscode/     how-do-we-drink-vscode — VS Code extension with mic-based audio fallback
```

### Data Flow

```
Audio → AudioBus → BeatDetector / FeatureExtractor / GenreClassifier
  → BeatReactor (visual params) + GenreStyler (colors) + DrinkSelector (recipe)
  → GameController → SceneManager (PixiJS) + PhysicsWorld (Matter.js)
```

### Key Technologies

- **PixiJS v8** — WebGL rendering, metaball liquid shader
- **Matter.js** — 2D rigid body physics for liquid particles
- **GSAP** — Timeline-based drink recipe choreography
- **Meyda** — Audio feature extraction (spectralCentroid, ZCR, MFCC, energy)
- **EventEmitter3** — Typed event bus for audio → visual pipeline

## Project Structure

```
packages/core/src/
  audio/        Audio pipeline (analyzer, beat detection, feature extraction, genre classification)
  sprites/      Sprite system (atlas, registry, colorize) + pixel art definitions
  physics/      Matter.js wrapper, glass body, liquid particles, spill detection
  rendering/    PixiJS scenes (table, drink, tool, effects, beat overlays, HUD)
  drinks/       Recipes, timeline builder, step executor, genre→drink selector
  reactivity/   Beat reactor, genre styler, intensity tracker
  interaction/  Drag manager, hit tester, drink interaction (tilt-to-drink)
  game/         Game loop, state, controller (main orchestrator), constants
  platform/     Platform bridges (Electron IPC, VS Code postMessage)
```

## Scripts

| Command | Description |
|---|---|
| `npm run build` | Build all packages |
| `npm run build:core` | Build the core library |
| `npm run build:electron` | Build the Electron app |
| `npm run build:vscode` | Build the VS Code extension |
| `npm run dev:electron` | Run Electron in dev mode |
| `npm run clean` | Remove all dist and node_modules |

## Technical Notes

- Sprites use `SpriteData = string[][]` format (hex colors, `''` for transparent)
- Physics uses fixed timestep (16.67ms) with accumulator
- Beat detection: bass energy (60–200Hz) onset with 1.5× threshold
- Genre classification: Gaussian scoring on BPM + spectral features, 3-frame consistency gate

## License

Private
