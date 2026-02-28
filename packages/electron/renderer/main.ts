import { GameController, ElectronBridge } from '@how-do-we-drink/core';

async function main(): Promise<void> {
  const bridge = new ElectronBridge();
  const container = bridge.getContainerElement();
  const controller = new GameController();

  try {
    await controller.init(container, bridge);
    console.log('[Electron] GameController initialized');

    // Log state changes for debugging
    controller.on('phase-change', (phase) => {
      console.log(`[Electron] Phase: ${phase}`);
    });

    controller.on('genre-change', (genre) => {
      console.log(`[Electron] Genre: ${genre}`);
    });

    controller.on('drink-start', (recipe) => {
      console.log(`[Electron] Making: ${recipe.name}`);
    });

    controller.on('error', (err) => {
      console.error('[Electron] Error:', err);
    });
  } catch (err) {
    console.error('[Electron] Failed to initialize:', err);

    // Show error message in the container
    container.innerHTML = `
      <div style="color: #ff6b6b; padding: 20px; font-family: monospace; text-align: center;">
        <h2>Failed to start</h2>
        <p>${err instanceof Error ? err.message : String(err)}</p>
        <p style="margin-top: 10px; color: #888;">Check the console for details.</p>
      </div>
    `;
  }
}

main();
