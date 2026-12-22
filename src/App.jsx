import { useEffect, useState } from 'react';
import {
  createInitialState,
  resetPlanisphere,
  rotateRing,
  selectRing,
  togglePause,
} from './game/engine.js';
import { CelestialBackdrop } from './components/CelestialBackdrop.jsx';
import { MainMenu } from './components/MainMenu.jsx';
import { HudBar } from './components/HudBar.jsx';
import { PlanisphereCanvas } from './components/PlanisphereCanvas.jsx';
import { ControlPanel } from './components/ControlPanel.jsx';

export default function App() {
  const [screen, setScreen] = useState('menu');
  const [activeModal, setActiveModal] = useState(null);
  const [gameState, setGameState] = useState(() => createInitialState(1));

  useEffect(() => {
    if (screen !== 'game' || gameState.status === 'paused') return undefined;

    const timer = setInterval(() => {
      setGameState((prev) => {
        if (prev.status === 'paused' || prev.timeRemaining <= 0) return prev;
        return { ...prev, timeRemaining: prev.timeRemaining - 1 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [screen, gameState.status]);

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

  const handleTogglePause = () => {
    setGameState((prev) => togglePause(prev));
  };

  const handleReset = () => {
    setGameState((prev) => resetPlanisphere(prev.levelId));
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
            gameState={gameState}
            onReset={handleReset}
            onTogglePause={handleTogglePause}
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
