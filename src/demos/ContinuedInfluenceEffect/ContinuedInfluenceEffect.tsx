import styles from './ContinuedInfluenceEffect.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.appBar}>
        <span className={styles.appName}>HydroTrack</span>
        <span className={styles.updateBadge}>Updated</span>
      </div>
      <div className={styles.hero}>
        <div className={styles.heroIcon}>&#128167;</div>
        <div className={styles.heroValue}>Drink based on thirst</div>
        <div className={styles.heroSub}>New daily recommendation</div>
      </div>
      <div className={styles.goalRow}>
        <div className={styles.goalCard}>
          <div className={styles.goalLabel}>Today's goal</div>
          <div className={styles.goalValue}>Varies</div>
        </div>
        <div className={styles.goalCard}>
          <div className={styles.goalLabel}>Logged today</div>
          <div className={styles.goalValue}>4 glasses</div>
        </div>
      </div>
      <p className={styles.note}>&#9888; No explanation for why the guidance changed from "8 glasses"</p>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.appBar}>
        <span className={styles.appName}>HydroTrack</span>
        <span className={styles.updateBadge}>Updated</span>
      </div>
      <div className={styles.updateCard}>
        <div className={styles.updateTitle}>What changed &amp; why</div>
        <div className={styles.comparison}>
          <div className={styles.compBefore}>
            <div className={styles.compLabel}>Previously</div>
            <div className={styles.compValue}>8 glasses / day</div>
            <div className={styles.compNote}>One-size rule (1945)</div>
          </div>
          <div className={styles.arrow}>&#8594;</div>
          <div className={styles.compAfter}>
            <div className={styles.compLabel}>Now</div>
            <div className={styles.compValue}>Drink to thirst</div>
            <div className={styles.compNote}>Body-signal based (2023)</div>
          </div>
        </div>
        <p className={styles.explanation}>
          Recent research shows hydration needs vary by weight, activity, and
          climate. The "8 glasses" rule was never backed by clinical evidence.
        </p>
        <button className={styles.learnMore}>Learn more &#8599;</button>
      </div>
    </div>
  );
}
