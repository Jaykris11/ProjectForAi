export interface ExampleProblem {
  id: string;
  title: string;
  badge: string;
  description: string;
  size: 2 | 3 | 4 | 5;
  coefficients: number[][];
  constants: number[];
}

export const EXAMPLE_PROBLEMS: ExampleProblem[] = [
  {
    id: 'simple-2x2',
    title: 'Simple 2-Variable System',
    badge: '2 × 2 · Unique',
    description: 'Classic two-variable linear system with a unique decimal solution.',
    size: 2,
    coefficients: [
      [2, 3],
      [1, -1],
    ],
    constants: [8, 1],
  },
  {
    id: 'standard-3x3',
    title: '3-Variable Linear System',
    badge: '3 × 3 · Unique',
    description: 'Three-equation system demonstrating multi-column elimination and back substitution.',
    size: 3,
    coefficients: [
      [2, 1, -1],
      [-3, -1, 2],
      [-2, 1, 2],
    ],
    constants: [8, -11, -3],
  },
  {
    id: 'row-swap-3x3',
    title: 'System Requiring Row Swapping',
    badge: '3 × 3 · Row Swap',
    description: 'Starts with a zero in the first pivot position, triggering partial pivoting.',
    size: 3,
    coefficients: [
      [0, 2, 1],
      [1, -2, -3],
      [-1, 1, 2],
    ],
    constants: [-8, 0, 3],
  },
];
