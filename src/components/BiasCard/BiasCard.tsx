import styles from './BiasCard.module.scss';
import { Badge } from '@/components/ui/Badge/Badge';
import { Tag } from '@/components/ui/Tag/Tag';
import type { BiasEntry } from '@/data/biases';

interface BiasCardProps {
  bias: BiasEntry;
  onClick: () => void;
}

export function BiasCard({ bias, onClick }: BiasCardProps) {
  return (
    <button className={styles.card} onClick={onClick} type="button">
      <div className={styles.header}>
        <Badge number={bias.id} />
        <Tag category={bias.category} />
      </div>
      <h3 className={styles.name}>{bias.name}</h3>
      <p className={styles.description}>{bias.description}</p>
    </button>
  );
}
