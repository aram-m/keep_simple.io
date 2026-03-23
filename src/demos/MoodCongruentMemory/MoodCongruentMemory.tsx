import styles from './MoodCongruentMemory.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.email}>
        <div className={styles.emailMeta}>
          <div className={styles.from}>billing@app.io</div>
          <div className={styles.subject}>Your annual plan expires in 3 days</div>
        </div>
        <div className={styles.emailBody}>
          <p className={styles.greeting}>Hi Alex,</p>
          <p>
            Your annual plan expires on <strong>March 26</strong>. To avoid
            service interruption, please renew now.
          </p>
          <div className={styles.priceBox}>
            <div className={styles.price}>$199 / year</div>
            <div className={styles.priceSub}>Billed annually</div>
          </div>
          <button className={styles.btn}>Renew Now</button>
          <p className={styles.footer}>
            Need help? Reply to this email.
          </p>
        </div>
      </div>
      <div className={styles.label}>
        Sent on schedule — user just filed a frustration ticket
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.email}>
        <div className={styles.emailMeta}>
          <div className={styles.from}>support@app.io</div>
          <div className={styles.subject}>The sync issue you reported — fixed</div>
        </div>
        <div className={styles.emailBody}>
          <p className={styles.greeting}>Hi Alex,</p>
          <div className={styles.resolvedBanner}>
            <span className={styles.resolvedDot} />
            Sync issue resolved — everything is running smoothly now.
          </div>
          <p>
            We pushed a fix for the issue you reported last week. Your data
            is fully synced and no action is needed on your end.
          </p>
          <p className={styles.byTheWay}>
            By the way, your annual plan renews next week. Let us know if you
            have questions before then.
          </p>
          <button className={`${styles.btn} ${styles.btnSoft}`}>View My Plan</button>
        </div>
      </div>
      <div className={`${styles.label} ${styles.labelGood}`}>
        Delayed — resolution first, renewal request after mood lifts
      </div>
    </div>
  );
}
