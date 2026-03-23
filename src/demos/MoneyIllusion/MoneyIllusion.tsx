import styles from './MoneyIllusion.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Annual Pricing</h3>
      <div className={styles.plans}>
        <div className={styles.plan}>
          <div className={styles.planName}>Starter</div>
          <div className={styles.price}>$120<span>/year</span></div>
          <ul className={styles.features}>
            <li>1 user</li>
            <li>5 GB storage</li>
          </ul>
          <button className={styles.btn}>Get Starter</button>
        </div>
        <div className={`${styles.plan} ${styles.featured}`}>
          <div className={styles.planName}>Pro</div>
          <div className={styles.price}>$300<span>/year</span></div>
          <ul className={styles.features}>
            <li>5 users</li>
            <li>50 GB storage</li>
          </ul>
          <button className={`${styles.btn} ${styles.btnPrimary}`}>Get Pro</button>
        </div>
        <div className={styles.plan}>
          <div className={styles.planName}>Business</div>
          <div className={styles.price}>$600<span>/year</span></div>
          <ul className={styles.features}>
            <li>Unlimited users</li>
            <li>500 GB storage</li>
          </ul>
          <button className={styles.btn}>Get Business</button>
        </div>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Simple Daily Pricing</h3>
      <div className={styles.plans}>
        <div className={styles.plan}>
          <div className={styles.planName}>Starter</div>
          <div className={styles.price}>$0.33<span>/day</span></div>
          <div className={styles.annual}>$120/year</div>
          <ul className={styles.features}>
            <li>1 user</li>
            <li>5 GB storage</li>
          </ul>
          <button className={styles.btn}>Get Starter</button>
        </div>
        <div className={`${styles.plan} ${styles.featured}`}>
          <div className={styles.planName}>Pro</div>
          <div className={styles.price}>$0.82<span>/day</span></div>
          <div className={styles.coffeeTag}>Less than a coffee ☕</div>
          <div className={styles.annual}>$300/year</div>
          <ul className={styles.features}>
            <li>5 users</li>
            <li>50 GB storage</li>
          </ul>
          <button className={`${styles.btn} ${styles.btnPrimary}`}>Get Pro</button>
        </div>
        <div className={styles.plan}>
          <div className={styles.planName}>Business</div>
          <div className={styles.price}>$1.64<span>/day</span></div>
          <div className={styles.annual}>$600/year</div>
          <ul className={styles.features}>
            <li>Unlimited users</li>
            <li>500 GB storage</li>
          </ul>
          <button className={styles.btn}>Get Business</button>
        </div>
      </div>
    </div>
  );
}
