import { EventEmitter } from 'eventemitter3';
import type { Genre, AudioFeatures, BeatEvent, GenreResult } from '../audio/types.js';
import { AudioBus } from '../audio/AudioBus.js';
import { SceneManager } from '../rendering/SceneManager.js';
import { TableScene } from '../rendering/TableScene.js';
import { DrinkScene } from '../rendering/DrinkScene.js';
import { ToolScene } from '../rendering/ToolScene.js';
import { EffectsScene } from '../rendering/EffectsScene.js';
import { BeatEffects } from '../rendering/BeatEffects.js';
import { UILayer } from '../rendering/UILayer.js';
import { PhysicsWorld } from '../physics/PhysicsWorld.js';
import { GlassBody } from '../physics/GlassBody.js';
import { LiquidSystem } from '../physics/LiquidSystem.js';
import { SpillDetector } from '../physics/SpillDetector.js';
import { BeatReactor } from '../reactivity/BeatReactor.js';
import { GenreStyler } from '../reactivity/GenreStyler.js';
import { IntensityTracker } from '../reactivity/IntensityTracker.js';
import { DragManager } from '../interaction/DragManager.js';
import { DrinkInteraction } from '../interaction/DrinkInteraction.js';
import { DrinkTimeline } from '../drinks/DrinkTimeline.js';
import { executeStep } from '../drinks/StepExecutor.js';
import type { StepCallbacks } from '../drinks/StepExecutor.js';
import type { DrinkRecipe, RecipeStep, GlassType } from '../drinks/DrinkRecipe.js';
import { selectDrink } from '../drinks/DrinkSelector.js';
import { GameLoop } from './GameLoop.js';
import { createInitialGameState } from './GameState.js';
import type { GameState, GamePhase } from './GameState.js';
import type { PlatformBridge } from '../platform/PlatformBridge.js';
import {
  SCENE_WIDTH,
  SCENE_HEIGHT,
  TABLE_HEIGHT,
  GLASS_Y_BASE,
  GLASS_SCALE,
  TOOL_SCALE,
  POUR_RATE,
} from './constants.js';
import {
  ROCKS_GLASS,
  MARTINI_GLASS,
  COFFEE_MUG,
  V60_DRIPPER,
  TALL_GLASS,
  COUPE_GLASS,
} from '../sprites/definitions/glassware.js';
import {
  SHAKER,
  MUDDLER,
  BAR_SPOON,
  TAMPER,
  MILK_JUG,
  STEAM_WAND,
} from '../sprites/definitions/tools.js';
import {
  ORANGE_PEEL,
  LIME_WHEEL,
  COFFEE_BEAN_GARNISH,
  MINT_SPRIG,
} from '../sprites/definitions/garnishes.js';
import type { SpriteData } from '../sprites/SpriteData.js';

export interface GameControllerEvents {
  'phase-change': (phase: GamePhase) => void;
  'genre-change': (genre: Genre) => void;
  'drink-start': (recipe: DrinkRecipe) => void;
  'drink-complete': (recipe: DrinkRecipe) => void;
  'step-start': (step: RecipeStep, index: number) => void;
  'step-complete': (step: RecipeStep, index: number) => void;
  'beat': (event: BeatEvent) => void;
  'state-update': (state: GameState) => void;
  'error': (error: Error) => void;
}

/** Map GlassType to sprite data. */
function getGlassSprite(glass: GlassType): { name: string; data: SpriteData } {
  switch (glass) {
    case 'rocks': return { name: 'rocks-glass', data: ROCKS_GLASS };
    case 'martini': return { name: 'martini-glass', data: MARTINI_GLASS };
    case 'coffee-mug': return { name: 'coffee-mug', data: COFFEE_MUG };
    case 'v60': return { name: 'v60-dripper', data: V60_DRIPPER };
    case 'tall': return { name: 'tall-glass', data: TALL_GLASS };
    case 'coupe': return { name: 'coupe-glass', data: COUPE_GLASS };
    default: return { name: 'rocks-glass', data: ROCKS_GLASS };
  }
}

