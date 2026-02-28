import gsap from 'gsap';
import type { DrinkRecipe, RecipeStep } from './DrinkRecipe.js';

export type StepStartCallback = (step: RecipeStep, index: number) => void;
export type StepCompleteCallback = (step: RecipeStep, index: number) => void;
export type TimelineCompleteCallback = () => void;

/**
 * Builds a GSAP timeline from a DrinkRecipe's steps.
 * Each step becomes a sequential segment on the timeline.
 */
export class DrinkTimeline {
  private timeline: gsap.core.Timeline | null = null;
  private recipe: DrinkRecipe | null = null;

  public onStepStart: StepStartCallback | null = null;
  public onStepComplete: StepCompleteCallback | null = null;
  public onComplete: TimelineCompleteCallback | null = null;

  /**
   * Build a new timeline from the given recipe.
   * Does not auto-play; call play() to start.
   */
  build(recipe: DrinkRecipe): gsap.core.Timeline {
    this.dispose();
    this.recipe = recipe;

    this.timeline = gsap.timeline({
      paused: true,
      onComplete: () => {
        this.onComplete?.();
      },
    });

    // Dummy target for tweens (GSAP needs something to animate)
    const dummy = { progress: 0 };

    recipe.steps.forEach((step, index) => {
      this.timeline!.to(dummy, {
        progress: index + 1,
        duration: step.duration,
        ease: 'none',
        onStart: () => {
          this.onStepStart?.(step, index);
        },
        onComplete: () => {
          this.onStepComplete?.(step, index);
        },
      });
    });

    return this.timeline;
  }

  /** Play the timeline from the beginning or current position. */
  play(): void {
    this.timeline?.play();
  }

  /** Pause the timeline. */
  pause(): void {
    this.timeline?.pause();
  }

  /** Resume the timeline. */
  resume(): void {
    this.timeline?.resume();
  }

  /** Seek to a specific time in seconds. */
  seek(time: number): void {
    this.timeline?.seek(time);
  }

  /** Get total duration. */
  getDuration(): number {
    return this.timeline?.duration() ?? 0;
  }

  /** Get current playback time. */
  getTime(): number {
    return this.timeline?.time() ?? 0;
  }

  /** Check if timeline is currently playing. */
  isActive(): boolean {
    return this.timeline?.isActive() ?? false;
  }

  /** Get the associated recipe. */
  getRecipe(): DrinkRecipe | null {
    return this.recipe;
  }

  dispose(): void {
    if (this.timeline) {
      this.timeline.kill();
      this.timeline = null;
    }
    this.recipe = null;
  }
}
