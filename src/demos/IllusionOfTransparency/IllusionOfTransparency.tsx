'use client';
import { useState } from 'react';
import styles from './IllusionOfTransparency.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>API Configuration</h3>
      <div className={styles.form}>
        <div className={styles.field}>
          <label>Webhook URL</label>
          <input type="text" placeholder="https://" readOnly />
        </div>
        <div className={styles.field}>
          <label>Auth Token</label>
          <input type="password" placeholder="••••••••••••" readOnly />
        </div>
        <div className={styles.field}>
          <label>Retry Policy</label>
          <select disabled><option>exponential</option></select>
        </div>
        <div className={styles.field}>
          <label>Timeout (ms)</label>
          <input type="number" placeholder="5000" readOnly />
        </div>
        <div className={styles.field}>
          <label>Event Filter</label>
          <input type="text" placeholder="push,pull_request" readOnly />
        </div>
        <button className={`${styles.btn} ${styles.btnPrimary}`}>Save Configuration</button>
      </div>
    </div>
  );
}

function HelpIcon({ tip }: { tip: string }) {
  const [open, setOpen] = useState(false);
  return (
    <span className={styles.helpWrap}>
      <button
        className={styles.helpIcon}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        type="button"
      >?</button>
      {open && <span className={styles.tooltip}>{tip}</span>}
    </span>
  );
}

export function After() {
  return (
    <div className={styles.container}>
      <h3 className={styles.title}>API Configuration</h3>
      <div className={styles.form}>
        <div className={styles.field}>
          <label>
            Webhook URL
            <HelpIcon tip="Where should we send event notifications? Paste your server's HTTPS endpoint here." />
          </label>
          <input type="text" placeholder="https://yourapp.com/hooks/events" readOnly />
        </div>
        <div className={styles.field}>
          <label>
            Auth Token
            <HelpIcon tip="A secret key we include in every request so your server can verify it's really us. Keep this private." />
          </label>
          <input type="password" placeholder="••••••••••••" readOnly />
        </div>
        <div className={styles.field}>
          <label>
            Retry Policy
            <HelpIcon tip="If delivery fails, how long to wait before trying again. Exponential means each retry waits twice as long." />
          </label>
          <select disabled><option>exponential — wait longer after each failure</option></select>
        </div>
        <div className={styles.field}>
          <label>
            Timeout (ms)
            <HelpIcon tip="How long to wait for your server to respond before marking the delivery as failed. 5000 = 5 seconds." />
          </label>
          <input type="number" placeholder="5000" readOnly />
        </div>
        <div className={styles.field}>
          <label>
            Event Filter
            <HelpIcon tip="Only send notifications for these event types. Comma-separated. Leave blank to receive all events." />
          </label>
          <input type="text" placeholder="push, pull_request" readOnly />
        </div>
        <a className={styles.guideLink} href="#">Not sure? See the setup guide &rarr;</a>
        <button className={`${styles.btn} ${styles.btnPrimary}`}>Save Configuration</button>
      </div>
    </div>
  );
}
