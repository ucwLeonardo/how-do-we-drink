# State Machine Flow

Complete lifecycle of the drink animation system. States map to `GamePhase` in `GameState.ts`.

## States

```
  ┌──────────────────────────────────────────────────┐
  │                                                  │
  ▼                                                  │
┌──────┐   audio     ┌───────────┐   genre lock    ┌────────┐
│ idle │ ──detected──▶│ detecting │ ──(5-10s)──────▶│ making │
└──────┘              └───────────┘                 └────────┘
  ▲                       │                            │
  │              silence   │                            │ recipe
  │              timeout   │                            │ complete
  │              (15s)     │                            ▼
  │                        │                       ┌──────────┐
  │                        │                       │ complete  │
  │                        │                       └──────────┘
  │                        │                            │
  │                        │              tilt-to-drink │
  │                        │              or silence    │
  │                        │              timeout (60s) │
  │                        │                            ▼
  │                        │                       ┌──────────┐
  └────────────────────────┴───────────────────────│ emptying │
                                                   └──────────┘
```

## State Descriptions

| State | What Happens | Entry Condition |
|---|---|---|
| **idle** | Empty bar surface with coaster. No glass. Subtle ambient glow on beat if faint audio. | App start, or after emptying completes. |
| **detecting** | Glass appears (genre-appropriate). HUD shows "Listening..." with BPM readout. Genre classifier runs. | Audio stream becomes active (`audioConnected = true`). |
| **making** | GSAP timeline executes recipe steps sequentially. Tools animate, liquids pour, particles spawn. Beat-synced bounce active. | Genre classifier locks (confidence > 0.3, consistent for 3 frames ~5-10s). |
| **complete** | Drink sits on coaster. Idle animations run (ice melt, foam reduce, bubbles, condensation). Beat bounce continues. | Last recipe step finishes (`__complete__` sentinel). |
| **emptying** | Glass tilts, liquid drains, fill level reaches 0. 1s transition. | User long-press tilt-to-drink gesture, or silence timeout (60s). |

## Transitions

| From | To | Trigger | Guard |
|---|---|---|---|
| idle | detecting | `AudioBus` emits first `features` event | `audioConnected` flips to true |
| detecting | making | `GenreClassifier` emits `genre` with confidence > 0.3 | 3-frame consistency gate (~5-10s at 60fps sampling) |
| detecting | idle | No audio for 15s | `rms` stays below 0.01 for 900 frames |
| making | complete | Timeline reaches `__complete__` sentinel | All recipe steps executed |
| making | making | Genre changes mid-recipe | Current timeline killed, new recipe starts from step 0 |
| complete | emptying | User tilt-to-drink gesture | `DrinkInteraction` emits `auto-empty` after 2s hold |
| complete | emptying | Silence timeout | No audio for 60s after completion |
| complete | making | New genre detected | Genre changes while drink is sitting; old drink cleared |
| emptying | idle | Empty animation finishes (1s) | `fillLevel` reaches 0 |
| emptying | detecting | Audio resumes during empty animation | Re-enters detecting after idle |

## Genre Change During Making

When the genre classifier locks onto a new genre while a drink is already being made:
1. `cleanupCurrentDrink()` kills the active GSAP timeline
2. `isPouringLiquid` set to false, tools hidden
3. `liquidSystem.clear()` removes all particles
4. New recipe selected via `selectDrink(genre)`
5. `startDrink(recipe)` begins from scratch with new glass type
