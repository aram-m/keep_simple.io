import styles from './LessIsBetterEffect.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.notification}>
        <div className={styles.notifIcon}>🎉</div>
        <div className={styles.notifBody}>
          <div className={styles.notifTitle}>You&apos;ve been upgraded!</div>
          <div className={styles.notifDesc}>
            Enjoy <strong>10 free days</strong> of full access to all features.
          </div>
          <div className={styles.expires}>Expires in 10 days</div>
          <button className={styles.btn}>Explore Features</button>
        </div>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.notification}>
        <div className={styles.notifIcon}>🎁</div>
        <div className={styles.notifBody}>
          <div className={styles.notifTitle}>Your bonus is ready!</div>
          <div className={styles.notifDesc}>
            You received <strong>20 free InMail credits</strong>
          </div>
          <div className={styles.valueTag}>$40 value — added to your account</div>
          <div className={styles.creditRow}>
            <div className={styles.creditItem}>
              <span className={styles.creditNum}>20</span>
              <span className={styles.creditLabel}>Credits</span>
            </div>
            <div className={styles.creditItem}>
              <span className={styles.creditNum}>$2</span>
              <span className={styles.creditLabel}>each</span>
            </div>
            <div className={styles.creditItem}>
              <span className={styles.creditNum}>$40</span>
              <span className={styles.creditLabel}>total value</span>
            </div>
          </div>
          <button className={`${styles.btn} ${styles.btnPrimary}`}>Use My Credits</button>
        </div>
      </div>
    </div>
  );
}
