import React from 'react';
import styles from './styles.module.css';

export interface ArrayMemoryProps {
  /** Nama array, contoh: "a" */
  name?: string;
  /** Jumlah elemen / kotak, contoh: 6 untuk a[0]..a[5] */
  size?: number;
  /** Isi tiap kotak. Jika kosong, kotak dibiarkan kosong seperti 3.png */
  values?: Array<string | number>;
  /** Jika true, label tengah diganti ". . ." seperti 3.png */
  collapsed?: boolean;
  /** Indeks yang diberi highlight, contoh: [0] */
  highlight?: number[];
}

export default function ArrayMemory({
  name = 'a',
  size = 6,
  values = [],
  collapsed = true,
  highlight = [],
}: ArrayMemoryProps): React.JSX.Element {
  const cellW = 84;
  const cellH = 60;
  // Lebar area nama dinamis agar "nilai:" tidak terpotong (bug clipping),
  // tapi "a:" tetap ramping. Perkiraan ~12px per karakter + padding.
  const nameW = Math.max(50, name.length * 12 + 24);
  const indexH = 28;
  const width = nameW + size * cellW;
  const height = cellH + indexH;

  const showDots = collapsed && size >= 5;

  const labelFor = (i: number): string | null => {
    if (!showDots) return `${name}[${i}]`;
    if (i <= 1) return `${name}[${i}]`;
    if (i === size - 1) return `${name}[${i}]`;
    return null;
  };

  const dotsX = showDots ? nameW + 2 * cellW + ((size - 3) * cellW) / 2 : 0;

  return (
    <div className={styles.container}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className={styles.svg}
        xmlns="http://www.w3.org/2000/svg"
        aria-label={`Visualisasi array ${name} dengan ${size} elemen berurutan`}
      >
        {/* Nama array di kiri, seperti "a:" pada 3.png */}
        <text
          x={nameW - 10}
          y={cellH / 2 + 6}
          textAnchor="end"
          className={styles.arrayName}
        >
          {name}:
        </text>

        {/* Kotak-kotak elemen */}
        {Array.from({ length: size }).map((_, i) => {
          const x = nameW + i * cellW;
          const isHi = highlight.includes(i);
          const v = values[i] ?? '';
          return (
            <g key={i}>
              <rect
                x={x}
                y={0}
                width={cellW}
                height={cellH}
                className={isHi ? styles.cellHi : styles.cell}
              />
              {v !== '' && (
                <text
                  x={x + cellW / 2}
                  y={cellH / 2 + 6}
                  textAnchor="middle"
                  className={styles.cellValue}
                >
                  {v}
                </text>
              )}
            </g>
          );
        })}

        {/* Label indeks di bawah kotak */}
        {Array.from({ length: size }).map((_, i) => {
          const label = labelFor(i);
          if (label === null) return null;
          const x = nameW + i * cellW + cellW / 2;
          return (
            <text
              key={`idx-${i}`}
              x={x}
              y={cellH + 20}
              textAnchor="middle"
              className={
                highlight.includes(i) ? styles.indexHi : styles.index
              }
            >
              {label}
            </text>
          );
        })}

        {/* Titik-titik tengah seperti ". . ." pada 3.png */}
        {showDots && (
          <text
            x={dotsX}
            y={cellH + 20}
            textAnchor="middle"
            className={styles.dots}
          >
            .&nbsp;&nbsp;&nbsp;.&nbsp;&nbsp;&nbsp;.
          </text>
        )}
      </svg>
    </div>
  );
}
