import styles from './AnchoringEffect.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Choose Your Plan</h3>
      <div className={styles.plans}>
        <div className={styles.plan}>
          <div className={styles.planName}>Starter</div>
          <div className={styles.price}>$10<span>/mo</span></div>
          <ul className={styles.features}>
            <li>1 user</li>
            <li>5 projects</li>
            <li>Basic analytics</li>
          </ul>
          <button className={styles.btn}>Select</button>
        </div>
        <div className={`${styles.plan} ${styles.featured}`}>
          <div className={styles.planName}>Pro</div>
          <div className={styles.price}>$25<span>/mo</span></div>
          <ul className={styles.features}>
            <li>5 users</li>
            <li>Unlimited projects</li>
            <li>Advanced analytics</li>
          </ul>
          <button className={`${styles.btn} ${styles.btnPrimary}`}>Select</button>
        </div>
        <div className={styles.plan}>
          <div className={styles.planName}>Enterprise</div>
          <div className={styles.price}>$50<span>/mo</span></div>
          <ul className={styles.features}>
            <li>Unlimited users</li>
            <li>Unlimited projects</li>
            <li>Custom integrations</li>
          </ul>
          <button className={styles.btn}>Select</button>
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
          <div className={styles.wasPrice}>was $39/mo</div>
          <div className={styles.price}>$10<span>/mo</span></div>
          <ul className={styles.features}>
            <li>1 user</li>
            <li>5 projects</li>
            <li>Basic analytics</li>
          </ul>
          <button className={styles.btn}>Select</button>
        </div>
        <div className={`${styles.plan} ${styles.featured}`}>
          <div className={styles.badge}>Best Value</div>
          <div className={styles.planName}>Pro</div>
          <div className={styles.wasPrice}>was $99/mo</div>
          <div className={styles.price}>$25<span>/mo</span></div>
          <ul className={styles.features}>
            <li>5 users</li>
            <li>Unlimited projects</li>
            <li>Advanced analytics</li>
          </ul>
          <button className={`${styles.btn} ${styles.btnPrimary}`}>Select</button>
        </div>
        <div className={styles.plan}>
          <div className={styles.planName}>Enterprise</div>
          <div className={styles.wasPrice}>was $149/mo</div>
          <div className={styles.price}>$50<span>/mo</span></div>
          <ul className={styles.features}>
            <li>Unlimited users</li>
            <li>Unlimited projects</li>
            <li>Custom integrations</li>
          </ul>
          <button className={styles.btn}>Select</button>
        </div>
      </div>
    </div>
  );
}
