import { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { Solver } from './components/Solver';

export function App() {
  const [view, setView] = useState<'landing' | 'app'>('landing');

  const handleEnterApp = () => {
    setView('app');
    window.scrollTo(0, 0);
  };

  const handleBackToLanding = () => {
    setView('landing');
    window.scrollTo(0, 0);
  };

  return view === 'landing' ? (
    <LandingPage onEnterApp={handleEnterApp} />
  ) : (
    <Solver onBackToLanding={handleBackToLanding} />
  );
}

export default App;
