import styles from './MentalAccounting.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h3 className={styles.heading}>Your Subscription</h3>
        <div className={styles.invoiceRow}>
          <span className={styles.invoiceLabel}>Workspace Pro Plan</span>
          <span className={styles.invoiceAmount}>$29.00</span>
        </div>
        <div className={styles.invoiceDivider} />
        <div className={styles.totalRow}>
          <span>Total due today</span>
          <span className={styles.total}>$29.00/mo</span>
        </div>
        <button className={styles.btn}>Pay Now</button>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h3 className={styles.heading}>Your Subscription</h3>
        <p className={styles.subtext}>See exactly what you&apos;re getting:</p>
        <div className={styles.breakdown}>
          <div className={styles.breakdownRow}>
            <div className={styles.breakdownIcon}>🛠️</div>
            <div className={styles.breakdownInfo}>
              <div className={styles.breakdownTitle}>Productivity Tools</div>
              <div className={styles.breakdownDesc}>Tasks, automations &amp; integrations</div>
            </div>
            <div className={styles.breakdownPrice}>$12</div>
          </div>
          <div className={styles.breakdownRow}>
            <div className={styles.breakdownIcon}>☁️</div>
            <div className={styles.breakdownInfo}>
              <div className={styles.breakdownTitle}>Cloud Storage</div>
              <div className={styles.breakdownDesc}>50 GB secure file storage</div>
            </div>
            <div className={styles.breakdownPrice}>$8</div>
          </div>
          <div className={styles.breakdownRow}>
            <div className={styles.breakdownIcon}>💬</div>
            <div className={styles.breakdownInfo}>
              <div className={styles.breakdownTitle}>Priority Support</div>
              <div className={styles.breakdownDesc}>Live chat, 2h response SLA</div>
            </div>
            <div className={styles.breakdownPrice}>$5</div>
          </div>
          <div className={styles.breakdownRow}>
            <div className={styles.breakdownIcon}>📚</div>
            <div className={styles.breakdownInfo}>
              <div className={styles.breakdownTitle}>Learning Hub</div>
              <div className={styles.breakdownDesc}>Courses, templates &amp; guides</div>
            </div>
            <div className={styles.breakdownPrice}>$4</div>
          </div>
        </div>
        <div className={styles.invoiceDivider} />
        <div className={styles.totalRow}>
          <span>Total due today</span>
          <span className={styles.total}>$29.00/mo</span>
        </div>
        <button className={`${styles.btn} ${styles.btnPrimary}`}>Pay Now</button>
      </div>
    </div>
  );
}
