import styles from './SubjectiveValidation.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Create Account</h3>
      <div className={styles.form}>
        <label className={styles.label}>Name</label>
        <input className={styles.input} type="text" placeholder="Your name" />
        <label className={styles.label}>Email</label>
        <input className={styles.input} type="email" placeholder="you@example.com" />
        <label className={styles.label}>Password</label>
        <input className={styles.input} type="password" placeholder="Create a password" />
        <button className={styles.btn}>Create Account</button>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Create Account</h3>
      <div className={styles.form}>
        <label className={styles.label}>Name</label>
        <input className={styles.input} type="text" placeholder="Your name" />
        <label className={styles.label}>Email</label>
        <input className={styles.input} type="email" placeholder="you@example.com" />
        <label className={styles.label}>Password</label>
        <input className={styles.input} type="password" placeholder="Create a password" />
        <label className={styles.checkboxRow}>
          <input className={styles.checkbox} type="checkbox" defaultChecked />
          <span className={styles.checkboxLabel}>I want to help protect the environment</span>
        </label>
        <button className={styles.btn}>Create Account</button>
      </div>
      <div className={styles.confirmation}>
        <div className={styles.confirmIcon}>&#x1F30D;</div>
        <div className={styles.confirmText}>
          <strong>Welcome, fellow Earth Guardian!</strong>
          <span>Your commitment makes a difference.</span>
        </div>
      </div>
    </div>
  );
}
