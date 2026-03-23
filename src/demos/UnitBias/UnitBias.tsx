import styles from './UnitBias.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.headerRow}>
          <h3 className={styles.title}>Pending Requests</h3>
          <span className={styles.count}>36 items</span>
        </div>
        <div className={styles.list}>
          {Array.from({ length: 10 }, (_, i) => (
            <div key={i} className={styles.item}>
              <div className={styles.itemDot} />
              <span className={styles.itemName}>Request #{String(i + 1).padStart(3, '0')}</span>
              <span className={styles.itemMeta}>Pending review</span>
            </div>
          ))}
          <div className={styles.moreHint}>+ 26 more items below ↓</div>
        </div>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.headerRow}>
          <h3 className={styles.title}>Pending Requests</h3>
          <span className={styles.pageLabel}>Page 1 of 6</span>
        </div>
        <div className={styles.progressBar}>
          <div className={styles.progressFill} style={{ width: '16.7%' }} />
        </div>
        <div className={styles.list}>
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className={styles.item}>
              <div className={styles.itemDot} />
              <span className={styles.itemName}>Request #{String(i + 1).padStart(3, '0')}</span>
              <span className={styles.itemMeta}>Pending review</span>
            </div>
          ))}
        </div>
        <div className={styles.pagination}>
          <button className={styles.pageBtn} disabled>← Prev</button>
          <span className={styles.pageInfo}>6 of 36 shown</span>
          <button className={`${styles.pageBtn} ${styles.pageBtnActive}`}>Next →</button>
        </div>
      </div>
    </div>
  );
}
