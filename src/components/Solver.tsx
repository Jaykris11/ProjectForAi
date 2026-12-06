import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Calculator,
  Eraser,
  Info,
  Play,
  Sparkles,
  User,
} from 'lucide-react';
import { solveGaussianElimination } from '../algorithms/gaussianElimination';
import {
  buildAugmentedMatrix,
  type GaussianResult,
} from '../algorithms/matrixOperations';
import { EXAMPLE_PROBLEMS, type ExampleProblem } from '../data/examples';
import { Footer } from './Footer';
import { MatrixDisplay } from './MatrixDisplay';
import { MatrixInput } from './MatrixInput';
import { type AppTab, Navbar } from './Navbar';
import { ResultCard } from './ResultCard';
import { SolutionSteps } from './SolutionSteps';

interface SolverProps {
  onBackToLanding: () => void;
}

type SystemSize = 2 | 3 | 4 | 5;

function createEmptyGrid(size: number): string[][] {
  return Array.from({ length: size }, () => Array.from({ length: size }, () => ''));
}

function createEmptyVector(size: number): string[] {
  return Array.from({ length: size }, () => '');
}

function toStringGrid(nums: number[][]): string[][] {
  return nums.map((row) => row.map((n) => String(n)));
}

function toStringVector(nums: number[]): string[] {
  return nums.map((n) => String(n));
}

