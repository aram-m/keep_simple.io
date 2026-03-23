'use client';
import { useState } from 'react';
import styles from './ProcessingDifficulty.module.scss';

export function Before() {
  return (
    <div className={styles.container}>
      <div className={styles.modal}>
        <div className={styles.icon}>!</div>
        <h3 className={styles.heading}>Are you sure?</h3>
        <p className={styles.body}>This action cannot be undone.</p>
        <div className={styles.actions}>
          <button className={styles.btn}>Cancel</button>
          <button className={`${styles.btn} ${styles.btnDanger}`}>Yes, Delete</button>
        </div>
      </div>
    </div>
  );
}

export function After() {
  const [typed, setTyped] = useState('');
  const confirmed = typed === 'DELETE';

  return (
    <div className={styles.container}>
      <div className={styles.modal}>
        <div className={styles.iconDanger}>&#9888;</div>
        <h3 className={styles.heading}>Delete this project?</h3>
        <div className={styles.impactBox}>
          <div className={styles.impactRow}>
            <span className={styles.impactNum}>847</span>
            <span className={styles.impactLabel}>files will be permanently deleted</span>
          </div>
          <div className={styles.impactRow}>
            <span className={styles.impactNum}>23</span>
            <span className={styles.impactLabel}>collaborators will lose access</span>
          </div>
          <div className={styles.impactRow}>
            <span className={styles.impactNum}>18 mo</span>
            <span className={styles.impactLabel}>of version history will be erased</span>
          </div>
        </div>
        <p className={styles.confirmLabel}>
          Type <strong>DELETE</strong> to confirm:
        </p>
        <input
          className={styles.confirmInput}
          type="text"
          value={typed}
          onChange={e => setTyped(e.target.value)}
          placeholder="DELETE"
        />
        <div className={styles.actions}>
          <button className={styles.btn} onClick={() => setTyped('')}>Cancel</button>
          <button
            className={`${styles.btn} ${styles.btnDanger}`}
            disabled={!confirmed}
          >
            Delete Project
          </button>
        </div>
      </div>
    </div>
  );
}
