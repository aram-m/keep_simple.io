import styles from './BaseRateFallacy.module.scss';

const negativeReviews = [
  { stars: 1, text: 'Terrible. Crashed every time I opened it.', author: 'Jordan M.' },
  { stars: 1, text: 'Waste of money. Support is non-existent.', author: 'Priya K.' },
  { stars: 2, text: 'Full of bugs. Would not recommend.', author: 'Carlos R.' },
];

const bars = [
  { stars: 5, pct: 78 },
  { stars: 4, pct: 14 },
  { stars: 3, pct: 4 },
  { stars: 2, pct: 2 },
  { stars: 1, pct: 2 },
];

export function Before() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>User Reviews</h3>
      <div className={styles.reviewList}>
        {negativeReviews.map((r) => (
          <div key={r.author} className={styles.review}>
            <div className={styles.reviewStars}>{'★'.repeat(r.stars)}{'☆'.repeat(5 - r.stars)}</div>
            <div className={styles.reviewText}>{r.text}</div>
            <div className={styles.reviewAuthor}>{r.author}</div>
          </div>
        ))}
        <div className={styles.overallSmall}>4.8 stars from 15,847 ratings</div>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>User Reviews</h3>
      <div className={styles.summary}>
        <div className={styles.summaryScore}>4.8</div>
        <div className={styles.summaryRight}>
          <div className={styles.summaryStars}>★★★★★</div>
          <div className={styles.summaryCount}>15,847 ratings</div>
          <div className={styles.barChart}>
            {bars.map((b) => (
              <div key={b.stars} className={styles.barRow}>
                <span className={styles.barLabel}>{b.stars}★</span>
                <div className={styles.barTrack}>
                  <div className={styles.barFill} style={{ width: `${b.pct}%` }} />
                </div>
                <span className={styles.barPct}>{b.pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className={styles.divider} />
      <div className={styles.reviewList}>
        {negativeReviews.map((r) => (
          <div key={r.author} className={styles.review}>
            <div className={styles.reviewStars}>{'★'.repeat(r.stars)}{'☆'.repeat(5 - r.stars)}</div>
            <div className={styles.reviewText}>{r.text}</div>
            <div className={styles.reviewAuthor}>{r.author}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
