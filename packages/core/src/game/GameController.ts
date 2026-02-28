import EventEmitter from 'eventemitter3';
import type gsap from 'gsap';

import type { PlatformBridge } from '../platform/PlatformBridge';
import type { DrinkRecipe, RecipeStep } from '../drinks/DrinkRecipe';
import type { AudioFeatures, BeatEvent, GenreResult } from '../audio/types';

import { AudioBus } from '../audio/AudioBus';
import { PhysicsWorld } from '../physics/PhysicsWorld';
import { LiquidSystem } from '../physics/LiquidSystem';
import { GlassBody } from '../physics/GlassBody';
import { SpillDetector } from '../physics/SpillDetector';
import { SceneManager } from '../rendering/SceneManager';
import { DrinkScene } from '../rendering/DrinkScene';
import { TableScene } from '../rendering/TableScene';
import { ToolScene } from '../rendering/ToolScene';
import { EffectsScene } from '../rendering/EffectsScene';
import { BeatEffects } from '../rendering/BeatEffects';
import { UILayer } from '../rendering/UILayer';
import { BeatReactor } from '../reactivity/BeatReactor';
import { GenreStyler } from '../reactivity/GenreStyler';
import { IntensityTracker } from '../reactivity/IntensityTracker';
import { DragManager } from '../interaction/DragManager';
import { DrinkInteraction } from '../interaction/DrinkInteraction';
import { HitTester } from '../interaction/HitTester';
import { selectDrink } from '../drinks/DrinkSelector';
import { buildTimeline } from '../drinks/DrinkTimeline';
import { executeStep } from '../drinks/StepExecutor';
import { GameLoop } from './GameLoop';
import { createInitialGameState } from './GameState';
import type { GameState, GamePhase } from './GameState';

import {
  SCENE_WIDTH,
  SCENE_HEIGHT,
  TABLE_HEIGHT,
  GLASS_Y_BASE,
  FILL_SPEED,
  SPILL_THRESHOLD,
  BEAT_THRESHOLD,
} from './constants';

// Sprite imports for glass mapping
import {
  ROCKS_GLASS,
  MARTINI_GLASS,
  TALL_GLASS,
  COFFEE_MUG,
  V60_DRIPPER,
  COUPE_GLASS,
  MUDDLER,
  BAR_SPOON,
  SHAKER,
  TAMPER,
  WHISKEY_BOTTLE,
  TEQUILA_BOTTLE,
  RUM_BOTTLE,
  VODKA_BOTTLE,
  COFFEE_LIQUEUR_BOTTLE,
  ORANGE_PEEL,
  LIME_WHEEL,
  COFFEE_BEAN_GARNISH,
  MINT_SPRIG,
} from '../sprites/index';

import type { GlassType } from '../drinks/DrinkRecipe';
import type { SpriteData } from '../sprites/SpriteData';

// ── Lookup tables ──────────────────────────────────────────────────────

const GLASS_SPRITE_MAP: Record<GlassType, SpriteData> = {
  rocks: ROCKS_GLASS,
  martini: MARTINI_GLASS,
  tall: TALL_GLASS,
  mug: COFFEE_MUG,
  v60: V60_DRIPPER,
  coupe: COUPE_GLASS,
};

const GLASS_INNER_DIMENSIONS: Record<GlassType, { w: number; h: number }> = {
  rocks: { w: 40, h: 50 },
  martini: { w: 50, h: 40 },
  tall: { w: 34, h: 70 },
  mug: { w: 40, h: 45 },
  v60: { w: 44, h: 50 },
  coupe: { w: 46, h: 36 },
};

const TOOL_SPRITE_MAP: Record<string, SpriteData> = {
  muddler: MUDDLER,
  'bar spoon': BAR_SPOON,
  shaker: SHAKER,
  tamper: TAMPER,
};