export const Solver: React.FC<SolverProps> = ({ onBackToLanding }) => {
  const [activeTab, setActiveTab] = useState<AppTab>('solver');
  const [size, setSize] = useState<SystemSize>(2);
  const [coefficients, setCoefficients] = useState<string[][]>(() =>
    toStringGrid(EXAMPLE_PROBLEMS[0].coefficients)
  );
  const [constants, setConstants] = useState<string[]>(() =>
    toStringVector(EXAMPLE_PROBLEMS[0].constants)
  );
  const [invalidCells, setInvalidCells] = useState<Set<string>>(new Set());
  const [validationError, setValidationError] = useState<string | null>(null);
  const [result, setResult] = useState<GaussianResult | null>(null);
  const [exampleIndex, setExampleIndex] = useState(0);

  const handleSizeChange = (newSize: SystemSize) => {
    setSize(newSize);
    setCoefficients(createEmptyGrid(newSize));
    setConstants(createEmptyVector(newSize));
    setInvalidCells(new Set());
    setValidationError(null);
    setResult(null);
  };

  const handleCoefficientChange = (row: number, col: number, value: string) => {
    setCoefficients((prev) =>
      prev.map((r, rIdx) =>
        rIdx === row ? r.map((c, cIdx) => (cIdx === col ? value : c)) : r
      )
    );
    setInvalidCells((prev) => {
      const next = new Set(prev);
      next.delete(`coeff-${row}-${col}`);
      return next;
    });
    setValidationError(null);
  };

  const handleConstantChange = (row: number, value: string) => {
    setConstants((prev) => prev.map((c, rIdx) => (rIdx === row ? value : c)));
    setInvalidCells((prev) => {
      const next = new Set(prev);
      next.delete(`const-${row}`);
      return next;
    });
    setValidationError(null);
  };

  const loadExample = (example: ExampleProblem) => {
    setSize(example.size);
    setCoefficients(toStringGrid(example.coefficients));
    setConstants(toStringVector(example.constants));
    setInvalidCells(new Set());
    setValidationError(null);
    setResult(null);
  };

  const handleCycleExample = () => {
    const nextIdx = (exampleIndex + 1) % EXAMPLE_PROBLEMS.length;
    setExampleIndex(nextIdx);
    loadExample(EXAMPLE_PROBLEMS[nextIdx]);
  };

  const handleClearAll = () => {
    setCoefficients(createEmptyGrid(size));
    setConstants(createEmptyVector(size));
    setInvalidCells(new Set());
    setValidationError(null);
    setResult(null);
  };

  const handleSolve = (e?: React.FormEvent) => {
    e?.preventDefault();
    const invalid = new Set<string>();
    const numericCoeffs: number[][] = [];
    const numericConsts: number[] = [];

    for (let r = 0; r < size; r++) {
      const rowNums: number[] = [];
      for (let c = 0; c < size; c++) {
        const raw = coefficients[r]?.[c]?.trim() ?? '';
        const parsed = Number(raw);
        if (raw === '' || Number.isNaN(parsed) || !Number.isFinite(parsed)) {
          invalid.add(`coeff-${r}-${c}`);
        } else {
          rowNums.push(parsed);
        }
      }
      numericCoeffs.push(rowNums);

      const rawConst = constants[r]?.trim() ?? '';
      const parsedConst = Number(rawConst);
      if (rawConst === '' || Number.isNaN(parsedConst) || !Number.isFinite(parsedConst)) {
        invalid.add(`const-${r}`);
      } else {
        numericConsts.push(parsedConst);
      }
    }

    if (invalid.size > 0) {
      setInvalidCells(invalid);
      setValidationError(
        'Please fill in all coefficient and constant fields with valid numbers before solving.'
      );
      return;
    }

    setInvalidCells(new Set());
    setValidationError(null);
    const solved = solveGaussianElimination(numericCoeffs, numericConsts);
    setResult(solved);
  };

  const liveAugmentedMatrix = useMemo(() => {
    const coeffs = Array.from({ length: size }, (_, r) =>
      Array.from({ length: size }, (_, c) => {
        const raw = coefficients[r]?.[c]?.trim() ?? '';
        const n = Number(raw);
        return raw === '' || Number.isNaN(n) ? 0 : n;
      })
    );
    const consts = Array.from({ length: size }, (_, r) => {
      const raw = constants[r]?.trim() ?? '';
      const n = Number(raw);
      return raw === '' || Number.isNaN(n) ? 0 : n;
    });
    return buildAugmentedMatrix(coeffs, consts);
  }, [coefficients, constants, size]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAF9] text-[#17231C]">
      <Navbar
        mode="app"
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onBackToLanding={onBackToLanding}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        {activeTab === 'solver' && (
          <div className="space-y-8 animate-fade-in">
            {/* Workspace Header */}
            <div className="flex flex-col justify-between gap-4 border-b border-[#E5EDE7] pb-6 md:flex-row md:items-end">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#A7F3D0]/30 px-3 py-1 text-xs font-semibold text-[#166534]">
                  <Calculator className="h-3.5 w-3.5" />
                  Interactive Workspace
                </div>
                <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-[#17231C] sm:text-3xl">
                  Gaussian Elimination Solver
                </h1>
                <p className="mt-1 text-sm text-[#17231C]/70 sm:text-base">
                  Solve systems of linear equations with automated matrix transformations.
                </p>
              </div>

              {/* System Size Selector */}
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#17231C]/60">
                  System Size
                </span>
                <div
                  className="inline-flex rounded-xl border border-[#E5EDE7] bg-white p-1 shadow-2xs"
                  role="group"
                  aria-label="System dimensions"
                >
                  {([2, 3, 4, 5] as SystemSize[]).map((dim) => (
                    <button
                      key={dim}
                      type="button"
                      onClick={() => handleSizeChange(dim)}
                      className={`rounded-lg px-3.5 py-1.5 font-mono text-xs font-semibold transition sm:text-sm ${
                        size === dim
                          ? 'bg-[#166534] text-white shadow-xs'
                          : 'text-[#17231C]/75 hover:bg-[#F8FAF9] hover:text-[#166534]'
                      }`}
                    >
                      {dim}×{dim}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Predefined Examples Strip */}
            <div className="rounded-2xl border border-[#E5EDE7] bg-white p-4 shadow-2xs sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#166534]">
                  Quick Load Example Problems
                </span>
                <span className="text-xs text-[#17231C]/55">
                  Click any preset to populate the equations
                </span>
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {EXAMPLE_PROBLEMS.map((ex, idx) => (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => {
                      setExampleIndex(idx);
                      loadExample(ex);
                    }}
                    className="group rounded-xl border border-[#E5EDE7] bg-[#F8FAF9] p-3.5 text-left transition hover:border-[#10B981] hover:bg-white hover:shadow-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[#17231C] group-hover:text-[#166534]">
                        {ex.title}
                      </span>
                      <span className="shrink-0 rounded-md bg-[#A7F3D0]/35 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#166534]">
                        {ex.badge}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#17231C]/65">
                      {ex.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Input & Live Augmented Matrix */}
            <form
              onSubmit={handleSolve}
              className="grid gap-6 lg:grid-cols-12"
            >
              <div className="min-w-0 rounded-2xl border border-[#E5EDE7] bg-white p-5 shadow-xs sm:p-6 lg:col-span-7">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-bold text-[#17231C]">
                      System of Equations ({size} × {size})
                    </h2>
                    <p className="text-xs text-[#17231C]/65">
                      Enter positive, negative, or decimal values for each term.
                    </p>
                  </div>
                </div>

                <MatrixInput
                  size={size}
                  coefficients={coefficients}
                  constants={constants}
                  invalidCells={invalidCells}
                  onCoefficientChange={handleCoefficientChange}
                  onConstantChange={handleConstantChange}
                />

                {validationError && (
                  <div
                    role="alert"
                    className="mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700 sm:text-sm"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{validationError}</span>
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E5EDE7] pt-5">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#166534] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#14532d] focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:ring-offset-2"
                  >
                    <Play className="h-4 w-4" />
                    Solve System
                  </button>

                  <button
                    type="button"
                    onClick={handleCycleExample}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5EDE7] bg-[#F8FAF9] px-4 py-2.5 text-sm font-medium text-[#17231C] transition hover:border-[#166534]/35 hover:text-[#166534]"
                  >
                    <Sparkles className="h-4 w-4 text-[#10B981]" />
                    Example Problem
                  </button>

                  <button
                    type="button"
                    onClick={handleClearAll}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5EDE7] bg-white px-4 py-2.5 text-sm font-medium text-[#17231C]/75 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                  >
                    <Eraser className="h-4 w-4" />
                    Clear All
                  </button>
                </div>
              </div>

              {/* Live Augmented Matrix Preview */}
              <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-[#E5EDE7] bg-white p-5 shadow-xs sm:p-6 lg:col-span-5">
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#166534]">
                    Live Preview
                  </span>
                  <h2 className="mt-1 text-base font-bold text-[#17231C]">
                    Augmented Matrix [A | b]
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#17231C]/65">
                    Updates automatically as you type your equation coefficients and
                    constants.
                  </p>
                </div>

                <div className="my-6 flex min-h-[140px] items-center justify-center rounded-xl border border-[#E5EDE7] bg-[#F8FAF9] p-4">
                  <MatrixDisplay matrix={liveAugmentedMatrix} />
                </div>

                <p className="text-xs text-[#17231C]/55">
                  The vertical dashed bar separates the coefficient matrix{' '}
                  <span className="font-mono font-semibold text-[#166534]">A</span>{' '}
                  from the constant vector{' '}
                  <span className="font-mono font-semibold text-[#166534]">b</span>.
                </p>
              </div>
            </form>

            {/* Solution Output or Empty State */}
            {result ? (
              <div className="space-y-8">
                <ResultCard result={result} />
                <SolutionSteps
                  key={result.steps.map((s) => s.operationNotation).join('|')}
                  steps={result.steps}
                  backSubstitutionSteps={result.backSubstitutionSteps}
                />
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-[#E5EDE7] bg-white/70 p-10 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#A7F3D0]/30 text-[#166534]">
                  <Calculator className="h-6 w-6" />
                </div>
                <h3 className="mt-3 text-base font-semibold text-[#17231C]">
                  Ready to Solve
                </h3>
                <p className="mx-auto mt-1 max-w-md text-sm text-[#17231C]/65">
                  Adjust the coefficients above or pick an example problem, then click{' '}
                  <span className="font-semibold text-[#166534]">Solve System</span>{' '}
                  to view the step-by-step Gaussian Elimination process.
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'how-to-use' && (
          <div className="mx-auto max-w-3xl space-y-6 animate-fade-in">
            <div className="rounded-2xl border border-[#E5EDE7] bg-white p-6 shadow-xs sm:p-8">
              <div className="flex items-center gap-2.5 text-[#166534]">
                <BookOpen className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  User Guide
                </span>
              </div>
              <h1 className="mt-2 text-2xl font-bold text-[#17231C]">
                How to Use MatrixSolve
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[#17231C]/75">
                Follow these steps to solve any 2×2 up to 5×5 linear system using
                Gaussian Elimination.
              </p>

              <div className="mt-6 space-y-4">
                {[
                  {
                    title: '1. Select Your System Size',
                    body: 'Choose between 2×2, 3×3, 4×4, or 5×5 at the top right of the Solver workspace.',
                  },
                  {
                    title: '2. Enter Coefficients & Constants',
                    body: 'Fill each numerical input box for the variable coefficients and the right-hand constant. Negative numbers and decimals (e.g., -1.5, 0.25) are fully supported.',
                  },
                  {
                    title: '3. Watch the Live Augmented Matrix',
                    body: 'As you enter values, the [A | b] augmented matrix preview updates in real time.',
                  },
                  {
                    title: '4. Click "Solve System"',
                    body: 'MatrixSolve performs forward elimination with partial pivoting to reach Row Echelon Form (REF), classifies the system (Unique, Infinite, or No Solution), and runs back substitution.',
                  },
                  {
                    title: '5. Review Steps & Copy Results',
                    body: 'Switch between "All Steps" and "Step-by-Step" navigation (Previous / Next), verify the substituted equations, or copy the entire solution to your clipboard.',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-[#E5EDE7] bg-[#F8FAF9] p-4"
                  >
                    <h2 className="text-sm font-bold text-[#166534]">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-[#17231C]/75">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => setActiveTab('solver')}
                  className="rounded-xl bg-[#166534] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#14532d]"
                >
                  Return to Solver
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'about' && (
          <div className="mx-auto max-w-3xl space-y-6 animate-fade-in">
            <div className="rounded-2xl border border-[#E5EDE7] bg-white p-6 shadow-xs sm:p-8">
              <div className="flex items-center gap-2.5 text-[#166534]">
                <Info className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Project Information
                </span>
              </div>
              <h1 className="mt-2 text-2xl font-bold text-[#17231C]">
                About MatrixSolve
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#17231C]/75 sm:text-base">
                <span className="font-semibold text-[#17231C]">MatrixSolve</span> is
                a web-based educational solver for systems of linear equations using
                Gaussian Elimination. It is built to help students inspect every
                elementary row operation, understand Row Echelon Form, and verify
                solutions step by step.
              </p>

              <div className="mt-6 rounded-2xl border border-[#E5EDE7] bg-[#0B1712] p-6 text-white">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#166534]/60 text-[#A7F3D0]">
                    <User className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#A7F3D0]">
                      Developer
                    </span>
                    <h2 className="mt-1 text-lg font-bold">Jairus Coronel</h2>
                    <p className="mt-0.5 text-sm text-white/75">
                      Role: Student Developer
                    </p>
                    <p className="mt-0.5 text-sm text-white/75">
                      Project: MatrixSolve — Semestral Project for Artificial Intelligence
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => setActiveTab('solver')}
                  className="rounded-xl bg-[#166534] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#14532d]"
                >
                  Open Solver
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};
