import styles from './OstrichEffect.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>Financial Dashboard</div>
      <div className={styles.metricRow}>
        <div className={styles.metricCard}>
          <div className={styles.metricLabel}>Credit Utilization</div>
          <div className={styles.metricValueBad}>78%</div>
          <div className={styles.metricSub}>Recommended: below 30%</div>
        </div>
        <div className={styles.metricCard}>
          <div className={styles.metricLabel}>Monthly Budget</div>
          <div className={styles.metricValueBad}>+$340 over</div>
          <div className={styles.metricSub}>Budget: $2,000 / Spent: $2,340</div>
        </div>
      </div>
      <div className={styles.alertBox}>
        <span className={styles.alertIcon}>&#9888;</span>
        Budget overage alert — 3rd month in a row
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>Financial Dashboard</div>
      <div className={styles.metricRow}>
        <div className={styles.metricCard}>
          <div className={styles.metricLabel}>Credit Status</div>
          <div className={styles.metricValueOk}>On Track</div>
          <div className={styles.metricSub}>
            <span className={styles.collapseLink}>View credit details &#8250;</span>
          </div>
        </div>
        <div className={styles.metricCard}>
          <div className={styles.metricLabel}>Spending</div>
          <div className={styles.metricValueOk}>Optimization Opportunity</div>
          <div className={styles.metricSub}>
            <span className={styles.collapseLink}>See breakdown &#8250;</span>
          </div>
        </div>
      </div>
      <div className={styles.softBox}>
        <span className={styles.softIcon}>&#128200;</span>
        <div>
          <div className={styles.softTitle}>Monthly Insights Ready</div>
          <div className={styles.softSub}>A few areas where small tweaks could help.</div>
        </div>
      </div>
    </div>
  );
}
