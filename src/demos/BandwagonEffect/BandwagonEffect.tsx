import styles from './BandwagonEffect.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.cardImg} />
        <div className={styles.cardBody}>
          <div className={styles.cardName}>TaskFlow Pro</div>
          <div className={styles.cardCategory}>Productivity</div>
          <div className={styles.cardRating}>
            <span className={styles.stars}>★★★★☆</span>
            <span className={styles.ratingCount}>4.2</span>
          </div>
          <div className={styles.cardPrice}>$4.99 / month</div>
          <button className={styles.btn}>Get App</button>
        </div>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={`${styles.cardImg} ${styles.cardImgTrending}`}>
          <div className={styles.trendingBadge}>#1 Trending</div>
        </div>
        <div className={styles.cardBody}>
          <div className={styles.cardName}>TaskFlow Pro</div>
          <div className={styles.cardCategory}>Productivity</div>
          <div className={styles.cardRating}>
            <span className={styles.stars}>★★★★☆</span>
            <span className={styles.ratingCount}>4.2</span>
            <span className={styles.ratingTotal}>(12,847 ratings)</span>
          </div>
          <div className={styles.socialProof}>
            <span className={styles.avatarStack}>
              <span className={styles.avatar} />
              <span className={styles.avatar} />
              <span className={styles.avatar} />
            </span>
            <span className={styles.socialText}>847 people got this today</span>
          </div>
          <div className={styles.cardPrice}>$4.99 / month</div>
          <button className={`${styles.btn} ${styles.btnPrimary}`}>Get App</button>
        </div>
      </div>
    </div>
  );
}
