import styles from './SystemJustification.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.blogCard}>
        <div className={styles.category}>Company Blog</div>
        <h3 className={styles.title}>Why the Tech Industry Must Take a Stand</h3>
        <p className={styles.excerpt}>
          The current system is broken. We believe companies have a moral obligation to use their
          platforms to challenge the status quo and demand structural change. Silence is complicity.
          Here's what we're doing — and what we think you should do too.
        </p>
        <div className={styles.cta}>
          <button className={styles.btn}>Read More</button>
          <span className={styles.social}>Join the movement →</span>
        </div>
        <div className={styles.tags}>
          <span className={styles.tag}>Politics</span>
          <span className={styles.tag}>Opinion</span>
          <span className={styles.tag}>Social Justice</span>
        </div>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.blogCard}>
        <div className={styles.category}>Product Update</div>
        <h3 className={styles.title}>What We Shipped in Q1 — and What's Next</h3>
        <p className={styles.excerpt}>
          This quarter we focused entirely on performance, reliability, and the top 10 features
          you voted for. Here's a transparent look at our progress, the numbers behind it, and
          our roadmap through Q3.
        </p>
        <div className={styles.cta}>
          <button className={`${styles.btn} ${styles.btnPrimary}`}>Read More</button>
          <span className={styles.social}>View roadmap →</span>
        </div>
        <div className={styles.tags}>
          <span className={styles.tag}>Product</span>
          <span className={styles.tag}>Roadmap</span>
          <span className={styles.tag}>Updates</span>
        </div>
      </div>
    </div>
  );
}
