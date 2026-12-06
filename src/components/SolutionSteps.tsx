import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ListOrdered,
  PlayCircle,
} from 'lucide-react';
import { type BackSubStep, type SolutionStep } from '../algorithms/matrixOperations';
import { MatrixDisplay } from './MatrixDisplay';

interface SolutionStepsProps {
  steps: SolutionStep[];
  backSubstitutionSteps: BackSubStep[];
}

export const SolutionSteps: React.FC<SolutionStepsProps> = ({
  steps,
  backSubstitutionSteps,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'focused' | 'all'>('all');

  if (!steps.length) return null;

  const safeIndex = Math.min(currentIndex, steps.length - 1);
  const activeStep = steps[safeIndex];

  const renderStepCard = (step: SolutionStep) => (
    <div
      key={step.stepNumber}
      className="rounded-2xl border border-[#E5EDE7] bg-white p-5 shadow-xs transition"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5EDE7] pb-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-7 items-center rounded-md bg-[#166534] px-2.5 font-mono text-xs font-bold text-white">
            STEP {step.stepNumber}
          </span>
          <h4 className="text-sm font-bold text-[#17231C] sm:text-base">
            {step.title}
          </h4>
        </div>

        <span className="rounded-lg border border-[#A7F3D0] bg-[#A7F3D0]/25 px-3 py-1 font-mono text-xs font-semibold text-[#166534]">
          {step.operationNotation}
        </span>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-[#17231C]/75">
        {step.explanation}
      </p>

      <div className="mt-4 flex justify-center rounded-xl border border-[#E5EDE7] bg-[#F8FAF9] p-4">
        <MatrixDisplay
          matrix={step.matrix}
          pivotRow={step.pivotRow}
          pivotCol={step.pivotCol}
          targetRow={step.targetRow}
          highlightRows={step.highlightRows}
        />
      </div>
    </div>
  );

  return (
    <section className="space-y-5">
      {/* Header & Mode Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E5EDE7] bg-white px-5 py-4 shadow-xs">
        <div>
          <h3 className="text-lg font-bold text-[#17231C]">
            Step-by-Step Solution
          </h3>
          <p className="text-xs text-[#17231C]/65 sm:text-sm">
            {steps.length} matrix transformation{steps.length === 1 ? '' : 's'}{' '}
            generated from the Gaussian Elimination algorithm
          </p>
        </div>

        <div className="flex items-center rounded-lg border border-[#E5EDE7] bg-[#F8FAF9] p-1">
          <button
            type="button"
            onClick={() => setViewMode('all')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition ${
              viewMode === 'all'
                ? 'bg-[#166534] text-white shadow-xs'
                : 'text-[#17231C]/75 hover:text-[#166534]'
            }`}
          >
            <ListOrdered className="h-3.5 w-3.5" />
            All Steps
          </button>
          <button
            type="button"
            onClick={() => setViewMode('focused')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition ${
              viewMode === 'focused'
                ? 'bg-[#166534] text-white shadow-xs'
                : 'text-[#17231C]/75 hover:text-[#166534]'
            }`}
          >
            <PlayCircle className="h-3.5 w-3.5" />
            Step-by-Step
          </button>
        </div>
      </div>

      {/* Step Navigation Bar (shown in Focused mode, or quick jump) */}
      {viewMode === 'focused' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5EDE7] bg-white px-4 py-3">
            <button
              type="button"
              disabled={safeIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-[#E5EDE7] bg-[#F8FAF9] px-3 py-1.5 text-xs font-semibold text-[#17231C] transition hover:border-[#166534]/40 hover:text-[#166534] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </button>

            <div className="flex flex-wrap items-center gap-1.5">
              {steps.map((s, idx) => (
                <button
                  key={s.stepNumber}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-7 min-w-[1.75rem] rounded-md px-2 font-mono text-xs font-semibold transition ${
                    idx === safeIndex
                      ? 'bg-[#166534] text-white'
                      : 'bg-[#F8FAF9] text-[#17231C]/70 hover:bg-[#A7F3D0]/30 hover:text-[#166534]'
                  }`}
                >
                  {s.stepNumber}
                </button>
              ))}
            </div>

            <button
              type="button"
              disabled={safeIndex === steps.length - 1}
              onClick={() =>
                setCurrentIndex((i) => Math.min(steps.length - 1, i + 1))
              }
              className="inline-flex items-center gap-1 rounded-lg border border-[#E5EDE7] bg-[#F8FAF9] px-3 py-1.5 text-xs font-semibold text-[#17231C] transition hover:border-[#166534]/40 hover:text-[#166534] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {renderStepCard(activeStep)}
        </div>
      ) : (
        <div className="space-y-4">{steps.map(renderStepCard)}</div>
      )}

      {/* Back Substitution Process */}
      {backSubstitutionSteps.length > 0 && (
        <div className="rounded-2xl border border-[#E5EDE7] bg-white p-5 shadow-xs">
          <div className="border-b border-[#E5EDE7] pb-3">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#166534]">
              Phase 2 · Back Substitution
            </span>
            <h4 className="mt-1 text-base font-bold text-[#17231C]">
              Solving for Variables from Bottom to Top
            </h4>
          </div>

          <div className="mt-4 space-y-2.5">
            {backSubstitutionSteps.map((sub, idx) => (
              <div
                key={sub.variableName}
                className="flex flex-col justify-between gap-2 rounded-xl border border-[#E5EDE7] bg-[#F8FAF9] px-4 py-3 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#166534]/10 font-mono text-xs font-bold text-[#166534]">
                    {idx + 1}
                  </span>
                  <span className="font-mono text-sm text-[#17231C]/80">
                    {sub.equationText}
                  </span>
                </div>
                <span className="rounded-lg bg-white px-3 py-1 font-mono text-sm font-semibold text-[#166534] ring-1 ring-[#A7F3D0]">
                  {sub.calculationText}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
