import styles from './InformationBias.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <h3 className={styles.productName}>ProDesk Chair X9</h3>
      <div className={styles.priceRow}>
        <span className={styles.price}>$349</span>
        <span className={styles.rating}>★ 4.7 (1,204)</span>
      </div>
      <div className={styles.keySpecs}>
        <div className={styles.spec}><span>Weight limit</span><strong>300 lb</strong></div>
        <div className={styles.spec}><span>Warranty</span><strong>5 years</strong></div>
        <div className={styles.spec}><span>Seat height</span><strong>16–21 in</strong></div>
        <div className={styles.spec}><span>Lumbar</span><strong>Adjustable</strong></div>
        <div className={styles.spec}><span>Armrests</span><strong>4D</strong></div>
        <div className={styles.spec}><span>Material</span><strong>Mesh</strong></div>
      </div>
      <button className={`${styles.btn} ${styles.btnPrimary}`}>Buy Now</button>
    </div>
  );
}

const allSpecs = [
  ['Product ID','CHR-X9-BLK'],['Weight Limit','300 lb'],['Seat Height','16–21 in'],
  ['Seat Width','19.5 in'],['Seat Depth','17–19 in'],['Back Height','24 in'],
  ['Lumbar Support','4-way adjustable'],['Headrest','Removable'],['Armrests','4D'],
  ['Tilt Lock','Yes'],['Tilt Tension','Adjustable knob'],['Base Material','Aluminum'],
  ['Caster Type','Dual-wheel rollerblade'],['Floor Type','Hard &amp; carpet'],
  ['Warranty','5 years'],['Weight','42 lb'],['Assembly','30 min'],
  ['Color Options','Black, Grey, White'],['Certifications','BIFMA, GREENGUARD'],
  ['Country of Origin','Vietnam'],['Material','Breathable mesh'],['Frame','Steel'],
  ['Package Dims','28×24×14 in'],['Box Weight','51 lb'],['SKU','PD-X9-001'],
  ['MSRP','$399'],['Sale Price','$349'],['Shipping','Free 2-day'],
  ['Returns','30 days'],['Rating','4.7 / 5'],['Reviews','1,204'],
  ['In Stock','Yes'],['Ships From','CA Warehouse'],['Handle Material','Plastic'],
  ['Seat Foam','High-density'],['Recommended Use','Office, Gaming'],
  ['Max Hours/Day','12'],['UPC','849392001234'],['Sold by','ProDesk Official'],
  ['Listing date','2023-08-01'],
];

export function After() {
  return (
    <div className={styles.container}>
      <h3 className={styles.productName}>ProDesk Chair X9</h3>
      <div className={styles.priceRow}>
        <span className={styles.price}>$349</span>
        <span className={styles.rating}>★ 4.7 (1,204)</span>
      </div>
      <div className={styles.specTable}>
        {allSpecs.map(([k, v]) => (
          <div key={k} className={styles.specRow}>
            <span dangerouslySetInnerHTML={{ __html: k }} />
            <strong dangerouslySetInnerHTML={{ __html: v }} />
          </div>
        ))}
      </div>
      <div className={styles.compareBar}>
        <a className={styles.compareLink} href="#">Compare 12 similar products</a>
      </div>
      <button className={`${styles.btn} ${styles.btnBuried}`}>Buy Now</button>
    </div>
  );
}
