/**
 * Audio loopback utilities for system audio capture.
 * Uses Electron's desktopCapturer as the primary mechanism.
 * Falls back to microphone if system audio is unavailable.
 */

export async function getSystemAudioStream(): Promise<MediaStream> {
  // Electron's desktopCapturer approach
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        mandatory: {
          chromeMediaSource: 'desktop',
        },
      } as any,
      video: false,
    });
    return stream;
  } catch {
    // Not available on this platform
  }

  // Fallback: microphone
  return navigator.mediaDevices.getUserMedia({ audio: true });
}
