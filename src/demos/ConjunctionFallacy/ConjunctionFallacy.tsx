import styles from './ConjunctionFallacy.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Meet the Team</h3>
      <div className={styles.team}>
        {[
          { initials: 'JK', name: 'John Kim', role: 'CTO' },
          { initials: 'MP', name: 'Maria Perez', role: 'Lead Engineer' },
          { initials: 'AW', name: 'Alex Wu', role: 'Designer' },
        ].map((m) => (
          <div key={m.name} className={styles.member}>
            <div className={styles.avatar}>{m.initials}</div>
            <div className={styles.name}>{m.name}</div>
            <div className={styles.role}>{m.role}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Meet the Team</h3>
      <div className={styles.team}>
        <div className={styles.memberCard}>
          <div className={styles.avatar}>JK</div>
          <div className={styles.info}>
            <div className={styles.name}>John Kim — CTO</div>
            <div className={styles.bio}>MIT CS graduate · ex-Google · 3× startup founder · published AI researcher</div>
          </div>
        </div>
        <div className={styles.memberCard}>
          <div className={styles.avatar}>MP</div>
          <div className={styles.info}>
            <div className={styles.name}>Maria Perez — Lead Engineer</div>
            <div className={styles.bio}>AWS certified · built systems handling 10M+ requests/day · ex-Stripe infra team</div>
          </div>
        </div>
        <div className={styles.memberCard}>
          <div className={styles.avatar}>AW</div>
          <div className={styles.info}>
            <div className={styles.name}>Alex Wu — Designer</div>
            <div className={styles.bio}>IDEO alumni · 4× Red Dot Award winner · expert in accessibility & design systems</div>
          </div>
        </div>
      </div>
    </div>
  );
}
