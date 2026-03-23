import styles from './ZeroRiskBias.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h3 className={styles.heading}>Complete Your Order</h3>
        <div className={styles.orderSummary}>
          <div className={styles.orderRow}>
            <span>SoundWave Pro Headphones</span>
            <span>$79.00</span>
          </div>
          <div className={styles.orderRow}>
            <span>Shipping</span>
            <span>$4.99</span>
          </div>
          <div className={styles.orderDivider} />
          <div className={styles.orderTotal}>
            <span>Total</span>
            <span>$83.99</span>
          </div>
        </div>
        <div className={styles.policy}>
          Returns accepted within 30 days. See return policy for details.
        </div>
        <button className={`${styles.btn} ${styles.btnPrimary}`}>Place Order</button>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h3 className={styles.heading}>Complete Your Order</h3>
        <div className={styles.orderSummary}>
          <div className={styles.orderRow}>
            <span>SoundWave Pro Headphones</span>
            <span>$79.00</span>
          </div>
          <div className={styles.orderRow}>
            <span>Shipping</span>
            <span>$4.99</span>
          </div>
          <div className={styles.orderDivider} />
          <div className={styles.orderTotal}>
            <span>Total</span>
            <span>$83.99</span>
          </div>
        </div>
        <div className={styles.badges}>
          <div className={styles.badge}>
            <span className={styles.badgeIcon}>↩️</span>
            <div>
              <div className={styles.badgeTitle}>30-Day Returns</div>
              <div className={styles.badgeDesc}>No questions asked</div>
            </div>
          </div>
          <div className={styles.badge}>
            <span className={styles.badgeIcon}>🚚</span>
            <div>
              <div className={styles.badgeTitle}>Free Returns</div>
              <div className={styles.badgeDesc}>We cover shipping</div>
            </div>
          </div>
          <div className={styles.badge}>
            <span className={styles.badgeIcon}>🔒</span>
            <div>
              <div className={styles.badgeTitle}>SSL Secured</div>
              <div className={styles.badgeDesc}>256-bit encryption</div>
            </div>
          </div>
          <div className={styles.badge}>
            <span className={styles.badgeIcon}>✅</span>
            <div>
              <div className={styles.badgeTitle}>100% Risk-Free</div>
              <div className={styles.badgeDesc}>Full refund guaranteed</div>
            </div>
          </div>
        </div>
        <button className={`${styles.btn} ${styles.btnPrimary}`}>Place Order — Risk Free</button>
      </div>
    </div>
  );
}
