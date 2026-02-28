# Overlay Layout

Dynamic sizing and positioning for the transparent desktop overlay.

## Default Dimensions

- **Target area**: 1/9 of the screen (screen width / 3 by screen height / 3)
- **1080p (1920x1080)**: 640x360
- **1440p (2560x1440)**: 853x480
- **4K (3840x2160)**: 1280x720
- **Minimum size**: 200x150 (below this, sprites become unreadable)
- **Maximum size**: half the screen in either dimension

## Logical vs Physical Resolution

- Logical scene: `SCENE_WIDTH=400` x `SCENE_HEIGHT=500` (from `constants.ts`)
- PixiJS `resizeTo` is set to the container element; the renderer scales the logical scene to fit
- Aspect ratio is maintained at 4:5 (width:height); letterboxing fills with transparent pixels
- On high-DPI displays, `resolution` is set to `window.devicePixelRatio` for sharp pixel art

## Position

- **Default**: bottom-right corner of the primary display, 16px margin from screen edges
- **User-draggable**: dragging empty canvas area repositions the entire Electron window
- **Persisted**: window position saved to `electron-store` on move; restored on next launch
- **Multi-monitor**: constrained to the monitor the window is currently on

## Canvas Properties

- **Background**: fully transparent (`backgroundAlpha: 0` in PixiJS Application config)
- **Electron window**: `transparent: true`, `frame: false`, `alwaysOnTop: true`
- **VS Code webview**: transparent background via webview CSS, fixed position in sidebar or panel

## Resize Behavior

- **User resize**: Electron window is resizable via corner handles (native OS resize)
- **Min constraint**: 200x150 enforced via `BrowserWindow.setMinimumSize()`
- **On resize**: PixiJS renderer auto-scales via `resizeTo`. Physics bounds (`DragManager.setBounds`) and glass position (`GLASS_Y_BASE`) recalculate proportionally.
- **Bar surface**: `TABLE_HEIGHT` (60px logical) scales with the scene; always anchored to bottom
- **Glass position**: `GLASS_Y_BASE` stays at 76% of scene height (380/500)

## Layer Stack (z-order, bottom to top)

| Layer | Content | Z |
|---|---|---|
| `table` | Bar surface, coaster | 0 |
| `drink` | Glass sprite, liquid metaballs, garnish, crema/latte art | 1 |
| `tool` | Bottles, tools, machines (animated during recipe steps) | 2 |
| `effects` | Splash, steam, bubbles, pour streams, ingredient drops | 3 |
| `beat` | Beat flash overlay, color pulse | 4 |
| `ui` | BPM readout, genre label, drink name | 5 |

## Click-Through

- Transparent pixels (alpha = 0) pass pointer events to the OS / editor beneath
- Electron: `win.setIgnoreMouseEvents(true, { forward: true })` toggled per-pixel via `mousemove` handler that samples the canvas alpha at cursor position
- Opaque regions (glass, bar surface, UI text) capture pointer events normally
