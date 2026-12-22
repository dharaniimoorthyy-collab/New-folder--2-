import {
  ArrowLeft,
  Clock,
  Compass,
  Flame,
  MapPin,
  Pause,
  Play,
  RotateCcw,
  Star,
  Target,
} from 'lucide-react';
import { GAME_META, LEVELS } from '../game/constants.js';

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function getCardinalDirection(deg) {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const index = Math.round((((deg % 360) + 360) % 360) / 45) % 8;
  return dirs[index];
}

export function HudBar({
  gameState,
  onReset,
  onTogglePause,
  onBackToMenu,
}) {
  const level = LEVELS.find((l) => l.id === gameState.levelId) || LEVELS[0];
  const isPaused = gameState.status === 'paused';
  const isLowTime = gameState.timeRemaining <= 20;
  const cardinal = getCardinalDirection(gameState.compassBearingDeg);

  return (
    <header className="hud-container">
      {/* Top Row: Brand, Level, Timer, Controls */}
      <div className="hud-top-row">
        <div className="hud-brand">
          {onBackToMenu && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onBackToMenu}
              title="Back to Main Menu"
            >
              <ArrowLeft size={16} />
              <span>Menu</span>
            </button>
          )}
          <div className="hud-level-badge">
            <span className="hud-level-num">LEVEL {level.id}/3</span>
            <span className="hud-level-name">{level.name}</span>
          </div>
        </div>

        <div className="hud-controls">
          <div className={`hud-timer ${isLowTime ? 'is-low' : ''}`}>
            <Clock size={16} />
            <span>{formatTime(gameState.timeRemaining)}</span>
          </div>

          <button
            type="button"
            className={`btn btn-secondary ${isPaused ? 'is-paused' : ''}`}
            onClick={onTogglePause}
            title={isPaused ? 'Resume Game' : 'Pause Game'}
          >
            {isPaused ? <Play size={16} /> : <Pause size={16} />}
            <span>{isPaused ? 'Resume' : 'Pause'}</span>
          </button>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={onReset}
            title="Reset Planisphere"
          >
            <RotateCcw size={16} />
          </button>
        </div>
      </div>

      {/* Middle Row: Telemetry & Indicators */}
      <div className="hud-metrics-grid">
        <div className="hud-metric-card">
          <Compass size={16} className="metric-icon cyan" />
          <div className="metric-body">
            <span className="metric-label">COMPASS</span>
            <span className="metric-value">
              {gameState.compassBearingDeg}° {cardinal}
            </span>
          </div>
        </div>

        <div className="hud-metric-card">
          <MapPin size={16} className="metric-icon gold" />
          <div className="metric-body">
            <span className="metric-label">DESTINATION</span>
            <span className="metric-value">{level.targetDestination}</span>
          </div>
        </div>

        <div className="hud-metric-card">
          <Flame size={16} className="metric-icon amber" />
          <div className="metric-body">
            <span className="metric-label">COMBO / SCORE</span>
            <span
              key={gameState.combo}
              className={`metric-value ${gameState.combo > 1 ? 'combo-pop' : ''}`}
            >
              x{gameState.combo} · {gameState.score}
            </span>
          </div>
        </div>

        <div className="hud-metric-card">
          <div className="star-row" aria-label={`Stars collected: ${gameState.starsCollected} of 3`}>
            {[1, 2, 3].map((starIndex) => (
              <Star
                key={starIndex}
                size={16}
                className={
                  starIndex <= gameState.starsCollected
                    ? 'star-filled'
                    : 'star-empty'
                }
                fill={
                  starIndex <= gameState.starsCollected ? 'currentColor' : 'none'
                }
              />
            ))}
          </div>
          <div className="metric-body">
            <span className="metric-label">STARS</span>
            <span className="metric-value">{gameState.starsCollected} / 3</span>
          </div>
        </div>
      </div>

      {/* Bottom Row: Mission Objective & Puzzle Progress */}
      <div className="hud-bottom-row">
        <div className="hud-objective">
          <Target size={15} className="metric-icon gold" />
          <span className="objective-label">{GAME_META.code} OBJECTIVE:</span>
          <span className="objective-text">{level.objective}</span>
        </div>

        <div className="hud-progress-wrap">
          <div className="progress-header">
            <span className="metric-label">ALIGNMENT PROGRESS</span>
            <span className="progress-pct">{gameState.puzzleProgress}%</span>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${gameState.puzzleProgress}%` }}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
