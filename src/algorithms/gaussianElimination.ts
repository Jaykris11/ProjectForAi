import {
  type BackSubStep,
  buildAugmentedMatrix,
  cleanZero,
  cloneMatrix,
  EPSILON,
  formatFactor,
  formatNumber,
  type GaussianResult,
  getVariableNames,
  type Matrix,
  replaceRow,
  type SolutionStep,
  swapRows,
  type VerificationRow,
} from './matrixOperations';
import { classifySolution } from './solutionClassification';

/**
 * Formats R_target -> R_target - factor * R_source with clean +/- signs.
 */
function formatReplacementNotation(targetIdx: number, sourceIdx: number, factor: number): string {
  const t = targetIdx + 1;
  const s = sourceIdx + 1;
  const absFactor = Math.abs(factor);
  const factorStr = absFactor === 1 ? '' : `${formatFactor(absFactor)}`;
  const op = factor >= 0 ? '-' : '+';
  return `R${t} → R${t} ${op} ${factorStr}R${s}`;
}

/**
 * Solves a system of linear equations Ax = b using Gaussian Elimination
 * with partial pivoting, producing step-by-step row operations,
 * Row Echelon Form (REF), solution classification, back substitution, and verification.
 */
export function solveGaussianElimination(
  coefficients: Matrix,
  constants: number[]
): GaussianResult {
  const numEquations = coefficients.length;
  const numVariables = coefficients[0]?.length ?? 0;
  const variableNames = getVariableNames(numVariables);

  const initialMatrix = buildAugmentedMatrix(coefficients, constants);
  let current = cloneMatrix(initialMatrix);

  const steps: SolutionStep[] = [
    {
      stepNumber: 1,
      title: 'Initial Augmented Matrix',
      operationType: 'INIT',
      operationNotation: '[A | b]',
      explanation:
        'Convert the system of linear equations into an augmented matrix by placing the coefficients on the left and the constants on the right.',
      matrix: cloneMatrix(current),
    },
  ];

  let stepCounter = 2;
  let pivotRow = 0;

  for (let col = 0; col < numVariables && pivotRow < numEquations; col++) {
    // Partial pivoting: locate row with largest absolute value in current column
    let maxRow = pivotRow;
    let maxAbs = Math.abs(current[pivotRow][col]);

    for (let r = pivotRow + 1; r < numEquations; r++) {
      const candidateAbs = Math.abs(current[r][col]);
      if (candidateAbs > maxAbs) {
        maxAbs = candidateAbs;
        maxRow = r;
      }
    }

    // Column has no non-zero pivot at or below pivotRow
    if (maxAbs < EPSILON) {
      continue;
    }

    // Swap rows if a better pivot was found below (or if current pivot was 0)
    if (maxRow !== pivotRow) {
      const wasZeroPivot = Math.abs(current[pivotRow][col]) < EPSILON;
      current = swapRows(current, pivotRow, maxRow);

      steps.push({
        stepNumber: stepCounter++,
        title: `Swap Rows R${pivotRow + 1} and R${maxRow + 1}`,
        operationType: 'SWAP',
        operationNotation: `R${pivotRow + 1} ↔ R${maxRow + 1}`,
        explanation: wasZeroPivot
          ? `The entry at row ${pivotRow + 1}, column ${col + 1} is 0, so we swap R${pivotRow + 1} with R${maxRow + 1} to obtain a non-zero pivot (${formatNumber(current[pivotRow][col])}).`
          : `Partial pivoting: swap R${pivotRow + 1} with R${maxRow + 1} to place the largest magnitude entry (${formatNumber(current[pivotRow][col])}) in the pivot position for better numerical stability.`,
        matrix: cloneMatrix(current),
        pivotRow,
        pivotCol: col,
        highlightRows: [pivotRow, maxRow],
      });
    }

    const pivotVal = current[pivotRow][col];

    // Eliminate all entries below the pivot in this column
    for (let r = pivotRow + 1; r < numEquations; r++) {
      const targetVal = current[r][col];
      if (Math.abs(targetVal) < EPSILON) {
        continue;
      }

      const factor = targetVal / pivotVal;
      const notation = formatReplacementNotation(r, pivotRow, factor);
      current = replaceRow(current, r, pivotRow, factor);

      steps.push({
        stepNumber: stepCounter++,
        title: `Eliminate Entry in Row ${r + 1}, Column ${col + 1}`,
        operationType: 'REPLACE',
        operationNotation: notation,
        explanation: `Eliminate ${formatNumber(targetVal)} below the pivot ${formatNumber(pivotVal)} by subtracting ${formatFactor(factor)} × R${pivotRow + 1} from R${r + 1}.`,
        matrix: cloneMatrix(current),
        pivotRow,
        pivotCol: col,
        targetRow: r,
        highlightRows: [pivotRow, r],
      });
    }

    pivotRow++;
  }

  const refMatrix = cloneMatrix(current);
  steps.push({
    stepNumber: stepCounter,
    title: 'Row Echelon Form (REF) Achieved',
    operationType: 'REF_COMPLETE',
    operationNotation: 'REF',
    explanation:
      'All entries below each leading pivot are now zero. The augmented matrix is in Row Echelon Form.',
    matrix: cloneMatrix(refMatrix),
  });

  const classification = classifySolution(refMatrix, numVariables);
  const backSubstitutionSteps: BackSubStep[] = [];
  let solution: number[] | null = null;
  const verification: VerificationRow[] = [];

  if (classification.type === 'UNIQUE') {
    const x = new Array<number>(numVariables).fill(0);

    for (let r = numVariables - 1; r >= 0; r--) {
      const pivot = refMatrix[r][r];
      const rhs = refMatrix[r][numVariables];
      let sum = 0;
      const subtractedTerms: string[] = [];

      for (let c = r + 1; c < numVariables; c++) {
        const coeff = refMatrix[r][c];
        if (Math.abs(coeff) > EPSILON) {
          sum += coeff * x[c];
          subtractedTerms.push(`(${formatNumber(coeff)})(${formatNumber(x[c])})`);
        }
      }

      const value = cleanZero((rhs - sum) / pivot);
      x[r] = value;

      const eqTerms: string[] = [];
      for (let c = r; c < numVariables; c++) {
        const coeff = refMatrix[r][c];
        if (Math.abs(coeff) > EPSILON) {
          eqTerms.push(`${formatNumber(coeff)}${variableNames[c]}`);
        }
      }

      const equationText = `${eqTerms.join(' + ').replace(/\+ -/g, '- ')} = ${formatNumber(rhs)}`;
      const numeratorText =
        subtractedTerms.length > 0
          ? `${formatNumber(rhs)} - ${subtractedTerms.join(' - ')}`
          : `${formatNumber(rhs)}`;
      const calculationText =
        pivot === 1
          ? `${variableNames[r]} = ${numeratorText} = ${formatNumber(value)}`
          : `${variableNames[r]} = (${numeratorText}) / ${formatNumber(pivot)} = ${formatNumber(value)}`;

      backSubstitutionSteps.push({
        variableName: variableNames[r],
        variableIndex: r,
        equationText,
        calculationText,
        value,
      });
    }

    solution = x;

    // Verify against original equations
    for (let i = 0; i < numEquations; i++) {
      let lhs = 0;
      const parts: string[] = [];
      for (let j = 0; j < numVariables; j++) {
        const coeff = coefficients[i][j];
        lhs += coeff * x[j];
        parts.push(`(${formatNumber(coeff)})(${formatNumber(x[j])})`);
      }
      const expected = constants[i];
      const residual = Math.abs(lhs - expected);
      verification.push({
        equationIndex: i,
        expression: parts.join(' + '),
        computedLhs: cleanZero(lhs),
        expectedRhs: cleanZero(expected),
        residual,
        isSatisfied: residual < 1e-6,
      });
    }
  }

  return {
    initialMatrix,
    refMatrix,
    steps,
    backSubstitutionSteps,
    classification,
    solution,
    verification,
    variableNames,
  };
}
