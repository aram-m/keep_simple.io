import styles from './Tag.module.scss';
import type { BiasCategory } from '@/data/biases';

interface TagProps {
  category: BiasCategory;
}

export function Tag({ category }: TagProps) {
  return (
    <span className={styles.tag} data-category={category.toLowerCase()}>
      {category}
    </span>
  );
}
