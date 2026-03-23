import styles from './MereExposureEffect.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.appCard}>
        <div className={styles.heroGeneric}>
          <div className={styles.heroPlaceholder}>
            <span className={styles.heroIcon}>💼</span>
          </div>
        </div>
        <div className={styles.cardBody}>
          <div className={styles.appTitle}>PayFlow</div>
          <div className={styles.appSub}>Invoice and get paid fast</div>
          <div className={styles.stars}>★★★★☆ <span>4.2 (1,204)</span></div>
          <div className={styles.testimonial}>
            "Works great for my business."
            <div className={styles.testimonialAuthor}>— James, New York</div>
          </div>
          <button className={styles.btn}>Download Free</button>
        </div>
      </div>
      <div className={styles.label}>Generic global design — no cultural resonance</div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.appCard}>
        <div className={styles.heroFrench}>
          <div className={styles.tricolor}>
            <span className={styles.triBlue} />
            <span className={styles.triWhite} />
            <span className={styles.triRed} />
          </div>
          <div className={styles.parisLine}>
            <span className={styles.parisIcon}>🗼</span>
            <span className={styles.parisText}>Paris · Lyon · Marseille</span>
          </div>
        </div>
        <div className={styles.cardBody}>
          <div className={styles.appTitle}>PayFlow</div>
          <div className={styles.appSub}>Facturez et soyez payé rapidement</div>
          <div className={styles.stars}>★★★★★ <span>4.8 (3,471)</span></div>
          <div className={`${styles.testimonial} ${styles.testimonialFr}`}>
            "Parfait pour les freelances français."
            <div className={styles.testimonialAuthor}>— Sophie M., Lyon</div>
          </div>
          <button className={`${styles.btn} ${styles.btnFr}`}>Télécharger gratuitement</button>
        </div>
      </div>
      <div className={`${styles.label} ${styles.labelGood}`}>
        Familiar cultural cues — subconscious trust without knowing why
      </div>
    </div>
  );
}
