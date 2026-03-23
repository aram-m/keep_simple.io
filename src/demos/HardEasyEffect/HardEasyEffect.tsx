import styles from './HardEasyEffect.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>File Your Tax Return</h3>
      <div className={styles.form}>
        <div className={styles.row2}>
          <div className={styles.field}>
            <label>First Name</label>
            <input type="text" placeholder="John" readOnly />
          </div>
          <div className={styles.field}>
            <label>Last Name</label>
            <input type="text" placeholder="Smith" readOnly />
          </div>
        </div>
        <div className={styles.row2}>
          <div className={styles.field}>
            <label>SSN / TIN</label>
            <input type="text" placeholder="XXX-XX-XXXX" readOnly />
          </div>
          <div className={styles.field}>
            <label>Filing Status</label>
            <select disabled><option>Single</option></select>
          </div>
        </div>
        <div className={styles.field}>
          <label>Employer EIN</label>
          <input type="text" placeholder="XX-XXXXXXX" readOnly />
        </div>
        <div className={styles.row2}>
          <div className={styles.field}>
            <label>W-2 Wages (Box 1)</label>
            <input type="text" placeholder="$0.00" readOnly />
          </div>
          <div className={styles.field}>
            <label>Federal Tax Withheld</label>
            <input type="text" placeholder="$0.00" readOnly />
          </div>
        </div>
        <div className={styles.row2}>
          <div className={styles.field}>
            <label>State Tax Withheld</label>
            <input type="text" placeholder="$0.00" readOnly />
          </div>
          <div className={styles.field}>
            <label>State Wages</label>
            <input type="text" placeholder="$0.00" readOnly />
          </div>
        </div>
        <div className={styles.row2}>
          <div className={styles.field}>
            <label>Other Income</label>
            <input type="text" placeholder="$0.00" readOnly />
          </div>
          <div className={styles.field}>
            <label>Interest Income</label>
            <input type="text" placeholder="$0.00" readOnly />
          </div>
        </div>
        <div className={styles.row2}>
          <div className={styles.field}>
            <label>Deduction Type</label>
            <select disabled><option>Standard</option></select>
          </div>
          <div className={styles.field}>
            <label>Dependents</label>
            <input type="number" placeholder="0" readOnly />
          </div>
        </div>
        <div className={styles.row2}>
          <div className={styles.field}>
            <label>Credits Claimed</label>
            <input type="text" placeholder="$0.00" readOnly />
          </div>
          <div className={styles.field}>
            <label>Estimated Tax Paid</label>
            <input type="text" placeholder="$0.00" readOnly />
          </div>
        </div>
        <button className={`${styles.btn} ${styles.btnPrimary}`}>Submit Return</button>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>File Your Tax Return</h3>
      <div className={styles.progress}>
        <div className={`${styles.step} ${styles.done}`}>1 Personal</div>
        <div className={styles.stepLine} />
        <div className={`${styles.step} ${styles.active}`}>2 Income</div>
        <div className={styles.stepLine} />
        <div className={styles.step}>3 Deductions</div>
        <div className={styles.stepLine} />
        <div className={styles.step}>4 Review</div>
      </div>
      <div className={styles.stepCard}>
        <p className={styles.stepLabel}>Step 2 of 4 — Income Sources</p>
        <p className={styles.stepHint}>Enter your income from all employers this year.</p>
        <div className={styles.field}>
          <label>W-2 Wages (Box 1) <span className={styles.tip}>Found on your W-2 form</span></label>
          <input type="text" placeholder="$0.00" readOnly />
        </div>
        <div className={styles.field}>
          <label>Federal Tax Withheld <span className={styles.tip}>Found in Box 2 of W-2</span></label>
          <input type="text" placeholder="$0.00" readOnly />
        </div>
        <div className={styles.field}>
          <label>Other Income <span className={styles.tip}>Freelance, rental, etc.</span></label>
          <input type="text" placeholder="$0.00" readOnly />
        </div>
        <div className={styles.actions}>
          <button className={styles.btn}>Back</button>
          <button className={`${styles.btn} ${styles.btnPrimary}`}>Continue</button>
        </div>
      </div>
    </div>
  );
}
