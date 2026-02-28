import gsap from 'gsap';
import type { DrinkRecipe, RecipeStep } from './DrinkRecipe';

export interface TimelineCallbackPayload {
  step: RecipeStep;
  stepIndex: number;
  recipe: DrinkRecipe;
}

export type OnStepCallback = (payload: TimelineCallbackPayload) => void;

/**
 * Builds a GSAP timeline that sequences all recipe steps.
 * Each step fires the onStep callback at its start offset and
 * has its duration respected for proper sequencing.
 */
export function buildTimeline(
  recipe: DrinkRecipe,
  onStep: OnStepCallback,
): gsap.core.Timeline {
  const tl = gsap.timeline({ paused: true });

  let accumulatedTime = 0;

  for (let i = 0; i < recipe.steps.length; i++) {
    const step = recipe.steps[i];
    const stepIndex = i;

    // Use a dummy tween target for the step callback.
    // The call() method fires at the given position in the timeline.
    tl.call(
      () => {
        onStep({ step, stepIndex, recipe });
      },
      undefined,
      accumulatedTime,
    );

    // Add a spacer tween so the timeline knows this step's duration.
    // We tween a throwaway object to keep GSAP happy.
    const proxy = { progress: 0 };
    tl.to(proxy, { progress: 1, duration: step.duration, ease: 'none' }, accumulatedTime);

    accumulatedTime += step.duration;
  }

  // Fire a final completion marker at the very end.
  tl.call(
    () => {
      onStep({
        step: { type: 'garnish', duration: 0, description: '__complete__' },
        stepIndex: recipe.steps.length,
        recipe,
      });
    },
    undefined,
    accumulatedTime,
  );

  return tl;
}
