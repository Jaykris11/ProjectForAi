import React from 'react';
import { ArrowLeft, ArrowRight, Grid3X3 } from 'lucide-react';

export type AppTab = 'solver' | 'how-to-use' | 'about';

interface NavbarProps {
  mode: 'landing' | 'app';
  activeTab?: AppTab;
  onSelectTab?: (tab: AppTab) => void;
  onEnterApp?: () => void;
  onBackToLanding?: () => void;
}

const APP_TABS: { id: AppTab; label: string }[] = [
  { id: 'solver', label: 'Solver' },
  { id: 'how-to-use', label: 'How to Use' },
  { id: 'about', label: 'About' },
];

export const Navbar: React.FC<NavbarProps> = ({
  mode,
  activeTab = 'solver',
  onSelectTab,
  onEnterApp,
  onBackToLanding,
}) => {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E5EDE7] bg-[#F8FAF9]/90 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-2">
          {/* Brand */}
          <button
            type="button"
            onClick={mode === 'app' ? onBackToLanding : undefined}
            className="flex shrink-0 items-center gap-2.5 text-left focus:outline-none"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#166534] text-white shadow-xs">
              <Grid3X3 className="h-5 w-5" />
            </div>
            <div>
              <span className="text-base font-bold tracking-tight text-[#17231C]">
                MatrixSolve
              </span>
              <span className="hidden text-[11px] font-medium text-[#166534] sm:block">
                Gaussian Elimination
              </span>
            </div>
          </button>

          {/* Navigation Links */}
          {mode === 'landing' ? (
            <nav className="flex items-center gap-1 sm:gap-6">
              <a
                href="#about-project"
                className="hidden rounded-md px-2.5 py-1.5 text-sm font-medium text-[#17231C]/75 transition hover:text-[#166534] md:inline-block"
              >
                About Project
              </a>
              <a
                href="#how-it-works"
                className="hidden rounded-md px-2.5 py-1.5 text-sm font-medium text-[#17231C]/75 transition hover:text-[#166534] md:inline-block"
              >
                How It Works
              </a>
              <a
                href="#developer"
                className="hidden rounded-md px-2.5 py-1.5 text-sm font-medium text-[#17231C]/75 transition hover:text-[#166534] md:inline-block"
              >
                Developer
              </a>
              <button
                type="button"
                onClick={onEnterApp}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#166534] px-4 py-2 text-sm font-medium text-white shadow-xs transition hover:bg-[#14532d] focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:ring-offset-2"
              >
                Go to App
                <ArrowRight className="h-4 w-4" />
              </button>
            </nav>
          ) : (
            <nav className="flex items-center gap-2">
              <div className="hidden items-center rounded-lg border border-[#E5EDE7] bg-white p-1 sm:flex">
                {APP_TABS.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => onSelectTab?.(tab.id)}
                      className={`whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium transition ${
                        isActive
                          ? 'bg-[#166534] text-white shadow-xs'
                          : 'text-[#17231C]/75 hover:bg-[#F8FAF9] hover:text-[#166534]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={onBackToLanding}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E5EDE7] bg-white px-3 py-1.5 text-xs font-medium text-[#17231C]/80 transition hover:border-[#166534]/30 hover:text-[#166534] sm:text-sm"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Back to Introduction</span>
                <span className="sm:hidden">Intro</span>
              </button>
            </nav>
          )}
        </div>

        {/* Mobile App Tabs Row */}
        {mode === 'app' && (
          <div className="flex items-center gap-1 border-t border-[#E5EDE7] py-2 sm:hidden">
            {APP_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab?.(tab.id)}
                  className={`flex-1 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-center text-xs font-medium transition ${
                    isActive
                      ? 'bg-[#166534] text-white shadow-xs'
                      : 'bg-white text-[#17231C]/75 ring-1 ring-[#E5EDE7] hover:text-[#166534]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
};
