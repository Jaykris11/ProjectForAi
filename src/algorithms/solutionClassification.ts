import {
  type ClassificationResult,
  EPSILON,
  type Matrix,
} from './matrixOperations';

/**
 * Analyzes a Row Echelon Form (REF) augmented matrix [A | b] to classify
 * the linear system as having a UNIQUE solution, INFINITE solutions, or NO_SOLUTION.
 */
export function classifySolution(
  refMatrix: Matrix,
  numVariables: number,
  eps = EPSILON
): ClassificationResult {
  const numEquations = refMatrix.length;
  const pivotColumns: number[] = [];
  let rankA = 0;
  let rankAugmented = 0;
  let inconsistentRowIndex: number | null = null;

  for (let r = 0; r < numEquations; r++) {
    const row = refMatrix[r];
    let firstNonZeroCol = -1;

    for (let c = 0; c < numVariables; c++) {
      if (Math.abs(row[c]) > eps) {
        firstNonZeroCol = c;
        break;
      }
    }

    const rhs = row[numVariables];
    const rhsNonZero = Math.abs(rhs) > eps;

    if (firstNonZeroCol !== -1) {
      rankA++;
      rankAugmented++;
      if (!pivotColumns.includes(firstNonZeroCol)) {
        pivotColumns.push(firstNonZeroCol);
      }
    } else if (rhsNonZero) {
      rankAugmented++;
      if (inconsistentRowIndex === null) {
        inconsistentRowIndex = r;
      }
    }
  }

  const freeColumns: number[] = [];
  for (let c = 0; c < numVariables; c++) {
    if (!pivotColumns.includes(c)) {
      freeColumns.push(c);
    }
  }

  if (rankA < rankAugmented) {
    return {
      type: 'NO_SOLUTION',
      rankA,
      rankAugmented,
      numVariables,
      numEquations,
      pivotColumns,
      freeColumns,
      inconsistentRowIndex,
      summary: `The system is inconsistent because rank(A) = ${rankA} < rank([A | b]) = ${rankAugmented}. Row ${(inconsistentRowIndex ?? 0) + 1} reduces to 0 = c (c ≠ 0), which is impossible.`,
    };
  }

  if (rankA < numVariables) {
    return {
      type: 'INFINITE',
      rankA,
      rankAugmented,
      numVariables,
      numEquations,
      pivotColumns,
      freeColumns,
      inconsistentRowIndex: null,
      summary: `The system is consistent with rank(A) = rank([A | b]) = ${rankA} < ${numVariables} variables. There ${freeColumns.length === 1 ? 'is 1 free variable' : `are ${freeColumns.length} free variables`}, yielding infinitely many solutions.`,
    };
  }

  return {
    type: 'UNIQUE',
    rankA,
    rankAugmented,
    numVariables,
    numEquations,
    pivotColumns,
    freeColumns: [],
    inconsistentRowIndex: null,
    summary: `The system is consistent and full rank (rank = ${rankA} = ${numVariables} variables), yielding a unique solution.`,
  };
}
