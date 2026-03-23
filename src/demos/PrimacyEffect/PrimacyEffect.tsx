import styles from './PrimacyEffect.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.logo}>TaskFlow</div>
      <h3 className={styles.title}>Welcome to TaskFlow</h3>
      <ul className={styles.featureList}>
        <li>&#10003; Manage projects and tasks</li>
        <li>&#10003; Collaborate with your team</li>
        <li>&#10003; Track progress with reports</li>
        <li>&#10003; Integrate with your tools</li>
      </ul>
      <button className={styles.btnPrimary}>Get Started</button>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.avatarRow}>
        <div className={styles.avatar}>S</div>
        <div className={styles.avatarLabel}>Sarah&apos;s workspace</div>
      </div>
      <h3 className={styles.title}>
        Welcome, Sarah.
      </h3>
      <p className={styles.hook}>
        You&apos;re about to save <strong>5 hours every week.</strong>
      </p>
      <div className={styles.proofRow}>
        <div className={styles.proofItem}>
          <div className={styles.proofValue}>2 min</div>
          <div className={styles.proofLabel}>avg setup time</div>
        </div>
        <div className={styles.proofItem}>
          <div className={styles.proofValue}>94%</div>
          <div className={styles.proofLabel}>feel more organised</div>
        </div>
      </div>
      <button className={styles.btnPrimary}>Let&apos;s go, Sarah</button>
    </div>
  );
}
