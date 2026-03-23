import styles from './InsensitivityToSampleSize.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Compare Products</h3>
      <div className={styles.products}>
        <div className={styles.product}>
          <div className={styles.productName}>NovaBuds Pro</div>
          <div className={styles.ratingRow}>
            <span className={styles.stars}>★★★★★</span>
            <span className={styles.ratingNum}>4.9</span>
          </div>
          <div className={styles.reviewCount}>3 reviews</div>
          <div className={styles.price}>$89</div>
          <button className={styles.btn}>Buy</button>
        </div>
        <div className={styles.divider} />
        <div className={styles.product}>
          <div className={styles.productName}>SoundWave X</div>
          <div className={styles.ratingRow}>
            <span className={styles.stars}>★★★★☆</span>
            <span className={styles.ratingNum}>4.6</span>
          </div>
          <div className={styles.reviewCount}>8,412 reviews</div>
          <div className={styles.price}>$94</div>
          <button className={styles.btn}>Buy</button>
        </div>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Compare Products</h3>
      <div className={styles.products}>
        <div className={`${styles.product} ${styles.productMuted}`}>
          <div className={styles.productName}>NovaBuds Pro</div>
          <div className={styles.ratingRow}>
            <span className={`${styles.stars} ${styles.starsMuted}`}>★★★★★</span>
            <span className={`${styles.ratingNum} ${styles.ratingMuted}`}>4.9</span>
          </div>
          <div className={styles.reviewCount}>3 reviews</div>
          <div className={styles.confidenceBadge}>Not enough data</div>
          <div className={styles.price}>$89</div>
          <button className={`${styles.btn} ${styles.btnMuted}`}>Buy</button>
        </div>
        <div className={styles.divider} />
        <div className={styles.product}>
          <div className={styles.productName}>SoundWave X</div>
          <div className={styles.ratingRow}>
            <span className={styles.stars}>★★★★☆</span>
            <span className={styles.ratingNum}>4.6</span>
          </div>
          <div className={styles.reviewCount}>8,412 reviews</div>
          <div className={styles.verifiedBadge}>Verified</div>
          <div className={styles.confidenceBar}>
            <div className={styles.confidenceFill} />
          </div>
          <div className={styles.price}>$94</div>
          <button className={`${styles.btn} ${styles.btnPrimary}`}>Buy</button>
        </div>
      </div>
    </div>
  );
}
