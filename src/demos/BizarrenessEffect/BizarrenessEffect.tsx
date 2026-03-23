import styles from './BizarrenessEffect.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.cardIcon}>
          <div className={styles.iconPlain}>H</div>
        </div>
        <div className={styles.cardBody}>
          <div className={styles.cardName}>HabitFlow</div>
          <div className={styles.cardMeta}>
            <span className={styles.badge}>Free</span>
            <span className={styles.category}>Productivity</span>
          </div>
          <div className={styles.cardDesc}>Build better habits with daily tracking and reminders.</div>
          <div className={styles.cardRating}>★★★★☆ 4.3</div>
          <button className={styles.btn}>Get</button>
        </div>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={`${styles.card} ${styles.cardBizarre}`}>
        <div className={styles.cardIcon}>
          <div className={styles.iconOctopus}>🐙</div>
        </div>
        <div className={styles.cardBody}>
          <div className={styles.cardName}>HabitFlow</div>
          <div className={styles.cardMeta}>
            <span className={styles.badge}>Free</span>
            <span className={styles.category}>Productivity</span>
          </div>
          <div className={`${styles.cardDesc} ${styles.cardDescBizarre}`}>
            Your 8-armed accountability partner. Each tentacle tracks a different habit — nothing slips through.
          </div>
          <div className={styles.cardRating}>★★★★☆ 4.3</div>
          <button className={`${styles.btn} ${styles.btnBizarre}`}>Meet Your Partner</button>
        </div>
      </div>
    </div>
  );
}
