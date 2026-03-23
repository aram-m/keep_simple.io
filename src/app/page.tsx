'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { BiasGrid } from '@/components/BiasGrid/BiasGrid';
import { BiasPopup } from '@/components/BiasPopup/BiasPopup';
import { biases, type BiasEntry } from '@/data/biases';

export default function Home() {
  const [selectedBias, setSelectedBias] = useState<BiasEntry | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const handleSelectBias = useCallback((bias: BiasEntry) => {
    triggerRef.current = document.activeElement as HTMLElement;
    setSelectedBias(bias);
  }, []);

  const handleClose = useCallback(() => {
    setSelectedBias(null);
    window.location.hash = '';
    triggerRef.current?.focus();
  }, []);

  const handleNavigate = useCallback((bias: BiasEntry) => {
    setSelectedBias(bias);
  }, []);

  useEffect(() => {
    const openFromHash = () => {
      const hash = window.location.hash.slice(1);
      if (hash) {
        const found = biases.find((b) => b.slug === hash);
        if (found) setSelectedBias(found);
      }
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, []);

  useEffect(() => {
    if (selectedBias) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [selectedBias]);

  return (
    <main>
      <BiasGrid biases={biases} onSelectBias={handleSelectBias} />
      {selectedBias && (
        <BiasPopup
          bias={selectedBias}
          allBiases={biases}
          onClose={handleClose}
          onNavigate={handleNavigate}
        />
      )}
    </main>
  );
}
