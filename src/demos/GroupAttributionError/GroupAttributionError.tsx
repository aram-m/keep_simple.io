import styles from './GroupAttributionError.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Create a Group</h3>
      <div className={styles.form}>
        <label className={styles.label}>Group Name</label>
        <input className={styles.input} type="text" placeholder="e.g. Design Team" />
        <label className={styles.label}>Invite Members</label>
        <input className={styles.input} type="text" placeholder="Enter email addresses" />
        <button className={styles.btn}>Create Group</button>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Create a Group</h3>
      <div className={styles.form}>
        <label className={styles.label}>Group Name</label>
        <input className={styles.input} type="text" placeholder="e.g. Design Team" />
        <label className={styles.label}>
          Group Mission <span className={styles.required}>*</span>
        </label>
        <input className={styles.input} type="text" placeholder="What does your group stand for?" />
        <label className={styles.label}>Shared Values Tagline</label>
        <input className={styles.input} type="text" placeholder="e.g. We ship bold, human-first design" />
        <div className={styles.badgePreview}>
          <div className={styles.identityBadge}>
            <span className={styles.badgeIcon}>&#x1F6E1;</span>
            <div>
              <div className={styles.badgeName}>The Innovators</div>
              <div className={styles.badgeCount}>12 members strong</div>
            </div>
          </div>
          <span className={styles.badgeHint}>Auto-generated identity badge</span>
        </div>
        <label className={styles.label}>Invite Members</label>
        <input className={styles.input} type="text" placeholder="Enter email addresses" />
        <button className={styles.btn}>Create Group</button>
      </div>
    </div>
  );
}
