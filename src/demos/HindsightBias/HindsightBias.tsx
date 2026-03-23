import styles from './HindsightBias.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.statusRow}>
          <div className={styles.statusDot} />
          <span className={styles.statusText}>Resolved</span>
          <span className={styles.duration}>Duration: 2h 14m</span>
        </div>
        <h3 className={styles.title}>Incident #2241 — Postmortem</h3>
        <div className={styles.section}>
          <div className={styles.sectionLabel}>Root Cause</div>
          <p className={styles.sectionBody}>
            Database connection pool exhaustion caused cascading failures across the API tier.
            All services restored at 14:22 UTC.
          </p>
        </div>
        <div className={styles.section}>
          <div className={styles.sectionLabel}>Impact</div>
          <p className={styles.sectionBody}>~4,200 users affected. 99.3% uptime maintained for the month.</p>
        </div>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.statusRow}>
          <div className={styles.statusDot} />
          <span className={styles.statusText}>Resolved</span>
          <span className={styles.duration}>Duration: 2h 14m</span>
        </div>
        <h3 className={styles.title}>Incident #2241 — Postmortem</h3>
        <div className={styles.timeline}>
          <div className={styles.timelineLabel}>Pre-incident signals (hindsight view)</div>
          {[
            { time: '11:02', msg: 'Latency p99 +12ms — within normal range', ambiguous: true },
            { time: '11:47', msg: 'DB pool utilization 68% — not alerting', ambiguous: true },
            { time: '12:09', msg: 'API error rate 0.4% — below threshold', ambiguous: true },
            { time: '12:23', msg: 'Outage begins', ambiguous: false },
          ].map((e) => (
            <div key={e.time} className={`${styles.tlRow} ${e.ambiguous ? styles.tlAmbiguous : styles.tlCritical}`}>
              <span className={styles.tlTime}>{e.time}</span>
              <span className={styles.tlMsg}>{e.msg}</span>
            </div>
          ))}
          <p className={styles.tlNote}>At the time, none of these signals exceeded warning thresholds.</p>
        </div>
        <div className={styles.adding}>
          <div className={styles.addingLabel}>What we're adding</div>
          <ul className={styles.addingList}>
            <li>Composite alert: latency + pool utilization together</li>
            <li>Auto-scaling trigger at 60% pool capacity</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
