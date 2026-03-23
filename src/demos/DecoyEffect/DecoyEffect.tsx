import styles from './DecoyEffect.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Pick a Plan</h3>
      <div className={styles.plans}>
        <div className={styles.plan}>
          <div className={styles.planName}>Basic</div>
          <div className={styles.price}>$8<span>/mo</span></div>
          <ul className={styles.features}>
            <li>3 projects</li>
            <li>2 GB storage</li>
            <li>Email support</li>
          </ul>
          <button className={styles.btn}>Choose Basic</button>
        </div>
        <div className={`${styles.plan} ${styles.featured}`}>
          <div className={styles.planName}>Premium</div>
          <div className={styles.price}>$24<span>/mo</span></div>
          <ul className={styles.features}>
            <li>Unlimited projects</li>
            <li>20 GB storage</li>
            <li>Priority support</li>
            <li>Team collaboration</li>
            <li>Advanced analytics</li>
          </ul>
          <button className={`${styles.btn} ${styles.btnPrimary}`}>Choose Premium</button>
        </div>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Pick a Plan</h3>
      <div className={styles.plans}>
        <div className={styles.plan}>
          <div className={styles.planName}>Basic</div>
          <div className={styles.price}>$8<span>/mo</span></div>
          <ul className={styles.features}>
            <li>3 projects</li>
            <li>2 GB storage</li>
            <li>Email support</li>
          </ul>
          <button className={styles.btn}>Choose Basic</button>
        </div>
        <div className={styles.plan}>
          <div className={styles.decoyTag}>Also Available</div>
          <div className={styles.planName}>Plus</div>
          <div className={styles.price}>$22<span>/mo</span></div>
          <ul className={styles.features}>
            <li>10 projects</li>
            <li>8 GB storage</li>
            <li>Email support</li>
          </ul>
          <button className={styles.btn}>Choose Plus</button>
        </div>
        <div className={`${styles.plan} ${styles.featured}`}>
          <div className={styles.badge}>Best Value</div>
          <div className={styles.planName}>Premium</div>
          <div className={styles.price}>$24<span>/mo</span></div>
          <ul className={styles.features}>
            <li>Unlimited projects</li>
            <li>20 GB storage</li>
            <li>Priority support</li>
            <li>Team collaboration</li>
            <li>Advanced analytics</li>
          </ul>
          <button className={`${styles.btn} ${styles.btnPrimary}`}>Choose Premium</button>
        </div>
      </div>
    </div>
  );
}
