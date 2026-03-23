import styles from './SocialDesirabilityBias.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.userRow}>
          <div className={styles.avatar}>JS</div>
          <div className={styles.userName}>Jane Smith</div>
        </div>
        <h3 className={styles.question}>How satisfied are you with our product?</h3>
        <div className={styles.stars}>
          {[1,2,3,4,5].map(n => (
            <button key={n} className={`${styles.star} ${n <= 4 ? styles.filled : ''}`}>
              &#9733;
            </button>
          ))}
        </div>
        <div className={styles.field}>
          <label>Any comments?</label>
          <textarea rows={3} placeholder="Leave a comment..." readOnly />
        </div>
        <button className={`${styles.btn} ${styles.btnPrimary}`}>Submit Feedback</button>
      </div>
    </div>
  );
}

const options = [
  'Onboarding is confusing',
  'Too many clicks for simple tasks',
  'Missing feature I need daily',
  'Pricing feels too high',
  'Support is slow to respond',
];

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.anonBadge}>Anonymous Feedback</div>
        <h3 className={styles.question}>What's ONE thing that frustrates you most?</h3>
        <div className={styles.optionList}>
          {options.map(opt => (
            <label key={opt} className={styles.option}>
              <input type="radio" name="frustration" readOnly />
              <span>{opt}</span>
            </label>
          ))}
          <label className={styles.option}>
            <input type="radio" name="frustration" readOnly />
            <span>Something else (describe below)</span>
          </label>
        </div>
        <div className={styles.field}>
          <textarea rows={2} placeholder="Optional: add more detail..." readOnly />
        </div>
        <p className={styles.anonNote}>Your identity is never attached to this response.</p>
        <button className={`${styles.btn} ${styles.btnPrimary}`}>Send Anonymously</button>
      </div>
    </div>
  );
}
