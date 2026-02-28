import EventEmitter from 'eventemitter3';
import type gsap from 'gsap';

import type { PlatformBridge } from '../platform/PlatformBridge';
import type { DrinkRecipe, RecipeStep } from '../drinks/DrinkRecipe';
import type { AudioFeatures, BeatEvent, GenreResult } from '../audio/types';

import { AudioBus } from '../audio/AudioBus';
import { SoundManager } from '../audio/SoundManager';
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
import { IdleAnimationManager } from '../rendering/IdleAnimationManager';
import { BeatReactor } from '../reactivity/BeatReactor';
import { GenreStyler } from '../reactivity/GenreStyler';
import { IntensityTracker } from '../reactivity/IntensityTracker';
import { DragManager } from '../interaction/DragManager';
import { DrinkInteraction } from '../interaction/DrinkInteraction';
import { HitTester } from '../interaction/HitTester';
import { InteractionController } from '../interaction/InteractionController';
import { OverlayHitDetector } from '../interaction/OverlayHitDetector';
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
  GENRE_DETECT_MIN_SECONDS,
  GENRE_DETECT_MAX_SECONDS,
  SILENCE_TIMEOUT_SECONDS,
  GENRE_DETECT_CONFIDENCE,
} from './constants';

// Sprite imports for glass mapping
import {
  // Glassware
  ROCKS_GLASS,
  MARTINI_GLASS,
  TALL_GLASS,
  COFFEE_MUG,
  V60_DRIPPER,
  COUPE_GLASS,
  ESPRESSO_DEMITASSE,
  SHOT_GLASS,
  // Tools
  MUDDLER,
  BAR_SPOON,
  SHAKER,
  TAMPER,
  MILK_JUG,
  STEAM_WAND,
  JIGGER,
  PARING_KNIFE,
  HAWTHORNE_STRAINER,
  CITRUS_JUICER,
  ICE_TONGS,
  CUTTING_BOARD,
  LEWIS_BAG,
  // Bottles & Ingredients
  WHISKEY_BOTTLE,
  TEQUILA_BOTTLE,
  RUM_BOTTLE,
  VODKA_BOTTLE,
  COFFEE_LIQUEUR_BOTTLE,
  GIN_BOTTLE,
  TRIPLE_SEC_BOTTLE,
  BITTERS_BOTTLE,
  SIMPLE_SYRUP_BOTTLE,
  COLA_BOTTLE,
  SODA_WATER_BOTTLE,
  // Fruit & garnish ingredients
  LIME,
  LEMON,
  LEMON_HALF,
  LEMON_WEDGE,
  LIME_HALF,
  LIME_WEDGE,
  CINNAMON_STICK,
  MARASCHINO_CHERRY,
  // Other ingredients
  ICE_CUBE,
  SUGAR_CUBE,
  MINT_LEAF,
  COFFEE_BEANS,
  // Ice
  LARGE_ICE_BLOCK,
  CRUSHED_ICE_PILE,
  // Machines
  ESPRESSO_MACHINE,
  COFFEE_GRINDER,
  KETTLE,
  GOOSENECK_KETTLE,
  DRIPPER_STAND,
  // Garnishes
  ORANGE_PEEL,
  LIME_WHEEL,
  COFFEE_BEAN_GARNISH,
  MINT_SPRIG,
  LEMON_WHEEL_GARNISH,
  CINNAMON_STICK_GARNISH,
  CHERRY_GARNISH,
  // Effects
  LATTE_ART_PATTERN,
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
  'milk jug': MILK_JUG,
  'steam wand': STEAM_WAND,
  jigger: JIGGER,
  'paring knife': PARING_KNIFE,
  'hawthorne strainer': HAWTHORNE_STRAINER,
  'citrus juicer': CITRUS_JUICER,
  'ice tongs': ICE_TONGS,
  'cutting board': CUTTING_BOARD,
  'lewis bag': LEWIS_BAG,
};

