import styles from './ListLengthEffect.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Choose Your Plan</h3>
      <div className={styles.plans}>
        {[
          { name: 'Free', price: '$0', features: ['1 user', '3 projects', '500MB storage', 'Email support', 'Basic reports'] },
          { name: 'Starter', price: '$9', features: ['3 users', '10 projects', '5 GB storage', 'Email support', 'Basic reports', 'API access', 'Integrations', 'CSV export'] },
          { name: 'Pro', price: '$29', features: ['10 users', 'Unlimited projects', '50 GB storage', 'Priority support', 'Advanced reports', 'API access', 'All integrations', 'CSV export', 'Custom branding', 'SSO', 'Audit log', 'SLA guarantee'] },
        ].map((p) => (
          <div key={p.name} className={styles.plan}>
            <div className={styles.planName}>{p.name}</div>
            <div className={styles.price}>{p.price}<span>/mo</span></div>
            <ul className={styles.features}>
              {p.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <button className={styles.btn}>Select</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Choose Your Plan</h3>
      <div className={styles.plans}>
        {[
          { name: 'Free', price: '$0', features: ['1 user', '3 projects', 'Email support'], primary: false },
          { name: 'Pro', price: '$29', features: ['10 users', 'Unlimited projects', 'Priority support'], primary: true },
          { name: 'Enterprise', price: 'Custom', features: ['Unlimited users', 'Dedicated support', 'Custom SLA'], primary: false },
        ].map((p) => (
          <div key={p.name} className={`${styles.plan} ${p.primary ? styles.planFeatured : ''}`}>
            {p.primary && <div className={styles.badge}>Most Popular</div>}
            <div className={styles.planName}>{p.name}</div>
            <div className={styles.price}>{p.price}{p.price !== 'Custom' && <span>/mo</span>}</div>
            <ul className={styles.features}>
              {p.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <button className={`${styles.btn} ${p.primary ? styles.btnPrimary : ''}`}>Select</button>
          </div>
        ))}
      </div>
      <div className={styles.compareLink}>Compare all features →</div>
    </div>
  );
}
