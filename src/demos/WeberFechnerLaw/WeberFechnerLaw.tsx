import styles from './WeberFechnerLaw.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Today&apos;s Deals</h3>
      <div className={styles.items}>
        <div className={styles.item}>
          <div className={styles.itemName}>Phone Case</div>
          <div className={styles.itemCategory}>Accessories</div>
          <div className={styles.priceRow}>
            <span className={styles.oldPrice}>$30</span>
            <span className={styles.newPrice}>$25</span>
          </div>
          <div className={styles.discount}>$5 OFF</div>
          <button className={styles.btn}>Add to Cart</button>
        </div>
        <div className={styles.divider} />
        <div className={styles.item}>
          <div className={styles.itemName}>Ergonomic Chair</div>
          <div className={styles.itemCategory}>Furniture</div>
          <div className={styles.priceRow}>
            <span className={styles.oldPrice}>$505</span>
            <span className={styles.newPrice}>$500</span>
          </div>
          <div className={styles.discount}>$5 OFF</div>
          <button className={styles.btn}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Today&apos;s Deals</h3>
      <div className={styles.items}>
        <div className={styles.item}>
          <div className={styles.itemName}>Phone Case</div>
          <div className={styles.itemCategory}>Accessories</div>
          <div className={styles.priceRow}>
            <span className={styles.oldPrice}>$30</span>
            <span className={styles.newPrice}>$25</span>
          </div>
          <div className={`${styles.discount} ${styles.discountBig}`}>20% OFF</div>
          <button className={`${styles.btn} ${styles.btnHot}`}>Add to Cart</button>
        </div>
        <div className={styles.divider} />
        <div className={styles.item}>
          <div className={styles.itemName}>Ergonomic Chair</div>
          <div className={styles.itemCategory}>Furniture</div>
          <div className={styles.priceRow}>
            <span className={styles.oldPrice}>$505</span>
            <span className={styles.newPrice}>$500</span>
          </div>
          <div className={`${styles.discount} ${styles.discountSmall}`}>1% off</div>
          <button className={styles.btn}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}
