import styles from './FadingAffectBias.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.outageBanner}>
        <span className={styles.dot} />
        <div>
          <div className={styles.bannerTitle}>Major Outage</div>
          <div className={styles.bannerSub}>
            API services degraded — started Oct 14, 09:42 UTC
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <div className={styles.sectionTitle}>Incident History</div>
        <div className={styles.incident}>
          <span className={styles.incidentBadge}>RESOLVED</span>
          <span className={styles.incidentName}>Oct 14 — API Outage (4h 12m)</span>
        </div>
        <div className={styles.incident}>
          <span className={styles.incidentBadge}>RESOLVED</span>
          <span className={styles.incidentName}>Sep 2 — Slow Response Times</span>
        </div>
      </div>

      <div className={styles.services}>
        {['API', 'Dashboard', 'Webhooks', 'CDN'].map(s => (
          <div key={s} className={styles.service}>
            <span>{s}</span>
            <span className={styles.statusDot} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.operationalBanner}>
        <span className={styles.dotGreen} />
        <div>
          <div className={styles.operationalTitle}>All Systems Operational</div>
          <div className={styles.operationalSub}>
            Last checked 30 seconds ago
          </div>
        </div>
      </div>

      <div className={styles.improvements}>
        <div className={styles.improvTitle}>Recent Reliability Improvements</div>
        <div className={styles.improvItem}>
          <span className={styles.improvIcon}>+</span>
          Redundant API failover added (Oct 16)
        </div>
        <div className={styles.improvItem}>
          <span className={styles.improvIcon}>+</span>
          Real-time alerting threshold reduced 40%
        </div>
        <div className={styles.improvItem}>
          <span className={styles.improvIcon}>+</span>
          Uptime SLA upgraded to 99.95%
        </div>
      </div>

      <div className={styles.services}>
        {['API', 'Dashboard', 'Webhooks', 'CDN'].map(s => (
          <div key={s} className={styles.service}>
            <span>{s}</span>
            <span className={styles.statusDotGreen} />
          </div>
        ))}
      </div>

      <div className={styles.historyLink}>View past incidents &rarr;</div>
    </div>
  );
}
