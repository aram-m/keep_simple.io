import styles from './IllusionOfControl.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Upcoming Features</h3>
      <div className={styles.list}>
        {[
          { name: 'Dark Mode', eta: 'Q3' },
          { name: 'API Webhooks', eta: 'Q3' },
          { name: 'Bulk Export', eta: 'Q3' },
          { name: 'Mobile App', eta: 'Q4' },
        ].map((f) => (
          <div key={f.name} className={styles.featureRow}>
            <span className={styles.featureName}>{f.name}</span>
            <span className={styles.eta}>Coming {f.eta}</span>
          </div>
        ))}
      </div>
      <p className={styles.note}>Roadmap subject to change.</p>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.banner}>
        <span className={styles.bannerIcon}>🗳</span>
        <span className={styles.bannerText}>Your vote shapes what ships next!</span>
      </div>
      <h3 className={styles.title}>Vote on Upcoming Features</h3>
      <div className={styles.list}>
        {[
          { name: 'Dark Mode', votes: 1204 },
          { name: 'API Webhooks', votes: 873 },
          { name: 'Bulk Export', votes: 641 },
          { name: 'Mobile App', votes: 2091 },
        ].map((f) => (
          <div key={f.name} className={styles.featureRow}>
            <button className={styles.voteBtn}>▲ Vote</button>
            <span className={styles.featureName}>{f.name}</span>
            <span className={styles.votes}>{f.votes.toLocaleString()} votes</span>
          </div>
        ))}
      </div>
      <p className={styles.note}>Top-voted features move to the next sprint.</p>
    </div>
  );
}
