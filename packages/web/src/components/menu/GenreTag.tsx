import { getGenreProfile } from '../../data/genre';
import styles from './GenreTag.module.css';

interface GenreTagProps {
  genre: string;
}

export function GenreTag({ genre }: GenreTagProps) {
  const profile = getGenreProfile(genre);

  return (
    <span
      className={styles.tag}
      style={{
        color: profile.color,
        backgroundColor: profile.bgColor,
        borderColor: profile.color,
      }}
    >
      {profile.label}
    </span>
  );
}
