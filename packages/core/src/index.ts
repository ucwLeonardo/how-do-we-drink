// ── Audio ────────────────────────────────────────────────────────────────
export {
  AudioAnalyzer,
  AudioBus,
  BeatDetector,
  FeatureExtractor,
  GenreClassifier,
  SoundManager,
} from './audio/index';
export type {
  AudioBusEvents,
  AudioFeatures,
  BeatEvent,
  Genre,
  GenreResult,
  SoundName,
} from './audio/index';

// ── Physics ──────────────────────────────────────────────────────────────
export {
  PhysicsWorld,
  GlassBody,
  LiquidSystem,
  SpillDetector,
} from './physics/index';
export type { InnerBounds, LiquidParticle, SpillCallback } from './physics/index';

// ── Rendering ────────────────────────────────────────────────────────────
export {
  SceneManager,
  TableScene,
  DrinkScene,
  MetaballRenderer,
  ToolScene,
  EffectsScene,
  BeatEffects,
  UILayer,
  IdleAnimationManager,
} from './rendering/index';
export type { LayerName, ItemOptions, IdleConfig } from './rendering/index';

// ── Sprites ──────────────────────────────────────────────────────────────
export * from './sprites/index';

// ── Drinks ───────────────────────────────────────────────────────────────
export {
  buildTimeline,
  executeStep,
  selectDrink,
  allRecipes,
  getAvailableGenres,
  OldFashioned,
  Margarita,
  LongIslandIcedTea,
  Mojito,
  EspressoMartini,
  PourOverV60,
  Espresso,
  LatteArt,
} from './drinks/index';
export type {
  StepType,
  GlassType,
  RecipeStep,
  DrinkRecipe,
  DrinkIdleConfig,
  TimelineCallbackPayload,
  OnStepCallback,
  StepCallbacks,
} from './drinks/index';

// ── Reactivity ───────────────────────────────────────────────────────────
export {
  BeatReactor,
  GenreStyler,
  IntensityTracker,
} from './reactivity/index';
export type { GenrePalette } from './reactivity/index';

// ── Interaction ──────────────────────────────────────────────────────────
export {
  DragManager,
  HitTester,
  pointInAABB,
  aabbOverlap,
  DrinkInteraction,
  InteractionController,
  OverlayHitDetector,
} from './interaction/index';
export type {
  DragEvent,
  DragBounds,
  AABB,
  HitTarget,
  DrinkInteractionConfig,
} from './interaction/index';

// ── Game ─────────────────────────────────────────────────────────────────
export {
  PHYSICS_STEP,
  MAX_PARTICLES,
  BEAT_THRESHOLD,
  SCENE_WIDTH,
  SCENE_HEIGHT,
  TABLE_HEIGHT,
  GLASS_Y_BASE,
  GLASS_Y_RATIO,
  TABLE_HEIGHT_RATIO,
  GLASS_CENTER_X_RATIO,
  MAX_DELTA_TIME,
  GRAVITY,
  FILL_SPEED,
  SPILL_THRESHOLD,
  MIN_BPM,
  MAX_BPM,
  FFT_SIZE,
  SCENE_TRANSITION_DURATION,
  ICE_CUBE_SIZE,
  MAX_ICE_CUBES,
  GENRE_DETECT_MIN_SECONDS,
  GENRE_DETECT_MAX_SECONDS,
  SILENCE_TIMEOUT_SECONDS,
  GENRE_DETECT_CONFIDENCE,
  createInitialGameState,
  GameLoop,
  GameController,
} from './game/index';
export type { GameState, GamePhase, UpdateCallback } from './game/index';

// ── Platform ─────────────────────────────────────────────────────────────
export { ElectronBridge, VSCodeBridge } from './platform/index';
export type { PlatformBridge } from './platform/index';
