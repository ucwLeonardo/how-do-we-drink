import type { PlatformBridge } from './PlatformBridge.js';

/** Shape of the preload API exposed on window.beatbrew */
interface BeatBrewPreloadAPI {
  getDesktopAudioStream(): Promise<MediaStream>;
  onMessage(handler: (message: any) => void): void;
  postMessage(message: unknown): void;
}

declare global {
  interface Window {
    beatbrew?: BeatBrewPreloadAPI;
  }
}

/**
 * Electron platform bridge.
 * Uses the window.beatbrew preload API for desktop audio capture,
 * with a fallback to microphone input.
 */
export class ElectronBridge implements PlatformBridge {
  private messageHandlers: Array<(message: any) => void> = [];

  async getAudioStream(): Promise<{ audioCtx: AudioContext; source: AudioNode }> {
    const audioCtx = new AudioContext();

    // Try desktop audio capture via preload API
    if (window.beatbrew) {
      try {
        const stream = await window.beatbrew.getDesktopAudioStream();
        const source = audioCtx.createMediaStreamSource(stream);
        return { audioCtx, source };
      } catch (err) {
        console.warn('[ElectronBridge] Desktop audio failed, falling back to mic:', err);
      }
    }

    // Fallback: microphone
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false,
      },
    });
    const source = audioCtx.createMediaStreamSource(stream);
    return { audioCtx, source };
  }

  getContainerElement(): HTMLElement {
    const el = document.getElementById('app');
    if (!el) throw new Error('Container element #app not found');
    return el;
  }

  postMessage(message: unknown): void {
    if (window.beatbrew) {
      window.beatbrew.postMessage(message);
    }
  }

  onMessage(handler: (message: any) => void): void {
    this.messageHandlers.push(handler);
    if (window.beatbrew) {
      window.beatbrew.onMessage(handler);
    }
  }
}
