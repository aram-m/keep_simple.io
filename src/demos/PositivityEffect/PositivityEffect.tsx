import styles from './PositivityEffect.module.scss';

const comments = [
  { user: 'Maya L.', text: 'This is a really clean approach to the problem!', time: '10m ago' },
  { user: 'Chris W.', text: 'Agreed — I tried something similar last quarter.', time: '25m ago' },
  { user: 'Priya N.', text: 'Love the simplicity here. Worth exploring further.', time: '1h ago' },
];

export function Before() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Comments</h3>
      {comments.map((c) => (
        <div key={c.user} className={styles.comment}>
          <div className={styles.avatar}>{c.user[0]}</div>
          <div className={styles.body}>
            <div className={styles.meta}>
              <span className={styles.userName}>{c.user}</span>
              <span className={styles.time}>{c.time}</span>
            </div>
            <p className={styles.text}>{c.text}</p>
            <button className={styles.replyBtn}>Reply</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Comments</h3>
      {comments.map((c) => (
        <div key={c.user} className={styles.comment}>
          <div className={styles.avatar}>{c.user[0]}</div>
          <div className={styles.body}>
            <div className={styles.meta}>
              <span className={styles.userName}>{c.user}</span>
              <span className={styles.time}>{c.time}</span>
            </div>
            <p className={styles.text}>{c.text}</p>
            <div className={styles.reactions}>
              <button className={styles.reactionBtn}>&#x1F44F; <span>Clap</span></button>
              <button className={styles.reactionBtn}>&#x2764;&#xFE0F; <span>Love</span></button>
              <button className={styles.reactionBtn}>&#x1F525; <span>Fire</span></button>
              <button className={styles.reactionBtn}>&#x1F680; <span>Rocket</span></button>
              <button className={styles.replyLink}>Reply</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
