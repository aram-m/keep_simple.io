import styles from './HyperbolicDiscounting.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.icon}>📅</div>
        <h3 className={styles.heading}>Switch to Annual Billing</h3>
        <p className={styles.subtext}>Save 20% compared to monthly billing</p>
        <div className={styles.comparison}>
          <div className={styles.option}>
            <span className={styles.label}>Monthly</span>
            <span className={styles.amount}>$15/mo</span>
          </div>
          <div className={styles.divider}>vs</div>
          <div className={`${styles.option} ${styles.highlighted}`}>
            <span className={styles.label}>Annual</span>
            <span className={styles.amount}>$12/mo</span>
            <span className={styles.savings}>Save $36/yr</span>
          </div>
        </div>
        <button className={styles.btn}>Switch to Annual</button>
        <p className={styles.note}>No contracts · Cancel anytime</p>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.urgencyBanner}>
          <span className={styles.fire}>🔥</span> Limited offer — expires in{' '}
          <span className={styles.countdown}>2:47:13</span>
        </div>
        <div className={styles.icon}>🎁</div>
        <h3 className={styles.headingBold}>Get Your First Month FREE</h3>
        <p className={styles.subtext}>Upgrade today and your first month is on us</p>
        <div className={styles.freeMonth}>
          <div className={styles.freeTag}>FREE</div>
          <div className={styles.freeDesc}>
            <strong>$15 value</strong> — yours immediately when you upgrade
          </div>
        </div>
        <button className={`${styles.btn} ${styles.btnCta}`}>Claim Free Month Now</button>
        <p className={styles.note}>Then $15/mo · Cancel anytime</p>
      </div>
    </div>
  );
}
