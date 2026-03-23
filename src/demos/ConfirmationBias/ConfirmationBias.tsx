import styles from './ConfirmationBias.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <h3 className={styles.pageTitle}>Security Settings</h3>
      <div className={styles.settingsList}>
        <div className={styles.settingRow}>
          <span className={styles.settingLabel}>Change Password</span>
          <button className={styles.btn}>Update</button>
        </div>
        <div className={styles.settingRow}>
          <span className={styles.settingLabel}>Two-Factor Authentication</span>
          <div className={styles.toggle} />
        </div>
        <div className={styles.settingRow}>
          <span className={styles.settingLabel}>Active Sessions</span>
          <button className={styles.btn}>View</button>
        </div>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.statusBanner}>
        <div className={styles.statusIcon}>&#x2705;</div>
        <div className={styles.statusText}>
          <div className={styles.statusTitle}>Your Security Status: Protected</div>
          <div className={styles.statusSub}>Last verified 2 minutes ago</div>
        </div>
      </div>
      <div className={styles.indicators}>
        <div className={styles.indicator}>
          <span className={styles.dot} />
          <span>End-to-end encryption active</span>
        </div>
        <div className={styles.indicator}>
          <span className={styles.dot} />
          <span>0 data breaches detected</span>
        </div>
        <div className={styles.indicator}>
          <span className={styles.dot} />
          <span>Anonymous ID verified</span>
        </div>
        <div className={styles.indicator}>
          <span className={styles.dot} />
          <span>Security audit: Jan 15, 2026</span>
        </div>
      </div>
      <div className={styles.footer}>
        <a className={styles.link} href="#">View Transparency Report</a>
        <span className={styles.sep}>·</span>
        <a className={styles.link} href="#">Security Settings</a>
      </div>
    </div>
  );
}
