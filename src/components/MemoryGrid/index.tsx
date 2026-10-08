import React from 'react';
import styles from './styles.module.css';

export interface MemoryGridProps {
  rows?: number;
  cols?: number;
}

export default function MemoryGrid({
  rows = 7,
  cols = 12,
}: MemoryGridProps): React.JSX.Element {
  const cellSize = 60;
  const width = cols * cellSize;
  const height = rows * cellSize;

  return (
    <div className={styles.container}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className={styles.svgGrid}
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Visualisasi Kotak Sel Memori"
      >
        {/* Garis-garis Vertikal */}
        {Array.from({ length: cols - 1 }).map((_, i) => {
          const x = (i + 1) * cellSize;
          return (
            <line
              key={`v-${i}`}
              x1={x}
              y1={0}
              x2={x}
              y2={height}
              className={styles.gridLine}
              strokeWidth="2"
            />
          );
        })}

        {/* Garis-garis Horizontal */}
        {Array.from({ length: rows - 1 }).map((_, i) => {
          const y = (i + 1) * cellSize;
          return (
            <line
              key={`h-${i}`}
              x1={0}
              y1={y}
              x2={width}
              y2={y}
              className={styles.gridLine}
              strokeWidth="2"
            />
          );
        })}

        {/* Bingkai Luar Kotak */}
        <rect
          x="1"
          y="1"
          width={width - 2}
          height={height - 2}
          fill="none"
          className={styles.gridLine}
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}

export { default as LinearMemory } from '../LinearMemory';
export { default as MemoryVariable } from '../MemoryVariable';
export { default as PointerMemory } from '../PointerMemory';
export { default as ArrayMemory } from '../ArrayMemory';
export { default as ArrayInMemory } from '../ArrayInMemory';
export { default as PointerToArray } from '../PointerToArray';
