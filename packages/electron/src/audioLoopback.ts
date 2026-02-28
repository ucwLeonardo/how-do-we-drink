/**
 * Desktop audio capture utilities for Electron.
 * Uses Chromium's desktopCapturer API for system audio loopback,
 * with fallback to microphone input.
 */

export interface AudioCaptureResult {
  stream: MediaStream;
  type: 'desktop' | 'microphone';
}

/**
 * Attempt to capture desktop audio via the preload API.
 * Falls back to microphone if desktop capture is unavailable.
 */
export async function captureAudio(): Promise<AudioCaptureResult> {
  // Try desktop audio first
  if (window.beatbrew) {
    try {
      const stream = await window.beatbrew.getDesktopAudioStream();
      return { stream, type: 'desktop' };
    } catch (err) {
      console.warn('[audioLoopback] Desktop capture failed:', err);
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

  return { stream, type: 'microphone' };
}

/**
 * Create an AudioContext and source node from a MediaStream.
 */
export function createAudioSource(
  stream: MediaStream,
): { audioCtx: AudioContext; source: MediaStreamAudioSourceNode } {
  const audioCtx = new AudioContext();
  const source = audioCtx.createMediaStreamSource(stream);
  return { audioCtx, source };
}
