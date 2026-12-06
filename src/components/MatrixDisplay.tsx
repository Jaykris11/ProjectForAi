import React from 'react';
import { formatNumber, type Matrix } from '../algorithms/matrixOperations';

interface MatrixDisplayProps {
  matrix: Matrix;
  pivotRow?: number;
  pivotCol?: number;
  targetRow?: number;
  highlightRows?: number[];
  compact?: boolean;
  dark?: boolean;
}

export const MatrixDisplay: React.FC<MatrixDisplayProps> = ({
  matrix,
  pivotRow,
  pivotCol,
  targetRow,
  highlightRows = [],
  compact = false,
  dark = false,
}) => {
  if (!matrix.length) return null;
  const totalCols = matrix[0].length;
  const coeffCols = totalCols - 1;

  return (
    <div className="inline-block max-w-full overflow-x-auto align-middle">
      <div
        className={`relative inline-flex items-stretch px-3 py-2 font-mono ${
          compact ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'
        }`}
      >
        {/* Left bracket */}
        <div
          className={`w-2 rounded-l-md border-y-2 border-l-2 ${
            dark ? 'border-[#A7F3D0]/70' : 'border-[#166534]/75'
          }`}
          aria-hidden="true"
        />

        {/* Matrix grid */}
        <div className="px-2 py-0.5">
          <table className="border-collapse">
            <tbody>
              {matrix.map((row, rIdx) => {
                const isPivotRow = pivotRow === rIdx;
                const isTargetRow = targetRow === rIdx;
                const isHighlighted = highlightRows.includes(rIdx);

                let rowBg = '';
                if (!dark) {
                  if (isPivotRow) rowBg = 'bg-[#A7F3D0]/30';
                  else if (isTargetRow) rowBg = 'bg-[#10B981]/10';
                  else if (isHighlighted) rowBg = 'bg-[#A7F3D0]/20';
                }

                return (
                  <tr key={rIdx} className={`rounded ${rowBg}`}>
                    {row.map((val, cIdx) => {
                      const isAugmentedCol = cIdx === coeffCols;
                      const isPivotCell = pivotRow === rIdx && pivotCol === cIdx;

                      return (
                        <td
                          key={cIdx}
                          className={`min-w-[3rem] px-2 py-1 text-right tabular-nums ${
                            compact ? 'min-w-[2.4rem] px-1.5 py-0.5' : ''
                          } ${
                            isAugmentedCol
                              ? dark
                                ? 'border-l border-[#A7F3D0]/40 pl-3 font-semibold text-[#A7F3D0]'
                                : 'border-l-2 border-dashed border-[#166534]/35 pl-3 font-semibold text-[#166534]'
                              : dark
                                ? 'text-white/95'
                                : 'text-[#17231C]'
                          }`}
                        >
                          <span
                            className={
                              isPivotCell
                                ? 'inline-block rounded bg-[#166534] px-1.5 py-0.5 font-semibold text-white'
                                : ''
                            }
                          >
                            {formatNumber(val)}
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Right bracket */}
        <div
          className={`w-2 rounded-r-md border-y-2 border-r-2 ${
            dark ? 'border-[#A7F3D0]/70' : 'border-[#166534]/75'
          }`}
          aria-hidden="true"
        />
      </div>
    </div>
  );
};
