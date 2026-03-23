import styles from './Prejudice.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.checkout}>
        <h3 className={styles.title}>Complete Purchase</h3>
        <div className={styles.orderSummary}>
          <div className={styles.row}>
            <span>Order #1304</span>
            <span>¥8,400</span>
          </div>
          <div className={styles.row}>
            <span>Shipping</span>
            <span>¥0</span>
          </div>
          <div className={`${styles.row} ${styles.total}`}>
            <span>Total</span>
            <span>¥8,400</span>
          </div>
        </div>
        <button className={styles.btnGlobal}>Complete Purchase</button>
        <p className={styles.note}>Standard global checkout experience</p>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={`${styles.checkout} ${styles.checkoutJP}`}>
        <h3 className={`${styles.title} ${styles.titleJP}`}>ご注文の確認</h3>
        <div className={styles.orderSummary}>
          <div className={styles.row}>
            <span>注文番号 #1305</span>
            <span>¥8,400</span>
          </div>
          <div className={styles.row}>
            <span>送料</span>
            <span>¥0 (無料)</span>
          </div>
          <div className={`${styles.row} ${styles.total}`}>
            <span>合計</span>
            <span>¥8,400</span>
          </div>
        </div>
        <button className={styles.btnJP}>ご購入を確定する</button>
        <p className={styles.noteJP}>
          ※ #4・#13 の注文番号はご縁を考慮してスキップしています
        </p>
        <div className={styles.trustBadge}>安全なSSL決済 🔒</div>
      </div>
    </div>
  );
}
