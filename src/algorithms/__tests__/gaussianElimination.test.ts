import { describe, expect, it } from 'vitest';
import { solveGaussianElimination } from '../gaussianElimination';

describe('solveGaussianElimination', () => {
  it('solves a simple 2x2 system with decimal solution', () => {
    const result = solveGaussianElimination(
      [
        [2, 3],
        [1, -1],
      ],
      [8, 1]
    );

    expect(result.classification.type).toBe('UNIQUE');
    expect(result.solution).not.toBeNull();
    expect(result.solution![0]).toBeCloseTo(2.2, 6);
    expect(result.solution![1]).toBeCloseTo(1.2, 6);
    expect(result.verification.every((v) => v.isSatisfied)).toBe(true);
    expect(result.steps.length).toBeGreaterThanOrEqual(3);
  });

  it('solves a 3x3 system with unique integer solution', () => {
    const result = solveGaussianElimination(
      [
        [2, 1, -1],
        [-3, -1, 2],
        [-2, 1, 2],
      ],
      [8, -11, -3]
    );

    expect(result.classification.type).toBe('UNIQUE');
    expect(result.solution![0]).toBeCloseTo(2, 6);
    expect(result.solution![1]).toBeCloseTo(3, 6);
    expect(result.solution![2]).toBeCloseTo(-1, 6);
    expect(result.backSubstitutionSteps).toHaveLength(3);
    expect(result.verification.every((v) => v.isSatisfied)).toBe(true);
  });

  it('handles zero pivot via row swapping (partial pivoting)', () => {
    const result = solveGaussianElimination(
      [
        [0, 2, 1],
        [1, -2, -3],
        [-1, 1, 2],
      ],
      [-8, 0, 3]
    );

    expect(result.classification.type).toBe('UNIQUE');
    expect(result.steps.some((s) => s.operationType === 'SWAP')).toBe(true);
    expect(result.solution![0]).toBeCloseTo(-4, 6);
    expect(result.solution![1]).toBeCloseTo(-5, 6);
    expect(result.solution![2]).toBeCloseTo(2, 6);
    expect(result.verification.every((v) => v.isSatisfied)).toBe(true);
  });

  it('detects infinitely many solutions for dependent equations', () => {
    const result = solveGaussianElimination(
      [
        [1, 2, -1],
        [2, 4, -2],
        [-1, -2, 1],
      ],
      [3, 6, -3]
    );

    expect(result.classification.type).toBe('INFINITE');
    expect(result.classification.rankA).toBe(1);
    expect(result.classification.rankAugmented).toBe(1);
    expect(result.solution).toBeNull();
  });

  it('detects no solution for inconsistent 2x2 and 3x3 systems', () => {
    const res2 = solveGaussianElimination(
      [
        [1, 1],
        [2, 2],
      ],
      [2, 5]
    );

    expect(res2.classification.type).toBe('NO_SOLUTION');
    expect(res2.classification.rankA).toBe(1);
    expect(res2.classification.rankAugmented).toBe(2);
    expect(res2.solution).toBeNull();

    const res3 = solveGaussianElimination(
      [
        [1, -1, 2],
        [2, 1, -1],
        [3, 0, 1],
      ],
      [4, 2, 10] // 1st + 2nd = 6 != 10
    );

    expect(res3.classification.type).toBe('NO_SOLUTION');
    expect(res3.solution).toBeNull();
  });

  it('solves a 4x4 and 5x5 system accurately', () => {
    const res4 = solveGaussianElimination(
      [
        [2, 1, -1, 1],
        [1, 3, 2, -1],
        [-1, 2, 4, 1],
        [3, -1, 1, 2],
      ],
      [5, 9, 19, 12]
    );

    expect(res4.classification.type).toBe('UNIQUE');
    expect(res4.verification.every((v) => v.isSatisfied)).toBe(true);

    // Diagonal 5x5 system
    const res5 = solveGaussianElimination(
      [
        [2, 0, 0, 0, 0],
        [0, 3, 0, 0, 0],
        [0, 0, 4, 0, 0],
        [0, 0, 0, 5, 0],
        [0, 0, 0, 0, 6],
      ],
      [4, 9, 16, 25, 36]
    );

    expect(res5.classification.type).toBe('UNIQUE');
    expect(res5.solution).toEqual([2, 3, 4, 5, 6]);
  });

  it('handles all-zero coefficient matrix', () => {
    const zeroConsistent = solveGaussianElimination(
      [
        [0, 0],
        [0, 0],
      ],
      [0, 0]
    );
    expect(zeroConsistent.classification.type).toBe('INFINITE');

    const zeroInconsistent = solveGaussianElimination(
      [
        [0, 0],
        [0, 0],
      ],
      [0, 3]
    );
    expect(zeroInconsistent.classification.type).toBe('NO_SOLUTION');
  });
});
