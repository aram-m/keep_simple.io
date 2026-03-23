import styles from './NegativityBias.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.incidentHeader}>
          <span className={styles.incidentIcon}>!</span>
          <div>
            <div className={styles.incidentTitle}>Incident Resolved</div>
            <div className={styles.incidentTime}>Resolved Oct 14 at 14:23 UTC</div>
          </div>
        </div>
        <div className={styles.uptimeRow}>
          <span className={styles.uptimeLabel}>30-day uptime</span>
          <span className={styles.uptimeValue}>99.97%</span>
        </div>
        <div className={styles.divider} />
        <div className={styles.detail}>
          <div className={styles.detailLabel}>Affected service</div>
          <div className={styles.detailValue}>API Gateway</div>
        </div>
        <div className={styles.detail}>
          <div className={styles.detailLabel}>Duration</div>
          <div className={styles.detailValue}>4 hours 12 minutes</div>
        </div>
      </div>
      <div className={styles.label}>
        "Incident" framing stays top of mind despite good uptime
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.maintenanceHeader}>
          <span className={styles.maintenanceIcon}>✓</span>
          <div>
            <div className={styles.maintenanceTitle}>Maintenance Complete</div>
            <div className={styles.maintenanceTime}>Oct 14 at 14:23 UTC</div>
          </div>
        </div>
        <div className={styles.safetyBanner}>
          Your data is safe — no records affected
        </div>
        <div className={styles.improvTitle}>What we improved:</div>
        <div className={styles.improvList}>
          <div className={styles.improvItem}>
            <span className={styles.check}>✓</span>
            API failover response time cut from 12s to 800ms
          </div>
          <div className={styles.improvItem}>
            <span className={styles.check}>✓</span>
            Added redundant gateway in EU-West region
          </div>
          <div className={styles.improvItem}>
            <span className={styles.check}>✓</span>
            Uptime SLA raised from 99.9% to 99.95%
          </div>
        </div>
      </div>
      <div className={`${styles.label} ${styles.labelGood}`}>
        Safety-first framing neutralizes the negative weight
      </div>
    </div>
  );
}
