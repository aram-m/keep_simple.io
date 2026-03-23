import styles from './FunctionalFixedness.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Data Workspace</h3>
      <div className={styles.toolbar}>
        <button className={styles.tool}>Filter</button>
        <button className={styles.tool}>Sort</button>
        <button className={styles.tool}>View</button>
        <div className={styles.toolsDropdown}>
          <button className={styles.toolTrigger}>Tools ▾</button>
          <div className={styles.dropdown}>
            <div className={styles.dropdownItem}>Export</div>
            <div className={styles.dropdownItem}>Import</div>
            <div className={styles.dropdownItem}>Merge</div>
            <div className={styles.dropdownItem}>Archive</div>
          </div>
        </div>
      </div>
      <div className={styles.table}>
        <div className={styles.tableRow}>
          <span>Q1 Sales Report.csv</span><span>4.2 MB</span>
        </div>
        <div className={styles.tableRow}>
          <span>Customer List.csv</span><span>1.8 MB</span>
        </div>
        <div className={styles.tableRow}>
          <span>Invoice Data.csv</span><span>2.1 MB</span>
        </div>
      </div>
      <p className={styles.note}>97% of clicks go to "Export" buried in Tools menu.</p>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Data Workspace</h3>
      <div className={styles.toolbar}>
        <button className={styles.tool}>Filter</button>
        <button className={styles.tool}>Sort</button>
        <button className={styles.tool}>View</button>
        <div className={styles.divider} />
        <button className={`${styles.tool} ${styles.toolExport}`}>
          ↑ Export
        </button>
        <div className={styles.toolsDropdown}>
          <button className={styles.toolTrigger}>Power Tools ▾</button>
          <div className={styles.dropdown}>
            <div className={styles.dropdownItem}>
              <span className={styles.dropdownIcon}>⬇</span> Import
            </div>
            <div className={styles.dropdownItem}>
              <span className={styles.dropdownIcon}>⊕</span> Merge
            </div>
            <div className={styles.dropdownItem}>
              <span className={styles.dropdownIcon}>📦</span> Archive
            </div>
          </div>
        </div>
      </div>
      <div className={styles.table}>
        <div className={styles.tableRow}>
          <span>Q1 Sales Report.csv</span><span>4.2 MB</span>
        </div>
        <div className={styles.tableRow}>
          <span>Customer List.csv</span><span>1.8 MB</span>
        </div>
        <div className={styles.tableRow}>
          <span>Invoice Data.csv</span><span>2.1 MB</span>
        </div>
      </div>
      <p className={styles.note}>Export promoted; other tools discoverable in Power Tools.</p>
    </div>
  );
}
