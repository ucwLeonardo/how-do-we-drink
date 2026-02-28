import type { RecipeStep } from './DrinkRecipe';

export interface StepCallbacks {
  onPour: (color: string, ingredient: string) => void;
  onMuddle: () => void;
  onStir: () => void;
  onShake: () => void;
  onStrain: () => void;
  onAddIce: () => void;
  onGarnish: (type: string) => void;
  onGrind: () => void;
  onTamp: () => void;
  onExtract: (color: string) => void;
  onBloom: (color: string) => void;
  onPourOver: (color: string) => void;
  onSteamMilk: () => void;
  onPourMilk: (color: string) => void;
  onAddSugar: () => void;
  onSqueeze: (ingredient: string) => void;
  onFill: (color: string, ingredient: string) => void;
  onLayer: (color: string, ingredient: string) => void;
  onStepComplete: () => void;
}

/**
 * Dispatches a recipe step to the appropriate callback.
 * All callbacks are optional -- missing handlers are silently ignored
 * so partial implementations are supported.
 */
export function executeStep(
  step: RecipeStep,
  callbacks: Partial<StepCallbacks>,
): void {
  switch (step.type) {
    case 'pour':
      callbacks.onPour?.(step.liquidColor ?? '#FFFFFF', step.ingredient ?? 'liquid');
      break;
    case 'muddle':
      callbacks.onMuddle?.();
      break;
    case 'stir':
      callbacks.onStir?.();
      break;
    case 'shake':
      callbacks.onShake?.();
      break;
    case 'strain':
      callbacks.onStrain?.();
      break;
    case 'add-ice':
      callbacks.onAddIce?.();
      break;
    case 'garnish':
      callbacks.onGarnish?.(step.ingredient ?? 'garnish');
      break;
    case 'grind':
      callbacks.onGrind?.();
      break;
    case 'tamp':
      callbacks.onTamp?.();
      break;
    case 'extract':
      callbacks.onExtract?.(step.liquidColor ?? '#3C1503');
      break;
    case 'bloom':
      callbacks.onBloom?.(step.liquidColor ?? '#8B6914');
      break;
    case 'pour-over':
      callbacks.onPourOver?.(step.liquidColor ?? '#6F4E37');
      break;
    case 'steam-milk':
      callbacks.onSteamMilk?.();
      break;
    case 'pour-milk':
      callbacks.onPourMilk?.(step.liquidColor ?? '#FFF8E7');
      break;
    case 'add-sugar':
      callbacks.onAddSugar?.();
      break;
    case 'squeeze':
      callbacks.onSqueeze?.(step.ingredient ?? 'citrus');
      break;
    case 'fill':
      callbacks.onFill?.(step.liquidColor ?? '#FFFFFF', step.ingredient ?? 'liquid');
      break;
    case 'layer':
      callbacks.onLayer?.(step.liquidColor ?? '#FFFFFF', step.ingredient ?? 'liquid');
      break;
    default:
      // Unknown step type -- no-op
      break;
  }
}
