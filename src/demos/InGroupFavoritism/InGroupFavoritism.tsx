import styles from './InGroupFavoritism.module.scss';

const posts = [
  { user: 'Alex R.', role: 'Designer', time: '3h ago', text: 'Just shipped our new icon set!', inGroup: true },
  { user: 'Sam T.', role: 'Developer', time: '1h ago', text: 'Deployed a new API update today.', inGroup: false },
  { user: 'Jordan M.', role: 'Designer', time: '5h ago', text: 'Working on a new layout system.', inGroup: true },
  { user: 'Casey B.', role: 'Marketing', time: '2h ago', text: 'Campaign metrics are looking good!', inGroup: false },
];

export function Before() {
  return (
    <div className={styles.container}>
      <h3 className={styles.feedTitle}>Recent Posts</h3>
      {posts.map((p) => (
        <div key={p.user} className={styles.post}>
          <div className={styles.avatar}>{p.user[0]}</div>
          <div className={styles.postBody}>
            <div className={styles.postMeta}>
              <span className={styles.userName}>{p.user}</span>
              <span className={styles.time}>{p.time}</span>
            </div>
            <p className={styles.postText}>{p.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function After() {
  const sorted = [...posts].sort((a, b) => (b.inGroup ? 1 : 0) - (a.inGroup ? 1 : 0));
  return (
    <div className={styles.container}>
      <h3 className={styles.feedTitle}>Recent Posts</h3>
      {sorted.map((p, i) => (
        <div key={p.user} className={`${styles.post} ${p.inGroup ? styles.postHighlighted : ''}`}>
          <div className={`${styles.avatar} ${p.inGroup ? styles.avatarInGroup : ''}`}>{p.user[0]}</div>
          <div className={styles.postBody}>
            <div className={styles.postMeta}>
              <span className={styles.userName}>{p.user}</span>
              {p.inGroup && <span className={styles.badge}>Fellow Designer</span>}
              <span className={styles.time}>{p.time}</span>
            </div>
            {i === 0 && <div className={styles.communityLabel}>From your community</div>}
            <p className={styles.postText}>{p.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
