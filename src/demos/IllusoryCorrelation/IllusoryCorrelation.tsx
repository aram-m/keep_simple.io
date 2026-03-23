import styles from './IllusoryCorrelation.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <div className={styles.productLogo}>
          <div className={styles.logoMark}>P</div>
          <div className={styles.logoName}>ProjectFlow</div>
        </div>
        <div className={styles.tagline}>Project management for modern teams</div>
        <button className={styles.btn}>Start Free Trial</button>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <div className={styles.productLogo}>
          <div className={styles.logoMark}>P</div>
          <div className={styles.logoName}>ProjectFlow</div>
        </div>
        <div className={styles.tagline}>Project management for modern teams</div>
        <button className={`${styles.btn} ${styles.btnPrimary}`}>Start Free Trial</button>
      </div>
      <div className={styles.trustedSection}>
        <div className={styles.trustedLabel}>Trusted alongside teams at</div>
        <div className={styles.logoRow}>
          <div className={styles.brandLogo}>
            <span className={styles.brandG}>G</span>oogle
          </div>
          <div className={styles.brandLogo}>
            <span className={styles.brandS}>S</span>tripe
          </div>
          <div className={styles.brandLogo}>
            <span className={styles.brandN}>N</span>ASA
          </div>
        </div>
      </div>
    </div>
  );
}