const INGREDIENT_BOTTLE_MAP: Record<string, SpriteData> = {
  whiskey: WHISKEY_BOTTLE,
  tequila: TEQUILA_BOTTLE,
  rum: RUM_BOTTLE,
  vodka: VODKA_BOTTLE,
  kahlua: COFFEE_LIQUEUR_BOTTLE,
  'triple sec': VODKA_BOTTLE, // Reuse vodka bottle for triple sec
  gin: VODKA_BOTTLE,
};

const GARNISH_SPRITE_MAP: Record<string, SpriteData> = {
  'orange peel': ORANGE_PEEL,
  'lime wheel': LIME_WHEEL,
  'coffee beans': COFFEE_BEAN_GARNISH,
  'mint sprig': MINT_SPRIG,
};

// ── Events ─────────────────────────────────────────────────────────────

interface GameControllerEvents {
  'phase-change': (phase: GamePhase) => void;
  'genre-change': (genre: string) => void;
  'drink-start': (recipe: DrinkRecipe) => void;
  'drink-complete': (recipe: DrinkRecipe) => void;
  'step-change': (step: RecipeStep, index: number) => void;
  'beat': (event: BeatEvent) => void;
  'spill': (count: number) => void;
  'error': (error: Error) => void;
}

// ── Main controller ────────────────────────────────────────────────────

/**
 * GameController is the main orchestrator that wires together all systems:
 *
 * - Audio analysis (AudioBus) -> beat detection, genre classification
 * - Physics (PhysicsWorld, GlassBody, LiquidSystem, SpillDetector)
 * - Rendering (SceneManager, DrinkScene, TableScene, ToolScene, EffectsScene, BeatEffects, UILayer)
 * - Reactivity (BeatReactor, GenreStyler, IntensityTracker)
 * - Interaction (DragManager, DrinkInteraction, HitTester)
 * - Drinks (recipe selection, timeline building, step execution)
 * - Game loop (rAF with dt capping)
 *
 * Lifecycle: init() -> (genre changes trigger drinks) -> dispose()
 */
export class GameController extends EventEmitter<GameControllerEvents> {
  // ── State ──────────────────────────────────────────────────────────
  private state: GameState = createInitialGameState();

  // ── Platform ───────────────────────────────────────────────────────
  private bridge: PlatformBridge | null = null;

  // ── Audio ──────────────────────────────────────────────────────────
  private audioBus: AudioBus | null = null;
  private audioContext: AudioContext | null = null;

  // ── Physics ────────────────────────────────────────────────────────
  private physicsWorld: PhysicsWorld | null = null;
  private liquidSystem: LiquidSystem | null = null;
  private glassBody: GlassBody | null = null;
  private spillDetector: SpillDetector | null = null;

  // ── Rendering ──────────────────────────────────────────────────────
  private sceneManager: SceneManager | null = null;
  private drinkScene: DrinkScene | null = null;
  private tableScene: TableScene | null = null;
  private toolScene: ToolScene | null = null;
  private effectsScene: EffectsScene | null = null;
  private beatEffects: BeatEffects | null = null;
  private uiLayer: UILayer | null = null;

  // ── Reactivity ─────────────────────────────────────────────────────
  private beatReactor: BeatReactor | null = null;
  private genreStyler: GenreStyler | null = null;
  private intensityTracker: IntensityTracker | null = null;

  // ── Interaction ────────────────────────────────────────────────────
  private dragManager: DragManager | null = null;
  private drinkInteraction: DrinkInteraction | null = null;
  private hitTester: HitTester | null = null;

  // ── Drink timeline ─────────────────────────────────────────────────
  private drinkTimeline: gsap.core.Timeline | null = null;

  // ── Game loop ──────────────────────────────────────────────────────
  private gameLoop: GameLoop | null = null;

  // ── Pour state ─────────────────────────────────────────────────────
  private isPouringLiquid = false;
  private currentPourColor = '#FFFFFF';
  private pourX = 0;
  private pourY = 0;

  // ══════════════════════════════════════════════════════════════════════
  // INITIALIZATION
  // ══════════════════════════════════════════════════════════════════════

