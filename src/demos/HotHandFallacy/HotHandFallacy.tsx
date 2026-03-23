import styles from './HotHandFallacy.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>Leaderboard</div>
      <div className={styles.playerCard}>
        <div className={styles.rank}>#47</div>
        <div className={styles.playerInfo}>
          <div className={styles.playerName}>You</div>
          <div className={styles.playerMeta}>Season rank · Standard mode</div>
        </div>
        <div className={styles.wins}>
          <div className={styles.winsNum}>8</div>
          <div className={styles.winsLabel}>Wins today</div>
        </div>
      </div>
      <div className={styles.statRow}>
        <div className={styles.stat}>
          <div className={styles.statVal}>61%</div>
          <div className={styles.statLbl}>Win rate</div>
        </div>
        <div className={styles.stat}>
          <div className={styles.statVal}>412</div>
          <div className={styles.statLbl}>Total XP</div>
        </div>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.fireBanner}>
        <span className={styles.flames}>&#128293;&#128293;&#128293;</span>
        <div className={styles.fireText}>8 WINS IN A ROW!</div>
        <div className={styles.fireSub}>You&apos;re on fire!</div>
      </div>
      <div className={styles.playerCard}>
        <div className={`${styles.rank} ${styles.rankHot}`}>#47</div>
        <div className={styles.playerInfo}>
          <div className={styles.playerName}>You</div>
          <div className={styles.playerMeta}>Season rank · Standard mode</div>
        </div>
        <div className={styles.wins}>
          <div className={`${styles.winsNum} ${styles.winsHot}`}>8</div>
          <div className={styles.winsLabel}>Win streak</div>
        </div>
      </div>
      <div className={styles.bonusBanner}>
        <span className={styles.bonusIcon}>&#9889;</span>
        <div>
          <div className={styles.bonusTitle}>Double XP Active</div>
          <div className={styles.bonusSub}>Streak bonus — play now to keep it!</div>
        </div>
      </div>
    </div>
  );
}
