import { contextBridge, ipcRenderer } from 'electron';

/**
 * Preload script: exposes a safe 'beatbrew' API to the renderer via contextBridge.
 */
contextBridge.exposeInMainWorld('beatbrew', {
  /**
   * Get a desktop audio MediaStream using desktopCapturer.
   */
  async getDesktopAudioStream(): Promise<MediaStream> {
    const sourceId = await ipcRenderer.invoke('get-desktop-audio-stream-id');

    if (!sourceId) {
      throw new Error('No desktop audio source available');
    }

    // Use the chromeMediaSource constraint for desktop capture
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        mandatory: {
          chromeMediaSource: 'desktop',
          chromeMediaSourceId: sourceId,
        },
      } as any,
      video: false,
    });

    return stream;
  },

  /**
   * Send a message to the main process.
   */
  postMessage(message: unknown): void {
    ipcRenderer.send('renderer-message', message);
  },

  /**
   * Register a handler for messages from the main process.
   */
  onMessage(handler: (message: any) => void): void {
    ipcRenderer.on('main-message', (_event, message) => {
      handler(message);
    });
  },
});
