/**
 * SoundManager handles pre-bundled sound effect playback via Web Audio API.
 * Sounds are interaction-only (tap, drag, tilt) — not beat-reactive.
 */
export type SoundName =
  | 'clink'
  | 'rattle'
  | 'slosh'
  | 'gulp'
  | 'pour'
  | 'thud'
  | 'ice-drop'
  | 'fizz';

export class SoundManager {
  private ctx: AudioContext | null = null;
  private buffers = new Map<SoundName, AudioBuffer>();
  private gainNode: GainNode | null = null;
  private _volume = 0.5;
  private _muted = false;

  /**
   * Load all sound files from the given base path.
   * Files should be named: clink.ogg, rattle.ogg, etc.
   * Gracefully handles missing files — sounds that fail to load are silently skipped.
   */
  async loadAllSounds(basePath: string): Promise<void> {
    this.ctx = new AudioContext();
    this.gainNode = this.ctx.createGain();
    this.gainNode.gain.value = this._volume;
    this.gainNode.connect(this.ctx.destination);

    const names: SoundName[] = [
      'clink', 'rattle', 'slosh', 'gulp', 'pour', 'thud', 'ice-drop', 'fizz',
    ];

    const loads = names.map(async (name) => {
      try {
        const url = `${basePath}/${name}.ogg`;
        const response = await fetch(url);
        if (!response.ok) return;
        const arrayBuffer = await response.arrayBuffer();
        const audioBuffer = await this.ctx!.decodeAudioData(arrayBuffer);
        this.buffers.set(name, audioBuffer);
      } catch {
        // Sound file not available — skip silently
      }
    });

    await Promise.all(loads);
  }

  /**
   * Play a named sound effect.
   * No-op if the sound hasn't been loaded or AudioContext is not available.
   */
  play(name: SoundName, volume?: number): void {
    if (!this.ctx || !this.gainNode || this._muted) return;

    const buffer = this.buffers.get(name);
    if (!buffer) return;

    // Resume AudioContext if suspended (first user gesture requirement)
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    const source = this.ctx.createBufferSource();
    source.buffer = buffer;

    if (volume !== undefined && volume !== this._volume) {
      const tempGain = this.ctx.createGain();
      tempGain.gain.value = volume;
      tempGain.connect(this.gainNode);
      source.connect(tempGain);
    } else {
      source.connect(this.gainNode);
    }

    source.start(0);
  }

  set volume(v: number) {
    this._volume = Math.max(0, Math.min(1, v));
    if (this.gainNode) {
      this.gainNode.gain.value = this._volume;
    }
  }

  get volume(): number {
    return this._volume;
  }

  set muted(m: boolean) {
    this._muted = m;
  }

  get muted(): boolean {
    return this._muted;
  }

  dispose(): void {
    this.buffers.clear();
    this.gainNode?.disconnect();
    this.gainNode = null;
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}
