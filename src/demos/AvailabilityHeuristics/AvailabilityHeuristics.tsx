import styles from './AvailabilityHeuristics.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <div className={styles.chainIcon}>⛓</div>
        <h3 className={styles.productName}>VaultChain Storage</h3>
        <p className={styles.tagline}>Powered by Blockchain Technology</p>
        <div className={styles.features}>
          <span className={styles.chip}>Decentralized Nodes</span>
          <span className={styles.chip}>Token-Verified</span>
          <span className={styles.chip}>Web3 Native</span>
        </div>
        <button className={styles.btn}>Download Free</button>
      </div>
      <p className={styles.sub}>Available on macOS, Windows, and Linux</p>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <div className={styles.shieldIcon}>🛡</div>
        <h3 className={styles.productName}>VaultChain Storage</h3>
        <p className={styles.tagline}>Military-Grade Encrypted Cloud Storage</p>
        <div className={styles.features}>
          <span className={styles.chip}>AES-256 Encryption</span>
          <span className={styles.chip}>Zero-Knowledge</span>
          <span className={styles.chip}>SOC 2 Certified</span>
        </div>
        <button className={`${styles.btn} ${styles.btnPrimary}`}>Download Free</button>
      </div>
      <p className={styles.sub}>Available on macOS, Windows, and Linux</p>
    </div>
  );
}
