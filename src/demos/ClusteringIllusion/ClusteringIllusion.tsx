import styles from './ClusteringIllusion.module.scss';

export function Before() {
  const notifications = [
    { time: '9:00 AM', day: 'Mon', msg: 'Time for your daily check-in!' },
    { time: '9:00 AM', day: 'Tue', msg: 'Time for your daily check-in!' },
    { time: '9:00 AM', day: 'Wed', msg: 'Time for your daily check-in!' },
    { time: '9:00 AM', day: 'Thu', msg: 'Time for your daily check-in!' },
    { time: '9:00 AM', day: 'Fri', msg: 'Time for your daily check-in!' },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className={styles.appIcon}>🧘</span>
        <div>
          <div className={styles.appName}>MindfulMe</div>
          <div className={styles.schedule}>Daily at 9:00 AM</div>
        </div>
      </div>
      <div className={styles.list}>
        {notifications.map((n, i) => (
          <div key={i} className={styles.item}>
            <div className={styles.dayBadge}>{n.day}</div>
            <div className={styles.content}>
              <div className={styles.msg}>{n.msg}</div>
              <div className={styles.time}>{n.time}</div>
            </div>
          </div>
        ))}
      </div>
      <div className={styles.note}>Fixed schedule — easy to tune out</div>
    </div>
  );
}

export function After() {
  const notifications = [
    { gap: 'Now', msg: 'This is a good moment to pause for a few mindful breaths.' },
    { gap: '+41 hrs', msg: 'Quick check-in: how are you feeling right now?' },
    { gap: '+53 hrs', msg: 'A quiet moment found you. How\'s your energy today?' },
    { gap: '+38 hrs', msg: 'Something brought you here. Take 60 seconds for yourself.' },
    { gap: '+49 hrs', msg: 'Your mind has been working hard. Ready for a reset?' },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className={styles.appIcon}>🧘</span>
        <div>
          <div className={styles.appName}>MindfulMe</div>
          <div className={styles.schedule}>Sent when the moment feels right</div>
        </div>
      </div>
      <div className={styles.list}>
        {notifications.map((n, i) => (
          <div key={i} className={`${styles.item} ${styles.itemRandom}`}>
            <div className={`${styles.dayBadge} ${styles.gapBadge}`}>{n.gap}</div>
            <div className={styles.content}>
              <div className={styles.msg}>{n.msg}</div>
            </div>
          </div>
        ))}
      </div>
      <div className={`${styles.note} ${styles.noteGood}`}>
        Random intervals — feels personally timed
      </div>
    </div>
  );
}
