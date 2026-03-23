import styles from './HumorEffect.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.errorCode}>404</div>
      <h2 className={styles.title}>Page Not Found</h2>
      <p className={styles.body}>
        The page you requested could not be found on this server.
        Please check the URL or return to the homepage.
      </p>
      <a className={styles.linkBtn} href="#">Return to homepage</a>
    </div>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <div className={styles.illustration}>
        <div className={styles.character}>&#128123;</div>
        <div className={styles.trail}>&#183;&#183;&#183;</div>
      </div>
      <h2 className={styles.title}>This page wandered off to find itself.</h2>
      <p className={styles.body}>
        While it's on its journey, here are some articles that stayed put.
      </p>
      <div className={styles.suggestions}>
        <a className={styles.suggestion} href="#">&#128214; Getting started guide</a>
        <a className={styles.suggestion} href="#">&#128269; Browse all topics</a>
        <a className={styles.suggestion} href="#">&#128172; Ask the community</a>
      </div>
      <a className={styles.linkBtnSoft} href="#">Take me home</a>
    </div>
  );
}
