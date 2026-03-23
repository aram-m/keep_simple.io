import styles from './ContrastEffect.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Featured Headphones</h3>
      <div className={styles.single}>
        <div className={styles.card}>
          <div className={styles.img}>🎧</div>
          <div className={styles.cardBody}>
            <div className={styles.productName}>SoundWave Pro</div>
            <div className={styles.productDesc}>Balanced audio, 24h battery, foldable design</div>
            <div className={styles.productPrice}>$79</div>
            <button className={styles.btn}>Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Choose Your Headphones</h3>
      <div className={styles.row}>
        <div className={`${styles.card} ${styles.budget}`}>
          <div className={styles.img}>🎧</div>
          <div className={styles.cardBody}>
            <div className={styles.productName}>BasiSound</div>
            <div className={styles.productDesc}>Standard audio, 8h battery</div>
            <div className={styles.productPrice}>$19</div>
            <button className={styles.btnSecondary}>Add to Cart</button>
          </div>
        </div>
        <div className={`${styles.card} ${styles.featured}`}>
          <div className={styles.featuredBadge}>Most Popular</div>
          <div className={styles.img}>🎧</div>
          <div className={styles.cardBody}>
            <div className={styles.productName}>SoundWave Pro</div>
            <div className={styles.productDesc}>Balanced audio, 24h battery, foldable</div>
            <div className={styles.productPrice}>$79</div>
            <button className={styles.btnPrimary}>Add to Cart</button>
          </div>
        </div>
        <div className={`${styles.card} ${styles.premium}`}>
          <div className={styles.img}>🎧</div>
          <div className={styles.cardBody}>
            <div className={styles.productName}>EliteAudio X</div>
            <div className={styles.productDesc}>Studio-grade, ANC, 40h battery</div>
            <div className={styles.productPrice}>$349</div>
            <button className={styles.btnSecondary}>Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  );
}
