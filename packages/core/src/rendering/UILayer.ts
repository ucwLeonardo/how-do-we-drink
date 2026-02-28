import { Container, Text, TextStyle } from 'pixi.js';

const LABEL_STYLE = new TextStyle({
  fontFamily: 'monospace',
  fontSize: 12,
  fill: 0x888888,
  align: 'left',
});

const VALUE_STYLE = new TextStyle({
  fontFamily: 'monospace',
  fontSize: 14,
  fill: 0xffffff,
  fontWeight: 'bold',
  align: 'left',
});

const DRINK_NAME_STYLE = new TextStyle({
  fontFamily: 'monospace',
  fontSize: 18,
  fill: 0xffd700,
  fontWeight: 'bold',
  align: 'center',
});

/**
 * HUD text overlay displaying BPM, genre, and drink name.
 */
export class UILayer {
  private layer: Container | null = null;

  private bpmLabel: Text | null = null;
  private bpmValue: Text | null = null;
  private genreLabel: Text | null = null;
  private genreValue: Text | null = null;
  private drinkNameText: Text | null = null;

  private sceneWidth = 0;

  /**
   * Initialize the UI layer with HUD text elements.
   * @param layer - The Container to draw into (the "ui" layer).
   * @param width - Scene width for positioning.
   */
  init(layer: Container, width: number): void {
    this.layer = layer;
    this.sceneWidth = width;

    // BPM display (top-left)
    this.bpmLabel = new Text({ text: 'BPM', style: LABEL_STYLE });
    this.bpmLabel.x = 10;
    this.bpmLabel.y = 8;
    this.layer.addChild(this.bpmLabel);

    this.bpmValue = new Text({ text: '---', style: VALUE_STYLE });
    this.bpmValue.x = 10;
    this.bpmValue.y = 22;
    this.layer.addChild(this.bpmValue);

    // Genre display (top-left, below BPM)
    this.genreLabel = new Text({ text: 'GENRE', style: LABEL_STYLE });
    this.genreLabel.x = 10;
    this.genreLabel.y = 44;
    this.layer.addChild(this.genreLabel);

    this.genreValue = new Text({ text: '---', style: VALUE_STYLE });
    this.genreValue.x = 10;
    this.genreValue.y = 58;
    this.layer.addChild(this.genreValue);

    // Drink name (top-center)
    this.drinkNameText = new Text({ text: '', style: DRINK_NAME_STYLE });
    this.drinkNameText.anchor.set(0.5, 0);
    this.drinkNameText.x = width / 2;
    this.drinkNameText.y = 10;
    this.layer.addChild(this.drinkNameText);
  }

  /**
   * Update the displayed BPM value.
   */
  setBPM(bpm: number): void {
    if (this.bpmValue) {
      this.bpmValue.text = bpm > 0 ? String(Math.round(bpm)) : '---';
    }
  }

  /**
   * Update the displayed genre.
   */
  setGenre(genre: string): void {
    if (this.genreValue) {
      this.genreValue.text = genre || '---';
    }
  }

  /**
   * Update the displayed drink name.
   */
  setDrinkName(name: string): void {
    if (this.drinkNameText) {
      this.drinkNameText.text = name;
    }
  }

  /**
   * Handle scene resize: reposition centered elements.
   */
  resize(width: number): void {
    this.sceneWidth = width;
    if (this.drinkNameText) {
      this.drinkNameText.x = width / 2;
    }
  }
}
