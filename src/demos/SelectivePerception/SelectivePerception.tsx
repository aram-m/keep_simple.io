import styles from './SelectivePerception.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Document Editor</h3>
      <div className={styles.toolbar}>
        <button className={styles.tool} title="Insert Table">⊞</button>
        <button className={styles.tool} title="Font Color">A</button>
        <div className={styles.divider} />
        <button className={styles.tool} title="Align Left">≡</button>
        <button className={styles.tool} title="Align Center">≡</button>
        <div className={styles.divider} />
        <button className={styles.toolMore}>More ▾</button>
      </div>
      <div className={styles.editorBody}>
        <p className={styles.placeholder}>Start typing your document...</p>
        <p className={styles.hint}>Bold / Italic / Underline → click "More"</p>
      </div>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Document Editor</h3>
      <div className={styles.toolbar}>
        <button className={`${styles.tool} ${styles.toolBold}`} title="Bold"><strong>B</strong></button>
        <button className={`${styles.tool} ${styles.toolItalic}`} title="Italic"><em>I</em></button>
        <button className={`${styles.tool} ${styles.toolUnderline}`} title="Underline"><u>U</u></button>
        <div className={styles.divider} />
        <button className={styles.tool} title="Align Left">≡</button>
        <button className={styles.tool} title="Align Center">≡</button>
        <div className={styles.divider} />
        <button className={styles.tool} title="Bullet list">• ≡</button>
        <div className={styles.divider} />
        <button className={styles.toolMore}>Advanced ▾</button>
      </div>
      <div className={styles.editorBody}>
        <p className={styles.placeholder}>Start typing your document...</p>
        <p className={styles.hint}>Standard layout — Bold, Italic, Underline always visible</p>
      </div>
    </div>
  );
}
