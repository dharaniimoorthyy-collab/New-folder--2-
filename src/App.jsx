import { useState } from 'react';
import {
  createInitialState,
  resetPlanisphere,
  rotateRing,
  selectRing,
} from './game/engine.js';
import { HudBar } from './components/HudBar.jsx';
import { PlanisphereCanvas } from './components/PlanisphereCanvas.jsx';
import { ControlPanel } from './components/ControlPanel.jsx';

export default function App() {
  const [gameState, setGameState] = useState(() => createInitialState());

  const handleSelectRing = (ringId) => {
    setGameState((prev) => selectRing(prev, ringId));
  };

  const handleRotate = (ringId, direction) => {
    setGameState((prev) => rotateRing(prev, ringId, direction));
  };

  const handleReset = () => {
    setGameState(resetPlanisphere());
  };

  return (
    <div className="app-shell">
      <HudBar
        moves={gameState.moves}
        status={gameState.status}
        onReset={handleReset}
      />

      <main className="main-layout">
        <PlanisphereCanvas gameState={gameState} />
        <ControlPanel
          rings={gameState.rings}
          selectedRingId={gameState.selectedRingId}
          onSelectRing={handleSelectRing}
          onRotate={handleRotate}
        />
      </main>
    </div>
  );
}
