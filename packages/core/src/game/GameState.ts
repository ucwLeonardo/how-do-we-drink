import type { DrinkRecipe, RecipeStep } from '../drinks/DrinkRecipe';

export type GamePhase = 'idle' | 'detecting' | 'making' | 'complete' | 'emptying';

/**
 * GameState is the single source of truth for all game-related state.
 * It is a plain data object -- no methods, just values.
 * The GameController is responsible for mutating it.
 */
export interface GameState {
  /** Current game phase. */
  phase: GamePhase;

  /** Currently selected drink recipe, or null if idle. */
  currentDrink: DrinkRecipe | null;

  /** Detected or assigned music genre. */
  currentGenre: string;

  /** Fill level of the glass, 0 (empty) to 1 (full). */
  fillLevel: number;

  /** Current BPM from audio analysis. */
  bpm: number;

  /** Current RMS energy from audio, 0-1. */
  rms: number;

  /** Current beat strength from the latest beat detection event. */
  beatStrength: number;

  /** Index of the current step in the recipe. */
  currentStepIndex: number;

  /** Current active step, or null. */
  currentStep: RecipeStep | null;

  /** Whether the glass is being tilted/drunk from. */
  isTilting: boolean;

  /** How many drinks have been completed this session. */
  drinksCompleted: number;

  /** Whether audio input is connected and active. */
  audioConnected: boolean;

  /** Total elapsed session time in seconds. */
  elapsedTime: number;

  /** Number of ice cubes currently in the glass. */
  iceCubeCount: number;

  /** Whether the shaker animation is active. */
  isShaking: boolean;

  /** The current liquid color in the glass (hex). */
  liquidColor: string;

  /** Timestamp when detection phase started (performance.now()). */
  detectingStartTime: number;

  /** Genre being accumulated during detection. */
  detectingGenre: string;

  /** Whether idle animations (ice melting, foam, bubbles) are active. */
  idleAnimationsActive: boolean;

  /** Timestamp when the complete phase started (performance.now()). */
  completePhaseTime: number;
}

/**
 * Creates a fresh default game state.
 */
export function createInitialGameState(): GameState {
  return {
    phase: 'idle',
    currentDrink: null,
    currentGenre: '',
    fillLevel: 0,
    bpm: 0,
    rms: 0,
    beatStrength: 0,
    currentStepIndex: -1,
    currentStep: null,
    isTilting: false,
    drinksCompleted: 0,
    audioConnected: false,
    elapsedTime: 0,
    iceCubeCount: 0,
    isShaking: false,
    liquidColor: '#000000',
    detectingStartTime: 0,
    detectingGenre: '',
    idleAnimationsActive: false,
    completePhaseTime: 0,
  };
}
