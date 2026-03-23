import styles from './FundamentalAttributionError.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.emailCard}>
        <div className={styles.emailHeader}>
          <div className={styles.logo}>ProjectFlow</div>
          <div className={styles.badge}>Q3 Summary</div>
        </div>
        <h3 className={styles.headline}>Q3 Wrap-Up</h3>
        <p className={styles.body}>
          Your team completed <strong>47 projects</strong> this quarter using ProjectFlow.
          Total tasks closed: 1,284. Avg. project duration: 18 days.
        </p>
        <div className={styles.stat}>
          <span className={styles.statNum}>47</span>
          <span className={styles.statLabel}>Projects Completed</span>
        </div>
        <button className={styles.btn}>View Full Report</button>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.emailCard}>
        <div className={styles.emailHeader}>
          <div className={styles.logo}>ProjectFlow</div>
          <div className={styles.badge}>Q3 Summary</div>
        </div>
        <h3 className={styles.headline}>Your team crushed it.</h3>
        <p className={styles.body}>
          Your team's expertise drove <strong>47 completed projects</strong> this quarter.
          Your strategic planning and leadership made the difference — here's your success report.
        </p>
        <div className={styles.highlights}>
          <div className={styles.highlight}>
            <span className={styles.icon}>🏆</span>
            <span>Top 8% of teams on the platform</span>
          </div>
          <div className={styles.highlight}>
            <span className={styles.icon}>📈</span>
            <span>23% faster than last quarter</span>
          </div>
        </div>
        <button className={`${styles.btn} ${styles.btnPrimary}`}>View Your Report</button>
      </div>
    </div>
  );
}
