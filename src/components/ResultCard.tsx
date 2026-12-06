import React, { useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Infinity as InfinityIcon,
  XCircle,
} from 'lucide-react';
import { formatNumber, type GaussianResult } from '../algorithms/matrixOperations';
import { MatrixDisplay } from './MatrixDisplay';

interface ResultCardProps {
  result: GaussianResult;
}

function buildClipboardText(result: GaussianResult): string {
  const lines: string[] = [];
  lines.push('MatrixSolve — Gaussian Elimination Solution');
  lines.push('===========================================');
  lines.push(`Classification: ${result.classification.type}`);
  lines.push(result.classification.summary);
  lines.push('');

  if (result.solution) {
    lines.push('Final Solution:');
    result.solution.forEach((val, idx) => {
      lines.push(`  ${result.variableNames[idx]} = ${formatNumber(val)}`);
    });
    lines.push('');
  }

  lines.push('Row Operations:');
  result.steps.forEach((step) => {
    lines.push(`STEP ${step.stepNumber} — ${step.title.toUpperCase()}`);
    lines.push(`Operation: ${step.operationNotation}`);
    lines.push(`Explanation: ${step.explanation}`);
    step.matrix.forEach((row) => {
      const coeffs = row.slice(0, -1).map((n) => formatNumber(n).padStart(7));
      const rhs = formatNumber(row[row.length - 1]).padStart(7);
      lines.push(`  [ ${coeffs.join(' ')} | ${rhs} ]`);
    });
    lines.push('');
  });

  if (result.backSubstitutionSteps.length > 0) {
    lines.push('Back Substitution:');
    result.backSubstitutionSteps.forEach((b) => {
      lines.push(`  ${b.equationText}  =>  ${b.calculationText}`);
    });
  }

  return lines.join('\n');
}

export const ResultCard: React.FC<ResultCardProps> = ({ result }) => {
  const [copied, setCopied] = useState(false);
  const { classification, solution, refMatrix, verification, variableNames } = result;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildClipboardText(result));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  const statusConfig = {
    UNIQUE: {
      badge: 'SOLUTION FOUND',
      title: 'Unique Solution',
      icon: CheckCircle2,
      cardBorder: 'border-[#10B981]/45',
      headerBg: 'bg-[#0B1712] text-white',
      badgeClass: 'bg-[#10B981]/20 text-[#A7F3D0] border-[#10B981]/40',
    },
    INFINITE: {
      badge: 'INFINITELY MANY SOLUTIONS',
      title: 'Dependent System (Infinite Solutions)',
      icon: InfinityIcon,
      cardBorder: 'border-amber-300',
      headerBg: 'bg-[#0B1712] text-white',
      badgeClass: 'bg-amber-400/20 text-amber-200 border-amber-400/40',
    },
    NO_SOLUTION: {
      badge: 'NO SOLUTION',
      title: 'Inconsistent System',
      icon: XCircle,
      cardBorder: 'border-red-300',
      headerBg: 'bg-[#0B1712] text-white',
      badgeClass: 'bg-red-400/20 text-red-200 border-red-400/40',
    },
  }[classification.type];

  const StatusIcon = statusConfig.icon;

  return (
    <section
      className={`animate-fade-in overflow-hidden rounded-2xl border bg-white shadow-sm ${statusConfig.cardBorder}`}
      aria-live="polite"
    >
      {/* Card Header */}
      <div className={`flex flex-wrap items-center justify-between gap-4 px-6 py-5 ${statusConfig.headerBg}`}>
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#A7F3D0]">
            <StatusIcon className="h-5 w-5" />
          </div>
          <div>
            <span
              className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold tracking-wider ${statusConfig.badgeClass}`}
            >
              {statusConfig.badge}
            </span>
            <h3 className="mt-1 text-lg font-bold text-white">
              {statusConfig.title}
            </h3>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-medium text-white transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-[#A7F3D0]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#A7F3D0]" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Copy Results
            </>
          )}
        </button>
      </div>

      {/* Card Body */}
      <div className="grid gap-6 p-6 lg:grid-cols-12">
        {/* Left: Variable Values & Classification */}
        <div className="space-y-5 lg:col-span-6">
          {solution ? (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#166534]">
                Final Variable Values
              </h4>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {solution.map((val, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-[#A7F3D0] bg-[#A7F3D0]/15 px-4 py-3"
                  >
                    <span className="font-mono text-xs font-medium text-[#166534]">
                      {variableNames[idx]}
                    </span>
                    <p className="mt-0.5 font-mono text-xl font-bold text-[#17231C] tabular-nums">
                      {formatNumber(val)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-[#E5EDE7] bg-[#F8FAF9] p-4">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#166534]" />
                <div>
                  <h4 className="text-sm font-semibold text-[#17231C]">
                    {classification.type === 'INFINITE'
                      ? 'Parametric Solution Family'
                      : 'No Valid Assignment Exists'}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#17231C]/75">
                    {classification.summary}
                  </p>
                  {classification.type === 'INFINITE' &&
                    classification.freeColumns.length > 0 && (
                      <p className="mt-2 font-mono text-xs font-medium text-[#166534]">
                        Free variable(s):{' '}
                        {classification.freeColumns
                          .map((c) => variableNames[c])
                          .join(', ')}
                      </p>
                    )}
                </div>
              </div>
            </div>
          )}

          {/* Rank & Classification Summary */}
          <div className="rounded-xl border border-[#E5EDE7] bg-[#F8FAF9] p-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#17231C]/65">
              Solution Classification
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[#17231C]/80">
              {classification.summary}
            </p>
            <div className="mt-3 flex flex-wrap gap-3 font-mono text-xs text-[#166534]">
              <span className="rounded-md bg-white px-2.5 py-1 ring-1 ring-[#E5EDE7]">
                rank(A) = {classification.rankA}
              </span>
              <span className="rounded-md bg-white px-2.5 py-1 ring-1 ring-[#E5EDE7]">
                rank([A | b]) = {classification.rankAugmented}
              </span>
              <span className="rounded-md bg-white px-2.5 py-1 ring-1 ring-[#E5EDE7]">
                variables = {classification.numVariables}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Final Row Echelon Form + Verification */}
        <div className="space-y-5 lg:col-span-6">
          <div className="rounded-xl border border-[#E5EDE7] bg-[#F8FAF9] p-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#17231C]/65">
              Final Row Echelon Form (REF)
            </h4>
            <div className="mt-3 flex justify-center rounded-lg bg-white p-3 ring-1 ring-[#E5EDE7]">
              <MatrixDisplay matrix={refMatrix} />
            </div>
          </div>

          {verification.length > 0 && (
            <div className="rounded-xl border border-[#E5EDE7] bg-[#F8FAF9] p-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#17231C]/65">
                Verification (Substituted into Original Equations)
              </h4>
              <div className="mt-2.5 space-y-2">
                {verification.map((row) => (
                  <div
                    key={row.equationIndex}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white px-3 py-2 font-mono text-xs ring-1 ring-[#E5EDE7]"
                  >
                    <span className="text-[#17231C]/80">
                      <span className="font-semibold text-[#166534]">
                        E{row.equationIndex + 1}:
                      </span>{' '}
                      {row.expression} ={' '}
                      <span className="font-semibold text-[#17231C]">
                        {formatNumber(row.computedLhs)}
                      </span>
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                        row.isSatisfied
                          ? 'bg-[#A7F3D0]/35 text-[#166534]'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      <Check className="h-3 w-3" />
                      Expected {formatNumber(row.expectedRhs)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
