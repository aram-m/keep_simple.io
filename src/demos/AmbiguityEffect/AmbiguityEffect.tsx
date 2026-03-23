import styles from './AmbiguityEffect.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Choose Your Plan</h3>
      <div className={styles.plans}>
        <div className={styles.plan}>
          <div className={styles.planName}>Starter</div>
          <div className={styles.price}>$10<span>/mo</span></div>
          <ul className={styles.features}>
            <li>Storage and support</li>
            <li>Basic features</li>
            <li>Email access</li>
          </ul>
          <button className={styles.btn}>Get Started</button>
        </div>
        <div className={`${styles.plan} ${styles.featured}`}>
          <div className={styles.planName}>Pro</div>
          <div className={styles.price}>$25<span>/mo</span></div>
          <ul className={styles.features}>
            <li>More storage</li>
            <li>More features</li>
            <li>Priority access</li>
          </ul>
          <button className={`${styles.btn} ${styles.btnPrimary}`}>Get Started</button>
        </div>
        <div className={styles.plan}>
          <div className={styles.planName}>Business</div>
          <div className={styles.price}>$50<span>/mo</span></div>
          <ul className={styles.features}>
            <li>Everything in Pro</li>
            <li>Advanced features</li>
            <li>Dedicated support</li>
          </ul>
          <button className={styles.btn}>Get Started</button>
        </div>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Choose Your Plan</h3>
      <div className={styles.plans}>
        <div className={styles.plan}>
          <div className={styles.planName}>Starter</div>
          <div className={styles.price}>$10<span>/mo</span></div>
          <ul className={styles.features}>
            <li>10 GB storage</li>
            <li>99.5% uptime SLA</li>
            <li>Email support (48h)</li>
          </ul>
          <button className={styles.btn}>Get Started</button>
        </div>
        <div className={`${styles.plan} ${styles.featured}`}>
          <div className={styles.planName}>Pro</div>
          <div className={styles.price}>$25<span>/mo</span></div>
          <ul className={styles.features}>
            <li>50 GB storage</li>
            <li>99.9% uptime SLA</li>
            <li>Live chat support (2h)</li>
          </ul>
          <button className={`${styles.btn} ${styles.btnPrimary}`}>Get Started</button>
        </div>
        <div className={styles.plan}>
          <div className={styles.planName}>Business</div>
          <div className={styles.price}>$50<span>/mo</span></div>
          <ul className={styles.features}>
            <li>500 GB storage</li>
            <li>99.99% uptime SLA</li>
            <li>Dedicated manager (1h)</li>
          </ul>
          <button className={styles.btn}>Get Started</button>
        </div>
      </div>
    </div>
  );
}
