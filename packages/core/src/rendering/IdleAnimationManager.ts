import EventEmitter from 'eventemitter3';

/**
 * Per-drink idle animation configuration.
 */
export interface IdleConfig {
  hasIce: boolean;
  iceType: 'large_block' | 'small_cubes' | 'crushed' | null;
  hasFoam: boolean;
  isCarbonated: boolean;
}

interface IdleEvents {
  /** Ice sprite should advance to the next melting frame. */
  'ice-frame': (frame: number, total: number) => void;
  /** Foam layer should reduce to the next frame. */
  'foam-frame': (frame: number, total: number) => void;
  /** A carbonation bubble should spawn. */
  'bubble': () => void;
  /** A condensation drop should appear on the glass exterior. */
  'condensation': () => void;
}

const ICE_TOTAL_FRAMES = 4;
const FOAM_TOTAL_FRAMES = 4;
const ICE_FRAME_INTERVAL = 15; // seconds between ice melting frames (60s total)
const FOAM_FRAME_INTERVAL = 11; // seconds between foam reduction frames (~44s total)
const BUBBLE_MIN_INTERVAL = 3;
const BUBBLE_MAX_INTERVAL = 8;
const CONDENSATION_MIN_INTERVAL = 10;
const CONDENSATION_MAX_INTERVAL = 15;

/**
 * Manages post-drink-complete ambient animations:
 * - Ice melting (4 frames over 60s)
 * - Foam/crema reduction (4 frames over ~44s)
 * - Carbonation bubbles (random 3-8s intervals)
 * - Condensation drops (random 10-15s intervals)
 */
export class IdleAnimationManager extends EventEmitter<IdleEvents> {
  private config: IdleConfig | null = null;
  private active = false;

  private iceFrame = 0;
  private iceTimer = 0;

  private foamFrame = 0;
  private foamTimer = 0;

  private bubbleTimer = 0;
  private bubbleInterval = 0;

  private condensationTimer = 0;
  private condensationInterval = 0;

  /**
   * Start idle animations for a completed drink.
   */
  start(config: IdleConfig): void {
    this.config = config;
    this.active = true;
    this.iceFrame = 0;
    this.iceTimer = 0;
    this.foamFrame = 0;
    this.foamTimer = 0;
    this.bubbleTimer = 0;
    this.bubbleInterval = this.randomBubbleInterval();
    this.condensationTimer = 0;
    this.condensationInterval = this.randomCondensationInterval();
  }

  /**
   * Stop all idle animations.
   */
  stop(): void {
    this.active = false;
    this.config = null;
  }

  /**
   * Update idle animations. Call every frame with delta time in seconds.
   */
  update(dt: number): void {
    if (!this.active || !this.config) return;

    // Ice melting
    if (this.config.hasIce && this.iceFrame < ICE_TOTAL_FRAMES - 1) {
      this.iceTimer += dt;
      if (this.iceTimer >= ICE_FRAME_INTERVAL) {
        this.iceTimer -= ICE_FRAME_INTERVAL;
        this.iceFrame++;
        this.emit('ice-frame', this.iceFrame, ICE_TOTAL_FRAMES);
      }
    }

    // Foam reduction
    if (this.config.hasFoam && this.foamFrame < FOAM_TOTAL_FRAMES - 1) {
      this.foamTimer += dt;
      if (this.foamTimer >= FOAM_FRAME_INTERVAL) {
        this.foamTimer -= FOAM_FRAME_INTERVAL;
        this.foamFrame++;
        this.emit('foam-frame', this.foamFrame, FOAM_TOTAL_FRAMES);
      }
    }

    // Carbonation bubbles
    if (this.config.isCarbonated) {
      this.bubbleTimer += dt;
      if (this.bubbleTimer >= this.bubbleInterval) {
        this.bubbleTimer -= this.bubbleInterval;
        this.bubbleInterval = this.randomBubbleInterval();
        this.emit('bubble');
      }
    }

    // Condensation drops (on any cold drink with ice)
    if (this.config.hasIce) {
      this.condensationTimer += dt;
      if (this.condensationTimer >= this.condensationInterval) {
        this.condensationTimer -= this.condensationInterval;
        this.condensationInterval = this.randomCondensationInterval();
        this.emit('condensation');
      }
    }
  }

  get isActive(): boolean {
    return this.active;
  }

  dispose(): void {
    this.stop();
    this.removeAllListeners();
  }

  private randomBubbleInterval(): number {
    return BUBBLE_MIN_INTERVAL + Math.random() * (BUBBLE_MAX_INTERVAL - BUBBLE_MIN_INTERVAL);
  }

  private randomCondensationInterval(): number {
    return CONDENSATION_MIN_INTERVAL + Math.random() * (CONDENSATION_MAX_INTERVAL - CONDENSATION_MIN_INTERVAL);
  }
}
