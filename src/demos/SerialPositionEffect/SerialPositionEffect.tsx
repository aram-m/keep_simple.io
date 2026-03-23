import styles from './SerialPositionEffect.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <span className={styles.version}>v4.2.0 Release Notes</span>
          <span className={styles.date}>March 2024</span>
        </div>
        <ul className={styles.notesList}>
          <li className={styles.notesItem}>Fixed: 12 bug fixes across the platform</li>
          <li className={styles.notesItem}>Added: New dashboard widgets</li>
          <li className={styles.notesItemBad}>Pricing: Plans increase 15% on April 1</li>
          <li className={styles.notesItem}>Added: Dark mode support</li>
          <li className={styles.notesItem}>Improved: API response times by 40%</li>
          <li className={styles.notesItem}>Updated: Documentation refresh</li>
        </ul>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <span className={styles.version}>v4.2.0 Release Notes</span>
          <span className={styles.date}>March 2024</span>
        </div>
        <ul className={styles.notesList}>
          <li className={`${styles.notesItem} ${styles.notesItemGood}`}>Added: Dark mode — the most requested feature!</li>
          <li className={`${styles.notesItem} ${styles.notesItemGood}`}>Improved: API response times by 40%</li>
          <li className={styles.notesItem}>Pricing: Plans adjust 15% on April 1 (details below)</li>
          <li className={styles.notesItem}>Fixed: 12 bug fixes across the platform</li>
          <li className={styles.notesItem}>Updated: Documentation refresh</li>
          <li className={`${styles.notesItem} ${styles.notesItemGood}`}>Added: New dashboard widgets (try them now!)</li>
        </ul>
      </div>
    </div>
  );
}
