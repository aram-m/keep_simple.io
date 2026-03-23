import styles from './VonRestorffEffect.module.scss';

const navItems = ['Home', 'Features', 'Docs', 'Pricing', 'Blog', 'Sign In'];

export function Before() {
  return (
    <div className={styles.container}>
      <nav className={styles.nav}>
        <div className={styles.logo}>MyApp</div>
        <div className={styles.navItems}>
          {navItems.map((item) => (
            <div key={item} className={styles.navItem}>{item}</div>
          ))}
        </div>
      </nav>
      <div className={styles.pageBody}>
        <div className={styles.placeholder} />
        <div className={styles.placeholder} />
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <nav className={styles.nav}>
        <div className={styles.logo}>MyApp</div>
        <div className={styles.navItems}>
          {navItems.map((item) =>
            item === 'Pricing' ? (
              <div key={item} className={`${styles.navItem} ${styles.navItemHighlight}`}>
                {item}
                <span className={styles.newBadge}>New</span>
              </div>
            ) : (
              <div key={item} className={styles.navItem}>{item}</div>
            )
          )}
        </div>
      </nav>
      <div className={styles.pageBody}>
        <div className={styles.placeholder} />
        <div className={styles.placeholder} />
      </div>
    </div>
  );
}
