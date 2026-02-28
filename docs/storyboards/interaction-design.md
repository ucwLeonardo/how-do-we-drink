# Interaction Design

All user interactions and their responses. Managed by `DragManager`, `DrinkInteraction`, and `HitTester`.

## Gesture Map

### Tap Glass
- **Trigger**: pointerdown + pointerup within 200ms, no movement > 5px
- **Hit test**: `HitTester.hitTest()` returns target with `id: 'glass'`
- **Response**: glass sprite does a quick wiggle (rotation: 0 -> -3deg -> 3deg -> 0 over 300ms, GSAP ease: elastic.out)
- **Sound**: `clink.ogg`
- **Phase**: any (idle shows no glass, so effectively `making` / `complete` / `emptying`)

### Tap Bottle
- **Trigger**: same as tap glass
- **Hit test**: target with `id: 'bottle'` (registered when bottle is visible during pour steps)
- **Response**: bottle sprite wiggles (same elastic rotation as glass)
- **Sound**: `clink.ogg`
- **Phase**: `making` only (bottles only visible during pour steps)

### Drag Glass
- **Trigger**: pointerdown + pointermove with delta > 5px
- **Hit test**: starts on `id: 'glass'`
- **Response**: glass follows pointer within `DragManager.bounds` (0,0 to SCENE_WIDTH,SCENE_HEIGHT). Liquid particles get a lateral force proportional to drag velocity. On release, glass snaps back to coaster position via ease-out cubic over 300ms.
- **Sound**: `slosh.ogg` (triggered once on drag start, loops while dragging)
- **Phase**: `complete` (primary), `making` (glass repositionable but timeline continues)

### Long-Press Glass (Tilt-to-Drink)
- **Trigger**: pointerdown held > 500ms, then drag upward past `tiltThreshold` (50px)
- **Hit test**: starts on `id: 'glass'`
- **Response**: glass rotates toward the viewer (rotation increases with upward drag distance). Fill level decreases proportional to `drinkProgress`. After 2s hold past threshold, `auto-empty` fires and glass empties completely.
- **Sound**: `gulp.ogg` (triggered when tilt crosses threshold, loops during drink)
- **Phase**: `complete` only (guarded in `handleAutoEmpty`)
- **End**: on pointer release, glass snaps back. If fully emptied, transitions to `emptying` phase.

### Drag Empty Canvas
- **Trigger**: pointerdown + pointermove, but `HitTester.hitTest()` returns null (no target)
- **Response**: in Electron, moves the entire overlay window (`-webkit-app-region: drag` on canvas background). In VS Code, no-op (webview is fixed).
- **Phase**: any

### Click-Through on Transparent Areas
- **Trigger**: pointer event on a fully transparent pixel
- **Response**: event passes through to the desktop/editor behind the overlay
- **Implementation**: Electron uses `setIgnoreMouseEvents(true, { forward: true })` on transparent regions. The `HitTester` is queried first; if no target hit AND the pixel alpha is 0, the event is forwarded.
- **Phase**: any

## Hit Detection Logic

1. Pointer event fires on the PixiJS canvas
2. `DragManager` captures the event coordinates (local to canvas)
3. `HitTester.hitTest(x, y)` checks all registered targets in reverse order (most recently added = highest z-order)
4. If a target is hit, `DragManager` locks onto it and emits drag events
5. If no target is hit, the event is checked for transparency pass-through
6. Targets are registered/removed as sprites enter/leave the scene (glass always registered during `making`/`complete`; bottles registered during pour steps)

## Registered Hit Targets

| Target ID | Registered During | Bounds Source |
|---|---|---|
| `glass` | `startDrink()` | `GLASS_INNER_DIMENSIONS[glassType]` centered at `SCENE_WIDTH/2, GLASS_Y_BASE` |
| `bottle` | `onPour` / `onFill` / `onLayer` callbacks | Bottle sprite bounds at `bottleX, bottleY` |
| `tool` | Tool show callbacks (muddle, stir, etc.) | Tool sprite bounds at animation position |
