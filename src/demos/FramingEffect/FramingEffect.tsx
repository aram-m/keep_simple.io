import styles from './FramingEffect.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.iconWrap}>
          <span className={styles.iconWarning}>!</span>
        </div>
        <h3 className={styles.title}>System Update Available</h3>
        <p className={styles.body}>
          This update will migrate your database to the new schema.
        </p>
        <div className={styles.riskBox}>
          <span className={styles.riskLabel}>Risk:</span>
          <span className={styles.riskValue}>1% chance of data loss during migration</span>
        </div>
        <p className={styles.sub}>
          Back up your data before proceeding.
        </p>
        <div className={styles.actions}>
          <button className={styles.btnSecondary}>Back Up First</button>
          <button className={styles.btnPrimary}>Update Now</button>
        </div>
      </div>
      <div className={styles.label}>Negative frame — triggers anxiety</div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.iconWrap}>
          <span className={styles.iconSuccess}>✓</span>
        </div>
        <h3 className={styles.title}>System Update Available</h3>
        <p className={styles.body}>
          This update will migrate your database to the new schema.
        </p>
        <div className={styles.successBox}>
          <span className={styles.successLabel}>Safety:</span>
          <span className={styles.successValue}>99% probability the operation succeeds</span>
        </div>
        <p className={styles.sub}>
          Automatic backup runs before migration starts.
        </p>
        <div className={styles.actions}>
          <button className={styles.btnSecondary}>View Details</button>
          <button className={styles.btnPrimary}>Update Now</button>
        </div>
      </div>
      <div className={`${styles.label} ${styles.labelGood}`}>
        Positive frame — same odds, more confidence
      </div>
    </div>
  );
}
