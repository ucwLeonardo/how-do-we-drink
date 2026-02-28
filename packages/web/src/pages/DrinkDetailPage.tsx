import { useParams, Navigate } from 'react-router';
import { useDrinkBySlug } from '../hooks/useDrinkBySlug';
import { HeroSection } from '../components/detail/HeroSection';
import { RecipeTimeline } from '../components/detail/RecipeTimeline';
import { IngredientsPanel } from '../components/detail/IngredientsPanel';
import { ToolsPanel } from '../components/detail/ToolsPanel';
import { GlassInfo } from '../components/detail/GlassInfo';
import { IdleConfigPanel } from '../components/detail/IdleConfigPanel';
import { AnimationPreview } from '../components/detail/AnimationPreview';
import styles from './DrinkDetailPage.module.css';

export function DrinkDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const recipe = useDrinkBySlug(slug ?? '');

  if (!recipe) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className={styles.page}>
      <HeroSection recipe={recipe} />
      <AnimationPreview recipe={recipe} />
      <div className={styles.details}>
        <div className={styles.column}>
          <RecipeTimeline steps={recipe.steps} />
        </div>
        <div className={styles.sidebar}>
          <GlassInfo glassType={recipe.glass} />
          <IngredientsPanel steps={recipe.steps} />
          <ToolsPanel steps={recipe.steps} />
          {recipe.idle && <IdleConfigPanel config={recipe.idle} />}
        </div>
      </div>
    </div>
  );
}
