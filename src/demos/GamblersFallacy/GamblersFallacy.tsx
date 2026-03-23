import styles from './GamblersFallacy.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.box}>
        <div className={styles.boxIcon}>&#10067;</div>
        <div className={styles.boxTitle}>Mystery Box</div>
        <div className={styles.boxSub}>Random reward inside</div>
      </div>
      <button className={styles.btnPlain}>Open Mystery Box — $1.99</button>
    </div>
  );
}

export function After() {
  const filled = 7;
  const total = 8;

  return (
    <div className={styles.container}>
      <div className={styles.streakBadge}>7 boxes without a Legendary!</div>
      <div className={styles.box}>
        <div className={styles.boxIconGlow}>&#10067;</div>
        <div className={styles.boxTitle}>Mystery Box</div>
        <div className={styles.boxSub}>You&apos;re so close...</div>
      </div>
      <div className={styles.progressSection}>
        <div className={styles.progressLabel}>
          Players who opened 8+ boxes often hit the jackpot!
        </div>
        <div className={styles.progressTrack}>
          {Array.from({ length: total }).map((_, i) => (
            <div
              key={i}
              className={i < filled ? styles.pip : styles.pipEmpty}
            />
          ))}
          <div className={styles.pipGold} />
        </div>
        <div className={styles.progressHint}>1 more box = jackpot zone</div>
      </div>
      <button className={styles.btnGlow}>Open Mystery Box — $1.99</button>
    </div>
  );
}
