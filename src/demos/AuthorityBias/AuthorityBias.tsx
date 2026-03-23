import styles from './AuthorityBias.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.label}>Recommendation</div>
        <p className={styles.recommendation}>
          Recommended: 30 minutes of daily walking to improve cardiovascular health.
        </p>
        <button className={styles.btn}>View Details</button>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.doctorCard}>
        <div className={styles.doctorHeader}>
          <div className={styles.avatar}>SC</div>
          <div className={styles.doctorInfo}>
            <div className={styles.doctorName}>Dr. Sarah Chen, MD</div>
            <div className={styles.credential}>Johns Hopkins Cardiology</div>
            <div className={styles.credential}>Board Certified · 18 yrs experience</div>
          </div>
          <div className={styles.badge}>
            <span className={styles.badgeIcon}>&#10003;</span>
            Verified
          </div>
        </div>
        <blockquote className={styles.quote}>
          "I recommend 30 minutes of daily walking to all my cardiac patients.
          The evidence is clear — it reduces cardiovascular risk by up to 35%."
        </blockquote>
        <div className={styles.tags}>
          <span className={styles.tag}>Cardiology</span>
          <span className={styles.tag}>Evidence-Based</span>
          <span className={styles.tag}>Johns Hopkins</span>
        </div>
        <button className={styles.btnPrimary}>Follow Recommendation</button>
      </div>
    </div>
  );
}
