import styles from './FrequencyIllusion.module.scss';

const surfaces = ['Homepage', 'Help Center', 'In-App Banner', 'Email Footer'];

const beforeMessages: Record<string, string> = {
  Homepage: 'Simple invoicing for everyone',
  'Help Center': 'Manage your business better',
  'In-App Banner': 'Dashboard',
  'Email Footer': 'Your freelance finance tool',
};

const afterMessage = 'Fastest payouts for freelancers';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.heading}>Your brand across surfaces</div>
      {surfaces.map(s => (
        <div key={s} className={styles.surface}>
          <div className={styles.surfaceLabel}>{s}</div>
          <div className={styles.tagline}>{beforeMessages[s]}</div>
        </div>
      ))}
      <div className={styles.note}>
        Different messages — no recognition builds up
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.heading}>Your brand across surfaces</div>
      {surfaces.map(s => (
        <div key={s} className={`${styles.surface} ${styles.surfaceConsistent}`}>
          <div className={styles.surfaceLabel}>{s}</div>
          <div className={`${styles.tagline} ${styles.taglineHighlight}`}>
            {afterMessage}
          </div>
        </div>
      ))}
      <div className={`${styles.note} ${styles.noteGood}`}>
        Consistent tagline — repetition feels like universal truth
      </div>
    </div>
  );
}
