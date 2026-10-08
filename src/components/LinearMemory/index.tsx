import React from 'react';
import styles from './styles.module.css';

export interface LinearMemoryProps {
  cols?: number;
}

export default function LinearMemory({
  cols = 10,
}: LinearMemoryProps): React.JSX.Element {
  const cellSize = 85;
  const width = cols * cellSize; // 850
  const boxHeight = cellSize;     // 85
  const boxY = 42;
  const totalHeight = boxY + boxHeight + 8; // 135

  const addresses = [
    '0x00000000',
    '0x00000001',
    '0x00000002',
    '0x00000003',
    '0x00000004',
  ];

  return (
    <div className={styles.container}>
      <svg
        viewBox={`0 0 ${width} ${totalHeight}`}
        className={styles.svg}
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Visualisasi Memori Linear dengan Alamat Heksadesimal"
      >
        {/* Label Alamat di atas kotak 0 sampai 4 */}
        {addresses.map((addr, idx) => (
          <text
            key={addr}
            x={idx * cellSize + 2}
            y={30}
            className={styles.text}
          >
            {addr}
          </text>
        ))}

        {/* Tanda titik-titik (ellipsis) di bagian tengah */}
        <text
          x={cellSize * 6}
          y={24}
          textAnchor="middle"
          className={styles.dots}
        >
          · · · · · ·
        </text>

        {/* Label Alamat terakhir 0xffffffff di atas kotak paling kanan */}
        <text
          x={width - 2}
          y={30}
          textAnchor="end"
          className={styles.text}
        >
          0xffffffff
        </text>

        {/* Garis-garis Pemisah Vertikal Antar Kotak */}
        {Array.from({ length: cols - 1 }).map((_, i) => {
          const x = (i + 1) * cellSize;
          return (
            <line
              key={`v-${i}`}
              x1={x}
              y1={boxY}
              x2={x}
              y2={boxY + boxHeight}
              className={styles.line}
              strokeWidth="2.5"
            />
          );
        })}

        {/* Bingkai Luar Kotak Sel Linear */}
        <rect
          x="1"
          y={boxY}
          width={width - 2}
          height={boxHeight}
          fill="none"
          className={styles.line}
          strokeWidth="2.5"
        />
      </svg>
    </div>
  );
}
