import styles from './Conservatism.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <div className={styles.heroIcon}>&#9889;</div>
        <h3 className={styles.heroTitle}>Forget Everything You Know!</h3>
        <p className={styles.heroSub}>
          Our revolutionary Board-First approach changes everything.
          Start from scratch and discover a completely new way to work.
        </p>
      </div>
      <div className={styles.stepList}>
        <div className={styles.step}>
          <span className={styles.stepNum}>1</span>
          <span>Unlearn your old workflow</span>
        </div>
        <div className={styles.step}>
          <span className={styles.stepNum}>2</span>
          <span>Adopt our new paradigm</span>
        </div>
        <div className={styles.step}>
          <span className={styles.stepNum}>3</span>
          <span>Rebuild your process from zero</span>
        </div>
      </div>
      <button className={styles.btnPrimary}>Start From Scratch</button>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.welcomeBadge}>
        <span className={styles.badgeIcon}>&#10003;</span> Coming from Trello
      </div>
      <h3 className={styles.title}>Your workspace is ready</h3>
      <p className={styles.sub}>
        We&apos;ve set up familiar boards and columns — just like you&apos;re used to.
      </p>
      <div className={styles.featureRow}>
        <div className={styles.featureCard}>
          <div className={styles.featureLabel}>Familiar</div>
          <div className={styles.featureDesc}>Boards &amp; columns, same layout</div>
        </div>
        <div className={`${styles.featureCard} ${styles.featureNew}`}>
          <div className={styles.featureLabel}>New when ready</div>
          <div className={styles.featureDesc}>Timeline view — try it anytime</div>
        </div>
      </div>
      <p className={styles.hint}>No rush. Explore new features at your own pace.</p>
      <button className={styles.btnPrimary}>Open My Workspace</button>
    </div>
  );
}
