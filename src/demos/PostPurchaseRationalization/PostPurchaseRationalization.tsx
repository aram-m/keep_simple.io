import styles from './PostPurchaseRationalization.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.email}>
        <div className={styles.emailMeta}>
          <div className={styles.from}>orders@techstore.io</div>
          <div className={styles.subject}>Order #4821 Confirmed</div>
        </div>
        <div className={styles.emailBody}>
          <p className={styles.greeting}>Hi there,</p>
          <p>Your order has been placed successfully.</p>
          <div className={styles.orderRow}>
            <span>MechPro X Keyboard</span>
            <span className={styles.price}>$149.00</span>
          </div>
          <div className={styles.orderRow}>
            <span className={styles.muted}>Estimated delivery</span>
            <span className={styles.muted}>March 28</span>
          </div>
          <button className={styles.btn}>Track Your Order</button>
        </div>
      </div>
      <div className={styles.label}>Plain transactional — buyer doubt unaddressed</div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.email}>
        <div className={styles.emailMeta}>
          <div className={styles.from}>orders@techstore.io</div>
          <div className={styles.subject}>Great choice — Order #4821 Confirmed</div>
        </div>
        <div className={styles.emailBody}>
          <div className={styles.heroImg}>
            <span className={styles.heroEmoji}>⌨️</span>
          </div>
          <p className={`${styles.greeting} ${styles.greetingBold}`}>
            Great choice, Alex!
          </p>
          <div className={styles.socialProof}>
            Rated #1 by 12,000+ developers
          </div>
          <div className={styles.orderRow}>
            <span>MechPro X Keyboard</span>
            <span className={styles.price}>$149.00</span>
          </div>
          <div className={styles.exclusivity}>
            <span className={styles.badge}>Limited Edition</span>
            Serial: <strong>MP-2024-8841</strong>
          </div>
          <div className={styles.quoteBlock}>
            "Best keyboard I've used in 10 years of coding."
            <div className={styles.quoteAuthor}>— Maria, Senior Engineer</div>
          </div>
          <button className={`${styles.btn} ${styles.btnPrimary}`}>
            Setup Guide + Tips
          </button>
          <button className={styles.btn}>Track Your Order</button>
        </div>
      </div>
      <div className={`${styles.label} ${styles.labelGood}`}>
        Social proof + exclusivity — rationalizes the purchase instantly
      </div>
    </div>
  );
}
