import React from 'react';
import styles from './styles.module.css';

export interface MemoryVariableCell {
  /** Nilai yang disimpan di dalam sel, contoh: "26" */
  value: string;
  /** Nama variabel, contoh: "N" */
  label: string;
  /** Indeks baris (0 = baris paling atas) */
  row: number;
  /** Indeks kolom (0 = kolom paling kiri) */
  col: number;
  /** Berapa banyak sel yang digabung, default 1 */
  span?: number;
}

export interface MemoryVariableProps {
  rows?: number;
  cols?: number;
  cells?: MemoryVariableCell[];
}

export default function MemoryVariable({
  rows = 8,
  cols = 12,
  cells = [{ value: '26', label: 'N', row: 4, col: 2, span: 4 }],
}: MemoryVariableProps): React.JSX.Element {
  const cellSize = 60;
  const width = cols * cellSize;
  const height = rows * cellSize;

  const regions = cells.map((cell, idx) => {
    const span = cell.span ?? 1;
    return {
      ...cell,
      span,
      key: `${cell.label}-${idx}`,
      x: cell.col * cellSize,
      y: cell.row * cellSize,
      w: span * cellSize,
    };
  });

  return (
    <div className={styles.container}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className={styles.svgGrid}
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Visualisasi nilai variabel yang tersimpan di lokasi acak pada sel memori"
      >
        {/* Garis-garis vertikal, dipotong pada baris yang memuat nilai variabel */}
        {Array.from({ length: cols + 1 }).map((_, i) => {
          const x = i * cellSize;
          const blockers = regions.filter((r) => x > r.x && x < r.x + r.w);

          if (blockers.length === 0) {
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
          }

          // Potong garis di dalam rentang baris tiap sel terisi, sisakan potongan di atas & bawah
          const cuts = blockers
            .map((b) => [b.y, b.y + cellSize] as const)
            .sort((a, b) => a[0] - b[0]);

          const segments: Array<[number, number]> = [];
          let cursor = 0;
          for (const [top, bottom] of cuts) {
            if (top > cursor) segments.push([cursor, top]);
            cursor = Math.max(cursor, bottom);
          }
          if (cursor < height) segments.push([cursor, height]);

          return segments.map(([y1, y2], seg) => (
            <line
              key={`v-${i}-${seg}`}
              x1={x}
              y1={y1}
              x2={x}
              y2={y2}
              className={styles.gridLine}
              strokeWidth="2"
            />
          ));
        })}

        {/* Garis-garis horizontal */}
        {Array.from({ length: rows + 1 }).map((_, i) => {
          const y = i * cellSize;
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

        {/* Nilai dan nama variabel di dalam sel yang dipilih */}
        {regions.map((r) => (
          <g key={r.key}>
            <text
              x={r.x + r.w / 2}
              y={r.y + cellSize * 0.56}
              textAnchor="middle"
              className={styles.value}
            >
              {r.value}
            </text>
            <text
              x={r.x + r.w / 2}
              y={r.y + cellSize * 0.85}
              textAnchor="middle"
              className={styles.label}
            >
              {r.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
