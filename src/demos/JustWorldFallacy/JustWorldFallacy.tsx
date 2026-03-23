import styles from './JustWorldFallacy.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.alertIcon}>⚠️</div>
        <h3 className={styles.heading}>Pricing Update</h3>
        <p className={styles.blunt}>
          Starting March 1, pricing will increase by 15%. See new pricing below.
        </p>
        <div className={styles.priceRow}>
          <span className={styles.planLabel}>Pro Plan</span>
          <span className={styles.newPrice}>$28.75/mo</span>
        </div>
        <div className={styles.priceRow}>
          <span className={styles.planLabel}>Business Plan</span>
          <span className={styles.newPrice}>$57.50/mo</span>
        </div>
        <button className={styles.btn}>View New Pricing</button>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.badge}>Fairness Commitment</div>
        <h3 className={styles.heading}>An Important Update from Our Team</h3>
        <p className={styles.body}>
          To continue investing in security, accessibility, and fair wages for our team, we're
          adjusting pricing by 15% starting March 1.
        </p>
        <p className={styles.subtext}>Here's exactly where your money goes:</p>
        <div className={styles.breakdown}>
          <div className={styles.breakdownRow}>
            <span>Infrastructure &amp; Security</span>
            <span className={styles.pct}>40%</span>
          </div>
          <div className={styles.breakdownRow}>
            <span>Team Fair Wages</span>
            <span className={styles.pct}>35%</span>
          </div>
          <div className={styles.breakdownRow}>
            <span>Accessibility Improvements</span>
            <span className={styles.pct}>15%</span>
          </div>
          <div className={styles.breakdownRow}>
            <span>Customer Support</span>
            <span className={styles.pct}>10%</span>
          </div>
        </div>
        <button className={`${styles.btn} ${styles.btnPrimary}`}>See New Pricing</button>
      </div>
    </div>
  );
}
