import styles from './RecencyIllusion.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.appShell}>
        <div className={styles.sidebar}>
          <div className={styles.sidebarItem}>Dashboard</div>
          <div className={styles.sidebarItem}>Projects</div>
          <div className={`${styles.sidebarItem} ${styles.sidebarActive}`}>Reports</div>
          <div className={styles.sidebarItem}>Advanced Filters</div>
          <div className={styles.sidebarItem}>Settings</div>
        </div>
        <div className={styles.main}>
          <div className={styles.mainTitle}>Reports</div>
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
      <div className={styles.spotlightBanner}>
        <div className={styles.spotlightLeft}>
          <span className={styles.newBadge}>NEW</span>
          <div className={styles.spotlightTitle}>Smart Filters — AI powered</div>
          <div className={styles.spotlightSub}>Just launched · Read the blog post</div>
        </div>
        <button className={styles.tryBtn}>Try it</button>
      </div>
      <div className={styles.appShell}>
        <div className={styles.sidebar}>
          <div className={styles.sidebarItem}>Dashboard</div>
          <div className={styles.sidebarItem}>Projects</div>
          <div className={`${styles.sidebarItem} ${styles.sidebarActive}`}>Reports</div>
          <div className={`${styles.sidebarItem} ${styles.sidebarHighlight}`}>
            Smart Filters
            <span className={styles.sidebarBadge}>NEW</span>
          </div>
          <div className={styles.sidebarItem}>Settings</div>
        </div>
        <div className={styles.main}>
          <div className={styles.mainTitle}>Reports</div>
          <div className={styles.placeholder} />
          <div className={styles.placeholder} />
        </div>
      </div>
    </div>
  );
}
