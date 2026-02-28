/** Fixed physics timestep: 60 updates per second. */
export const PHYSICS_STEP = 1000 / 60;

/** Maximum number of liquid/effect particles in the scene. */
export const MAX_PARTICLES = 350;

/** Beat detection threshold (spectral flux). */
export const BEAT_THRESHOLD = 1.5;

/**
 * Default logical scene dimensions.
 * In overlay mode, actual dimensions come from the Electron window
 * (dynamically calculated as ~1/9 of screen area).
 * These serve as fallback defaults and reference values.
 */
export const SCENE_WIDTH = 400;
export const SCENE_HEIGHT = 500;

/** Height of the bar table visual at the bottom. */
export const TABLE_HEIGHT = 60;

/** Y position for the glass base (bottom of glass sits here). */
export const GLASS_Y_BASE = 380;

/**
 * Normalized position ratios (0-1) for dynamic sizing.
 * All sprite positions should use these ratios multiplied by actual scene dimensions.
 */
export const GLASS_Y_RATIO = 0.76; // 380/500
export const TABLE_HEIGHT_RATIO = 0.12; // 60/500
export const GLASS_CENTER_X_RATIO = 0.5;

/** Maximum delta time per frame (in seconds). Prevents spiral of death. */
export const MAX_DELTA_TIME = 0.1;

/** Gravity constant for particle physics (pixels/s^2). */
export const GRAVITY = 980;

/** Default liquid fill speed (units per second). */
export const FILL_SPEED = 0.15;

/** Spill detection: liquid level threshold that triggers overflow. */
export const SPILL_THRESHOLD = 0.98;

/** Minimum BPM for tempo detection fallback. */
export const MIN_BPM = 60;

/** Maximum BPM for tempo detection fallback. */
export const MAX_BPM = 200;

/** Number of audio FFT bins. */
export const FFT_SIZE = 256;

/** Background scene transition duration (seconds). */
export const SCENE_TRANSITION_DURATION = 1.5;

/** Ice cube size in pixels. */
export const ICE_CUBE_SIZE = 20;

/** Maximum number of ice cubes per glass. */
export const MAX_ICE_CUBES = 6;

// ── Genre Detection Constants ──────────────────────────────────────────

/** Minimum seconds of consistent genre detection before committing to a drink. */
export const GENRE_DETECT_MIN_SECONDS = 5;

/** Maximum seconds to wait during detection before forcing a commit. */
export const GENRE_DETECT_MAX_SECONDS = 10;

/** Seconds of silence before returning to idle from detecting phase. */
export const SILENCE_TIMEOUT_SECONDS = 10;

/** Minimum confidence required to count a genre vote during detection. */
export const GENRE_DETECT_CONFIDENCE = 0.3;