const MACHINE_SPRITE_MAP: Record<string, SpriteData> = {
  'espresso machine': ESPRESSO_MACHINE,
  'coffee grinder': COFFEE_GRINDER,
  grinder: COFFEE_GRINDER,
  kettle: KETTLE,
  'gooseneck kettle': GOOSENECK_KETTLE,
  'dripper stand': DRIPPER_STAND,
};

const INGREDIENT_SPRITE_MAP: Record<string, SpriteData> = {
  'ice cube': ICE_CUBE,
  'large ice': LARGE_ICE_BLOCK,
  'crushed ice': CRUSHED_ICE_PILE,
  'sugar cube': SUGAR_CUBE,
  lime: LIME,
  'lime half': LIME_HALF,
  'lime wedge': LIME_WEDGE,
  lemon: LEMON,
  'lemon half': LEMON_HALF,
  'lemon wedge': LEMON_WEDGE,
  'mint leaf': MINT_LEAF,
  'coffee beans': COFFEE_BEANS,
  'cinnamon stick': CINNAMON_STICK,
  'maraschino cherry': MARASCHINO_CHERRY,
};

const INGREDIENT_BOTTLE_MAP: Record<string, SpriteData> = {
  whiskey: WHISKEY_BOTTLE,
  tequila: TEQUILA_BOTTLE,
  rum: RUM_BOTTLE,
  vodka: VODKA_BOTTLE,
  kahlua: COFFEE_LIQUEUR_BOTTLE,
  'triple sec': TRIPLE_SEC_BOTTLE,
  gin: GIN_BOTTLE,
  bitters: BITTERS_BOTTLE,
  'simple syrup': SIMPLE_SYRUP_BOTTLE,
  cola: COLA_BOTTLE,
  'soda water': SODA_WATER_BOTTLE,
};

const GARNISH_SPRITE_MAP: Record<string, SpriteData> = {
  'orange peel': ORANGE_PEEL,
  'lime wheel': LIME_WHEEL,
  'lemon wheel': LEMON_WHEEL_GARNISH,
  'lemon wedge': LEMON_WEDGE,
  'coffee beans': COFFEE_BEAN_GARNISH,
  'mint sprig': MINT_SPRIG,
  'cinnamon stick': CINNAMON_STICK_GARNISH,
  'cherry': CHERRY_GARNISH,
};

// ── Helpers ────────────────────────────────────────────────────────────

