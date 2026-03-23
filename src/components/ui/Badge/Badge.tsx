import styles from './Badge.module.scss';

interface BadgeProps {
  number: number;
}

export function Badge({ number }: BadgeProps) {
  return <span className={styles.badge}>#{number}</span>;
}