/** Map tool name to sprite data. */
function getToolSprite(tool: string): { name: string; data: SpriteData } {
  switch (tool) {
    case 'shaker': return { name: 'shaker', data: SHAKER };
    case 'muddler': return { name: 'muddler', data: MUDDLER };
    case 'bar-spoon': return { name: 'bar-spoon', data: BAR_SPOON };
    case 'tamper': return { name: 'tamper', data: TAMPER };
    case 'milk-jug': return { name: 'milk-jug', data: MILK_JUG };
    case 'steam-wand': return { name: 'steam-wand', data: STEAM_WAND };
    default: return { name: 'bar-spoon', data: BAR_SPOON };
  }
}

/** Map garnish name to sprite data. */
function getGarnishSprite(garnish: string): { name: string; data: SpriteData } {
  switch (garnish) {
    case 'orange-peel': return { name: 'orange-peel', data: ORANGE_PEEL };
    case 'lime-wheel': return { name: 'lime-wheel', data: LIME_WHEEL };
    case 'coffee-bean': return { name: 'coffee-bean-garnish', data: COFFEE_BEAN_GARNISH };
    case 'mint-sprig': return { name: 'mint-sprig', data: MINT_SPRIG };
    default: return { name: 'lime-wheel', data: LIME_WHEEL };
  }
}

/**
 * GameController -- the main orchestrator.
 *
 * Coordinates audio analysis, physics, rendering, drink recipes,
 * beat reactivity, genre detection, user interaction, and platform messaging.
 *
 * Usage:
 *   const gc = new GameController();
 *   await gc.init(containerElement, bridge);
 *   // ... gc will auto-manage from there
 *   gc.dispose();
 */
export class GameController extends EventEmitter<GameControllerEvents> {
  // State
  private state: GameState;

  // Subsystems
  private gameLoop: GameLoop;
  private sceneManager: SceneManager;
  private audioBus: AudioBus;
  private physicsWorld: PhysicsWorld;
  private liquidSystem: LiquidSystem | null = null;
  private glassBody: GlassBody | null = null;
  private spillDetector: SpillDetector;
  private beatReactor: BeatReactor;
  private genreStyler: GenreStyler;
  private intensityTracker: IntensityTracker;
  private drinkTimeline: DrinkTimeline;
  private dragManager: DragManager;
  private drinkInteraction: DrinkInteraction;

  // Rendering scenes
  private tableScene: TableScene | null = null;
  private drinkScene: DrinkScene | null = null;
  private toolScene: ToolScene | null = null;
  private effectsScene: EffectsScene | null = null;
  private beatEffects: BeatEffects | null = null;
  private uiLayer: UILayer | null = null;

  // Platform
  private bridge: PlatformBridge | null = null;

  // Internal flags
  private initialized = false;
  private pouringActive = false;
  private currentLiquidColor = 0xd4a574;

  constructor() {
    super();
    this.state = createInitialGameState();
    this.gameLoop = new GameLoop();
    this.sceneManager = new SceneManager();
    this.audioBus = new AudioBus();
    this.physicsWorld = new PhysicsWorld();
    this.spillDetector = new SpillDetector();
    this.beatReactor = new BeatReactor();
    this.genreStyler = new GenreStyler();
    this.intensityTracker = new IntensityTracker();
    this.drinkTimeline = new DrinkTimeline();
    this.dragManager = new DragManager();
    this.drinkInteraction = new DrinkInteraction();
  }

