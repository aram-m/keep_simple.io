import styles from './BarnumEffect.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.scoreRow}>
          <span className={styles.scoreBig}>78</span>
          <span className={styles.scoreMax}>/100</span>
        </div>
        <div className={styles.label}>Your Assessment Score</div>
        <div className={styles.areas}>
          <div className={styles.areaRow}>
            <span className={styles.areaName}>Communication</span>
            <div className={styles.barWrap}>
              <div className={styles.bar} style={{ width: '72%' }} />
            </div>
            <span className={styles.areaPct}>72%</span>
          </div>
          <div className={styles.areaRow}>
            <span className={styles.areaName}>Time Management</span>
            <div className={styles.barWrap}>
              <div className={styles.bar} style={{ width: '81%' }} />
            </div>
            <span className={styles.areaPct}>81%</span>
          </div>
          <div className={styles.areaRow}>
            <span className={styles.areaName}>Leadership</span>
            <div className={styles.barWrap}>
              <div className={styles.bar} style={{ width: '65%' }} />
            </div>
            <span className={styles.areaPct}>65%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.scoreRow}>
          <span className={styles.scoreBig}>78</span>
          <span className={styles.scoreMax}>/100</span>
        </div>
        <div className={styles.label}>Your Personalized Profile</div>
        <div className={styles.insights}>
          <div className={styles.insight}>
            <span className={styles.insightIcon}>⚡</span>
            <span>You value efficiency above all else — your time is your most precious asset.</span>
          </div>
          <div className={styles.insight}>
            <span className={styles.insightIcon}>🤝</span>
            <span>Others rely on your judgment, even when you doubt yourself in the moment.</span>
          </div>
          <div className={styles.insight}>
            <span className={styles.insightIcon}>🎯</span>
            <span>You set high standards and occasionally struggle when those around you don't match them.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
