import styles from './CurseOfKnowledge.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Configure Your Pipeline</h3>
      <p className={styles.sub}>Set up your CI/CD pipeline using YAML configuration.</p>
      <div className={styles.codeBlock}>
        <div className={styles.codeLine}>
          <span className={styles.key}>build_triggers:</span>
        </div>
        <div className={styles.codeLine}>
          <span className={styles.indent} /><span className={styles.key}>on_push:</span> <span className={styles.val}>main</span>
        </div>
        <div className={styles.codeLine}>
          <span className={styles.indent} /><span className={styles.key}>deployment_target:</span> <span className={styles.val}>prod-cluster</span>
        </div>
        <div className={styles.codeLine}>
          <span className={styles.indent} /><span className={styles.key}>artifact_registry:</span> <span className={styles.val}>gcr.io/myapp</span>
        </div>
      </div>
      <p className={styles.jargon}>
        Configure build triggers, deployment targets, and artifact registry endpoints.
      </p>
      <button className={styles.btnPrimary}>Deploy Pipeline</button>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>What do you want to automate?</h3>
      <p className={styles.sub}>Pick what matters to you — we&apos;ll handle the setup.</p>
      <div className={styles.optionList}>
        <label className={`${styles.option} ${styles.optionSelected}`}>
          <input type="checkbox" defaultChecked readOnly />
          <span className={styles.optionIcon}>&#9654;</span>
          <div>
            <div className={styles.optionTitle}>Test my code</div>
            <div className={styles.optionDesc}>Run checks on every change</div>
          </div>
        </label>
        <label className={styles.option}>
          <input type="checkbox" readOnly />
          <span className={styles.optionIcon}>&#8686;</span>
          <div>
            <div className={styles.optionTitle}>Deploy to production</div>
            <div className={styles.optionDesc}>Publish when tests pass</div>
          </div>
        </label>
        <label className={styles.option}>
          <input type="checkbox" readOnly />
          <span className={styles.optionIcon}>&#128274;</span>
          <div>
            <div className={styles.optionTitle}>Both</div>
            <div className={styles.optionDesc}>Full test-and-deploy flow</div>
          </div>
        </label>
      </div>
      <button className={styles.btnPrimary}>Continue</button>
    </div>
  );
}
