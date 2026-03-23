import styles from './GenerationEffect.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.badge}>Vocabulary Review</div>
      <div className={styles.card}>
        <div className={styles.cardLang}>German &rarr; English</div>
        <div className={styles.cardWord}>Hund = Dog</div>
        <div className={styles.cardExample}>
          Der <strong>Hund</strong> bellt laut.
        </div>
      </div>
      <div className={styles.cardActions}>
        <button className={styles.btnWrong}>&#10007; Wrong</button>
        <button className={styles.btnRight}>&#10003; Got it</button>
      </div>
      <p className={styles.hint}>Answer shown — just tap to continue</p>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.badge}>Vocabulary Review</div>
      <div className={styles.card}>
        <div className={styles.cardLang}>German &rarr; English</div>
        <div className={styles.cardWord}>H___</div>
        <div className={styles.cardExample}>
          Der <strong>___</strong> bellt laut. (The ___ barks loudly.)
        </div>
      </div>
      <div className={styles.inputRow}>
        <input
          className={styles.answerInput}
          type="text"
          placeholder="Type the English word..."
          readOnly
        />
        <button className={styles.btnCheck}>Check</button>
      </div>
      <p className={styles.hint}>Recall strengthens memory — passive reading doesn&apos;t</p>
    </div>
  );
}
