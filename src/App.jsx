import { useEffect, useState } from 'react';
import {
  connectNode,
  createInitialState,
  resetPlanisphere,
  rotateCompass,
  rotateRing,
  selectRing,
  setCompassBearing,
  tickTimer,
  togglePause,
} from './game/engine.js';
import { LEVELS } from './game/constants.js';
import { CelestialBackdrop } from './components/CelestialBackdrop.jsx';
import { MainMenu } from './components/MainMenu.jsx';
import { LevelSelect } from './components/LevelSelect.jsx';
import { HudBar } from './components/HudBar.jsx';
import { PlanisphereCanvas } from './components/PlanisphereCanvas.jsx';
import { ControlPanel } from './components/ControlPanel.jsx';
import { PauseMenu } from './components/PauseMenu.jsx';
import { ResultModal } from './components/ResultModal.jsx';

export default function App() {
  const [screen, setScreen] = useState('menu'); // 'menu' | 'levels' | 'game'
  const [activeModal, setActiveModal] = useState(null);
  const [unlockedLevel, setUnlockedLevel] = useState(1);
  const [starsByLevel, setStarsByLevel] = useState({ 1: 0, 2: 0, 3: 0 });
  const [settings, setSettings] = useState({
    soundEnabled: true,
    musicVolume: 70,
    difficulty: 'Navigator',
    animationsEnabled: true,
  });
  const [gameState, setGameState] = useState(() => createInitialState(1));

  useEffect(() => {
    if (
      screen !== 'game' ||
      gameState.status === 'paused' ||
      gameState.status === 'completed' ||
      gameState.status === 'gameover'
    ) {
      return undefined;
    }

    const timer = setInterval(() => {
      setGameState((prev) => tickTimer(prev));
    }, 1000);

    return () => clearInterval(timer);
  }, [screen, gameState.status]);

  useEffect(() => {
    if (gameState.status === 'completed') {
      handleCompleteLevel(gameState.levelId, gameState.starsCollected);
    }
  }, [gameState.status, gameState.levelId, gameState.starsCollected]);

  const handleMenuAction = (actionId) => {
    if (actionId === 'start') {
      setActiveModal(null);
      setGameState(createInitialState(unlockedLevel));
      setScreen('game');
      return;
    }
    if (actionId === 'levels') {
      setActiveModal(null);
      setScreen('levels');
      return;
    }
    setActiveModal(actionId);
  };

  const handleSelectLevel = (levelId) => {
    if (levelId > unlockedLevel) return;
    setGameState(createInitialState(levelId));
    setScreen('game');
  };

  const handleCompleteLevel = (levelId, starsEarned) => {
    setStarsByLevel((prev) => ({
      ...prev,
      [levelId]: Math.max(prev[levelId] || 0, starsEarned),
    }));
    if (levelId >= unlockedLevel && levelId < LEVELS.length) {
      setUnlockedLevel(levelId + 1);
    }
  };

  const handleSelectRing = (ringId) => {
    setGameState((prev) => selectRing(prev, ringId));
  };

  const handleRotate = (ringId, direction) => {
    setGameState((prev) => rotateRing(prev, ringId, direction));
  };

  const handleRotateCompass = (deltaDeg) => {
    setGameState((prev) => rotateCompass(prev, deltaDeg));
  };

  const handleSetCompassBearing = (deg) => {
    setGameState((prev) => setCompassBearing(prev, deg));
  };

  const handleConnectNode = (nodeId) => {
    setGameState((prev) => connectNode(prev, nodeId));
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

      {screen === 'menu' && (
        <MainMenu
          activeModal={activeModal}
          settings={settings}
          onChangeSettings={setSettings}
          onAction={handleMenuAction}
          onCloseModal={() => setActiveModal(null)}
        />
      )}

      {screen === 'levels' && (
        <LevelSelect
          unlockedLevel={unlockedLevel}
          starsByLevel={starsByLevel}
          onSelectLevel={handleSelectLevel}
          onBack={() => setScreen('menu')}
        />
      )}

      {screen === 'game' && (
        <div className="app-shell">
          <HudBar
            gameState={gameState}
            onReset={handleReset}
            onTogglePause={handleTogglePause}
            onBackToMenu={() => setScreen('menu')}
            onCompleteLevel={handleCompleteLevel}
          />

          <main className="main-layout">
            <div className="canvas-column">
              {gameState.pathError && (
                <div className="path-feedback is-error" role="alert">
                  {gameState.pathError}
                </div>
              )}
              {gameState.portalActive && (
                <div className="path-feedback is-success" role="status">
                  Sky Portal Activated! Celestial route complete.
                </div>
              )}
              <PlanisphereCanvas
                gameState={gameState}
                onRotateCompass={handleRotateCompass}
                onSetCompassBearing={handleSetCompassBearing}
                onConnectNode={handleConnectNode}
              />
            </div>
            <ControlPanel
              rings={gameState.rings}
              selectedRingId={gameState.selectedRingId}
              compassBearingDeg={gameState.compassBearingDeg}
              onSelectRing={handleSelectRing}
              onRotate={handleRotate}
              onRotateCompass={handleRotateCompass}
            />
          </main>

          {gameState.status === 'paused' && (
            <PauseMenu
              settings={settings}
              onChangeSettings={setSettings}
              onResume={handleTogglePause}
              onRestart={handleReset}
              onMainMenu={() => setScreen('menu')}
            />
          )}

          {(gameState.status === 'completed' || gameState.status === 'gameover') && (
            <ResultModal
              gameState={gameState}
              onNextLevel={() => handleSelectLevel(gameState.levelId + 1)}
              onRetry={handleReset}
              onMainMenu={() => setScreen('menu')}
            />
          )}
        </div>
      )}
    </>
  );
}
