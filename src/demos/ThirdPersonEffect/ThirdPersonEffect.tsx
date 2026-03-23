import styles from './ThirdPersonEffect.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.email}>
        <div className={styles.emailMeta}>
          <div className={styles.from}>marketing@saas.io</div>
          <div className={styles.subject}>AMAZING deal inside — Don't miss out!</div>
        </div>
        <div className={styles.emailBody}>
          <div className={styles.heroBanner}>
            AMAZING DEAL!
          </div>
          <p className={styles.hype}>
            Don't miss out! Everyone is switching to Pro.
            This is the BEST offer we've ever made!
          </p>
          <div className={styles.dealBox}>
            <div className={styles.dealLabel}>LIMITED TIME</div>
            <div className={styles.dealPrice}>50% OFF PRO</div>
          </div>
          <button className={styles.btnHype}>CLAIM YOUR DEAL NOW</button>
          <p className={styles.urgency}>Offer expires in 2 hours!</p>
        </div>
      </div>
      <div className={styles.label}>Overt marketing — power users disengage immediately</div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.email}>
        <div className={styles.emailMeta}>
          <div className={styles.from}>product@saas.io</div>
          <div className={styles.subject}>What changed in v4.2 and how it affects your workflow</div>
        </div>
        <div className={styles.emailBody}>
          <p className={styles.greeting}>Hi Alex,</p>
          <p className={styles.intro}>
            We shipped v4.2 last week. Here's what's relevant to how you use the product.
          </p>
          <div className={styles.changeList}>
            <div className={styles.change}>
              <div className={styles.changeTitle}>Batch export is now 4x faster</div>
              <div className={styles.changeSub}>
                Based on your usage, this saves ~8 min on your weekly exports.
              </div>
            </div>
            <div className={styles.change}>
              <div className={styles.changeTitle}>API rate limits doubled</div>
              <div className={styles.changeSub}>
                Your integrations were hitting limits on Tuesdays — that's resolved.
              </div>
            </div>
          </div>
          <div className={styles.statsRow}>
            <div className={styles.stat}><strong>847</strong> exports last month</div>
            <div className={styles.stat}><strong>12</strong> API calls/day</div>
          </div>
          <button className={styles.btnClean}>See Full Changelog</button>
        </div>
      </div>
      <div className={`${styles.label} ${styles.labelGood}`}>
        Informational + data-driven — bypasses skepticism
      </div>
    </div>
  );
}
