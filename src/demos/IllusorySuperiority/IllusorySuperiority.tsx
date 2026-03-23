import styles from './IllusorySuperiority.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>Workout Complete</div>
      <div className={styles.statsRow}>
        <div className={styles.statBox}>
          <div className={styles.statVal}>32</div>
          <div className={styles.statLbl}>Minutes</div>
        </div>
        <div className={styles.statBox}>
          <div className={styles.statVal}>280</div>
          <div className={styles.statLbl}>Calories</div>
        </div>
      </div>
      <button className={styles.btn}>Done</button>
    </div>
  );
}

export function After() {
  const pct = 74;

  return (
    <div className={styles.container}>
      <div className={styles.crushBanner}>You crushed it!</div>
      <div className={styles.statsRow}>
        <div className={styles.statBox}>
          <div className={styles.statVal}>32</div>
          <div className={styles.statLbl}>Minutes</div>
        </div>
        <div className={styles.statBox}>
          <div className={styles.statVal}>280</div>
          <div className={styles.statLbl}>Calories</div>
        </div>
      </div>
      <div className={styles.compareSection}>
        <div className={styles.compareLabel}>
          Better than <strong>{pct}%</strong> of users today
        </div>
        <div className={styles.chartBar}>
          <div className={styles.chartFill} style={{ width: `${pct}%` }} />
          <div className={styles.chartMarker} style={{ left: `${pct}%` }}>
            <span className={styles.markerLabel}>You</span>
          </div>
        </div>
      </div>
      <div className={styles.streakBadge}>
        <span>&#127942;</span> Top performer streak: 3 days running
      </div>
      <button className={styles.btnPrimary}>Awesome!</button>
    </div>
  );
}
