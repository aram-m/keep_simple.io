import styles from './IllusoryTruthEffect.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <h2 className={styles.headline}>Manage your projects with ease</h2>
        <p className={styles.sub}>Collaborate, track, and ship faster with your team.</p>
        <button className={styles.cta}>Start for free</button>
      </div>
      <div className={styles.testimonial}>
        <p className={styles.quote}>"It keeps our team organized and on schedule."</p>
        <span className={styles.author}>— Dana K., Team Lead</span>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <div className={styles.badge}>#1 Project Management Tool</div>
        <h2 className={styles.headline}>The #1 project management tool for modern teams</h2>
        <p className={styles.sub}>Join 2M+ teams already using the #1 project management tool to ship faster.</p>
        <button className={styles.cta}>Try the #1 tool free</button>
      </div>
      <div className={styles.testimonial}>
        <p className={styles.quote}>"The #1 project management tool — nothing else comes close."</p>
        <span className={styles.author}>— Dana K., Team Lead</span>
      </div>
    </div>
  );
}
