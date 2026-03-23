import styles from './HaloEffect.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.listing}>
        <div className={styles.iconPlain}>
          <div className={styles.iconLetter}>F</div>
        </div>
        <div className={styles.appMeta}>
          <div className={styles.appName}>FocusDesk</div>
          <div className={styles.appDev}>DevStudio Inc.</div>
          <div className={styles.ratingRow}>
            <span className={styles.stars}>★★★★☆</span>
            <span className={styles.ratingNum}>4.2</span>
          </div>
        </div>
      </div>
      <div className={styles.screenshots}>
        <div className={styles.screenshotPlain} />
        <div className={styles.screenshotPlain} />
        <div className={styles.screenshotPlain} />
      </div>
      <div className={styles.featureList}>
        <div className={styles.featureItem}>Focus timer</div>
        <div className={styles.featureItem}>Task management</div>
        <div className={styles.featureItem}>Analytics</div>
      </div>
      <button className={styles.btn}>Get App</button>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.editorBadge}>Editors Choice</div>
      <div className={styles.listing}>
        <div className={styles.iconGradient}>
          <div className={styles.iconLetter}>F</div>
        </div>
        <div className={styles.appMeta}>
          <div className={styles.appName}>FocusDesk</div>
          <div className={styles.appDev}>DevStudio Inc.</div>
          <div className={styles.ratingRow}>
            <span className={styles.stars}>★★★★★</span>
            <span className={styles.ratingNum}>4.9</span>
            <span className={styles.ratingCount}>(28,541)</span>
          </div>
        </div>
      </div>
      <div className={styles.videoPreview}>
        <div className={styles.playBtn}>&#9654;</div>
        <div className={styles.videoLabel}>Watch Preview</div>
      </div>
      <div className={styles.screenshots}>
        <div className={styles.screenshotPolished} />
        <div className={styles.screenshotPolished} />
        <div className={styles.screenshotPolished} />
      </div>
      <div className={styles.awardBanner}>Apple Design Award Winner</div>
      <button className={`${styles.btn} ${styles.btnPrimary}`}>Get App — Free</button>
    </div>
  );
}
