import styles from './EmpathyGap.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.chatHeader}>
        <div className={styles.botDot} />
        Support Bot
      </div>
      <div className={styles.messages}>
        <div className={`${styles.bubble} ${styles.user}`}>
          This is ridiculous! My payment failed AGAIN and now I can't access my account. I have a deadline in 20 minutes!
        </div>
        <div className={`${styles.bubble} ${styles.bot}`}>
          Please calm down and describe the issue clearly so we can assist you.
          Make sure to include your account ID and the error code shown.
        </div>
        <div className={styles.formPrompt}>
          <input className={styles.input} placeholder="Account ID" readOnly />
          <input className={styles.input} placeholder="Error code" readOnly />
        </div>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.chatHeader}>
        <div className={styles.botDot} />
        Support Bot
      </div>
      <div className={styles.messages}>
        <div className={`${styles.bubble} ${styles.user}`}>
          This is ridiculous! My payment failed AGAIN and now I can't access my account. I have a deadline in 20 minutes!
        </div>
        <div className={`${styles.bubble} ${styles.bot}`}>
          We understand how stressful this is, especially with a deadline coming up.
          Let's fix this together right now.
        </div>
        <div className={styles.quickActions}>
          <div className={styles.actionLabel}>What's happening?</div>
          <button className={styles.actionBtn}>Payment declined</button>
          <button className={styles.actionBtn}>Can't log in</button>
          <button className={styles.actionBtn}>Something else</button>
        </div>
      </div>
    </div>
  );
}
