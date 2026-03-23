import styles from './AutomationBias.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.sectionLabel}>Code Review — auth.ts</div>
      <div className={styles.comment}>
        <div className={styles.commentHeader}>
          <div className={styles.authorDot} />
          <span className={styles.author}>AI Assistant</span>
          <span className={styles.line}>line 42</span>
        </div>
        <p className={styles.commentBody}>Suggestion: Refactor this function to reduce nesting depth.</p>
      </div>
      <div className={styles.comment}>
        <div className={styles.commentHeader}>
          <div className={styles.authorDot} />
          <span className={styles.author}>Marcus R.</span>
          <span className={styles.line}>line 42</span>
        </div>
        <p className={styles.commentBody}>This function is hard to follow — consider early returns.</p>
      </div>
      <div className={styles.comment}>
        <div className={styles.commentHeader}>
          <div className={styles.authorDot} />
          <span className={styles.author}>Priya K.</span>
          <span className={styles.line}>line 55</span>
        </div>
        <p className={styles.commentBody}>Missing null check before accessing user.profile.</p>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.sectionLabel}>Code Review — auth.ts</div>
      <div className={`${styles.comment} ${styles.aiComment}`}>
        <div className={styles.aiHeader}>
          <div className={styles.shield}>&#9646;</div>
          <span className={styles.aiLabel}>AI Verified</span>
          <span className={styles.confidence}>98.7% confidence</span>
          <span className={styles.checkmark}>&#10003;</span>
        </div>
        <p className={styles.commentBody}>Suggestion: Refactor this function to reduce nesting depth.</p>
        <div className={styles.aiFooter}>Analyzed 1,204 similar patterns · Auto-apply available</div>
      </div>
      <div className={styles.comment}>
        <div className={styles.commentHeader}>
          <div className={styles.authorDot} />
          <span className={styles.author}>Marcus R.</span>
          <span className={styles.line}>line 42</span>
        </div>
        <p className={styles.commentBody}>This function is hard to follow — consider early returns.</p>
      </div>
      <div className={styles.comment}>
        <div className={styles.commentHeader}>
          <div className={styles.authorDot} />
          <span className={styles.author}>Priya K.</span>
          <span className={styles.line}>line 55</span>
        </div>
        <p className={styles.commentBody}>Missing null check before accessing user.profile.</p>
      </div>
    </div>
  );
}
