import styles from './RiskCompensation.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>Admin Panel</div>
      <div className={styles.backupBanner}>
        <span className={styles.checkIcon}>&#10003;</span>
        <div>
          <div className={styles.backupTitle}>Auto-backup is ON</div>
          <div className={styles.backupSub}>Your data is fully protected.</div>
        </div>
      </div>
      <div className={styles.actionSection}>
        <div className={styles.actionLabel}>Bulk Actions</div>
        <div className={styles.recordCount}>1,204 records selected</div>
        <button className={styles.btnDanger}>Delete Selected Records</button>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>Admin Panel</div>
      <div className={styles.backupBanner}>
        <span className={styles.checkIcon}>&#10003;</span>
        <div>
          <div className={styles.backupTitle}>Auto-backup is ON</div>
          <div className={styles.backupSub}>Last backup: 4 minutes ago</div>
        </div>
      </div>
      <div className={styles.warningCard}>
        <div className={styles.warnHeader}>
          <span className={styles.warnIcon}>&#9888;</span>
          Review Before Proceeding
        </div>
        <div className={styles.warnItem}>
          <span className={styles.warnDot} />
          You are about to delete <strong>1,204 records</strong>
        </div>
        <div className={styles.warnItem}>
          <span className={styles.warnDot} />
          Restoring from backup takes <strong>up to 4 hours</strong>
        </div>
        <div className={styles.warnItem}>
          <span className={styles.warnDot} />
          Deleted records are <strong>unrecoverable</strong> after 30 days
        </div>
        <div className={styles.actionRow}>
          <button className={styles.btnCancel}>Cancel</button>
          <button className={styles.btnConfirm}>Yes, Delete 1,204 Records</button>
        </div>
      </div>
    </div>
  );
}
