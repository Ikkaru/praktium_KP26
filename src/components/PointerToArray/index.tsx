import React from 'react';
import styles from './styles.module.css';

export interface PointerToArrayProps {
  /** Nama array, contoh: "nilai" */
  name?: string;
  /** Jumlah elemen / kotak, contoh: 6 untuk nilai[0]..nilai[5] */
  size?: number;
  /** Isi tiap kotak. Jika kosong, kotak dibiarkan kosong seperti 4.png */
  values?: Array<string | number>;
  /** Jika true, label tengah diganti ". . ." seperti 4.png */
  collapsed?: boolean;
  /** Label pointer, contoh: "p" */
  pointerLabel?: string;
  /** Teks di dalam kotak pointer, kosongkan agar kosong seperti 4.png */
  address?: string;
  /** Indeks elemen yang diberi highlight */
  highlight?: number[];
}

export default function PointerToArray({
  name = 'nilai',
  size = 6,
  values = [],
  collapsed = true,
  pointerLabel = 'p',
  address = '',
  highlight = [],
}: PointerToArrayProps): React.JSX.Element {
  const cellW = 84;
  const cellH = 60;
  const nameW = Math.max(56, name.length * 12 + 24);
  const indexH = 28;
  const ptrW = 100;
  const ptrH = 60;
  const ptrLabelH = 26;
  const gap = 90; // ruang untuk panah

  const width = nameW + size * cellW;
  const ptrY = ptrLabelH;
  const arrayY = ptrY + ptrH + gap;
  const height = arrayY + cellH + indexH;

  const firstCellCenterX = nameW + cellW / 2;
  const ptrCenterX = nameW + cellW * 0.35;
  const ptrX = ptrCenterX - ptrW / 2;
  const ptrBoxBottomY = ptrY + ptrH;

  // Panah lurus dari bawah kotak pointer ke elemen pertama array
  const tipX = firstCellCenterX;
  const tipY = arrayY;
  const dirX = tipX - ptrCenterX;
  const dirY = tipY - ptrBoxBottomY;
  const dirLen = Math.sqrt(dirX * dirX + dirY * dirY);
  const uX = dirX / dirLen;
  const uY = dirY / dirLen;
  const perpX = -uY;
  const perpY = uX;
  const arrowLen = 14;
  const arrowHalfW = 6;
  const baseX = tipX - uX * arrowLen;
  const baseY = tipY - uY * arrowLen;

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
        aria-label={`Visualisasi pointer ${pointerLabel} yang menunjuk ke elemen pertama array ${name}`}
      >
        {/* Label pointer di atas kotaknya */}
        <text
          x={ptrCenterX}
          y={ptrY - 8}
          textAnchor="middle"
          className={styles.ptrLabel}
        >
          {pointerLabel}
        </text>

        {/* Kotak pointer */}
        <rect
          x={ptrX}
          y={ptrY}
          width={ptrW}
          height={ptrH}
          className={styles.cell}
        />
        {address !== '' && (
          <text
            x={ptrCenterX}
            y={ptrY + ptrH / 2 + 5}
            textAnchor="middle"
            className={styles.addrText}
          >
            {address}
          </text>
        )}

        {/* Panah dari pointer ke elemen pertama array */}
        <line
          x1={ptrCenterX}
          y1={ptrBoxBottomY}
          x2={baseX}
          y2={baseY}
          className={styles.arrow}
        />
        <polygon
          points={`${tipX},${tipY} ${baseX + perpX * arrowHalfW},${baseY + perpY * arrowHalfW} ${baseX - perpX * arrowHalfW},${baseY - perpY * arrowHalfW}`}
          className={styles.arrowHead}
        />

        {/* Nama array di kiri */}
        <text
          x={nameW - 10}
          y={arrayY + cellH / 2 + 6}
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
                y={arrayY}
                width={cellW}
                height={cellH}
                className={isHi ? styles.cellHi : styles.cell}
              />
              {v !== '' && (
                <text
                  x={x + cellW / 2}
                  y={arrayY + cellH / 2 + 6}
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
              y={arrayY + cellH + 20}
              textAnchor="middle"
              className={highlight.includes(i) ? styles.indexHi : styles.index}
            >
              {label}
            </text>
          );
        })}

        {/* Titik-titik tengah seperti ". . ." pada 4.png */}
        {showDots && (
          <text
            x={dotsX}
            y={arrayY + cellH + 20}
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
