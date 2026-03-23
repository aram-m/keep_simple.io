import styles from './AnecdotalEvidence.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Why Teams Love Us</h3>
      <div className={styles.aggregate}>
        <div className={styles.statRow}>
          <span className={styles.statLabel}>Overall satisfaction</span>
          <span className={styles.statValue}>98%</span>
        </div>
        <div className={styles.barWrap}>
          <div className={styles.bar} style={{ width: '98%' }} />
        </div>
        <div className={styles.statRow}>
          <span className={styles.statLabel}>Active customers</span>
          <span className={styles.statValue}>12,000</span>
        </div>
        <div className={styles.barWrap}>
          <div className={styles.bar} style={{ width: '75%' }} />
        </div>
        <div className={styles.statRow}>
          <span className={styles.statLabel}>Avg. hours saved / week</span>
          <span className={styles.statValue}>8.4 hrs</span>
        </div>
        <div className={styles.barWrap}>
          <div className={styles.bar} style={{ width: '60%' }} />
        </div>
      </div>
      <p className={styles.note}>Based on 12,000 customer survey responses, Q4 2024.</p>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Why Teams Love Us</h3>
      <div className={styles.testimonialCard}>
        <div className={styles.quoteIcon}>"</div>
        <p className={styles.quote}>
          I was drowning in invoices until I found this tool. It saved me 10 hours last week alone —
          I finally feel in control of my business.
        </p>
        <div className={styles.person}>
          <div className={styles.avatar}>SL</div>
          <div className={styles.personInfo}>
            <div className={styles.personName}>Sarah Lin</div>
            <div className={styles.personRole}>Freelance Designer</div>
          </div>
          <div className={styles.logo}>acme<span>co</span></div>
        </div>
      </div>
    </div>
  );
}
