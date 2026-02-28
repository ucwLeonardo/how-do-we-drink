import type { PlatformBridge } from './PlatformBridge.js';

/** VS Code webview API type. */
interface VSCodeAPI {
  postMessage(message: unknown): void;
  getState(): any;
  setState(state: any): void;
}

declare function acquireVsCodeApi(): VSCodeAPI;

/**
 * VS Code webview platform bridge.
 * Uses acquireVsCodeApi() for messaging and microphone for audio input.
 */
export class VSCodeBridge implements PlatformBridge {
  private vscode: VSCodeAPI | null = null;
  private messageHandlers: Array<(message: any) => void> = [];

  constructor() {
    try {
      this.vscode = acquireVsCodeApi();
    } catch {
      console.warn('[VSCodeBridge] acquireVsCodeApi not available');
    }

    // Listen for messages from the extension host
    window.addEventListener('message', (event) => {
      const message = event.data;
      for (const handler of this.messageHandlers) {
        handler(message);
      }
    });
  }

  async getAudioStream(): Promise<{ audioCtx: AudioContext; source: AudioNode }> {
    const audioCtx = new AudioContext();

    // VS Code webview: use microphone input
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
    this.vscode?.postMessage(message);
  }

  onMessage(handler: (message: any) => void): void {
    this.messageHandlers.push(handler);
  }
}
