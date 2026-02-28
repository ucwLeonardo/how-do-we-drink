import { GameController, VSCodeBridge } from '@how-do-we-drink/core';

async function main() {
  const bridge = new VSCodeBridge();
  const controller = new GameController();

  try {
    await controller.init(
      bridge.getContainerElement(),
      bridge,
    );
  } catch (err) {
    console.error('Failed to initialize HowDoWeDrink:', err);
  }

  // Notify extension host that webview is ready
  bridge.postMessage({ type: 'ready' });
}

main();
