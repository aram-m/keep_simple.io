'use client';

import { useEffect, useRef, useState, useCallback, type ComponentType } from 'react';
import styles from './BiasPopup.module.scss';
import { Badge } from '@/components/ui/Badge/Badge';
import { DemoErrorBoundary } from '@/components/DemoErrorBoundary/DemoErrorBoundary';
import type { BiasEntry } from '@/data/biases';
import { demoRegistry } from '@/data/biases';

interface BiasPopupProps {
  bias: BiasEntry;
  allBiases: BiasEntry[];
  onClose: () => void;
  onNavigate: (bias: BiasEntry) => void;
}

function DemoLoading() {
  return <div style={{ padding: 20, color: '#9e9e9e', textAlign: 'center' }}>Loading demo...</div>;
}

export function BiasPopup({ bias, allBiases, onClose, onNavigate }: BiasPopupProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const [DemoBefore, setDemoBefore] = useState<ComponentType | null>(null);
  const [DemoAfter, setDemoAfter] = useState<ComponentType | null>(null);

  const currentIndex = allBiases.findIndex((b) => b.id === bias.id);

  const goNext = useCallback(() => {
    const nextIndex = (currentIndex + 1) % allBiases.length;
    onNavigate(allBiases[nextIndex]);
  }, [currentIndex, allBiases, onNavigate]);

  const goPrev = useCallback(() => {
    const prevIndex = (currentIndex - 1 + allBiases.length) % allBiases.length;
    onNavigate(allBiases[prevIndex]);
  }, [currentIndex, allBiases, onNavigate]);

  // Load demo components
  useEffect(() => {
    setDemoBefore(null);
    setDemoAfter(null);
    const loader = demoRegistry[bias.slug];
    if (loader) {
      loader().then((mod) => {
        setDemoBefore(() => mod.Before);
        setDemoAfter(() => mod.After);
      });
    }
  }, [bias.slug]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose, goNext, goPrev]);

  // Focus trap
  useEffect(() => {
    const modal = modalRef.current;
    if (!modal) return;
    const focusable = modal.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const trap = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last?.focus(); }
      } else {
        if (document.activeElement === last) { e.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener('keydown', trap);
    first?.focus();
    return () => document.removeEventListener('keydown', trap);
  }, [bias.id]);

  // Update hash
  useEffect(() => {
    window.location.hash = bias.slug;
  }, [bias.slug]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className={styles.overlay} onClick={handleBackdropClick} role="dialog" aria-modal="true" aria-labelledby="bias-popup-title">
      <div className={styles.modal} ref={modalRef}>
        <div className={styles.header}>
          <div className={styles.titleRow}>
            <Badge number={bias.id} />
            <h2 id="bias-popup-title" className={styles.title}>{bias.name}</h2>
          </div>
          <button className={styles.close} onClick={onClose} aria-label="Close">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M15 5L5 15M5 5l10 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className={styles.body}>
          <p className={styles.scenario}><strong>Scenario:</strong> {bias.scenario}</p>

          <div className={styles.demos}>
            <div className={styles.demoPanel}>
              <h3 className={styles.panelLabel}>Without Bias</h3>
              <div className={styles.panelContent}>
                <DemoErrorBoundary key={`before-${bias.slug}`}>
                  {DemoBefore ? <DemoBefore /> : <DemoLoading />}
                </DemoErrorBoundary>
              </div>
              <p className={styles.panelDescription}>{bias.withoutBias}</p>
            </div>
            <div className={styles.demoPanel}>
              <h3 className={styles.panelLabel}>With Bias</h3>
              <div className={styles.panelContent}>
                <DemoErrorBoundary key={`after-${bias.slug}`}>
                  {DemoAfter ? <DemoAfter /> : <DemoLoading />}
                </DemoErrorBoundary>
              </div>
              <p className={styles.panelDescription}>{bias.withBias}</p>
            </div>
          </div>

          <div className={styles.explanation}>
            <h3 className={styles.explanationLabel}>Why It Works</h3>
            <p>{bias.whyItWorks}</p>
          </div>
        </div>

        <div className={styles.nav}>
          <button className={styles.navButton} onClick={goPrev} aria-label="Previous bias">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M12 4l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <span className={styles.navCount} aria-live="polite">
            {bias.name} — {currentIndex + 1} / {allBiases.length}
          </span>
          <button className={styles.navButton} onClick={goNext} aria-label="Next bias">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M8 4l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
