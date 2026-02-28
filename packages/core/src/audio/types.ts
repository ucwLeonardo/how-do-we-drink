export interface AudioFeatures {
  rms: number;
  energy: number;
  spectralCentroid: number;
  zcr: number;
  bassRatio: number;
  mfcc: number[];
}

export interface BeatEvent {
  time: number;
  strength: number;
  isBass: boolean;
}

export type Genre =
  | 'jazz'
  | 'pop'
  | 'rock'
  | 'reggae'
  | 'electronic'
  | 'classical';

export interface GenreResult {
  genre: Genre;
  confidence: number;
  scores: Record<Genre, number>;
}

export interface AudioBusEvents {
  beat: (event: BeatEvent) => void;
  bpm: (bpm: number) => void;
  genre: (result: GenreResult) => void;
  features: (features: AudioFeatures) => void;
}
