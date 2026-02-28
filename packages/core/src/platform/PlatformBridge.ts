/**
 * Platform abstraction interface for host communication.
 * Implemented by ElectronBridge and VSCodeBridge.
 */
export interface PlatformBridge {
  /** Get an audio MediaStream (system audio or microphone). */
  getAudioStream(): Promise<MediaStream>;

  /** Get the DOM container element for the PixiJS canvas. */
  getContainerElement(): HTMLElement;

  /** Send a message to the host (Electron main process or VS Code extension). */
  postMessage(message: unknown): void;

  /** Register a handler for messages from the host. */
  onMessage(handler: (message: unknown) => void): void;

  /** Toggle click-through on transparent areas (Electron overlay only). */
  setIgnoreMouseEvents?(ignore: boolean, forward?: boolean): void;

  /** Move the window by a delta (Electron overlay only). */
  moveWindow?(dx: number, dy: number): void;

  /** Get the primary display size (Electron overlay only). */
  getScreenSize?(): Promise<{ width: number; height: number }>;
}