  /**
   * Initialize the entire game.
   *
   * @param container - DOM element to mount the PixiJS canvas into.
   * @param bridge    - Platform bridge for audio/messaging.
   */
  async init(container: HTMLElement, bridge: PlatformBridge): Promise<void> {
    this.bridge = bridge;

    try {
      // 1. Scene manager (PixiJS application + layers)
      this.sceneManager = new SceneManager();
      await this.sceneManager.init(container, SCENE_WIDTH, SCENE_HEIGHT);
      const app = this.sceneManager.getApp();
      const width = this.sceneManager.getWidth();
      const height = this.sceneManager.getHeight();

      // 2. Physics
      this.physicsWorld = new PhysicsWorld();
      this.liquidSystem = new LiquidSystem(this.physicsWorld.getEngine().world);
      this.spillDetector = new SpillDetector();
      this.spillDetector.onSpill = (count) => {
        this.emit('spill', count);
      };

      // 3. Glass body (initial rocks glass, will be swapped per recipe)
      this.createGlassBody('rocks');

      // 4. Rendering scenes
      this.tableScene = new TableScene();
      this.tableScene.init(this.sceneManager.getLayer('table'), width, height);
      this.tableScene.addCoaster(width / 2);

      this.drinkScene = new DrinkScene();
      this.drinkScene.init(this.sceneManager.getLayer('drink'), app);

      this.toolScene = new ToolScene();
      this.toolScene.init(this.sceneManager.getLayer('tool'));

      this.effectsScene = new EffectsScene();
      this.effectsScene.init(this.sceneManager.getLayer('effects'));

      this.beatEffects = new BeatEffects();
      this.beatEffects.init(this.sceneManager.getLayer('effects'), width, height);

      this.uiLayer = new UILayer();
      this.uiLayer.init(this.sceneManager.getLayer('ui'), width);

      // 5. Reactivity
      this.beatReactor = new BeatReactor();
      this.genreStyler = new GenreStyler();
      this.intensityTracker = new IntensityTracker();

      // 6. Interaction
      this.dragManager = new DragManager();
      this.dragManager.attach(app);
      this.dragManager.setBounds({
        minX: 0,
        minY: 0,
        maxX: width,
        maxY: height,
      });

      this.drinkInteraction = new DrinkInteraction({ glassBaseY: GLASS_Y_BASE });
      this.drinkInteraction.attach(this.dragManager);
      this.drinkInteraction.on('auto-empty', this.handleAutoEmpty, this);
      this.drinkInteraction.on('tilt-drink', this.handleTiltDrink, this);
      this.drinkInteraction.on('tilt-end', this.handleTiltEnd, this);

      this.hitTester = new HitTester();

      // 7. Audio bus
      this.audioBus = new AudioBus();
      this.audioBus.on('beat', this.handleBeat, this);
      this.audioBus.on('bpm', this.handleBpmUpdate, this);
      this.audioBus.on('genre', this.handleGenreResult, this);
      this.audioBus.on('features', this.handleFeatures, this);

      // Try to connect audio
      await this.connectAudio();

      // 8. Platform messaging
      this.bridge.onMessage((msg) => this.handlePlatformMessage(msg));

      // 9. Game loop
      this.gameLoop = new GameLoop(this.update.bind(this));
      this.gameLoop.start();

      this.setPhase('idle');
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err));
      this.emit('error', error);
      throw error;
    }
  }

  // ══════════════════════════════════════════════════════════════════════
  // AUDIO CONNECTION
  // ══════════════════════════════════════════════════════════════════════

  private async connectAudio(): Promise<void> {
    if (!this.bridge || !this.audioBus) return;

    try {
      const stream = await this.bridge.getAudioStream();
      this.audioContext = new AudioContext();
      const source = this.audioContext.createMediaStreamSource(stream);
      this.audioBus.start(this.audioContext, source);
      this.state.audioConnected = true;
    } catch {
      // Audio not available -- we'll operate in silent mode
      this.state.audioConnected = false;
    }
  }

  // ══════════════════════════════════════════════════════════════════════
  // GLASS BODY MANAGEMENT
  // ══════════════════════════════════════════════════════════════════════

  private createGlassBody(glassType: GlassType): void {
    // Remove old glass body
    if (this.glassBody && this.physicsWorld) {
      this.physicsWorld.removeBody(this.glassBody.getComposite());
      this.glassBody.dispose();
    }

    const dims = GLASS_INNER_DIMENSIONS[glassType];
    const centerX = SCENE_WIDTH / 2;
    const centerY = GLASS_Y_BASE - dims.h / 2;

    this.glassBody = new GlassBody(centerX, centerY, dims.w, dims.h);
    this.physicsWorld!.addBody(this.glassBody.getComposite());
  }

  // ══════════════════════════════════════════════════════════════════════
  // MAIN UPDATE LOOP
  // ══════════════════════════════════════════════════════════════════════

  private update(dt: number): void {
    this.state.elapsedTime += dt;

    // 1. Physics step (expects milliseconds)
    this.physicsWorld?.update(dt * 1000);
    this.liquidSystem?.update();

    // 2. Beat reactor decay
    this.beatReactor?.update(dt);

    // 3. Genre styler palette transition
    this.genreStyler?.update(dt);

    // 4. Intensity tracker decay
    this.intensityTracker?.update(dt);

    // 5. Drink interaction snap-back
    this.drinkInteraction?.update(dt);

    // 6. Active pour: emit liquid particles
    if (this.isPouringLiquid && this.liquidSystem) {
      this.liquidSystem.pour(this.pourX, this.pourY, this.currentPourColor, 2);
      this.state.fillLevel = Math.min(1, this.state.fillLevel + FILL_SPEED * dt);
    }

    // 7. Apply beat reactor to visuals
    this.applyBeatReactivity();

    // 8. Spill detection
    this.detectSpills();

    // 9. Update rendering scenes
    this.updateRendering(dt);

    // 10. Update UI
    this.updateUI();
  }

  private applyBeatReactivity(): void {
    if (!this.beatReactor) return;

    // Glass bounce
    this.drinkScene?.setBounce(this.beatReactor.bounceOffset);

    // Glass shake
    this.drinkScene?.setShake(this.beatReactor.shakeIntensity);

    // Table vibration
    this.tableScene?.setVibration(this.beatReactor.tableVibration);

    // Beat flash on strong beats
    if (this.beatReactor.colorPulse > 0.5) {
      this.beatEffects?.flash(this.beatReactor.colorPulse);
    }

    // Color pulse with genre accent
    if (this.beatReactor.colorPulse > 0.8) {
      const palette = this.genreStyler?.getCurrentPalette();
      if (palette) {
        this.beatEffects?.pulse(palette.accent);
      }
    }

    // Liquid splash on beat
    if (this.beatReactor.liquidSplashForce > 0.5 && this.liquidSystem) {
      const force = this.beatReactor.liquidSplashForce * 0.00001;
      this.liquidSystem.applyForce(0, -force);
    }
  }

  private detectSpills(): void {
    if (!this.spillDetector || !this.liquidSystem || !this.glassBody) return;

    const particles = this.liquidSystem.getActiveParticles();
    const bounds = this.glassBody.getInnerBounds();
    this.spillDetector.checkSpills(particles, bounds);
  }

  private updateRendering(dt: number): void {
    // Liquid metaball rendering
    if (this.liquidSystem && this.drinkScene) {
      this.drinkScene.updateLiquid(this.liquidSystem.getActiveParticles());
    }

    // Tool animations (GSAP handles its own timing)
    this.toolScene?.update(dt);

    // Particle effects
    this.effectsScene?.update(dt);

    // Beat overlay effects
    this.beatEffects?.update(dt);

    // Spawn steam for hot drinks during extraction
    if (this.state.currentStep?.type === 'extract' || this.state.currentStep?.type === 'steam-milk') {
      const glassPos = this.drinkScene?.getGlassPosition();
      if (glassPos && Math.random() < 0.3) {
        this.effectsScene?.spawnSteam(glassPos.x, glassPos.y - 40, 1);
      }
    }

    // Spawn bubbles during stir/shake
    if (
      (this.state.currentStep?.type === 'stir' || this.state.currentStep?.type === 'shake') &&
      this.state.fillLevel > 0
    ) {
      const glassPos = this.drinkScene?.getGlassPosition();
      if (glassPos && Math.random() < 0.2) {
        this.effectsScene?.spawnBubbles(
          glassPos.x + (Math.random() - 0.5) * 20,
          glassPos.y,
          1,
        );
      }
    }
  }

  private updateUI(): void {
    this.uiLayer?.setBPM(this.state.bpm);
    this.uiLayer?.setGenre(this.state.currentGenre);
    if (this.state.currentDrink) {
      this.uiLayer?.setDrinkName(this.state.currentDrink.name);
    }
  }

  // ══════════════════════════════════════════════════════════════════════
  // AUDIO EVENT HANDLERS
  // ══════════════════════════════════════════════════════════════════════

  private handleBeat(event: BeatEvent): void {
    this.state.beatStrength = event.strength;
    this.emit('beat', event);

    if (event.strength > BEAT_THRESHOLD) {
      this.beatReactor?.onBeat(event.strength);

      // Splash effect on strong beats if glass has liquid
      if (this.state.fillLevel > 0.1 && this.effectsScene) {
        const glassPos = this.drinkScene?.getGlassPosition();
        if (glassPos) {
          this.effectsScene.spawnSplash(
            glassPos.x,
            glassPos.y - 20,
            this.state.liquidColor,
            Math.floor(event.strength * 3),
          );
        }
      }
    }
  }

  private handleBpmUpdate(bpm: number): void {
    this.state.bpm = bpm;
  }

  private handleGenreResult(result: GenreResult): void {
    const newGenre = this.mapGenreToRecipeGenre(result.genre);
    if (newGenre !== this.state.currentGenre && result.confidence > 0.3) {
      this.changeGenre(newGenre);
    }
  }

  private handleFeatures(features: AudioFeatures): void {
    this.state.rms = features.rms;
    this.beatReactor?.setRMS(features.rms);
    this.intensityTracker?.push(features.rms);
  }

  /**
   * Map the audio classifier genre labels to our recipe genre keys.
   */
  private mapGenreToRecipeGenre(genre: string): string {
    const mapping: Record<string, string> = {
      jazz: 'Jazz',
      pop: 'Pop',
      rock: 'Rock',
      reggae: 'Reggae',
      electronic: 'Electronic',
      classical: 'Classical',
      unknown: '',
    };
    return mapping[genre.toLowerCase()] ?? genre;
  }

  // ══════════════════════════════════════════════════════════════════════
  // GENRE CHANGE -> NEW DRINK
  // ══════════════════════════════════════════════════════════════════════

  /**
   * Change the active genre. Triggers a new drink recipe selection
   * and begins the drink-making timeline.
   */
  changeGenre(genre: string): void {
    if (!genre) return;

    this.state.currentGenre = genre;
    this.genreStyler?.setGenre(genre);
    this.emit('genre-change', genre);

    // Select a drink for this genre
    const recipe = selectDrink(genre);
    this.startDrink(recipe);
  }

  /**
   * Start making a specific drink recipe.
   */
  startDrink(recipe: DrinkRecipe): void {
    // Tear down any in-progress drink
    this.cleanupCurrentDrink();

    this.state.currentDrink = recipe;
    this.state.fillLevel = 0;
    this.state.currentStepIndex = -1;
    this.state.currentStep = null;
    this.state.iceCubeCount = 0;
    this.state.isShaking = false;
    this.state.liquidColor = '#000000';

    // Swap glass type
    this.createGlassBody(recipe.glass);
    const glassSpriteData = GLASS_SPRITE_MAP[recipe.glass];
    this.drinkScene?.setGlass(glassSpriteData, SCENE_WIDTH / 2, GLASS_Y_BASE);

    // Clear effects from previous drink
    this.effectsScene?.dispose();
    if (this.sceneManager) {
      this.effectsScene = new EffectsScene();
      this.effectsScene.init(this.sceneManager.getLayer('effects'));
    }

    // Clear liquid
    this.liquidSystem?.clear();

    // Set hit test target for the glass
    const dims = GLASS_INNER_DIMENSIONS[recipe.glass];
    this.hitTester?.clear();
    this.hitTester?.addTarget({
      id: 'glass',
      bounds: {
        x: SCENE_WIDTH / 2 - dims.w / 2,
        y: GLASS_Y_BASE - dims.h,
        width: dims.w,
        height: dims.h,
      },
    });

    this.setPhase('making');
    this.emit('drink-start', recipe);

    // Build and play the timeline
    this.drinkTimeline = buildTimeline(recipe, (payload) => {
      if (payload.step.description === '__complete__') {
        this.onDrinkComplete();
        return;
      }
      this.onTimelineStep(payload.step, payload.stepIndex);
    });

    this.drinkTimeline.play();
  }

  private onTimelineStep(step: RecipeStep, stepIndex: number): void {
    this.state.currentStepIndex = stepIndex;
    this.state.currentStep = step;
    this.emit('step-change', step, stepIndex);

    // Stop any active pour
    this.isPouringLiquid = false;

    // Hide previous tool
    this.toolScene?.hideTool();

    // Execute the step via the callback dispatcher
    executeStep(step, {
      onPour: (color, ingredient) => {
        this.startPour(color, ingredient);
      },
      onMuddle: () => {
        this.showToolAndAnimate('muddler', 'muddle');
      },
      onStir: () => {
        this.showToolAndAnimate('bar spoon', 'stir');
      },
      onShake: () => {
        this.state.isShaking = true;
        this.showToolAndAnimate('shaker', 'shake');
      },
      onStrain: () => {
        this.isPouringLiquid = false;
        this.state.isShaking = false;
        this.toolScene?.hideTool();
      },
      onAddIce: () => {
        this.state.iceCubeCount = Math.min(6, this.state.iceCubeCount + 3);
        // Splash effect for ice dropping
        const glassPos = this.drinkScene?.getGlassPosition();
        if (glassPos) {
          this.effectsScene?.spawnSplash(glassPos.x, glassPos.y, '#CCDDFF', 5);
        }
      },
      onGarnish: (type) => {
        const garnishData = GARNISH_SPRITE_MAP[type];
        if (garnishData) {
          this.drinkScene?.setGarnish(garnishData, 0, -30);
        }
      },
      onGrind: () => {
        // Grinder visual + vibration
        this.effectsScene?.spawnSteam(SCENE_WIDTH / 2, GLASS_Y_BASE - 60, 3);
      },
      onTamp: () => {
        this.showToolAndAnimate('tamper', 'muddle');
      },
      onExtract: (color) => {
        this.startPour(color, 'espresso');
        this.effectsScene?.spawnSteam(SCENE_WIDTH / 2, GLASS_Y_BASE - 50, 2);
      },
      onBloom: (color) => {
        this.startPour(color, 'bloom water');
        this.effectsScene?.spawnSteam(SCENE_WIDTH / 2, GLASS_Y_BASE - 40, 3);
      },
      onPourOver: (color) => {
        this.startPour(color, 'pour-over');
        this.effectsScene?.spawnSteam(SCENE_WIDTH / 2, GLASS_Y_BASE - 40, 2);
      },
      onSteamMilk: () => {
        this.effectsScene?.spawnSteam(SCENE_WIDTH / 2 + 30, GLASS_Y_BASE - 30, 5);
      },
      onPourMilk: (color) => {
        this.startPour(color, 'milk');
      },
      onAddSugar: () => {
        // Small visual effect for sugar cube
        const glassPos = this.drinkScene?.getGlassPosition();
        if (glassPos) {
          this.effectsScene?.spawnSplash(glassPos.x, glassPos.y, '#FFFFFF', 3);
        }
      },
      onSqueeze: (_ingredient) => {
        // Juice squeeze visual
        const glassPos = this.drinkScene?.getGlassPosition();
        if (glassPos) {
          this.effectsScene?.spawnSplash(glassPos.x, glassPos.y, '#C8E550', 4);
        }
      },
      onFill: (color, _ingredient) => {
        this.startPour(color, 'fill');
      },
      onLayer: (color, _ingredient) => {
        this.startPour(color, 'layer');
      },
      onStepComplete: () => {
        this.isPouringLiquid = false;
        this.toolScene?.hideTool();
      },
    });
  }

  private startPour(color: string, ingredient: string): void {
    this.isPouringLiquid = true;
    this.currentPourColor = color;
    this.state.liquidColor = color;

    // Position pour above the glass center
    this.pourX = SCENE_WIDTH / 2;
    this.pourY = GLASS_Y_BASE - 60;

    // Show bottle sprite if we have one
    const bottleData = INGREDIENT_BOTTLE_MAP[ingredient];
    if (bottleData) {
      this.toolScene?.showTool(bottleData, this.pourX + 30, this.pourY - 20);
      this.toolScene?.animatePour();
    }
  }

  private showToolAndAnimate(toolName: string, animation: 'muddle' | 'stir' | 'shake' | 'pour'): void {
    const toolData = TOOL_SPRITE_MAP[toolName];
    if (!toolData || !this.toolScene) return;

    const glassPos = this.drinkScene?.getGlassPosition() ?? { x: SCENE_WIDTH / 2, y: GLASS_Y_BASE };
    this.toolScene.showTool(toolData, glassPos.x, glassPos.y - 10);

    switch (animation) {
      case 'muddle':
        this.toolScene.animateMuddle();
        break;
      case 'stir':
        this.toolScene.animateStir();
        break;
      case 'shake':
        this.toolScene.animateShake();
        break;
      case 'pour':
        this.toolScene.animatePour();
        break;
    }
  }

  private onDrinkComplete(): void {
    this.isPouringLiquid = false;
    this.state.isShaking = false;
    this.toolScene?.hideTool();

    // Add foam for shaken/blended drinks
    if (this.state.currentDrink && this.state.fillLevel > 0.3) {
      const glassPos = this.drinkScene?.getGlassPosition();
      if (glassPos) {
        const dims = GLASS_INNER_DIMENSIONS[this.state.currentDrink.glass];
        this.effectsScene?.addFoam(
          glassPos.x - dims.w / 2,
          glassPos.y - dims.h / 2,
          dims.w,
          this.state.liquidColor,
        );
      }
    }

    this.setPhase('complete');
    this.state.drinksCompleted++;
    if (this.state.currentDrink) {
      this.emit('drink-complete', this.state.currentDrink);
    }
  }

  // ══════════════════════════════════════════════════════════════════════
  // DRINK INTERACTION HANDLERS
  // ══════════════════════════════════════════════════════════════════════

  private handleTiltDrink({ progress }: { progress: number }): void {
    this.state.isTilting = true;
    // Reduce fill level as user drinks
    this.state.fillLevel = Math.max(0, this.state.fillLevel - progress * 0.01);
  }

  private handleTiltEnd(): void {
    this.state.isTilting = false;
  }

  private handleAutoEmpty(): void {
    if (this.state.phase !== 'complete') return;

    this.setPhase('emptying');
    this.state.fillLevel = 0;
    this.liquidSystem?.clear();
    this.effectsScene?.clearFoam();

    // After emptying, return to idle
    setTimeout(() => {
      this.setPhase('idle');
      this.drinkScene?.setGarnish(null);
    }, 1000);
  }

  // ══════════════════════════════════════════════════════════════════════
  // PLATFORM MESSAGE HANDLING
  // ══════════════════════════════════════════════════════════════════════

  private handlePlatformMessage(message: unknown): void {
    if (!message || typeof message !== 'object') return;

    const msg = message as Record<string, unknown>;

    switch (msg.type) {
      case 'genre-change':
        if (typeof msg.genre === 'string') {
          this.changeGenre(msg.genre);
        }
        break;
      case 'start-drink':
        if (typeof msg.genre === 'string') {
          this.changeGenre(msg.genre);
        }
        break;
      case 'pause':
        this.gameLoop?.stop();
        this.drinkTimeline?.pause();
        break;
      case 'resume':
        this.gameLoop?.start();
        this.drinkTimeline?.play();
        break;
      default:
        break;
    }
  }

  // ══════════════════════════════════════════════════════════════════════
  // STATE MANAGEMENT
  // ══════════════════════════════════════════════════════════════════════

  private setPhase(phase: GamePhase): void {
    this.state.phase = phase;
    this.emit('phase-change', phase);

    // Notify platform
    this.bridge?.postMessage({ type: 'phase-change', phase });
  }

  /**
   * Get a snapshot of the current game state. Returns a shallow copy.
   */
  getState(): Readonly<GameState> {
    return { ...this.state };
  }

  /**
   * Get the current game phase.
   */
  get phase(): GamePhase {
    return this.state.phase;
  }

  /**
   * Whether the game loop is currently running.
   */
  get isRunning(): boolean {
    return this.gameLoop?.running ?? false;
  }

  // ══════════════════════════════════════════════════════════════════════
  // MANUAL CONTROLS (for testing / external API)
  // ══════════════════════════════════════════════════════════════════════

  /**
   * Manually trigger a beat event (useful for testing without audio).
   */
  simulateBeat(strength = 1.5): void {
    this.handleBeat({ time: performance.now() / 1000, strength, isBass: true });
  }

  /**
   * Manually set the genre (bypasses audio classification).
   */
  setGenre(genre: string): void {
    this.changeGenre(genre);
  }

  /**
   * Pause the game loop.
   */
  pause(): void {
    this.gameLoop?.stop();
    this.drinkTimeline?.pause();
  }

  /**
   * Resume the game loop.
   */
  resume(): void {
    this.gameLoop?.start();
    this.drinkTimeline?.play();
  }

  // ══════════════════════════════════════════════════════════════════════
  // CLEANUP
  // ══════════════════════════════════════════════════════════════════════

  private cleanupCurrentDrink(): void {
    // Kill the existing timeline
    if (this.drinkTimeline) {
      this.drinkTimeline.kill();
      this.drinkTimeline = null;
    }
    this.isPouringLiquid = false;
    this.state.isShaking = false;
    this.toolScene?.hideTool();
  }

  /**
   * Tear down and release all resources.
   */
  dispose(): void {
    // Stop the game loop first
    this.gameLoop?.dispose();
    this.gameLoop = null;

    // Kill drink timeline
    this.cleanupCurrentDrink();

    // Interaction
    this.drinkInteraction?.dispose();
    this.drinkInteraction = null;
    this.dragManager?.dispose();
    this.dragManager = null;
    this.hitTester?.clear();
    this.hitTester = null;

    // Audio
    this.audioBus?.stop();
    this.audioBus?.removeAllListeners();
    this.audioBus = null;
    if (this.audioContext) {
      this.audioContext.close().catch(() => {});
      this.audioContext = null;
    }

    // Physics
    this.liquidSystem?.dispose();
    this.liquidSystem = null;
    this.glassBody?.dispose();
    this.glassBody = null;
    this.physicsWorld?.dispose();
    this.physicsWorld = null;
    this.spillDetector = null;

    // Rendering
    this.drinkScene?.dispose();
    this.drinkScene = null;
    this.effectsScene?.dispose();
    this.effectsScene = null;
    this.beatEffects = null;
    this.toolScene = null;
    this.tableScene = null;
    this.uiLayer = null;
    this.sceneManager?.destroy();
    this.sceneManager = null;

    // Reactivity
    this.beatReactor?.reset();
    this.beatReactor = null;
    this.genreStyler = null;
    this.intensityTracker?.reset();
    this.intensityTracker = null;

    // Platform
    this.bridge = null;

    // State
    this.state = createInitialGameState();

    // Events
    this.removeAllListeners();
  }
}
