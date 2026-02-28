import { GameController } from '@how-do-we-drink/core';

const bridge = {
  async getAudioStream() {
    return navigator.mediaDevices.getUserMedia({ audio: true }).catch(() => {
      // Return a silent stream if no mic available
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const dest = ctx.createMediaStreamDestination();
      osc.connect(dest);
      osc.start();
      return dest.stream;
    });
  },
  getContainerElement() {
    return document.getElementById('app')!;
  },
  postMessage(msg: unknown) { console.log('bridge:', msg); },
  onMessage(_handler: (msg: unknown) => void) {},
};

async function main() {
  const controller = new GameController();
  await controller.init(bridge.getContainerElement(), bridge);
  (window as any).__gc = controller;

  const genres = ['Jazz', 'Pop', 'Rock', 'Reggae', 'Electronic', 'Classical'];
  const genre = genres[Math.floor(Math.random() * genres.length)];
  document.title = `HowDoWeDrink — ${genre}`;
  controller.setGenre(genre);
}

main().catch((err) => {
  document.body.innerHTML = `<pre style="color:red;padding:20px">${err.stack || err}</pre>`;
});
