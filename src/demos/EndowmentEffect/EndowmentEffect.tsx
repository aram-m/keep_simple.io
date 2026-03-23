import styles from './EndowmentEffect.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.notifCard}>
        <div className={styles.notifIcon}>&#8634;</div>
        <div className={styles.notifContent}>
          <div className={styles.notifTitle}>Dashboard Layout Updated</div>
          <div className={styles.notifBody}>
            A new layout has been applied to your dashboard. Your previous
            layout has been removed.
          </div>
        </div>
      </div>
      <div className={styles.actions}>
        <button className={styles.btnPrimary}>Got it</button>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.notifCard}>
        <div className={styles.notifIcon}>&#8634;</div>
        <div className={styles.notifContent}>
          <div className={styles.notifTitle}>Layout Update Available</div>
          <div className={styles.notifBody}>
            We noticed you&apos;ve built a custom setup — we&apos;d hate to
            overwrite it without asking.
          </div>
        </div>
      </div>
      <div className={styles.customList}>
        <div className={styles.customItem}>
          <span className={styles.icon}>&#9706;</span>
          <span>4 custom widgets arranged</span>
        </div>
        <div className={styles.customItem}>
          <span className={styles.icon}>&#9903;</span>
          <span>2 saved filters</span>
        </div>
        <div className={styles.customItem}>
          <span className={styles.icon}>&#10006;</span>
          <span>Custom dark theme applied</span>
        </div>
      </div>
      <div className={styles.previewBox}>Preview new layout before switching</div>
      <div className={styles.actions}>
        <button className={styles.btnSecondary}>Keep My Layout</button>
        <button className={styles.btnPrimary}>Preview &amp; Switch</button>
      </div>
    </div>
  );
}
