'use client';

import { useState, useMemo } from 'react';
import styles from './BiasGrid.module.scss';
import { BiasCard } from '@/components/BiasCard/BiasCard';
import { Button } from '@/components/ui/Button/Button';
import type { BiasEntry, BiasCategory } from '@/data/biases';

const CATEGORIES: (BiasCategory | 'All')[] = ['All', 'Decision', 'Perception', 'Memory', 'Social'];

interface BiasGridProps {
  biases: BiasEntry[];
  onSelectBias: (bias: BiasEntry) => void;
}

export function BiasGrid({ biases, onSelectBias }: BiasGridProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<BiasCategory | 'All'>('All');

  const filtered = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return biases.filter((b) => {
      const matchesSearch = !query || b.name.toLowerCase().includes(query) || b.description.toLowerCase().includes(query);
      const matchesFilter = activeFilter === 'All' || b.category === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }, [biases, searchQuery, activeFilter]);

  const clearFilters = () => {
    setSearchQuery('');
    setActiveFilter('All');
  };

  return (
    <div className={styles.container}>
      <div className={styles.controls}>
        <input
          type="text"
          className={styles.search}
          placeholder="Search Biases..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <div className={styles.filters}>
          {CATEGORIES.map((cat) => (
            <Button key={cat} variant={activeFilter === cat ? 'primary' : 'ghost'} onClick={() => setActiveFilter(cat)}>
              {cat}
            </Button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className={styles.empty}>
          <p>No biases match your search</p>
          <Button variant="ghost" onClick={clearFilters}>Clear filters</Button>
        </div>
      ) : (
        <div className={styles.grid}>
          {filtered.map((bias) => (
            <BiasCard key={bias.id} bias={bias} onClick={() => onSelectBias(bias)} />
          ))}
        </div>
      )}
    </div>
  );
}
