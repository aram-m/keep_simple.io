import styles from './OmissionBias.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Manage Subscription</h3>
      <div className={styles.card}>
        <div className={styles.planInfo}>
          <div className={styles.planName}>Pro Plan</div>
          <div className={styles.planPrice}>$29/mo · renews Apr 1</div>
        </div>
        <div className={styles.actions}>
          <button className={styles.btn}>Change Plan</button>
          <button className={`${styles.btn} ${styles.btnDanger}`}>Cancel Subscription</button>
        </div>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Account</h3>
      <div className={styles.breadcrumb}>Account &rsaquo; Billing &rsaquo; Manage Plan &rsaquo; Cancel</div>
      <div className={styles.menuList}>
        <div className={styles.menuItem}>
          <span>Profile Settings</span>
          <span className={styles.chevron}>&rsaquo;</span>
        </div>
        <div className={`${styles.menuItem} ${styles.active}`}>
          <span>Billing &amp; Payments</span>
          <span className={styles.chevron}>&rsaquo;</span>
        </div>
        <div className={styles.menuItem}>
          <span>Security</span>
          <span className={styles.chevron}>&rsaquo;</span>
        </div>
        <div className={styles.menuItem}>
          <span>Notifications</span>
          <span className={styles.chevron}>&rsaquo;</span>
        </div>
      </div>
      <div className={styles.subMenu}>
        <div className={styles.subTitle}>Billing &amp; Payments</div>
        <div className={styles.menuItem}>
          <span>Payment Methods</span>
          <span className={styles.chevron}>&rsaquo;</span>
        </div>
        <div className={styles.menuItem}>
          <span>Invoices</span>
          <span className={styles.chevron}>&rsaquo;</span>
        </div>
        <div className={`${styles.menuItem} ${styles.active}`}>
          <span>Manage Plan</span>
          <span className={styles.chevron}>&rsaquo;</span>
        </div>
      </div>
      <div className={styles.subMenu}>
        <div className={styles.subTitle}>Manage Plan</div>
        <div className={styles.menuItem}><span>Change Plan</span><span className={styles.chevron}>&rsaquo;</span></div>
        <div className={styles.menuItem}><span>Pause Subscription</span><span className={styles.chevron}>&rsaquo;</span></div>
        <div className={`${styles.menuItem} ${styles.danger}`}>
          <span>Cancel Subscription</span>
          <span className={styles.chevron}>&rsaquo;</span>
        </div>
      </div>
    </div>
  );
}