/** Convert a CSS hex color string like '#D4A574' to a numeric 0xRRGGBB value. */
function colorToHex(color: string): number {
  return parseInt(color.replace('#', ''), 16);
}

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
  private interactionController: InteractionController | null = null;
  private overlayHitDetector: OverlayHitDetector | null = null;

  // ── Sound ─────────────────────────────────────────────────────────
  private soundManager: SoundManager | null = null;

  // ── Idle animations ───────────────────────────────────────────────
  private idleAnimationManager: IdleAnimationManager | null = null;

  // ── Sprite mode ─────────────────────────────────────────────────
  private _spriteMode: 'pixel' | 'realistic' | 'legacy' = 'legacy';

  // ── Genre detection ───────────────────────────────────────────────
  private genreVotes = new Map<string, number>();
  private lastAudioTime = 0;

  // ── Drink timeline ─────────────────────────────────────────────────
  private drinkTimeline: gsap.core.Timeline | null = null;

  // ── Game loop ──────────────────────────────────────────────────────
  private gameLoop: GameLoop | null = null;

  // ── Pour state ─────────────────────────────────────────────────────
  private isPouringLiquid = false;
  private currentPourColor = '#FFFFFF';
  private currentPourDensity = 0.5;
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
      // 1. Scene manager (PixiJS application + layers, transparent for overlay)
      this.sceneManager = new SceneManager();
      await this.sceneManager.init(container, SCENE_WIDTH, SCENE_HEIGHT, true);
      const app = this.sceneManager.getApp();
      const width = this.sceneManager.getWidth();
      const height = this.sceneManager.getHeight();

      // Listen for resize events to reposition elements
      this.sceneManager.on('resize', this.handleResize, this);

      // 2. Physics
      this.physicsWorld = new PhysicsWorld();
      this.liquidSystem = new LiquidSystem(this.physicsWorld.getEngine().world);
      this.spillDetector = new SpillDetector();
      this.spillDetector.onSpill = (count) => {
        this.emit('spill', count);
      };

      // 3. Glass body (initial rocks glass, will be swapped per recipe)
      this.createGlassBody('rocks');

      // 4. Rendering scenes (no TableScene or UILayer in overlay mode)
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

      // 5. Idle animation manager
      this.idleAnimationManager = new IdleAnimationManager();
      this.idleAnimationManager.on('bubble', () => {
        const glassPos = this.drinkScene?.getGlassPosition();
        if (glassPos && this.effectsScene) {
          this.effectsScene.spawnBubbles(
            glassPos.x + (Math.random() - 0.5) * 20,
            glassPos.y,
            1,
          );
        }
      });

      // 6. Sound manager
      this.soundManager = new SoundManager();
      // Load sounds gracefully — missing files won't crash
      this.soundManager.loadAllSounds('./sounds').catch(() => {});

      // 7. Reactivity
      this.beatReactor = new BeatReactor();
      this.genreStyler = new GenreStyler();
      this.intensityTracker = new IntensityTracker();

      // 8. Interaction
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

      // Interaction controller (centralizes tap/drag/long-press → semantic events + sounds)
      this.interactionController = new InteractionController();
      this.interactionController.attach(this.dragManager, this.hitTester, this.soundManager);
      this.interactionController.on('window-drag', (dx, dy) => {
        this.bridge?.moveWindow?.(dx, dy);
      });
      this.interactionController.on('glass-hover-enter', () => {
        this.drinkScene?.animateWiggle();
      });

      // Overlay hit detector (toggles click-through on transparent areas)
      const canvas = this.sceneManager.getCanvas();
      if (canvas && this.bridge) {
        this.overlayHitDetector = new OverlayHitDetector();
        this.overlayHitDetector.attach(canvas, this.hitTester, this.bridge);
      }

      // 9. Audio bus
      this.audioBus = new AudioBus();
      this.audioBus.on('beat', this.handleBeat, this);
      this.audioBus.on('bpm', this.handleBpmUpdate, this);
      this.audioBus.on('genre', this.handleGenreResult, this);
      this.audioBus.on('features', this.handleFeatures, this);

      // Try to connect audio
      await this.connectAudio();

      // 10. Platform messaging
      this.bridge.onMessage((msg) => this.handlePlatformMessage(msg));

      // 11. Game loop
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

    // 0. Genre detection phase logic
    if (this.state.phase === 'detecting') {
      this.updateDetecting(dt);
    }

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
      this.liquidSystem.pour(this.pourX, this.pourY, this.currentPourColor, 2, this.currentPourDensity);
      this.state.fillLevel = Math.min(1, this.state.fillLevel + FILL_SPEED * dt);
    }

    // 7. Apply beat reactor to visuals
    this.applyBeatReactivity();

    // 8. Spill detection
    this.detectSpills();

    // 9. Idle animations (post-drink-complete)
    if (this.state.idleAnimationsActive) {
      this.idleAnimationManager?.update(dt);
    }

    // 10. Update rendering scenes
    this.updateRendering(dt);

    // 11. Update UI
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
    // Liquid metaball rendering with beat reactivity
    if (this.liquidSystem && this.drinkScene) {
      const beatPulse = this.beatReactor?.surfaceWaveIntensity ?? 0;
      this.drinkScene.updateLiquid(this.liquidSystem.getActiveParticles(), dt, beatPulse);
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
    if (!newGenre || result.confidence < GENRE_DETECT_CONFIDENCE) return;

    this.lastAudioTime = performance.now();

    switch (this.state.phase) {
      case 'idle':
        // Audio detected — begin genre detection period
        this.enterDetecting(newGenre);
        break;

      case 'detecting':
        // Accumulate genre votes
        this.genreVotes.set(newGenre, (this.genreVotes.get(newGenre) ?? 0) + 1);
        this.state.detectingGenre = newGenre;
        break;

      case 'making':
        // Ignore genre changes during drink preparation
        break;

      case 'complete':
        // Genre change during complete phase = new song detected
        // Trigger emptying → then start detecting the new genre
        if (newGenre !== this.state.currentGenre) {
          this.handleAutoEmpty();
          // After emptying completes, enterDetecting will be called
          this.state.detectingGenre = newGenre;
        }
        break;

      case 'emptying':
        // Store pending genre for after emptying completes
        this.state.detectingGenre = newGenre;
        break;
    }
  }

  /**
   * Enter the genre detection phase. Accumulates genre votes for 5-10s
   * before committing to a drink.
   */
  private enterDetecting(initialGenre: string): void {
    this.setPhase('detecting');
    this.state.detectingStartTime = performance.now();
    this.state.detectingGenre = initialGenre;
    this.genreVotes.clear();
    this.genreVotes.set(initialGenre, 1);
  }

  /**
   * Update the detecting phase. Called every frame while phase === 'detecting'.
   */
  private updateDetecting(_dt: number): void {
    const elapsed = (performance.now() - this.state.detectingStartTime) / 1000;

    // Check for silence timeout
    const silenceElapsed = (performance.now() - this.lastAudioTime) / 1000;
    if (silenceElapsed > SILENCE_TIMEOUT_SECONDS) {
      this.setPhase('idle');
      this.genreVotes.clear();
      return;
    }

    // Wait at least GENRE_DETECT_MIN_SECONDS
    if (elapsed < GENRE_DETECT_MIN_SECONDS) return;

    // Find the winning genre (most votes)
    let bestGenre = '';
    let bestVotes = 0;
    for (const [genre, votes] of this.genreVotes) {
      if (votes > bestVotes) {
        bestVotes = votes;
        bestGenre = genre;
      }
    }

    // Commit if we have a clear winner or max time exceeded
    const totalVotes = Array.from(this.genreVotes.values()).reduce((a, b) => a + b, 0);
    const confidence = totalVotes > 0 ? bestVotes / totalVotes : 0;

    if (confidence > 0.5 || elapsed >= GENRE_DETECT_MAX_SECONDS) {
      this.genreVotes.clear();
      if (bestGenre) {
        this.changeGenre(bestGenre);
      } else {
        this.setPhase('idle');
      }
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
    const glassDims = GLASS_INNER_DIMENSIONS[recipe.glass];
    this.drinkScene?.setGlass(glassSpriteData, SCENE_WIDTH / 2, GLASS_Y_BASE, glassDims.w, glassDims.h);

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

    // Hide ALL previous items (multi-item cleanup)
    this.toolScene?.hideAllItems();

    // Bottle / glass positioning constants
    const bottleX = SCENE_WIDTH / 2 + 40;
    const bottleY = GLASS_Y_BASE - 80;
    const glassX = SCENE_WIDTH / 2;
    const glassTargetY = GLASS_Y_BASE - 40;

    // Execute the step via the callback dispatcher
    executeStep(step, {
      onPour: (color, ingredient) => {
        this.startPour(color, ingredient, step.liquidDensity);

        // Show bottle with entry animation and pour stream
        const bottleData = INGREDIENT_BOTTLE_MAP[ingredient];
        if (bottleData && this.toolScene) {
          this.toolScene.showItem('bottle', bottleData, bottleX, bottleY);
          const entryTl = this.toolScene.animateBottleEntry('bottle', bottleX, bottleY);

          // After entry completes, start pour stream
          entryTl.call(() => {
            this.effectsScene?.spawnPourStream(
              bottleX, bottleY,
              glassX, glassTargetY,
              colorToHex(color),
              Math.max(0.5, step.duration - 1),
            );
          });

          // Show jigger beside bottle for spirits
          this.toolScene.showItem('jigger', JIGGER, SCENE_WIDTH / 2 + 15, GLASS_Y_BASE - 60, { scale: 2 });
        }
      },

      onMuddle: () => {
        if (!this.toolScene) return;
        const glassPos = this.drinkScene?.getGlassPosition() ?? { x: glassX, y: GLASS_Y_BASE };
        this.toolScene.showItem('muddler', MUDDLER, glassPos.x, glassPos.y - 10);
        this.toolScene.animateItem('muddler', 'muddle');
      },

      onStir: () => {
        if (!this.toolScene) return;
        const glassPos = this.drinkScene?.getGlassPosition() ?? { x: glassX, y: GLASS_Y_BASE };
        this.toolScene.showItem('spoon', BAR_SPOON, glassPos.x, glassPos.y - 10);
        this.toolScene.animateItem('spoon', 'stir');
      },

      onShake: () => {
        this.state.isShaking = true;
        if (!this.toolScene) return;
        const glassPos = this.drinkScene?.getGlassPosition() ?? { x: glassX, y: GLASS_Y_BASE };
        this.toolScene.showItem('shaker', SHAKER, glassPos.x, glassPos.y - 10);
        const assemblyTl = this.toolScene.animateShakerAssembly('shaker');
        assemblyTl.call(() => {
          this.toolScene?.animateItem('shaker', 'shake');
        });
      },

      onStrain: () => {
        this.isPouringLiquid = false;
        this.state.isShaking = false;
        if (!this.toolScene) return;
        const glassPos = this.drinkScene?.getGlassPosition() ?? { x: glassX, y: GLASS_Y_BASE };
        this.toolScene.showItem('shaker', SHAKER, glassPos.x + 30, glassPos.y - 20);
        this.toolScene.animateShakerOpen('shaker');
      },

      onAddIce: () => {
        this.state.iceCubeCount = Math.min(6, this.state.iceCubeCount + 3);
        // Drop 3 ice cubes with staggered timing
        for (let i = 0; i < 3; i++) {
          setTimeout(() => {
            const offsetX = (i - 1) * 8; // spread cubes horizontally
            this.effectsScene?.spawnIngredientDrop(
              ICE_CUBE,
              GLASS_Y_BASE - 120,
              GLASS_Y_BASE - 20,
              glassX + offsetX,
            );
          }, i * 200);
        }
      },

      onGarnish: (type) => {
        const garnishData = GARNISH_SPRITE_MAP[type];
        if (garnishData) {
          // Drop the garnish from above, then set it on the glass
          this.effectsScene?.spawnIngredientDrop(
            garnishData,
            GLASS_Y_BASE - 120,
            GLASS_Y_BASE - 40,
            glassX,
          );
          // After the drop animation settles (~0.6s), place the garnish on the glass
          setTimeout(() => {
            this.drinkScene?.setGarnish(garnishData, 0, -30);
          }, 700);
        }
      },

      onGrind: () => {
        if (!this.toolScene) return;
        // Show coffee grinder
        this.toolScene.showItem(
          'grinder',
          COFFEE_GRINDER,
          SCENE_WIDTH / 2,
          GLASS_Y_BASE - 60,
          { scale: 2 },
        );
        this.toolScene.animateGrind('grinder');
        // Spawn steam particles from grinder
        this.effectsScene?.spawnSteam(SCENE_WIDTH / 2, GLASS_Y_BASE - 80, 3);
      },

      onTamp: () => {
        if (!this.toolScene) return;
        const glassPos = this.drinkScene?.getGlassPosition() ?? { x: glassX, y: GLASS_Y_BASE };
        this.toolScene.showItem('tamper', TAMPER, glassPos.x, glassPos.y - 10);
        this.toolScene.animateItem('tamper', 'muddle'); // same up-down motion as muddle
      },

      onExtract: (color) => {
        this.startPour(color, 'espresso', step.liquidDensity);

        if (this.toolScene) {
          // Show espresso machine
          this.toolScene.showItem(
            'machine',
            ESPRESSO_MACHINE,
            SCENE_WIDTH / 2,
            GLASS_Y_BASE - 100,
            { scale: 2 },
          );

          // Pour stream from machine drip point to glass
          const machineBottomY = GLASS_Y_BASE - 70; // drip point below machine
          this.effectsScene?.spawnPourStream(
            glassX, machineBottomY,
            glassX, glassTargetY,
            colorToHex(color),
            Math.max(0.5, step.duration - 0.5),
          );
        }

        // Spawn steam from machine
        this.effectsScene?.spawnSteam(SCENE_WIDTH / 2, GLASS_Y_BASE - 110, 2);

        // After extraction, add crema layer
        const extractDuration = Math.max(1, step.duration - 0.5);
        setTimeout(() => {
          const dims = this.state.currentDrink
            ? GLASS_INNER_DIMENSIONS[this.state.currentDrink.glass]
            : { w: 40, h: 50 };
          this.drinkScene?.addCremaLayer(dims.w, GLASS_Y_BASE - dims.h + 5);
        }, extractDuration * 1000);
      },

      onBloom: (color) => {
        this.startPour(color, 'bloom water', step.liquidDensity);

        if (this.toolScene) {
          // Show kettle
          this.toolScene.showItem('kettle', KETTLE, SCENE_WIDTH / 2 + 30, GLASS_Y_BASE - 70);
          this.toolScene.animateKettlePour('kettle');

          // Pour stream from kettle to glass
          this.effectsScene?.spawnPourStream(
            SCENE_WIDTH / 2 + 20, GLASS_Y_BASE - 60,
            glassX, glassTargetY,
            colorToHex(color),
            Math.max(0.5, step.duration - 0.5),
          );
        }

        // Extra steam for hot water
        this.effectsScene?.spawnSteam(SCENE_WIDTH / 2, GLASS_Y_BASE - 50, 3);
      },

      onPourOver: (color) => {
        this.startPour(color, 'pour-over', step.liquidDensity);

        if (this.toolScene) {
          // Show kettle
          this.toolScene.showItem('kettle', KETTLE, SCENE_WIDTH / 2 + 30, GLASS_Y_BASE - 70);
          this.toolScene.animateKettlePour('kettle');

          // Pour stream with circular motion (slightly offset x over time)
          const streamDuration = Math.max(0.5, step.duration - 0.5);
          // Spawn multiple short streams at slightly different X offsets for circular effect
          const offsets = [-5, 0, 5, 0];
          offsets.forEach((offsetX, i) => {
            setTimeout(() => {
              this.effectsScene?.spawnPourStream(
                SCENE_WIDTH / 2 + 20 + offsetX, GLASS_Y_BASE - 60,
                glassX + offsetX, glassTargetY,
                colorToHex(color),
                streamDuration / offsets.length,
              );
            }, (i * streamDuration * 1000) / offsets.length);
          });
        }

        // Steam
        this.effectsScene?.spawnSteam(SCENE_WIDTH / 2, GLASS_Y_BASE - 50, 2);
      },

      onSteamMilk: () => {
        if (!this.toolScene) return;
        // Show milk jug and steam wand
        this.toolScene.showItem('jug', MILK_JUG, SCENE_WIDTH / 2 + 30, GLASS_Y_BASE - 40);
        this.toolScene.showItem('wand', STEAM_WAND, SCENE_WIDTH / 2 + 20, GLASS_Y_BASE - 50);
        this.toolScene.animateSteamMilk('jug', 'wand');
        // Lots of steam
        this.effectsScene?.spawnSteam(SCENE_WIDTH / 2 + 25, GLASS_Y_BASE - 55, 5);
      },

      onPourMilk: (color) => {
        this.startPour(color, 'milk', step.liquidDensity);

        if (this.toolScene) {
          // Show milk jug and animate latte art pour
          this.toolScene.showItem('jug', MILK_JUG, SCENE_WIDTH / 2 + 20, GLASS_Y_BASE - 50);
          this.toolScene.animateLatteArt('jug');

          // Pour stream from jug to glass
          this.effectsScene?.spawnPourStream(
            SCENE_WIDTH / 2 + 15, GLASS_Y_BASE - 45,
            glassX, glassTargetY,
            colorToHex(color),
            Math.max(0.5, step.duration - 0.5),
          );
        }

        // After the milk pour completes, add latte art overlay
        const pourDuration = Math.max(1, step.duration - 0.3);
        setTimeout(() => {
          this.drinkScene?.addLatteArt(LATTE_ART_PATTERN, glassX, GLASS_Y_BASE - 15);
        }, pourDuration * 1000);
      },

      onAddSugar: () => {
        // Drop sugar cube from above into the glass
        this.effectsScene?.spawnIngredientDrop(
          SUGAR_CUBE,
          GLASS_Y_BASE - 120,
          GLASS_Y_BASE - 20,
          glassX,
        );
      },

      onSqueeze: (ingredient) => {
        const glassPos = this.drinkScene?.getGlassPosition() ?? { x: glassX, y: GLASS_Y_BASE };

        if (ingredient === 'lime' && this.toolScene) {
          // Show lime sprite with a squeeze animation (use muddle motion)
          this.toolScene.showItem('lime', LIME, glassPos.x + 20, glassPos.y - 20);
          this.toolScene.animateItem('lime', 'muddle');
        }

        // Spawn colored splash for the juice
        const splashColor = ingredient === 'lime' ? '#C8E550' : '#FFD700';
        this.effectsScene?.spawnSplash(glassPos.x, glassPos.y, splashColor, 6);
      },

      onFill: (color, ingredient) => {
        this.startPour(color, ingredient, step.liquidDensity);

        // Show bottle if we have one (no jigger for fill)
        const bottleData = INGREDIENT_BOTTLE_MAP[ingredient];
        if (bottleData && this.toolScene) {
          this.toolScene.showItem('bottle', bottleData, bottleX, bottleY);
          const entryTl = this.toolScene.animateBottleEntry('bottle', bottleX, bottleY);
          entryTl.call(() => {
            this.effectsScene?.spawnPourStream(
              bottleX, bottleY,
              glassX, glassTargetY,
              colorToHex(color),
              Math.max(0.5, step.duration - 1),
            );
          });
        }
      },

      onLayer: (color, ingredient) => {
        this.startPour(color, ingredient, step.liquidDensity);

        // Show bottle if we have one (no jigger for layer)
        const bottleData = INGREDIENT_BOTTLE_MAP[ingredient];
        if (bottleData && this.toolScene) {
          this.toolScene.showItem('bottle', bottleData, bottleX, bottleY);
          const entryTl = this.toolScene.animateBottleEntry('bottle', bottleX, bottleY);
          entryTl.call(() => {
            this.effectsScene?.spawnPourStream(
              bottleX, bottleY,
              glassX, glassTargetY,
              colorToHex(color),
              Math.max(0.5, step.duration - 1),
            );
          });
        }
      },

      onStepComplete: () => {
        this.isPouringLiquid = false;
        this.toolScene?.hideAllItems();
      },
    });
  }

  private startPour(color: string, _ingredient: string, liquidDensity = 0.5): void {
    this.isPouringLiquid = true;
    this.currentPourColor = color;
    this.currentPourDensity = liquidDensity;
    this.state.liquidColor = color;

    // Position pour above the glass center
    this.pourX = SCENE_WIDTH / 2;
    this.pourY = GLASS_Y_BASE - 60;
  }

  private showToolAndAnimate(toolName: string, animation: 'muddle' | 'stir' | 'shake' | 'pour'): void {
    const toolData = TOOL_SPRITE_MAP[toolName];
    if (!toolData || !this.toolScene) return;

    const glassPos = this.drinkScene?.getGlassPosition() ?? { x: SCENE_WIDTH / 2, y: GLASS_Y_BASE };
    const itemName = toolName.replace(/\s+/g, '-'); // e.g. 'bar spoon' -> 'bar-spoon'
    this.toolScene.showItem(itemName, toolData, glassPos.x, glassPos.y - 10);
    this.toolScene.animateItem(itemName, animation);
  }

  private onDrinkComplete(): void {
    this.isPouringLiquid = false;
    this.state.isShaking = false;
    this.toolScene?.hideAllItems();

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
    this.state.completePhaseTime = performance.now();
    this.state.drinksCompleted++;

    // Activate idle animations based on the drink's idle config
    if (this.state.currentDrink?.idle && this.idleAnimationManager) {
      this.state.idleAnimationsActive = true;
      this.idleAnimationManager.start(this.state.currentDrink.idle);
    }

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

    // Stop idle animations
    this.state.idleAnimationsActive = false;
    this.idleAnimationManager?.stop();

    this.setPhase('emptying');
    this.state.fillLevel = 0;
    this.liquidSystem?.clear();
    this.effectsScene?.clearFoam();

    // After emptying, transition based on audio state
    setTimeout(() => {
      this.drinkScene?.setGarnish(null);

      // If we have a pending genre from detection during complete phase, start detecting
      if (this.state.detectingGenre && this.state.audioConnected) {
        this.enterDetecting(this.state.detectingGenre);
      } else {
        this.setPhase('idle');
      }
    }, 1000);
  }

  // ══════════════════════════════════════════════════════════════════════
  // RESIZE HANDLING
  // ══════════════════════════════════════════════════════════════════════

  private handleResize(width: number, height: number): void {
    // Update drag bounds
    this.dragManager?.setBounds({ minX: 0, minY: 0, maxX: width, maxY: height });

    // Update beat effects overlay
    // (BeatEffects and other scenes will auto-adapt via their container reference)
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
   * Get or set the sprite display mode.
   * 'legacy' uses inline SpriteData (current default).
   * 'pixel' and 'realistic' resolve sprites from PNG assets.
   */
  get spriteMode(): 'pixel' | 'realistic' | 'legacy' {
    return this._spriteMode;
  }

  setSpriteMode(mode: 'pixel' | 'realistic' | 'legacy'): void {
    this._spriteMode = mode;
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
    this.state.idleAnimationsActive = false;
    this.idleAnimationManager?.stop();
    this.toolScene?.hideAllItems();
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
    this.interactionController?.dispose();
    this.interactionController = null;
    this.overlayHitDetector?.dispose();
    this.overlayHitDetector = null;
    this.drinkInteraction?.dispose();
    this.drinkInteraction = null;
    this.dragManager?.dispose();
    this.dragManager = null;
    this.hitTester?.clear();
    this.hitTester = null;

    // Audio & Sound
    this.audioBus?.stop();
    this.audioBus?.removeAllListeners();
    this.audioBus = null;
    this.soundManager?.dispose();
    this.soundManager = null;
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

    // Rendering & Idle
    this.idleAnimationManager?.dispose();
    this.idleAnimationManager = null;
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

    // Genre detection
    this.genreVotes.clear();

    // Platform
    this.bridge = null;

    // State
    this.state = createInitialGameState();

    // Events
    this.removeAllListeners();
  }
}
