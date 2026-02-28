import { Container, Text, TextStyle } from 'pixi.js';
import type { Genre } from '../audio/types.js';

/**
 * HUD layer showing BPM, detected genre, and current drink name.
 * Uses monospace pixel-style text.
 */
export class UILayer {
  private container: Container;
  private bpmText: Text;
  private genreText: Text;
  private drinkText: Text;

  private static readonly STYLE = new TextStyle({
    fontFamily: '"Courier New", Courier, monospace',
    fontSize: 12,
    fill: '#FFFFFF',
    stroke: { color: '#000000', width: 2 },
    letterSpacing: 1,
  });

  private static readonly DRINK_STYLE = new TextStyle({
    fontFamily: '"Courier New", Courier, monospace',
    fontSize: 14,
    fill: '#FFD700',
    stroke: { color: '#000000', width: 2 },
    letterSpacing: 1,
  });

  constructor(parent: Container, sceneWidth: number) {
    this.container = new Container();
    this.container.label = 'ui-layer';
    parent.addChild(this.container);

    // BPM display (top-left)
    this.bpmText = new Text({ text: 'BPM: --', style: UILayer.STYLE });
    this.bpmText.position.set(8, 8);
    this.container.addChild(this.bpmText);

    // Genre display (top-right)
    this.genreText = new Text({ text: 'Genre: --', style: UILayer.STYLE });
    this.genreText.anchor.set(1, 0);
    this.genreText.position.set(sceneWidth - 8, 8);
    this.container.addChild(this.genreText);

    // Drink name (top-center)
    this.drinkText = new Text({ text: '', style: UILayer.DRINK_STYLE });
    this.drinkText.anchor.set(0.5, 0);
    this.drinkText.position.set(sceneWidth / 2, 8);
    this.container.addChild(this.drinkText);
  }

  setBpm(bpm: number): void {
    this.bpmText.text = `BPM: ${bpm}`;
  }

  setGenre(genre: Genre): void {
    this.genreText.text = `Genre: ${genre.charAt(0).toUpperCase() + genre.slice(1)}`;
  }

  setDrinkName(name: string): void {
    this.drinkText.text = name;
  }

  getContainer(): Container {
    return this.container;
  }

  dispose(): void {
    this.container.destroy({ children: true });
  }
}
