import styles from './DunningKrugerEffect.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Contacts</h3>
      <div className={styles.tableHeader}>
        <span>Name</span><span>Email</span><span>Status</span>
      </div>
      <div className={styles.tableRow}>
        <span>Acme Corp</span><span>acme@ex.com</span>
        <span className={styles.badge}>Active</span>
      </div>
      <div className={styles.tableRow}>
        <span>Globex</span><span>g@ex.com</span>
        <span className={styles.badge}>Active</span>
      </div>
      <div className={styles.tableRow}>
        <span>Initech</span><span>i@ex.com</span>
        <span className={styles.badgeMuted}>Inactive</span>
      </div>
      <div className={styles.actions}>
        <button className={styles.btn}>Export CSV</button>
        <button className={styles.btn}>Import CSV</button>
      </div>
      <p className={styles.hint}>Edited in Excel, re-imported daily</p>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Contacts</h3>
      <div className={styles.tableHeader}>
        <span>Name</span><span>Email</span><span>Status</span>
      </div>
      <div className={styles.tableRow}>
        <span>Acme Corp</span><span>acme@ex.com</span>
        <span className={styles.badge}>Active</span>
      </div>
      <div className={styles.tableRow}>
        <span>Globex</span><span>g@ex.com</span>
        <span className={styles.badge}>Active</span>
      </div>
      <div className={styles.tableRow}>
        <span>Initech</span><span>i@ex.com</span>
        <span className={styles.badgeMuted}>Inactive</span>
      </div>
      <div className={styles.tooltip}>
        <span className={styles.tooltipIcon}>&#128161;</span>
        <div>
          <div className={styles.tooltipTitle}>Did you know?</div>
          <div className={styles.tooltipBody}>
            You can bulk-edit contacts directly — no CSV needed.
            Saves ~20 min/day.
          </div>
          <button className={styles.tooltipLink}>See how &rarr;</button>
        </div>
      </div>
    </div>
  );
}
