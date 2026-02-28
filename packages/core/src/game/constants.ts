/** Fixed physics timestep: 60 updates per second. */
export const PHYSICS_STEP = 1000 / 60;

/** Maximum number of liquid/effect particles in the scene. */
export const MAX_PARTICLES = 200;

/** Beat detection threshold (spectral flux). */
export const BEAT_THRESHOLD = 1.5;

/** Logical scene width in pixels. */
export const SCENE_WIDTH = 400;

/** Logical scene height in pixels. */
export const SCENE_HEIGHT = 500;

/** Height of the bar table visual at the bottom. */
export const TABLE_HEIGHT = 60;

/** Y position for the glass base (bottom of glass sits here). */
export const GLASS_Y_BASE = 380;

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