  /**
   * Initialize all subsystems and start the game loop.
   * @param container - DOM element to mount the PixiJS canvas into
   * @param bridge - Platform-specific bridge for audio/messaging
   */
  async init(container: HTMLElement, bridge: PlatformBridge): Promise<void> {
    if (this.initialized) return;
    this.bridge = bridge;

    try {
      // 1. Initialize rendering
      await this.sceneManager.init(container, SCENE_WIDTH, SCENE_HEIGHT);
      const app = this.sceneManager.getApp();

      // 2. Create scene layers
      this.tableScene = new TableScene(
        this.sceneManager.getLayer('table'),
        SCENE_WIDTH,
        SCENE_HEIGHT,
        TABLE_HEIGHT,
      );
      this.tableScene.addCoaster(SCENE_WIDTH / 2, SCENE_HEIGHT - TABLE_HEIGHT);

      this.drinkScene = new DrinkScene(
        this.sceneManager.getLayer('drink'),
        SCENE_WIDTH,
        SCENE_HEIGHT,
      );
      await this.drinkScene.init(app);

      this.toolScene = new ToolScene(this.sceneManager.getLayer('tool'));

      this.effectsScene = new EffectsScene(this.sceneManager.getLayer('effects'));

      this.beatEffects = new BeatEffects(
        this.sceneManager.getLayer('effects'),
        SCENE_WIDTH,
        SCENE_HEIGHT,
      );

      this.uiLayer = new UILayer(
        this.sceneManager.getLayer('ui'),
        SCENE_WIDTH,
      );

      // 3. Initialize physics
      this.liquidSystem = new LiquidSystem(this.physicsWorld.getWorld());

      // 4. Set up input
      const canvas = this.sceneManager.getCanvas();
      if (canvas) {
        this.dragManager.attach(canvas);
        this.drinkInteraction.attach(this.dragManager);
      }

      // 5. Wire up audio events
      this.wireAudioEvents();

      // 6. Wire up interaction events
      this.wireInteractionEvents();

      // 7. Wire up drink timeline events
      this.wireDrinkTimelineEvents();

      // 8. Wire up platform messaging
      this.wirePlatformMessages();

      // 9. Start game loop
      this.gameLoop.onUpdate((dt) => this.update(dt));
      this.gameLoop.start();

      // 10. Try to connect audio
      this.setPhase('idle');
      await this.connectAudio();

      this.initialized = true;
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err));
      this.emit('error', error);
      console.error('[GameController] Init error:', error);
    }
  }

  // ---- Audio Connection ----

  private async connectAudio(): Promise<void> {
    if (!this.bridge) return;

    try {
      const { audioCtx, source } = await this.bridge.getAudioStream();
      await this.audioBus.start(audioCtx, source);
      this.state.audioConnected = true;
      this.setPhase('listening');
    } catch (err) {
      console.warn('[GameController] Audio connection failed:', err);
      // Still functional without audio -- can use manual controls
      this.state.audioConnected = false;
    }
  }

  // ---- Event Wiring ----

  private wireAudioEvents(): void {
    this.audioBus.on('beat', (event: BeatEvent) => {
      this.state.beatCount++;
      this.beatReactor.onBeat(event.strength);
      this.emit('beat', event);

      // Splash liquid on beat
      if (this.liquidSystem && this.state.phase === 'interactive') {
        this.liquidSystem.applyForce(0, -this.beatReactor.liquidSplashForce);
      }
    });

    this.audioBus.on('bpm', (bpm: number) => {
      this.state.currentBpm = bpm;
      this.uiLayer?.setBpm(bpm);
    });

    this.audioBus.on('genre', (result: GenreResult) => {
      this.handleGenreChange(result.genre);
    });

    this.audioBus.on('features', (features: AudioFeatures) => {
      this.beatReactor.setRms(features.rms);
      this.intensityTracker.push(features.energy);
      this.state.intensity = this.intensityTracker.getIntensity();
    });
  }

  private wireInteractionEvents(): void {
    this.drinkInteraction.on('tilt-drink', (angle: number) => {
      if (this.drinkScene) {
        // Rotate the glass container
        this.drinkScene.getContainer().rotation = angle;
      }
    });

    this.drinkInteraction.on('auto-empty', () => {
      // Spill liquid when tilted too far
      if (this.liquidSystem) {
        this.liquidSystem.applyForce(0.005, -0.002);
      }
      this.effectsScene?.spawnSplash(
        SCENE_WIDTH / 2,
        GLASS_Y_BASE - 20,
        3,
      );
    });

    this.drinkInteraction.on('snap-back', () => {
      if (this.drinkScene) {
        this.drinkScene.getContainer().rotation = 0;
      }
    });
  }

  private wireDrinkTimelineEvents(): void {
    this.drinkTimeline.onStepStart = (step: RecipeStep, index: number) => {
      this.state.currentStepIndex = index;
      this.emit('step-start', step, index);
      this.executeCurrentStep(step);
    };

    this.drinkTimeline.onStepComplete = (step: RecipeStep, index: number) => {
      this.emit('step-complete', step, index);

      // Stop pouring between steps
      this.pouringActive = false;
    };

    this.drinkTimeline.onComplete = () => {
      const recipe = this.drinkTimeline.getRecipe();
      if (recipe) {
        this.emit('drink-complete', recipe);
        this.state.drinkCount++;
      }
      this.toolScene?.hideTool();
      this.setPhase('interactive');
    };
  }

  private wirePlatformMessages(): void {
    if (!this.bridge) return;

    this.bridge.onMessage((msg: any) => {
      if (!msg || !msg.type) return;

      switch (msg.type) {
        case 'set-genre':
          if (msg.genre) this.setGenre(msg.genre);
          break;
        case 'simulate-beat':
          this.simulateBeat(msg.strength ?? 0.8);
          break;
        case 'pause':
          this.pause();
          break;
        case 'resume':
          this.resume();
          break;
        case 'get-state':
          this.bridge?.postMessage({ type: 'state', state: this.state });
          break;
      }
    });
  }

  // ---- Genre Change ----

  private handleGenreChange(genre: Genre): void {
    if (genre === this.state.currentGenre && this.state.phase === 'playing') {
      return; // Don't restart if same genre during playback
    }

    this.state.currentGenre = genre;
    this.genreStyler.setGenre(genre);
    this.uiLayer?.setGenre(genre);
    this.emit('genre-change', genre);

    // Select and start a new drink
    const recipe = selectDrink(genre, this.state.lastDrinkName);
    this.startDrink(recipe);
  }

  // ---- Drink Recipe Execution ----

  private startDrink(recipe: DrinkRecipe): void {
    // Clean up previous
    this.drinkTimeline.dispose();
    this.liquidSystem?.clear();
    this.toolScene?.hideTool();
    this.effectsScene?.clearFoam();

    this.state.currentRecipe = recipe;
    this.state.lastDrinkName = recipe.name;
    this.currentLiquidColor = recipe.liquidColor;
    this.uiLayer?.setDrinkName(recipe.name);

    this.setPhase('preparing');
    this.emit('drink-start', recipe);

    // Build and play timeline
    this.drinkTimeline.build(recipe);
    this.setPhase('playing');
    this.drinkTimeline.play();
  }

  private executeCurrentStep(step: RecipeStep): void {
    const callbacks = this.createStepCallbacks();
    executeStep(step, callbacks);
  }

  private createStepCallbacks(): StepCallbacks {
    const glassX = SCENE_WIDTH / 2;
    const glassY = GLASS_Y_BASE;

    return {
      onSetGlass: (glass: GlassType) => {
        const { name, data } = getGlassSprite(glass);
        this.drinkScene?.setGlass(name, data, GLASS_SCALE);
        this.drinkScene?.setGlassPosition(glassX, glassY);

        // Set up physics glass body
        if (this.glassBody) {
          this.physicsWorld.removeBody(this.glassBody.getComposite());
          this.glassBody.dispose();
        }
        const spriteHeight = data.length * GLASS_SCALE;
        const spriteWidth = (data[0]?.length ?? 16) * GLASS_SCALE;
        this.glassBody = new GlassBody(
          glassX,
          glassY - spriteHeight / 2,
          spriteWidth,
          spriteHeight,
        );
        this.physicsWorld.addBody(this.glassBody.getComposite());
      },

      onAddIce: () => {
        this.effectsScene?.spawnSplash(glassX, glassY - 30, 3);
      },

      onPourSpirit: (_bottle: string, _amount: number) => {
        this.pouringActive = true;
      },

      onPourMixer: (_mixer: string, _amount: number) => {
        this.pouringActive = true;
      },

      onPourLiqueur: (_bottle: string, _amount: number) => {
        this.pouringActive = true;
      },

      onMuddle: (tool: string) => {
        const { name, data } = getToolSprite(tool);
        this.toolScene?.showTool(name, data, glassX, glassY - 40, TOOL_SCALE);
        this.toolScene?.animateMuddle(2);
      },

      onStir: (tool: string) => {
        const { name, data } = getToolSprite(tool);
        this.toolScene?.showTool(name, data, glassX, glassY - 20, TOOL_SCALE);
        this.toolScene?.animateStir(3);
      },

      onShake: (tool: string) => {
        const { name, data } = getToolSprite(tool);
        this.toolScene?.showTool(name, data, glassX - 40, glassY - 60, TOOL_SCALE);
        this.toolScene?.animateShake(2.5);
      },

      onStrain: () => {
        this.pouringActive = true;
        this.effectsScene?.spawnSplash(glassX, glassY - 30, 4);
      },

      onGarnish: (garnish: string) => {
        const { name, data } = getGarnishSprite(garnish);
        this.drinkScene?.setGarnish(
          name,
          data,
          glassX + 15,
          glassY - 50,
          2,
        );
      },

      onAddSugar: (_amount: number) => {
        // Small visual effect for sugar
        this.effectsScene?.spawnSplash(glassX, glassY - 25, 2);
      },

      onGrindCoffee: () => {
        this.effectsScene?.spawnSteam(glassX, glassY - 80, 2);
      },

      onTamp: (_pressure: number) => {
        const { name, data } = getToolSprite('tamper');
        this.toolScene?.showTool(name, data, glassX, glassY - 30, TOOL_SCALE);
        this.toolScene?.animateMuddle(1.5);
      },

      onBrewEspresso: (_time: number, _yieldMl: number) => {
        this.pouringActive = true;
        this.effectsScene?.spawnSteam(glassX, glassY - 60, 4);
      },

      onSteamMilk: (_temp: number) => {
        const { name, data } = getToolSprite('steam-wand');
        this.toolScene?.showTool(name, data, glassX + 30, glassY - 40, TOOL_SCALE);
        this.effectsScene?.spawnSteam(glassX + 30, glassY - 50, 5);
      },

      onPourWater: (_amount: number, _pattern: string) => {
        this.pouringActive = true;
        this.effectsScene?.spawnSteam(glassX, glassY - 60, 2);
      },

      onBloom: (_waterAmount: number) => {
        this.pouringActive = true;
        this.effectsScene?.spawnSteam(glassX, glassY - 50, 3);
      },

      onLatteArt: (_pattern: string) => {
        this.pouringActive = true;
        const { name, data } = getToolSprite('milk-jug');
        this.toolScene?.showTool(name, data, glassX + 10, glassY - 40, TOOL_SCALE);
        this.toolScene?.animatePour(glassX, glassY - 20, 4);
      },
    };
  }

  // ---- Main Update Loop ----

  private update(dt: number): void {
    if (this.state.isPaused) return;

    this.state.elapsed += dt;
    this.state.fps = this.gameLoop.getFps();

    // Update subsystems
    this.beatReactor.update(dt);
    this.genreStyler.update(dt);
    this.physicsWorld.update(dt);
    this.toolScene?.update(dt);
    this.effectsScene?.update(dt);
    this.beatEffects?.update(dt);

    // Interaction
    const tiltAngle = this.drinkInteraction.update(dt);
    if (tiltAngle !== 0 && this.drinkScene) {
      this.drinkScene.getContainer().rotation = tiltAngle;
    }

    // Pour liquid particles during pour steps
    if (this.pouringActive && this.liquidSystem) {
      this.liquidSystem.pour(
        SCENE_WIDTH / 2 + (Math.random() - 0.5) * 10,
        GLASS_Y_BASE - 80,
        0,
        2,
        POUR_RATE,
      );
    }

    // Update liquid physics
    if (this.liquidSystem) {
      this.liquidSystem.update(SCENE_HEIGHT + 50);
      this.state.particleCount = this.liquidSystem.getActiveCount();

      // Render liquid
      const particles = this.liquidSystem.getActiveParticles();
      const palette = this.genreStyler.getCurrentPalette();
      this.drinkScene?.updateLiquid(particles, this.currentLiquidColor);

      // Spill detection
      if (this.glassBody) {
        const bounds = this.glassBody.getInnerBounds();
        const spills = this.spillDetector.checkSpills(particles, bounds);
        if (spills > 0) {
          this.state.spillCount += spills;
          this.effectsScene?.spawnSplash(
            SCENE_WIDTH / 2,
            GLASS_Y_BASE,
            spills,
          );
        }
      }
    }

    // Beat reactivity visuals
    if (this.beatReactor.bounceOffset !== 0) {
      this.drinkScene?.setBounce(this.beatReactor.bounceOffset);
    }
    if (this.beatReactor.shakeIntensity > 0) {
      this.drinkScene?.setShake(this.beatReactor.shakeIntensity);
    }
    if (this.beatReactor.colorPulse > 0 && this.beatEffects) {
      const palette = this.genreStyler.getCurrentPalette();
      this.beatEffects.flash(this.beatReactor.colorPulse);
      this.beatEffects.pulse(palette.accent);
    }
    if (this.beatReactor.tableVibration > 0) {
      this.tableScene?.setVibration(this.beatReactor.tableVibration);
    }

    // Update timeline progress
    if (this.drinkTimeline.isActive()) {
      const duration = this.drinkTimeline.getDuration();
      if (duration > 0) {
        this.state.timelineProgress =
          this.drinkTimeline.getTime() / duration;
      }
    }

    // Emit state update for external consumers
    this.emit('state-update', { ...this.state });

    // Platform state sync
    this.bridge?.postMessage({ type: 'state-update', state: this.state });
  }

  // ---- Phase Management ----

  private setPhase(phase: GamePhase): void {
    if (this.state.phase === phase) return;
    this.state.phase = phase;
    this.emit('phase-change', phase);
  }

  // ---- Public API / Manual Controls ----

  /** Manually simulate a beat event. */
  simulateBeat(strength = 0.8): void {
    const event: BeatEvent = {
      time: performance.now() / 1000,
      strength,
      isBass: true,
    };
    this.state.beatCount++;
    this.beatReactor.onBeat(strength);
    this.emit('beat', event);

    if (this.liquidSystem && this.state.phase === 'interactive') {
      this.liquidSystem.applyForce(0, -this.beatReactor.liquidSplashForce);
    }
  }

  /** Manually set the genre (triggers drink selection). */
  setGenre(genre: Genre): void {
    this.handleGenreChange(genre);
  }

  /** Pause the game loop and timeline. */
  pause(): void {
    this.state.isPaused = true;
    this.drinkTimeline.pause();
    this.setPhase('paused');
  }

  /** Resume the game loop and timeline. */
  resume(): void {
    this.state.isPaused = false;
    this.drinkTimeline.resume();
    this.setPhase(this.drinkTimeline.isActive() ? 'playing' : 'interactive');
  }

  /** Get a snapshot of current game state. */
  getState(): GameState {
    return { ...this.state };
  }

  /** Get the scene manager for external access. */
  getSceneManager(): SceneManager {
    return this.sceneManager;
  }

  /** Get the audio bus for external access. */
  getAudioBus(): AudioBus {
    return this.audioBus;
  }

  /** Clean up all resources. */
  dispose(): void {
    this.gameLoop.dispose();
    this.drinkTimeline.dispose();
    this.audioBus.dispose();
    this.dragManager.dispose();
    this.drinkInteraction.dispose();

    this.tableScene?.dispose();
    this.drinkScene?.dispose();
    this.toolScene?.dispose();
    this.effectsScene?.dispose();
    this.beatEffects?.dispose();
    this.uiLayer?.dispose();

    this.liquidSystem?.dispose();
    this.glassBody?.dispose();
    this.physicsWorld.dispose();

    this.sceneManager.destroy();
    this.removeAllListeners();

    this.initialized = false;
  }
}
