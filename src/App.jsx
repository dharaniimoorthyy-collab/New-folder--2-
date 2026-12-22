import { useState } from 'react';
import {
  createInitialState,
  resetPlanisphere,
  rotateRing,
  selectRing,
} from './game/engine.js';
import { CelestialBackdrop } from './components/CelestialBackdrop.jsx';
import { MainMenu } from './components/MainMenu.jsx';
import { HudBar } from './components/HudBar.jsx';
import { PlanisphereCanvas } from './components/PlanisphereCanvas.jsx';
import { ControlPanel } from './components/ControlPanel.jsx';

export default function App() {
  const [screen, setScreen] = useState('menu');
  const [activeModal, setActiveModal] = useState(null);
  const [gameState, setGameState] = useState(() => createInitialState());

  const handleMenuAction = (actionId) => {
    if (actionId === 'start') {
      setActiveModal(null);
      setScreen('game');
      return;
    }
    setActiveModal(actionId);
  };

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
    <>
      <CelestialBackdrop />

      {screen === 'menu' ? (
        <MainMenu
          activeModal={activeModal}
          onAction={handleMenuAction}
          onCloseModal={() => setActiveModal(null)}
        />
      ) : (
        <div className="app-shell">
          <HudBar
            moves={gameState.moves}
            status={gameState.status}
            onReset={handleReset}
            onBackToMenu={() => setScreen('menu')}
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
      )}
    </>
  );
}
