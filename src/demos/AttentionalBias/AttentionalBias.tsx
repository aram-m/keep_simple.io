import styles from './AttentionalBias.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.profileCard}>
        <div className={styles.avatar}>JD</div>
        <div className={styles.profileInfo}>
          <div className={styles.name}>Jane Doe</div>
          <div className={styles.meta}>Member since Jan 2023</div>
        </div>
      </div>
      <div className={styles.section}>
        <div className={styles.label}>Profile Completion</div>
        <div className={styles.progressBar}>
          <div className={styles.progressFill} style={{ width: '75%' }} />
        </div>
        <div className={styles.progressText}>75% complete</div>
      </div>
      <div className={styles.section}>
        <div className={styles.label}>Account Status</div>
        <div className={styles.statusRow}>
          <span className={styles.statusBadge}>Active</span>
          <span className={styles.meta}>Standard tier</span>
        </div>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.profileCard}>
        <div className={styles.avatar}>JD</div>
        <div className={styles.profileInfo}>
          <div className={styles.name}>Jane Doe</div>
          <div className={styles.meta}>Member since Jan 2023</div>
        </div>
      </div>
      <div className={styles.metricsGrid}>
        <div className={styles.metricCard}>
          <div className={styles.metricValue}>2,840</div>
          <div className={styles.metricLabel}>Karma Points</div>
        </div>
        <div className={styles.metricCard}>
          <div className={styles.metricValue}>142</div>
          <div className={styles.metricLabel}>Total Likes</div>
        </div>
        <div className={styles.metricCard}>
          <div className={`${styles.metricValue} ${styles.rankValue}`}>#12</div>
          <div className={styles.metricLabel}>Contributor Rank</div>
        </div>
        <div className={styles.metricCard}>
          <div className={`${styles.metricValue} ${styles.streakValue}`}>14</div>
          <div className={styles.metricLabel}>Day Streak</div>
        </div>
      </div>
      <div className={styles.streakBar}>
        <span className={styles.fire}>&#128293;</span>
        <span className={styles.streakMsg}>14-day activity streak — keep it going!</span>
      </div>
    </div>
  );
}
