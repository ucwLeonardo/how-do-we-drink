import { GameController, VSCodeBridge } from '@how-do-we-drink/core';

async function main(): Promise<void> {
  const bridge = new VSCodeBridge();
  const container = bridge.getContainerElement();
  const controller = new GameController();

  try {
    await controller.init(container, bridge);
    console.log('[VSCode Webview] GameController initialized');

    controller.on('phase-change', (phase) => {
      console.log(`[VSCode] Phase: ${phase}`);
    });

    controller.on('genre-change', (genre) => {
      console.log(`[VSCode] Genre: ${genre}`);
    });

    controller.on('drink-start', (recipe) => {
      console.log(`[VSCode] Making: ${recipe.name}`);
    });

    controller.on('error', (err) => {
      console.error('[VSCode] Error:', err);
      bridge.postMessage({ type: 'error', error: err.message });
    });
  } catch (err) {
    console.error('[VSCode Webview] Failed to initialize:', err);
    bridge.postMessage({
      type: 'error',
      error: err instanceof Error ? err.message : String(err),
    });

    container.innerHTML = `
      <div style="color: #ff6b6b; padding: 20px; font-family: monospace; text-align: center;">
        <h2>Failed to start</h2>
        <p>${err instanceof Error ? err.message : String(err)}</p>
        <p style="margin-top: 10px; color: #888;">
          Microphone access may be required.
        </p>
      </div>
    `;
  }
}

main();
