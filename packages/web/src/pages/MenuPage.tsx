import { Link } from 'react-router';
import { allDrinks } from '../data/drinks';
import { DrinkCard } from '../components/menu/DrinkCard';
import { slugify } from '../utils/slugify';
import styles from './MenuPage.module.css';

export function MenuPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.heading}>The Menu</h1>
      <p className={styles.subtitle}>Music-reactive cocktails & coffee, crafted in pixel art</p>
      <div className={styles.grid}>
        {allDrinks.map((recipe) => (
          <Link key={recipe.name} to={`/drink/${slugify(recipe.name)}`} className={styles.link}>
            <DrinkCard recipe={recipe} />
          </Link>
        ))}
      </div>
    </div>
  );
}
