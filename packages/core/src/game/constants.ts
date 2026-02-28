/** Fixed physics timestep in ms (~60fps). */
export const PHYSICS_STEP = 1000 / 60;

/** Maximum liquid particle count. */
export const MAX_PARTICLES = 200;

/** Beat detection threshold multiplier. */
export const BEAT_THRESHOLD = 1.5;

/** Scene dimensions in pixels. */
export const SCENE_WIDTH = 400;
export const SCENE_HEIGHT = 500;

/** Bar surface height in pixels. */
export const TABLE_HEIGHT = 60;

/** Default Y position for glass base (above table). */
export const GLASS_Y_BASE = 380;

/** Maximum dt allowed per frame (seconds). Prevents spiral of death. */
export const MAX_DELTA_TIME = 0.1;

/** Default glass scale factor for sprite rendering. */
export const GLASS_SCALE = 3;

/** Default tool scale factor for sprite rendering. */
export const TOOL_SCALE = 2;

/** Particles to pour per frame during pour steps. */
export const POUR_RATE = 3;

/** Minimum BPM for valid beat tracking. */
export const MIN_BPM = 40;

/** Maximum BPM for valid beat tracking. */
export const MAX_BPM = 220;

/** Number of beat intervals to track for BPM calculation. */
export const BPM_HISTORY_SIZE = 12;

/** Bass frequency range in Hz. */
export const BASS_FREQ_LOW = 60;
export const BASS_FREQ_HIGH = 200;

/** Mid frequency range in Hz. */
export const MID_FREQ_LOW = 200;
export const MID_FREQ_HIGH = 2000;

/** High frequency range in Hz. */
export const HIGH_FREQ_LOW = 2000;
export const HIGH_FREQ_HIGH = 8000;
