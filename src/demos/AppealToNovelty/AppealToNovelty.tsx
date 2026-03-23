import styles from './AppealToNovelty.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.banner}>
        <div className={styles.bannerIcon}>📋</div>
        <div className={styles.bannerBody}>
          <div className={styles.bannerTitle}>Report Builder has been updated</div>
          <div className={styles.bannerSub}>View changelog</div>
        </div>
        <button className={styles.bannerBtn}>Dismiss</button>
      </div>
      <div className={styles.appShell}>
        <div className={styles.appNav}>
          <div className={styles.navItem}>Dashboard</div>
          <div className={`${styles.navItem} ${styles.navActive}`}>Reports</div>
          <div className={styles.navItem}>Settings</div>
        </div>
        <div className={styles.appContent}>
          <div className={styles.placeholder} />
          <div className={styles.placeholder} />
          <div className={styles.placeholder} />
        </div>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={`${styles.banner} ${styles.bannerNovelty}`}>
        <div className={styles.newBadge}>NEW</div>
        <div className={styles.bannerBody}>
          <div className={styles.bannerTitle}>Next-Gen Report Builder</div>
          <div className={styles.bannerSub}>Completely reimagined with AI-powered insights. Try the future of reporting.</div>
        </div>
        <button className={`${styles.bannerBtn} ${styles.bannerBtnCta}`}>Try Now</button>
      </div>
      <div className={styles.appShell}>
        <div className={styles.appNav}>
          <div className={styles.navItem}>Dashboard</div>
          <div className={`${styles.navItem} ${styles.navActive}`}>Reports</div>
          <div className={styles.navItem}>Settings</div>
        </div>
        <div className={styles.appContent}>
          <div className={styles.placeholder} />
          <div className={styles.placeholder} />
          <div className={styles.placeholder} />
        </div>
      </div>
    </div>
  );
}
