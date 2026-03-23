import styles from './SerialRecall.module.scss';

const beforeSteps = [
  { n: 1, label: 'Invite team' },
  { n: 2, label: 'Set your role' },
  { n: 3, label: 'Name your project' },
  { n: 4, label: 'Connect integrations' },
];

const afterSteps = [
  { n: 1, label: 'Name your project' },
  { n: 2, label: 'Set your role' },
  { n: 3, label: 'Invite team' },
  { n: 4, label: 'Connect integrations' },
];

export function Before() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Set Up Your Workspace</h3>
      <div className={styles.stepList}>
        {beforeSteps.map((s, i) => (
          <div
            key={s.n}
            className={`${styles.step} ${i === 0 ? styles.active : styles.pending}`}
          >
            <div className={styles.stepNum}>{s.n}</div>
            <div className={styles.stepLabel}>{s.label}</div>
          </div>
        ))}
      </div>
      <div className={styles.currentStep}>
        <p className={styles.currentLabel}>Step 1: Invite team</p>
        <input className={styles.input} type="email" placeholder="teammate@company.com" readOnly />
      </div>
      <button className={styles.btnPrimary}>Continue</button>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Set Up Your Workspace</h3>
      <div className={styles.progress}>
        <div className={styles.progressTrack}>
          <div className={styles.progressFill} style={{ width: '25%' }} />
        </div>
        <span className={styles.progressLabel}>Step 1 of 4</span>
      </div>
      <div className={styles.stepList}>
        {afterSteps.map((s, i) => (
          <div
            key={s.n}
            className={`${styles.step} ${i === 0 ? styles.active : styles.pending}`}
          >
            <div className={styles.stepNum}>{s.n}</div>
            <div className={styles.stepLabel}>{s.label}</div>
            {i === 0 && <span className={styles.stepCurrent}>Now</span>}
          </div>
        ))}
      </div>
      <div className={styles.currentStep}>
        <p className={styles.currentLabel}>Step 1: Name your project</p>
        <input className={styles.input} type="text" placeholder="e.g. Q3 Launch" readOnly />
      </div>
      <button className={styles.btnPrimary}>Continue</button>
    </div>
  );
}
