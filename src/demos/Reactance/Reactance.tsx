import styles from './Reactance.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.overlay}>
        <div className={styles.modal}>
          <div className={styles.lockIcon}>&#128274;</div>
          <h3 className={styles.title}>Upgrade Required</h3>
          <p className={styles.body}>
            You <strong>MUST upgrade</strong> to continue using this feature.
            Your free access has ended.
          </p>
          <button className={styles.btnForced}>Upgrade Now — $12/mo</button>
          <div className={styles.noEscape}>No free option available</div>
        </div>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.pageMock}>
        <div className={styles.pageContent}>
          <div className={styles.contentLine} />
          <div className={styles.contentLine} style={{ width: '70%' }} />
          <div className={styles.contentLine} style={{ width: '85%' }} />
        </div>
        <div className={styles.banner}>
          <div className={styles.bannerLeft}>
            <span className={styles.bannerTitle}>Enjoying the app?</span>
            <span className={styles.bannerSub}>Pro unlocks team sharing &amp; exports.</span>
          </div>
          <div className={styles.bannerRight}>
            <button className={styles.btnSoft}>See plans</button>
            <button className={styles.btnDismiss}>No thanks, continue free</button>
          </div>
        </div>
      </div>
    </div>
  );
}
