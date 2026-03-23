import styles from './LossAversion.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.trialBadge}>Trial ends in 3 days</div>
        <h3 className={styles.heading}>Upgrade to Pro</h3>
        <p className={styles.subtext}>Everything you need to grow your business</p>
        <ul className={styles.gains}>
          <li>Unlimited project creation</li>
          <li>Advanced reporting dashboard</li>
          <li>Team collaboration tools</li>
          <li>Priority customer support</li>
          <li>Custom integrations via API</li>
        </ul>
        <div className={styles.price}>$15<span>/mo</span></div>
        <button className={`${styles.btn} ${styles.btnPrimary}`}>Upgrade to Pro</button>
        <p className={styles.skip}>Maybe later</p>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.trialBadge}>⏰ Trial ends in 3 days</div>
        <h3 className={styles.headingLoss}>When your trial ends, you will lose:</h3>
        <ul className={styles.losses}>
          <li>
            <span className={styles.lossIcon}>✗</span>
            <span>12.4 GB of uploaded files</span>
          </li>
          <li>
            <span className={styles.lossIcon}>✗</span>
            <span>6 saved custom dashboards</span>
          </li>
          <li>
            <span className={styles.lossIcon}>✗</span>
            <span>3 months of analytics history</span>
          </li>
          <li>
            <span className={styles.lossIcon}>✗</span>
            <span>All team member access (4 users)</span>
          </li>
          <li>
            <span className={styles.lossIcon}>✗</span>
            <span>84 saved automation workflows</span>
          </li>
        </ul>
        <div className={styles.price}>Keep everything for $15<span>/mo</span></div>
        <button className={`${styles.btn} ${styles.btnDanger}`}>Keep My Data — Upgrade Now</button>
        <p className={styles.skip}>Discard everything and downgrade</p>
      </div>
    </div>
  );
}
