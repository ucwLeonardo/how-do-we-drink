/**
 * Platform abstraction interface.
 * Implemented by ElectronBridge and VSCodeBridge.
 */
export interface PlatformBridge {
  /**
   * Get an audio stream (AudioContext + source node).
   * May request microphone permissions or use system audio capture.
   */
  getAudioStream(): Promise<{ audioCtx: AudioContext; source: AudioNode }>;

  /**
   * Get the container element for mounting the PixiJS canvas.
   */
  getContainerElement(): HTMLElement;

  /**
   * Send a message to the host environment (Electron main process, VS Code extension).
   */
  postMessage(message: unknown): void;

  /**
   * Register a handler for messages from the host environment.
   */
  onMessage(handler: (message: any) => void): void;
}
