import styles from './BackfireEffect.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.chatHeader}>Support Chat</div>
      <div className={styles.messages}>
        <div className={`${styles.bubble} ${styles.user}`}>
          I was charged twice for my subscription this month!
        </div>
        <div className={`${styles.bubble} ${styles.agent}`}>
          Our records show you were charged correctly. Here is the invoice
          proving the charge is valid. The Terms of Service section 4.2 states
          that charges are non-refundable.
        </div>
        <div className={styles.attachmentRow}>
          <span className={styles.attachment}>&#128196; Invoice_March.pdf</span>
          <span className={styles.attachment}>&#128196; ToS_section4.2.pdf</span>
        </div>
        <div className={`${styles.bubble} ${styles.agent}`}>
          Is there anything else I can help you with?
        </div>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.chatHeader}>Support Chat</div>
      <div className={styles.messages}>
        <div className={`${styles.bubble} ${styles.user}`}>
          I was charged twice for my subscription this month!
        </div>
        <div className={`${styles.bubble} ${styles.agent}`}>
          I understand this charge was unexpected — that would concern me too.
          Let me walk through your account activity with you so we can figure
          out exactly what happened together.
        </div>
        <div className={styles.activityCard}>
          <div className={styles.activityRow}>
            <span>Mar 1 — Renewal</span><span className={styles.amount}>$29.00</span>
          </div>
          <div className={styles.activityRow}>
            <span>Mar 1 — Plan upgrade</span><span className={styles.amount}>$10.00</span>
          </div>
        </div>
        <div className={`${styles.bubble} ${styles.agent}`}>
          Does that match what you saw? If anything looks off, we'll fix it right away.
        </div>
      </div>
    </div>
  );
}
