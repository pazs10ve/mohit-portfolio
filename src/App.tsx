import { useState, useCallback } from 'react';
import NeuralBackground from './components/NeuralBackground';
import BootSequence from './components/BootSequence';
import Terminal from './components/Terminal';

export default function App() {
  const [booted, setBooted] = useState(false);

  const handleBootComplete = useCallback(() => {
    setBooted(true);
  }, []);

  return (
    <>
      {/* Neural network background */}
      <NeuralBackground />

      {/* CRT scanline overlay */}
      <div className="crt-overlay" />

      {/* Boot sequence */}
      {!booted && <BootSequence onComplete={handleBootComplete} />}

      {/* Main terminal */}
      {booted && <Terminal />}
    </>
  );
}
