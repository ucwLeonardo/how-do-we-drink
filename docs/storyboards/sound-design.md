# Sound Design

Sound event map for UI feedback. All files in `assets/sounds/`, OGG Vorbis format, mono, 44.1kHz.

## Sound Files

| File | Duration | Description | Trigger |
|---|---|---|---|
| `clink.ogg` | ~0.3s | Glass or bottle tap, bright metallic ping | Tap on glass or bottle sprite |
| `rattle.ogg` | ~0.5s | Ice cubes clinking together | `add-ice` step, ice drop into glass |
| `slosh.ogg` | ~0.8s | Liquid sloshing inside glass | Drag glass, lateral movement |
| `gulp.ogg` | ~0.6s | Swallowing / drinking sound | Tilt-to-drink threshold crossed |
| `pour.ogg` | ~1.5s | Steady liquid pouring stream (loopable) | `pour`, `fill`, `layer`, `extract`, `pour-over`, `bloom` steps |
| `thud.ogg` | ~0.2s | Soft placement on bar surface | Glass snap-back to coaster, tool placed down |
| `ice-drop.ogg` | ~0.4s | Single ice cube dropping into liquid | Each ice cube in staggered `add-ice` sequence |
| `fizz.ogg` | ~2.0s | Carbonation hiss (loopable) | Soda water fill (Mojito), cola layer (Long Island) |

## Step-to-Sound Mapping

| Recipe Step | Primary Sound | Secondary Sound |
|---|---|---|
| `pour` | `pour.ogg` (loop for duration) | -- |
| `muddle` | `thud.ogg` (repeat on each press) | -- |
| `stir` | `slosh.ogg` (loop) | -- |
| `shake` | `rattle.ogg` (loop) | `slosh.ogg` (underneath) |
| `strain` | `pour.ogg` | -- |
| `add-ice` | `ice-drop.ogg` (staggered x3) | `rattle.ogg` (on settle) |
| `garnish` | `thud.ogg` | -- |
| `grind` | -- (machine hum from music reactivity) | -- |
| `tamp` | `thud.ogg` (single press) | -- |
| `extract` | `pour.ogg` (loop) | -- |
| `bloom` | `pour.ogg` (short) | -- |
| `pour-over` | `pour.ogg` (loop) | -- |
| `steam-milk` | `fizz.ogg` (steam hiss) | -- |
| `pour-milk` | `pour.ogg` | -- |
| `add-sugar` | `thud.ogg` | -- |
| `squeeze` | `slosh.ogg` (short) | -- |
| `fill` | `pour.ogg` (loop) | `fizz.ogg` if carbonated |
| `layer` | `pour.ogg` (slow loop) | -- |

## Playback Rules

- **Volume**: all UI sounds at 30% volume to stay beneath the user's music
- **Ducking**: if `rms` from audio analysis exceeds 0.6, reduce sound volume to 15%
- **Overlap**: max 3 concurrent UI sounds; oldest gets faded out if limit hit
- **Looping**: `pour.ogg`, `slosh.ogg`, and `fizz.ogg` are designed with seamless loop points; loop for the duration of their recipe step
- **Idle sounds**: during `complete` phase, `rattle.ogg` plays softly on ice-melt frame transitions; `fizz.ogg` plays faintly during carbonation bubble spawns
