export type Matrix = number[][];

export type RowOperationType = 'INIT' | 'SWAP' | 'SCALE' | 'REPLACE' | 'REF_COMPLETE';

export interface SolutionStep {
  stepNumber: number;
  title: string;
  operationType: RowOperationType;
  operationNotation: string;
  explanation: string;
  matrix: Matrix;
  pivotRow?: number;
  pivotCol?: number;
  targetRow?: number;
  highlightRows?: number[];
}

export interface BackSubStep {
  variableName: string;
  variableIndex: number;
  equationText: string;
  calculationText: string;
  value: number;
}

export interface VerificationRow {
  equationIndex: number;
  expression: string;
  computedLhs: number;
  expectedRhs: number;
  residual: number;
  isSatisfied: boolean;
}

export type SolutionType = 'UNIQUE' | 'INFINITE' | 'NO_SOLUTION';

export interface ClassificationResult {
  type: SolutionType;
  rankA: number;
  rankAugmented: number;
  numVariables: number;
  numEquations: number;
  pivotColumns: number[];
  freeColumns: number[];
  inconsistentRowIndex: number | null;
  summary: string;
}

export interface GaussianResult {
  initialMatrix: Matrix;
  refMatrix: Matrix;
  steps: SolutionStep[];
  backSubstitutionSteps: BackSubStep[];
  classification: ClassificationResult;
  solution: number[] | null;
  verification: VerificationRow[];
  variableNames: string[];
}

export const EPSILON = 1e-9;

/**
 * Normalizes near-zero floating point values to exact 0 (avoiding -0).
 */
export function cleanZero(value: number, eps = EPSILON): number {
  if (Math.abs(value) < eps) return 0;
  return Object.is(value, -0) ? 0 : value;
}

/**
 * Formats a number cleanly for display in matrices and equations.
 */
export function formatNumber(value: number, maxDecimals = 4): string {
  const cleaned = cleanZero(value);
  if (cleaned === 0) return '0';
  if (Number.isInteger(cleaned)) return String(cleaned);

  const fixed = Number(cleaned.toFixed(maxDecimals));
  return String(fixed);
}

/**
 * Formats a scalar factor for row operation notation (e.g., 0.5, -2).
 */
export function formatFactor(value: number): string {
  const cleaned = cleanZero(value);
  if (Number.isInteger(cleaned)) return String(cleaned);
  return String(Number(cleaned.toFixed(4)));
}

/**
 * Creates a deep copy of a 2D numeric matrix.
 */
export function cloneMatrix(matrix: Matrix): Matrix {
  return matrix.map((row) => row.map((val) => cleanZero(val)));
}

/**
 * Builds an augmented matrix [A | b] from coefficient matrix A and constants b.
 */
export function buildAugmentedMatrix(coefficients: Matrix, constants: number[]): Matrix {
  return coefficients.map((row, idx) => [
    ...row.map((val) => cleanZero(val)),
    cleanZero(constants[idx] ?? 0),
  ]);
}

/**
 * Elementary Row Operation 1: Swap row i and row j (0-indexed).
 */
export function swapRows(matrix: Matrix, rowA: number, rowB: number): Matrix {
  const next = cloneMatrix(matrix);
  const temp = next[rowA];
  next[rowA] = next[rowB];
  next[rowB] = temp;
  return next;
}

/**
 * Elementary Row Operation 2: Multiply row i by non-zero scalar k.
 */
export function scaleRow(matrix: Matrix, rowIndex: number, scalar: number): Matrix {
  const next = cloneMatrix(matrix);
  next[rowIndex] = next[rowIndex].map((val) => cleanZero(val * scalar));
  return next;
}

/**
 * Elementary Row Operation 3: R_target -> R_target - factor * R_source.
 */
export function replaceRow(
  matrix: Matrix,
  targetRow: number,
  sourceRow: number,
  factor: number
): Matrix {
  const next = cloneMatrix(matrix);
  next[targetRow] = next[targetRow].map((val, colIdx) =>
    cleanZero(val - factor * next[sourceRow][colIdx])
  );
  return next;
}

/**
 * Returns default variable names based on system dimension.
 */
export function getVariableNames(n: number): string[] {
  const standard3 = ['x', 'y', 'z'];
  const standard4 = ['x', 'y', 'z', 'w'];
  if (n <= 3) return standard3.slice(0, n);
  if (n === 4) return standard4;
  return Array.from({ length: n }, (_, i) => `x${i + 1}`);
}
