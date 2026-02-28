import type { RecipeStep, GlassType } from './DrinkRecipe.js';

/**
 * Callbacks interface for dispatching recipe step visuals.
 * The GameController implements these to wire steps to rendering.
 */
export interface StepCallbacks {
  onSetGlass(glass: GlassType): void;
  onAddIce(): void;
  onPourSpirit(bottle: string, amount: number): void;
  onPourMixer(mixer: string, amount: number): void;
  onPourLiqueur(bottle: string, amount: number): void;
  onMuddle(tool: string): void;
  onStir(tool: string): void;
  onShake(tool: string): void;
  onStrain(): void;
  onGarnish(garnish: string): void;
  onAddSugar(amount: number): void;
  onGrindCoffee(): void;
  onTamp(pressure: number): void;
  onBrewEspresso(time: number, yieldMl: number): void;
  onSteamMilk(temp: number): void;
  onPourWater(amount: number, pattern: string): void;
  onBloom(waterAmount: number): void;
  onLatteArt(pattern: string): void;
}

/**
 * Dispatch a recipe step to the appropriate callback.
 */
export function executeStep(step: RecipeStep, callbacks: StepCallbacks): void {
  const p = step.params ?? {};

  switch (step.type) {
    case 'set-glass':
      callbacks.onSetGlass((p['glass'] as GlassType) ?? 'rocks');
      break;
    case 'add-ice':
      callbacks.onAddIce();
      break;
    case 'pour-spirit':
      callbacks.onPourSpirit(
        (p['bottle'] as string) ?? 'whiskey',
        (p['amount'] as number) ?? 45,
      );
      break;
    case 'pour-mixer':
      callbacks.onPourMixer(
        (p['mixer'] as string) ?? 'soda',
        (p['amount'] as number) ?? 30,
      );
      break;
    case 'pour-liqueur':
      callbacks.onPourLiqueur(
        (p['bottle'] as string) ?? 'liqueur',
        (p['amount'] as number) ?? 30,
      );
      break;
    case 'muddle':
      callbacks.onMuddle((p['tool'] as string) ?? 'muddler');
      break;
    case 'stir':
      callbacks.onStir((p['tool'] as string) ?? 'bar-spoon');
      break;
    case 'shake':
      callbacks.onShake((p['tool'] as string) ?? 'shaker');
      break;
    case 'strain':
      callbacks.onStrain();
      break;
    case 'garnish':
      callbacks.onGarnish((p['garnish'] as string) ?? 'lime-wheel');
      break;
    case 'add-sugar':
      callbacks.onAddSugar((p['amount'] as number) ?? 1);
      break;
    case 'grind-coffee':
      callbacks.onGrindCoffee();
      break;
    case 'tamp':
      callbacks.onTamp((p['pressure'] as number) ?? 30);
      break;
    case 'brew-espresso':
      callbacks.onBrewEspresso(
        (p['time'] as number) ?? 28,
        (p['yield'] as number) ?? 36,
      );
      break;
    case 'steam-milk':
      callbacks.onSteamMilk((p['temp'] as number) ?? 65);
      break;
    case 'pour-water':
      callbacks.onPourWater(
        (p['waterAmount'] as number) ?? 100,
        (p['pattern'] as string) ?? 'center',
      );
      break;
    case 'bloom':
      callbacks.onBloom((p['waterAmount'] as number) ?? 40);
      break;
    case 'latte-art':
      callbacks.onLatteArt((p['pattern'] as string) ?? 'heart');
      break;
  }
}
