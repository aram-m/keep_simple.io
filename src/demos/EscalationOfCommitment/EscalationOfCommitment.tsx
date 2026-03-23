import styles from './EscalationOfCommitment.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.iconWrap}>&#128218;</div>
      <h3 className={styles.title}>Cancel Enrollment?</h3>
      <p className={styles.sub}>
        You can re-enroll in this course anytime you&apos;re ready.
      </p>
      <div className={styles.actions}>
        <button className={styles.btnDanger}>Yes, Cancel</button>
        <button className={styles.btnSecondary}>Keep Access</button>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.iconWrap}>&#127942;</div>
      <h3 className={styles.title}>You&apos;ve come so far</h3>
      <div className={styles.statRow}>
        <div className={styles.stat}>
          <div className={styles.statValue}>14 hrs</div>
          <div className={styles.statLabel}>invested</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statValue}>6 / 10</div>
          <div className={styles.statLabel}>modules done</div>
        </div>
      </div>
      <div className={styles.progressWrap}>
        <div className={styles.progressLabel}>
          <span>Progress</span><span>60%</span>
        </div>
        <div className={styles.progressBar}>
          <div className={styles.progressFill} style={{ width: '60%' }} />
        </div>
        <p className={styles.progressNote}>Only 4 modules left to completion.</p>
      </div>
      <div className={styles.actions}>
        <button className={styles.btnPrimary}>Keep Going</button>
        <button className={styles.btnGhost}>Cancel anyway</button>
      </div>
    </div>
  );
}
