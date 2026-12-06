# MatrixSolve

**Solving Linear Systems Using Gaussian Elimination: A Web-Based Gaussian Elimination Solver for Linear Systems and Matrix Operations**

Developed by **Jairus Coronel** — *Semestral Project for Artificial Intelligence*.

## Overview

MatrixSolve is an interactive educational web application designed to help students understand and solve systems of linear equations ($2 \times 2$ up to $5 \times 5$) using **Gaussian Elimination** with partial pivoting. Instead of returning only a final answer, MatrixSolve displays every elementary row operation, explains why each step is performed, transforms the augmented matrix to Row Echelon Form (REF), and verifies the final solution by substituting values back into the original equations.

## Features

- **Introduction Landing Page**: Project overview, explanation of Gaussian Elimination and elementary row operations, workflow guide, and developer profile.
- **Interactive Equation Input**: Structured numerical inputs for $2 \times 2$, $3 \times 3$, $4 \times 4$, and $5 \times 5$ linear systems with negative number and decimal support, input validation, and a live `[A | b]` augmented matrix preview.
- **Gaussian Elimination Engine**:
  - Forward elimination with **partial pivoting** for numerical stability and zero-pivot handling
  - Clear notation for elementary row operations (`R1 ↔ R2`, `R1 → kR1`, `R2 → R2 - kR1`)
  - Step-by-step explanations and Row Echelon Form (REF) output
  - Back substitution phase for unique solutions
- **Solution Classification**:
  - **Unique Solution** (with substituted equation verification)
  - **Infinitely Many Solutions** (rank-deficient / dependent systems)
  - **No Solution** (inconsistent systems)
- **Study & Productivity Tools**:
  - Predefined example problems (2-variable, 3-variable, and row-swap systems)
  - `All Steps` and `Step-by-Step` (`Previous` / `Next`) navigation modes
  - One-click **Copy Results** to clipboard
  - Responsive layout for desktop, tablet, and mobile devices

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Testing**: Vitest

## Project Structure

```text
src/
├── algorithms/
│   ├── __tests__/
│   │   └── gaussianElimination.test.ts
│   ├── gaussianElimination.ts
│   ├── matrixOperations.ts
│   └── solutionClassification.ts
├── components/
│   ├── Footer.tsx
│   ├── LandingPage.tsx
│   ├── MatrixDisplay.tsx
│   ├── MatrixInput.tsx
│   ├── Navbar.tsx
│   ├── ResultCard.tsx
│   ├── SolutionSteps.tsx
│   └── Solver.tsx
├── data/
│   └── examples.ts
├── App.tsx
├── index.css
└── main.tsx
```

## Installation & Local Development

1. Clone the repository:
   ```bash
   git clone https://github.com/Jaykris11/ProjectForAi.git
   cd ProjectForAi
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Run unit tests for the Gaussian Elimination engine:
   ```bash
   npm test
   ```

5. Build for production (Vercel-compatible):
   ```bash
   npm run build
   ```

## Screenshots

> Add screenshots of the Landing Page, Solver Workspace, and Step-by-Step Solution view here after deployment.

---

MatrixSolve © 2026 | Developed by Jairus Coronel
