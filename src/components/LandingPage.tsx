import React from 'react';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  GitCompareArrows,
  Layers,
  SlidersHorizontal,
  Sparkles,
  User,
} from 'lucide-react';
import { Footer } from './Footer';
import { MatrixDisplay } from './MatrixDisplay';
import { Navbar } from './Navbar';

interface LandingPageProps {
  onEnterApp: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onEnterApp }) => {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAF9] text-[#17231C]">
      <Navbar mode="landing" onEnterApp={onEnterApp} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-[#E5EDE7] bg-white">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#A7F3D0] bg-[#A7F3D0]/25 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#166534]">
                <Sparkles className="h-3.5 w-3.5 text-[#10B981]" />
                SEMESTRAL PROJECT · ARTIFICIAL INTELLIGENCE
              </div>

              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#17231C] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
                Solving Linear Systems,{' '}
                <span className="text-[#166534]">Made Simple.</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#17231C]/75 sm:text-lg">
                An interactive Gaussian Elimination solver designed to help students
                understand and solve systems of linear equations through systematic
                matrix operations and step-by-step explanations.
              </p>

              <p className="mt-4 text-sm font-medium text-[#166534]">
                Developed by Jairus Coronel
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onEnterApp}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#166534] px-6 py-3.5 text-base font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#14532d] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:ring-offset-2"
                >
                  Go to App
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E5EDE7] bg-[#F8FAF9] px-5 py-3.5 text-sm font-semibold text-[#17231C]/80 transition hover:border-[#166534]/30 hover:text-[#166534]"
                >
                  Learn How It Works
                </a>
              </div>
            </div>

            {/* Clean Visual Matrix Preview */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#E5EDE7] bg-[#0B1712] p-6 text-white shadow-lg">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="font-mono text-xs font-medium text-[#A7F3D0]">
                    PREVIEW · 2×2 SYSTEM
                  </span>
                  <span className="rounded-full bg-[#10B981]/20 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#A7F3D0]">
                    REF + Back Sub
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                      Initial Augmented Matrix
                    </p>
                    <div className="mt-1.5">
                      <MatrixDisplay
                        matrix={[
                          [2, 3, 8],
                          [1, -1, 1],
                        ]}
                        compact
                        dark
                      />
                    </div>
                  </div>

                  <div className="rounded-lg border border-[#10B981]/25 bg-white/5 px-3 py-2 font-mono text-xs text-[#A7F3D0]">
                    Operation: R2 → R2 - 0.5R1
                  </div>

                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                      Row Echelon Form
                    </p>
                    <div className="mt-1.5">
                      <MatrixDisplay
                        matrix={[
                          [2, 3, 8],
                          [0, -2.5, -3],
                        ]}
                        compact
                        dark
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-[#10B981]/30 bg-[#166534]/40 px-4 py-2.5 font-mono text-sm">
                    <span className="text-white/80">Solution:</span>
                    <span className="font-semibold text-[#A7F3D0]">
                      x = 2.2, y = 1.2
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Project Information Section */}
        <section id="about-project" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#166534]">
                Mathematical Foundation
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#17231C] sm:text-3xl">
                What is Gaussian Elimination?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#17231C]/75">
                Gaussian Elimination is a systematic mathematical method used to solve
                systems of linear equations by transforming an augmented matrix into
                Row Echelon Form (REF) using elementary row operations.
              </p>
              <p className="mt-3 text-base leading-relaxed text-[#17231C]/75">
                Once the matrix reaches upper-triangular form, back substitution
                determines the exact values of each variable—or reveals whether the
                system has infinitely many solutions or no solution at all.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
              <div className="rounded-2xl border border-[#E5EDE7] bg-white p-5 shadow-xs transition hover:border-[#10B981]/50">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#A7F3D0]/35 text-[#166534]">
                  <GitCompareArrows className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-mono text-sm font-bold text-[#166534]">
                  R1 ↔ R2
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#17231C]">
                  Row Swapping
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#17231C]/70">
                  Interchange two rows to avoid zero pivots and improve numerical
                  stability via partial pivoting.
                </p>
              </div>

              <div className="rounded-2xl border border-[#E5EDE7] bg-white p-5 shadow-xs transition hover:border-[#10B981]/50">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#A7F3D0]/35 text-[#166534]">
                  <SlidersHorizontal className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-mono text-sm font-bold text-[#166534]">
                  R1 → kR1
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#17231C]">
                  Row Scaling
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#17231C]/70">
                  Multiply all entries in a row by a non-zero scalar constant without
                  changing the solution set.
                </p>
              </div>

              <div className="rounded-2xl border border-[#E5EDE7] bg-white p-5 shadow-xs transition hover:border-[#10B981]/50">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#A7F3D0]/35 text-[#166534]">
                  <Layers className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-mono text-sm font-bold text-[#166534]">
                  R2 → R2 - kR1
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#17231C]">
                  Row Replacement
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#17231C]/70">
                  Subtract a multiple of the pivot row from another row to eliminate
                  entries below the pivot.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section
          id="how-it-works"
          className="border-y border-[#E5EDE7] bg-white py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#166534]">
                Workflow
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#17231C] sm:text-3xl">
                How It Works
              </h2>
              <p className="mt-2 text-sm text-[#17231C]/70 sm:text-base">
                Three straightforward steps from raw coefficients to a verified
                solution.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {[
                {
                  step: '01',
                  title: 'INPUT YOUR EQUATIONS',
                  description:
                    'Enter the coefficients and constants of your system of linear equations.',
                  icon: Calculator,
                },
                {
                  step: '02',
                  title: 'APPLY ROW OPERATIONS',
                  description:
                    'The application automatically performs elementary row operations to simplify the augmented matrix.',
                  icon: Layers,
                },
                {
                  step: '03',
                  title: 'GET YOUR SOLUTION',
                  description:
                    'View the final matrix, variable values, and complete step-by-step solution.',
                  icon: CheckCircle2,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="group rounded-2xl border border-[#E5EDE7] bg-[#F8FAF9] p-6 transition hover:-translate-y-0.5 hover:border-[#10B981]/50 hover:bg-white hover:shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold tracking-widest text-[#166534]">
                        STEP {item.step}
                      </span>
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#166534] shadow-xs ring-1 ring-[#E5EDE7] transition group-hover:bg-[#166534] group-hover:text-white">
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>
                    <h3 className="mt-4 text-sm font-bold tracking-wide text-[#17231C]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#17231C]/75">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Developer Section */}
        <section id="developer" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="rounded-2xl border border-[#E5EDE7] bg-[#0B1712] p-8 text-white shadow-sm sm:p-10">
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#A7F3D0]/30 bg-[#166534]/50 text-[#A7F3D0]">
                  <User className="h-7 w-7" />
                </div>
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#A7F3D0]">
                    About the Developer
                  </span>
                  <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">
                    Jairus Coronel
                  </h2>
                  <p className="mt-1 text-sm text-white/75">
                    Role: <span className="font-medium text-white">Student Developer</span>
                  </p>
                  <p className="mt-1 text-sm text-white/75">
                    Project:{' '}
                    <span className="font-medium text-[#A7F3D0]">
                      MatrixSolve — Semestral Project for Artificial Intelligence
                    </span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onEnterApp}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#10B981] px-6 py-3 text-sm font-semibold text-[#0B1712] transition hover:bg-[#A7F3D0] focus:outline-none focus:ring-2 focus:ring-[#A7F3D0]"
              >
                Launch MatrixSolve
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
