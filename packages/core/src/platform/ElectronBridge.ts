import type { PlatformBridge } from './PlatformBridge';

declare global {
  interface Window {
    beatbrew?: {
      getAudioStream(): Promise<MediaStream>;
      postMessage(message: unknown): void;
      onMessage(handler: (message: unknown) => void): void;
      setIgnoreMouseEvents?(ignore: boolean, forward?: boolean): void;
      moveWindow?(dx: number, dy: number): void;
      getScreenSize?(): Promise<{ width: number; height: number }>;
    };
  }
}

/**
 * Platform bridge for the Electron desktop app.
 * Uses the preload-exposed window.beatbrew API.
 */
export class ElectronBridge implements PlatformBridge {
  async getAudioStream(): Promise<MediaStream> {
    // Try system audio via preload API
    if (window.beatbrew?.getAudioStream) {
      try {
        return await window.beatbrew.getAudioStream();
      } catch {
        // Fall through to mic
      }
    }

    // Fallback to microphone
    return navigator.mediaDevices.getUserMedia({ audio: true });
  }

  getContainerElement(): HTMLElement {
    return document.getElementById('app')!;
  }

  postMessage(message: unknown): void {
    window.beatbrew?.postMessage?.(message);
  }

  onMessage(handler: (message: unknown) => void): void {
    window.beatbrew?.onMessage?.(handler);
  }

  setIgnoreMouseEvents(ignore: boolean, forward = true): void {
    window.beatbrew?.setIgnoreMouseEvents?.(ignore, forward);
  }

  moveWindow(dx: number, dy: number): void {
    window.beatbrew?.moveWindow?.(dx, dy);
  }

  async getScreenSize(): Promise<{ width: number; height: number }> {
    if (window.beatbrew?.getScreenSize) {
      return window.beatbrew.getScreenSize();
    }
    return { width: window.screen.width, height: window.screen.height };
  }
}
