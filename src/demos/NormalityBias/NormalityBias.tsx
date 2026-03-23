import styles from './NormalityBias.module.scss';

const positions = [
  { ticker: 'AAPL', shares: 10, price: '$182.30', change: '+0.4%', down: false },
  { ticker: 'MSFT', shares: 5, price: '$415.20', change: '+1.1%', down: false },
  { ticker: 'NVDA', shares: 8, price: '$74.60', change: '-15.2%', down: true },
  { ticker: 'AMZN', shares: 3, price: '$198.50', change: '-0.8%', down: false },
];

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>My Portfolio</div>
      <div className={styles.table}>
        {positions.map((p) => (
          <div key={p.ticker} className={styles.row}>
            <div className={styles.ticker}>{p.ticker}</div>
            <div className={styles.shares}>{p.shares} shares</div>
            <div className={styles.price}>{p.price}</div>
            <div className={p.down ? styles.changeDown : styles.changeUp}>
              {p.change}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.warningBanner}>
        <span className={styles.warnIcon}>&#9888;</span>
        <div>
          <div className={styles.warnTitle}>Unusual Activity: NVDA -15.2%</div>
          <div className={styles.warnSub}>Largest single-day drop in 18 months</div>
        </div>
      </div>
      <div className={styles.stopLossBox}>
        <div className={styles.slLabel}>Set a stop-loss to limit your losses:</div>
        <div className={styles.slOptions}>
          <button className={styles.slBtn}>-10% limit</button>
          <button className={`${styles.slBtn} ${styles.slBtnActive}`}>-15% limit</button>
          <button className={styles.slBtn}>-20% limit</button>
        </div>
        <button className={styles.autoBtn}>
          <span>&#9654;</span> Enable Auto-Protect
        </button>
      </div>
      <div className={styles.table}>
        {positions.map((p) => (
          <div key={p.ticker} className={`${styles.row} ${p.down ? styles.rowAlert : ''}`}>
            <div className={styles.ticker}>{p.ticker}</div>
            <div className={styles.shares}>{p.shares} shares</div>
            <div className={styles.price}>{p.price}</div>
            <div className={p.down ? styles.changeDown : styles.changeUp}>
              {p.change}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
