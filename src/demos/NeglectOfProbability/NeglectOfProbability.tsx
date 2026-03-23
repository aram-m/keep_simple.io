import styles from './NeglectOfProbability.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.icon}>💾</div>
        <h3 className={styles.title}>Backup Reminder</h3>
        <p className={styles.body}>
          The probability of permanent data loss for any given device is approximately{' '}
          <strong>0.01%</strong> per year.
        </p>
        <p className={styles.body}>
          We recommend backing up your data regularly to minimize this risk.
        </p>
        <button className={styles.btn}>Enable Auto-Backup</button>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={`${styles.card} ${styles.cardAlert}`}>
        <div className={styles.alertHeader}>
          <span className={styles.alertIcon}>⚠️</span>
          <span className={styles.alertTitle}>Your data is at risk</span>
        </div>
        <div className={styles.daysStat}>
          <span className={styles.daysNum}>571</span>
          <span className={styles.daysLabel}>days since your last backup</span>
        </div>
        <div className={styles.comparison}>
          <div className={styles.compRow}>
            <span className={styles.compLabel}>Most users back up every</span>
            <span className={styles.compValue}>30 days</span>
          </div>
          <div className={styles.compRow}>
            <span className={styles.compLabel}>You last backed up</span>
            <span className={`${styles.compValue} ${styles.compValueRed}`}>571 days ago</span>
          </div>
        </div>
        <button className={`${styles.btn} ${styles.btnPrimary}`}>Back Up Now</button>
      </div>
    </div>
  );
}
