import styles from './PictureSuperiority.module.scss';

const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
    label: 'Kanban Boards',
    desc: 'Visual workflow management',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 3" />
      </svg>
    ),
    label: 'Time Tracking',
    desc: 'Log hours automatically',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    label: 'Team Collaboration',
    desc: 'Real-time co-editing',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    label: 'Analytics',
    desc: 'Track progress & velocity',
  },
];

export function Before() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Everything Your Team Needs</h3>
      <ul className={styles.textList}>
        <li>Kanban boards for visual workflow management so your team stays organized across projects</li>
        <li>Automatic time tracking that logs hours without interrupting your flow</li>
        <li>Real-time team collaboration with live co-editing and comments</li>
        <li>Powerful analytics dashboards to track progress and team velocity</li>
      </ul>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Everything Your Team Needs</h3>
      <div className={styles.iconGrid}>
        {features.map((f) => (
          <div key={f.label} className={styles.featureCard}>
            <div className={styles.featureIcon}>{f.icon}</div>
            <div className={styles.featureLabel}>{f.label}</div>
            <div className={styles.featureDesc}>{f.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
