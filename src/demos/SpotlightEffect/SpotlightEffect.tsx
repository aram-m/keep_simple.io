import styles from './SpotlightEffect.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.cardIcon}>&#x1F4E3;</div>
        <h3 className={styles.title}>Share Your Post</h3>
        <p className={styles.body}>
          All <strong>5,000 members</strong> will see your post in the community feed.
        </p>
        <div className={styles.actions}>
          <button className={styles.btnSecondary}>Cancel</button>
          <button className={styles.btnPrimary}>Post Now</button>
        </div>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.cardIcon}>&#x1F4AC;</div>
        <h3 className={styles.title}>Share Your Post</h3>
        <div className={styles.statRow}>
          <div className={styles.stat}>
            <div className={styles.statValue}>8 – 15</div>
            <div className={styles.statLabel}>typical views</div>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <div className={styles.statValue}>Anytime</div>
            <div className={styles.statLabel}>edit or remove</div>
          </div>
        </div>
        <p className={styles.body}>
          Posts typically reach a small engaged audience. You can edit or remove your post at any time.
        </p>
        <div className={styles.actions}>
          <button className={styles.btnSecondary}>Cancel</button>
          <button className={styles.btnPrimary}>Post Now</button>
        </div>
      </div>
    </div>
  );
}
