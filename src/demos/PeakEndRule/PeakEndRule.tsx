import styles from './PeakEndRule.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.checkIcon}>✓</div>
        <h3 className={styles.title}>Order Placed</h3>
        <p className={styles.body}>
          Thank you for your purchase. You will receive a confirmation email shortly.
        </p>
        <div className={styles.orderNum}>Order #48291</div>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.checkIconBig}>🎉</div>
        <h3 className={styles.title}>You're all set, Alex!</h3>
        <div className={styles.deliveryEta}>
          <span className={styles.etaLabel}>Estimated delivery</span>
          <span className={styles.etaDate}>Wednesday, March 26</span>
        </div>
        <div className={styles.note}>
          <span className={styles.noteIcon}>✍️</span>
          <span>Hand-packed by our team in Portland, OR. Hope you love it.</span>
        </div>
        <div className={styles.discountBox}>
          <span className={styles.discountLabel}>Your next order</span>
          <span className={styles.discountCode}>THANKYOU10</span>
          <span className={styles.discountValue}>10% off</span>
        </div>
        <div className={styles.badges}>
          <span className={styles.badge}>🔒 Secure</span>
          <span className={styles.badge}>↩ Free Returns</span>
          <span className={styles.badge}>⭐ 4.9 Stars</span>
        </div>
      </div>
    </div>
  );
}
