import { useRef, useCallback } from 'react';
import { GameController, type PlatformBridge, type DrinkRecipe } from '@how-do-we-drink/core';
import { useSpriteMode, type SpriteMode } from '../context/SpriteModeContext';

function createSilentBridge(container: HTMLElement): PlatformBridge {
  return {
    async getAudioStream() {
      try {
        return await navigator.mediaDevices.getUserMedia({ audio: true });
      } catch {
        const ctx = new AudioContext();
        const osc = ctx.createOscillator();
        const dest = ctx.createMediaStreamDestination();
        osc.connect(dest);
        osc.start();
        return dest.stream;
      }
    },
    getContainerElement() {
      return container;
    },
    postMessage() {},
    onMessage() {},
  };
}

function toEngineMode(mode: SpriteMode): 'pixel' | 'realistic' | 'legacy' {
  return mode; // 'pixel' and 'realistic' map directly
}

export function useGameController() {
  const controllerRef = useRef<GameController | null>(null);
  const { mode } = useSpriteMode();

  const start = useCallback(async (container: HTMLElement, recipe: DrinkRecipe) => {
    // Dispose existing if any
    if (controllerRef.current) {
      controllerRef.current.dispose();
      controllerRef.current = null;
    }

    const bridge = createSilentBridge(container);
    const controller = new GameController();
    await controller.init(container, bridge);
    controller.setGenre(recipe.genre);
    controller.setSpriteMode(toEngineMode(mode));
    controllerRef.current = controller;
  }, [mode]);

  const dispose = useCallback(() => {
    if (controllerRef.current) {
      controllerRef.current.dispose();
      controllerRef.current = null;
    }
  }, []);

  return { start, dispose };
}
