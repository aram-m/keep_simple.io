import styles from './DistinctionBias.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Choose Your Plan</h3>
      <div className={styles.row}>
        <div className={`${styles.plan} ${styles.featured}`}>
          <div className={styles.planName}>Team</div>
          <div className={styles.price}>$12<span>/mo</span></div>
          <ul className={styles.features}>
            <li>Up to 10 users</li>
            <li>20 GB storage</li>
            <li>Email support</li>
            <li>Basic analytics</li>
          </ul>
          <button className={`${styles.btn} ${styles.btnPrimary}`}>Get Started</button>
        </div>
        <div className={`${styles.plan} ${styles.featured}`}>
          <div className={styles.planName}>Business</div>
          <div className={styles.price}>$14<span>/mo</span></div>
          <ul className={styles.features}>
            <li>Up to 25 users</li>
            <li>50 GB storage</li>
            <li>Priority support</li>
            <li>Advanced analytics</li>
          </ul>
          <button className={`${styles.btn} ${styles.btnPrimary}`}>Get Started</button>
        </div>
      </div>
      <p className={styles.note}>Side-by-side: small differences feel large</p>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Choose Your Plan</h3>
      <div className={styles.stack}>
        <div className={styles.plan}>
          <div className={styles.planName}>Team</div>
          <div className={styles.price}>$12<span>/mo</span></div>
          <ul className={styles.features}>
            <li>Up to 10 users</li>
            <li>20 GB storage</li>
            <li>Email support</li>
            <li>Basic analytics</li>
          </ul>
          <button className={`${styles.btn} ${styles.btnPrimary}`}>Get Started</button>
        </div>
        <div className={styles.divider}>
          <span>scroll to compare</span>
        </div>
        <div className={styles.plan}>
          <div className={styles.planName}>Business</div>
          <div className={styles.price}>$14<span>/mo</span></div>
          <ul className={styles.features}>
            <li>Up to 25 users</li>
            <li>50 GB storage</li>
            <li>Priority support</li>
            <li>Advanced analytics</li>
          </ul>
          <button className={`${styles.btn} ${styles.btnPrimary}`}>Get Started</button>
        </div>
      </div>
      <p className={styles.note}>Separated: same plans feel less different</p>
    </div>
  );
}
