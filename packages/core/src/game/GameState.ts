import type { Genre } from '../audio/types.js';
import type { DrinkRecipe } from '../drinks/DrinkRecipe.js';

/** Phases of the game loop. */
export type GamePhase =
  | 'idle'        // Waiting for audio input
  | 'listening'   // Audio connected, analyzing
  | 'preparing'   // Drink recipe is building
  | 'playing'     // Recipe timeline is playing
  | 'interactive' // User can interact with finished drink
  | 'paused';     // Paused state

/** Full game state snapshot. */
export interface GameState {
  phase: GamePhase;
  currentGenre: Genre;
  currentBpm: number;
  currentRecipe: DrinkRecipe | null;
  currentStepIndex: number;
  timelineProgress: number;
  audioConnected: boolean;
  intensity: number;
  beatCount: number;
  spillCount: number;
  particleCount: number;
  fps: number;
  elapsed: number;
  isPaused: boolean;
  drinkCount: number;
  lastDrinkName: string;
}

/** Create the default initial game state. */
export function createInitialGameState(): GameState {
  return {
    phase: 'idle',
    currentGenre: 'jazz',
    currentBpm: 0,
    currentRecipe: null,
    currentStepIndex: -1,
    timelineProgress: 0,
    audioConnected: false,
    intensity: 0,
    beatCount: 0,
    spillCount: 0,
    particleCount: 0,
    fps: 0,
    elapsed: 0,
    isPaused: false,
    drinkCount: 0,
    lastDrinkName: '',
  };
}
