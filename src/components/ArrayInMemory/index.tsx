import React from 'react';
import styles from './styles.module.css';

export interface ArrayInMemoryProps {
  /** Nama array, contoh: "nilai" */
  name?: string;
  /** Nilai tiap elemen, contoh: ['70', '85', '90', '75', '88'] */
  values?: Array<string | number>;
  /** Jumlah elemen jika values kosong */
  size?: number;
  /** Ukuran tiap elemen dalam Byte, int = 4 */
  bytesPerElement?: number;
  /** Alamat awal memori, contoh: 0x1000 */
  baseAddress?: number;
  /** Indeks elemen yang diberi highlight, contoh: [0] */
  highlight?: number[];
}

function toHex(n: number): string {
  return '0x' + n.toString(16).toUpperCase().padStart(4, '0');
}

export default function ArrayInMemory({
  name = 'nilai',
  values = ['70', '85', '90', '75', '88'],
  size = 0,
  bytesPerElement = 4,
  baseAddress = 0x1000,
  highlight = [],
}: ArrayInMemoryProps): React.JSX.Element {
  const byteW = 42;
  const byteH = 54;
  const nameW = Math.max(56, name.length * 12 + 24);
  const topH = 30;
  const addrH = 26;
  const n = Math.max(values.length, size);
  const width = nameW + n * bytesPerElement * byteW;
  const height = topH + byteH + addrH;

  return (
    <div className={styles.container}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className={styles.svg}
        xmlns="http://www.w3.org/2000/svg"
        aria-label={`Visualisasi array ${name} di memori: ${n} elemen x ${bytesPerElement} Byte berurutan`}
      >
        {/* Nama array di kiri */}
        <text
          x={nameW - 10}
          y={topH + byteH / 2 + 6}
          textAnchor="end"
          className={styles.arrayName}
        >
          {name}:
        </text>

        {Array.from({ length: n }).map((_, i) => {
          const gx = nameW + i * bytesPerElement * byteW;
          const gw = bytesPerElement * byteW;
          const cx = gx + gw / 2;
          const isHi = highlight.includes(i);
          const v = values[i] ?? '';
          return (
            <g key={i}>
              {/* Label indeks di atas grup */}
              <text
                x={cx}
                y={topH - 10}
                textAnchor="middle"
                className={isHi ? styles.indexHi : styles.index}
              >
                {name}[{i}]
              </text>

              {/* Kotak luar satu elemen */}
              <rect
                x={gx}
                y={topH}
                width={gw}
                height={byteH}
                className={isHi ? styles.groupHi : styles.group}
              />

              {/* Sekat tiap Byte di dalam elemen */}
              {Array.from({ length: bytesPerElement - 1 }).map((_, j) => {
                const x = gx + (j + 1) * byteW;
                return (
                  <line
                    key={j}
                    x1={x}
                    y1={topH}
                    x2={x}
                    y2={topH + byteH}
                    className={styles.divider}
                  />
                );
              })}

              {/* Nilai elemen di tengah grup */}
              {v !== '' && (
                <text
                  x={cx}
                  y={topH + byteH / 2 + 7}
                  textAnchor="middle"
                  className={styles.cellValue}
                >
                  {v}
                </text>
              )}

              {/* Alamat awal tiap elemen di bawah grup */}
              <text
                x={cx}
                y={topH + byteH + 19}
                textAnchor="middle"
                className={styles.addr}
              >
                {toHex(baseAddress + i * bytesPerElement)}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
