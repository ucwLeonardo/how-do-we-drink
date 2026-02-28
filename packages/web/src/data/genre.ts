export interface GenreProfile {
  label: string;
  color: string;
  bgColor: string;
}

export const genreProfiles: Record<string, GenreProfile> = {
  Jazz: {
    label: 'Jazz',
    color: '#D4A574',
    bgColor: 'rgba(212, 165, 116, 0.15)',
  },
  Pop: {
    label: 'Pop',
    color: '#FF69B4',
    bgColor: 'rgba(255, 105, 180, 0.15)',
  },
  Rock: {
    label: 'Rock',
    color: '#DC143C',
    bgColor: 'rgba(220, 20, 60, 0.15)',
  },
  Reggae: {
    label: 'Reggae',
    color: '#228B22',
    bgColor: 'rgba(34, 139, 34, 0.15)',
  },
  Electronic: {
    label: 'Electronic',
    color: '#9B59B6',
    bgColor: 'rgba(155, 89, 182, 0.15)',
  },
  Classical: {
    label: 'Classical',
    color: '#4169E1',
    bgColor: 'rgba(65, 105, 225, 0.15)',
  },
  'Pop/Indie': {
    label: 'Pop / Indie',
    color: '#FF69B4',
    bgColor: 'rgba(255, 105, 180, 0.15)',
  },
  'Rock alt': {
    label: 'Alt Rock',
    color: '#DC143C',
    bgColor: 'rgba(220, 20, 60, 0.15)',
  },
};

export function getGenreProfile(genre: string): GenreProfile {
  return genreProfiles[genre] ?? {
    label: genre,
    color: '#a09888',
    bgColor: 'rgba(160, 152, 136, 0.15)',
  };
}
