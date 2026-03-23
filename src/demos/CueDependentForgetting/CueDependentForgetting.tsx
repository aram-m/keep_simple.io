import styles from './CueDependentForgetting.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.phone}>
        <div className={styles.notifBar}>
          <span className={styles.appDot} />
          <span className={styles.appLabel}>FitTrack</span>
          <span className={styles.notifTime}>2m ago</span>
        </div>
        <div className={styles.notifBody}>
          <div className={styles.notifTitle}>You haven't worked out in 18 days</div>
          <div className={styles.notifMsg}>
            Open the app to get back on track.
          </div>
        </div>
        <div className={styles.actions}>
          <button className={styles.dismiss}>Dismiss</button>
          <button className={styles.open}>Open App</button>
        </div>
      </div>
      <div className={styles.label}>Generic — no memory trigger</div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.phone}>
        <div className={styles.notifBar}>
          <span className={styles.appDot} />
          <span className={styles.appLabel}>FitTrack</span>
          <span className={styles.notifTime}>2m ago</span>
        </div>
        <div className={styles.notifBody}>
          <div className={styles.notifTitle}>Remember your 14-day streak in October?</div>
          <div className={styles.notifMsg}>
            You crushed 42 workouts that month. Ready for round two?
          </div>
          <div className={styles.streakChart}>
            {[5,4,5,5,4,5,3,5,5,4,5,5,4,5].map((h, i) => (
              <div
                key={i}
                className={styles.bar}
                style={{ height: `${h * 6}px` }}
              />
            ))}
          </div>
          <div className={styles.chartLabel}>Oct streak · 14 days · 42 workouts</div>
        </div>
        <div className={styles.actions}>
          <button className={styles.dismiss}>Maybe later</button>
          <button className={`${styles.open} ${styles.openGreen}`}>Let's go</button>
        </div>
      </div>
      <div className={`${styles.label} ${styles.labelGood}`}>
        Specific cues trigger positive memory retrieval
      </div>
    </div>
  );
}
