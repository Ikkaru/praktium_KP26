import React from 'react';
import styles from './styles.module.css';

export interface PointerMemoryProps {
  /** Alamat yang disimpan pointer, contoh: "0x00000123" */
  address?: string;
  /** Label untuk pointer, contoh: "p" */
  pointerLabel?: string;
  /** Nilai yang ditunjuk, contoh: "26" */
  value?: string;
  /** Label untuk variabel yang ditunjuk, contoh: "N" */
  valueLabel?: string;
  /** Posisi kolom pointer (0 = paling kiri) */
  pointerCol?: number;
  /** Posisi kolom nilai (0 = paling kiri) */
  valueCol?: number;
  /** Jumlah total kolom */
  cols?: number;
}

export default function PointerMemory({
  address = '0x00000123',
  pointerLabel = 'p',
  value = '26',
  valueLabel = 'N',
  pointerCol = 1,
  valueCol = 6,
  cols = 8,
}: PointerMemoryProps): React.JSX.Element {
  const cellW = 100;
  const cellH = 60;
  const labelH = 24;
  const arrowH = 50;
  const width = cols * cellW;
  const height = arrowH + cellH + labelH;

  const ptrX = pointerCol * cellW + cellW / 2;
  const valX = valueCol * cellW + cellW / 2;
  const cellY = arrowH;

  // Kurva dari atas sel pointer ke atas sel nilai
  const midX = (ptrX + valX) / 2;
  const ctrlY = -10;
  const path = `M ${ptrX} ${cellY} Q ${midX} ${ctrlY} ${valX} ${cellY}`;

  // Hitung tangen kurva di titik akhir untuk orientasi arrowhead
  // Untuk quadratic bezier, tangen di t=1 adalah P1 - C
  const tanX = valX - midX;
  const tanY = cellY - ctrlY;
  const tanLen = Math.sqrt(tanX * tanX + tanY * tanY);
  const dirX = tanX / tanLen;
  const dirY = tanY / tanLen;
  // Vektor tegak lurus
  const perpX = -dirY;
  const perpY = dirX;

  // Arrowhead: segitiga dengan tip di titik akhir kurva
  const arrowLen = 12;
  const arrowHalfW = 5;
  const baseX = valX - dirX * arrowLen;
  const baseY = cellY - dirY * arrowLen;
  const p1x = baseX + perpX * arrowHalfW;
  const p1y = baseY + perpY * arrowHalfW;
  const p2x = baseX - perpX * arrowHalfW;
  const p2y = baseY - perpY * arrowHalfW;

  return (
    <div className={styles.container}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className={styles.svg}
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Visualisasi pointer yang menyimpan alamat dari sebuah variabel"
      >
        {/* Panah melengkung dari pointer ke variabel yang ditunjuk */}
        <path d={path} className={styles.arrow} fill="none" />
        <polygon
          points={`${valX},${cellY} ${p1x},${p1y} ${p2x},${p2y}`}
          className={styles.arrowHead}
        />

        {/* Sel-sel memori */}
        {Array.from({ length: cols }).map((_, i) => (
          <rect
            key={i}
            x={i * cellW}
            y={cellY}
            width={cellW}
            height={cellH}
            className={styles.cell}
          />
        ))}

        {/* Isi sel pointer */}
        <text
          x={ptrX}
          y={cellY + cellH / 2 + 5}
          textAnchor="middle"
          className={styles.cellText}
        >
          {address}
        </text>

        {/* Isi sel nilai */}
        <text
          x={valX}
          y={cellY + cellH / 2 + 8}
          textAnchor="middle"
          className={styles.valueText}
        >
          {value}
        </text>

        {/* Label di bawah sel */}
        <text
          x={ptrX}
          y={cellY + cellH + labelH - 4}
          textAnchor="middle"
          className={styles.label}
        >
          {pointerLabel}
        </text>
        <text
          x={valX}
          y={cellY + cellH + labelH - 4}
          textAnchor="middle"
          className={styles.label}
        >
          {valueLabel}
        </text>
      </svg>
    </div>
  );
}
