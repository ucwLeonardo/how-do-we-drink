import { GameController, ElectronBridge } from '@how-do-we-drink/core';

async function main() {
  const bridge = new ElectronBridge();
  const controller = new GameController();

  try {
    await controller.init(
      bridge.getContainerElement(),
      bridge,
    );

    // Expose for testing & debugging
    (window as any).__gc = controller;

    // No auto-start genre — the controller will enter 'detecting' phase
    // when audio is detected, then commit to a drink after 5-10s of
    // consistent genre classification.
  } catch (err) {
    console.error('Failed to initialize HowDoWeDrink:', err);
  }
}

main();
