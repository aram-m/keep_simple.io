import styles from './ContextEffect.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.commercialHero}>
        <div className={styles.urgencyBadge}>LIMITED TIME OFFER</div>
        <h3 className={styles.headline}>Save the Rainforest</h3>
        <p className={styles.sub}>Every dollar helps protect endangered ecosystems.</p>
        <div className={styles.amounts}>
          {['$10', '$25', '$50'].map((a) => (
            <button key={a} className={styles.amountBtn}>{a}</button>
          ))}
        </div>
        <button className={styles.cta}>BUY NOW — DONATE TODAY</button>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.natureHero}>
        <div className={styles.leafDecor}>🌿</div>
        <h3 className={styles.headlineNature}>Protect a Forest</h3>
        <p className={styles.subNature}>
          Your support helps preserve 4,000 acres of ancient rainforest for future generations.
        </p>
        <div className={styles.amounts}>
          {['$10', '$25', '$50'].map((a) => (
            <button key={a} className={`${styles.amountBtn} ${styles.amountBtnNature}`}>{a}</button>
          ))}
        </div>
        <button className={styles.ctaNature}>Plant My Contribution</button>
        <div className={styles.testimonial}>
          <span className={styles.tAvatar}>MR</span>
          <span className={styles.tText}>"Supported 3 forests this year. Worth every cent." — Marco R.</span>
        </div>
      </div>
    </div>
  );
}
