import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#E5EDE7] bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-center sm:flex-row sm:px-6 sm:text-left">
        <p className="text-sm font-medium text-[#17231C]/80">
          MatrixSolve © 2026 | Developed by Jairus Coronel
        </p>
        <p className="text-xs text-[#17231C]/55">
          Semestral Project — Artificial Intelligence
        </p>
      </div>
    </footer>
  );
};
