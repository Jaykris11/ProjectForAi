import React from 'react';
import { getVariableNames } from '../algorithms/matrixOperations';

interface MatrixInputProps {
  size: number;
  coefficients: string[][];
  constants: string[];
  invalidCells: Set<string>;
  onCoefficientChange: (row: number, col: number, value: string) => void;
  onConstantChange: (row: number, value: string) => void;
}

export const MatrixInput: React.FC<MatrixInputProps> = ({
  size,
  coefficients,
  constants,
  invalidCells,
  onCoefficientChange,
  onConstantChange,
}) => {
  const variableNames = getVariableNames(size);

  return (
    <div className="space-y-3 overflow-x-auto pb-1">
      {Array.from({ length: size }, (_, rowIdx) => (
        <div
          key={rowIdx}
          className="flex min-w-max items-center gap-2 rounded-xl border border-[#E5EDE7] bg-[#F8FAF9] px-3 py-2.5"
        >
          <span className="mr-1 w-6 shrink-0 font-mono text-xs font-semibold text-[#166534]/70">
            E{rowIdx + 1}
          </span>

          {Array.from({ length: size }, (_, colIdx) => {
            const cellKey = `coeff-${rowIdx}-${colIdx}`;
            const isInvalid = invalidCells.has(cellKey);
            const varName = variableNames[colIdx];

            return (
              <React.Fragment key={colIdx}>
                <div className="flex items-center gap-1.5">
                  <input
                    type="number"
                    step="any"
                    inputMode="decimal"
                    value={coefficients[rowIdx]?.[colIdx] ?? ''}
                    onChange={(e) =>
                      onCoefficientChange(rowIdx, colIdx, e.target.value)
                    }
                    aria-label={`Equation ${rowIdx + 1}, coefficient for ${varName}`}
                    placeholder="0"
                    className={`h-10 w-16 rounded-lg border bg-white px-2 text-center font-mono text-sm font-medium text-[#17231C] shadow-2xs transition focus:outline-none focus:ring-2 sm:w-20 ${
                      isInvalid
                        ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                        : 'border-[#E5EDE7] focus:border-[#166534] focus:ring-[#A7F3D0]'
                    }`}
                  />
                  <span className="font-mono text-sm font-semibold text-[#17231C]/80">
                    {varName}
                  </span>
                </div>

                {colIdx < size - 1 && (
                  <span className="px-0.5 font-mono text-sm text-[#17231C]/45">
                    +
                  </span>
                )}
              </React.Fragment>
            );
          })}

          <span className="px-1 font-mono text-base font-semibold text-[#166534]">
            =
          </span>

          <input
            type="number"
            step="any"
            inputMode="decimal"
            value={constants[rowIdx] ?? ''}
            onChange={(e) => onConstantChange(rowIdx, e.target.value)}
            aria-label={`Equation ${rowIdx + 1}, constant term`}
            placeholder="0"
            className={`h-10 w-16 rounded-lg border bg-white px-2 text-center font-mono text-sm font-semibold text-[#166534] shadow-2xs transition focus:outline-none focus:ring-2 sm:w-20 ${
              invalidCells.has(`const-${rowIdx}`)
                ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                : 'border-[#166534]/25 focus:border-[#166534] focus:ring-[#A7F3D0]'
            }`}
          />
        </div>
      ))}
    </div>
  );
};
