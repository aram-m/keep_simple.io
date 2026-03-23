import styles from './IKEAEffect.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Start with a Template</h3>
      <p className={styles.sub}>Pick a template and we&apos;ll set it up for you.</p>
      <div className={styles.templateGrid}>
        <div className={`${styles.template} ${styles.templateActive}`}>
          <div className={styles.templateThumb}>&#127760;</div>
          <div className={styles.templateName}>Business</div>
        </div>
        <div className={styles.template}>
          <div className={styles.templateThumb}>&#127912;</div>
          <div className={styles.templateName}>Portfolio</div>
        </div>
        <div className={styles.template}>
          <div className={styles.templateThumb}>&#128722;</div>
          <div className={styles.templateName}>Store</div>
        </div>
      </div>
      <button className={styles.btnPrimary}>Use This Template</button>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.progressBar}>
        <div className={styles.step}>
          <div className={`${styles.stepDot} ${styles.done}`}>&#10003;</div>
          <div className={styles.stepLabel}>Colors</div>
        </div>
        <div className={styles.stepLine} />
        <div className={styles.step}>
          <div className={`${styles.stepDot} ${styles.done}`}>&#10003;</div>
          <div className={styles.stepLabel}>Sections</div>
        </div>
        <div className={styles.stepLine} />
        <div className={styles.step}>
          <div className={`${styles.stepDot} ${styles.active}`}>3</div>
          <div className={styles.stepLabel}>Name Site</div>
        </div>
      </div>
      <div className={styles.siteNameWrap}>
        <label className={styles.label}>Your site name</label>
        <input className={styles.input} type="text" defaultValue="Maria's Studio" readOnly />
      </div>
      <div className={styles.previewCard}>
        <div className={styles.previewDot} /><div className={styles.previewDot} /><div className={styles.previewDot} />
        <div className={styles.previewBar} />
        <div className={styles.previewHero}>Maria&apos;s Studio</div>
      </div>
      <p className={styles.tagline}>&#127942; Your custom creation</p>
      <button className={styles.btnPrimary}>Publish My Site</button>
    </div>
  );
}
