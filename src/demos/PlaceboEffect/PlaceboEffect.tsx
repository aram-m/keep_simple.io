import styles from './PlaceboEffect.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.iconRow}>
          <div className={styles.icon}>&#128246;</div>
        </div>
        <div className={styles.title}>Connection Status</div>
        <div className={styles.statusBanner}>
          <span className={styles.dot} />
          Slowdown detected in your area
        </div>
        <p className={styles.body}>
          We're aware of intermittent slowdowns affecting your neighborhood.
          Our engineers are monitoring the situation. No action needed on your end.
        </p>
        <div className={styles.speed}>
          <span className={styles.speedValue}>12</span>
          <span className={styles.speedUnit}>Mbps</span>
        </div>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.iconRow}>
          <div className={styles.icon}>&#128246;</div>
        </div>
        <div className={styles.title}>Connection Status</div>
        <div className={styles.statusBanner}>
          <span className={styles.dot} />
          Slowdown detected in your area
        </div>
        <p className={styles.body}>
          Run the Network Optimizer to clear cached routes and improve your connection.
        </p>
        <button className={styles.optimizeBtn}>
          &#9654; Run Network Optimizer
        </button>
        <div className={styles.progressWrap}>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} />
          </div>
          <div className={styles.progressSteps}>
            <span className={styles.done}>Scanning routes...</span>
            <span className={styles.done}>Optimizing DNS...</span>
            <span className={styles.active}>Clearing cache...</span>
          </div>
        </div>
        <div className={styles.result}>
          &#10003; Speed improved by 12%
        </div>
      </div>
    </div>
  );
}
