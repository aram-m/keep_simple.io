import styles from './SelfReferenceEffect.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <h2 className={styles.headline}>Project management for teams of all sizes</h2>
        <p className={styles.sub}>
          Whether you are a startup or an enterprise, our tools help you stay organized and deliver on time.
        </p>
        <button className={styles.cta}>Get Started</button>
      </div>
      <div className={styles.testimonial}>
        <p className={styles.quote}>"A great tool that works well for any team."</p>
        <span className={styles.author}>— A satisfied customer</span>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <div className={styles.badge}>Built for freelancers</div>
        <h2 className={styles.headline}>Built for freelancers who juggle 5+ clients</h2>
        <p className={styles.sub}>
          Stop losing track between clients. One workspace per client, automatic invoicing, and a weekly overview built around how you actually work.
        </p>
        <button className={styles.cta}>Start free — no credit card</button>
      </div>
      <div className={styles.testimonial}>
        <div className={styles.testimonialInner}>
          <div className={styles.testimonialAvatar}>J</div>
          <div>
            <p className={styles.quote}>"I manage 7 clients and this is the first tool that actually fits my workflow."</p>
            <span className={styles.author}>— Jamie S., Independent UX Consultant</span>
          </div>
        </div>
      </div>
    </div>
  );
}
