import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('beatbrew', {
  async getAudioStream(): Promise<MediaStream> {
    // Try system audio via desktopCapturer
    try {
      const sources = await ipcRenderer.invoke('get-audio-sources');
      if (sources.length > 0) {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            mandatory: {
              chromeMediaSource: 'desktop',
            },
          } as any,
          video: false,
        });
        return stream;
      }
    } catch {
      // Fall through to mic
    }

    // Fallback to microphone
    return navigator.mediaDevices.getUserMedia({ audio: true });
  },

  postMessage(message: any): void {
    ipcRenderer.send('beatbrew-message', message);
  },

  onMessage(handler: (message: any) => void): void {
    ipcRenderer.on('beatbrew-message', (_event, message) => handler(message));
  },

  setIgnoreMouseEvents(ignore: boolean, forward = true): void {
    ipcRenderer.send('set-ignore-mouse', ignore, forward);
  },

  moveWindow(dx: number, dy: number): void {
    ipcRenderer.send('move-window', dx, dy);
  },

  async getScreenSize(): Promise<{ width: number; height: number }> {
    return ipcRenderer.invoke('get-screen-size');
  },
});
