import type { PlatformBridge } from './PlatformBridge';

declare function acquireVsCodeApi(): {
  postMessage(message: unknown): void;
  getState(): unknown;
  setState(state: unknown): void;
};

/**
 * Platform bridge for the VS Code extension webview.
 * Uses acquireVsCodeApi() for messaging and mic for audio.
 */
export class VSCodeBridge implements PlatformBridge {
  private vscode: ReturnType<typeof acquireVsCodeApi>;

  constructor() {
    this.vscode = acquireVsCodeApi();
  }

  async getAudioStream(): Promise<MediaStream> {
    // VS Code webviews can only use microphone, not system audio
    return navigator.mediaDevices.getUserMedia({ audio: true });
  }

  getContainerElement(): HTMLElement {
    return document.getElementById('app')!;
  }

  postMessage(message: unknown): void {
    this.vscode.postMessage(message);
  }

  onMessage(handler: (message: unknown) => void): void {
    window.addEventListener('message', (event) => handler(event.data));
  }
}
