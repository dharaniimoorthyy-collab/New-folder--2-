import { ArrowRight, Home, RotateCcw, Star, Trophy, AlertTriangle } from 'lucide-react';
import { LEVELS } from '../game/constants.js';

export function ResultModal({
  gameState,
  onNextLevel,
  onRetry,
  onMainMenu,
}) {
  const isWin = gameState.status === 'completed';
  const hasNextLevel = gameState.levelId < LEVELS.length;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card result-card">
        <div className="result-icon-wrap">
          {isWin ? (
            <Trophy size={36} className="metric-icon gold" />
          ) : (
            <AlertTriangle size={36} className="metric-icon amber" />
          )}
        </div>

        <h2 className="modal-title result-title">
          {isWin ? 'Sky Portal Opened!' : 'Time Expired'}
        </h2>
        <p className="modal-text">
          {isWin
            ? 'You aligned the constellations and charted the true celestial path.'
            : 'The celestial alignment window closed before the portal could open.'}
        </p>

        {isWin && (
          <div className="result-stars" aria-label={`Earned ${gameState.starsCollected} of 3 stars`}>
            {[1, 2, 3].map((idx) => (
              <Star
                key={idx}
                size={28}
                className={
                  idx <= gameState.starsCollected ? 'star-filled' : 'star-empty'
                }
                fill={idx <= gameState.starsCollected ? 'currentColor' : 'none'}
              />
            ))}
          </div>
        )}

        <div className="result-stats">
          <div className="result-stat">
            <span className="metric-label">SCORE</span>
            <span className="metric-value">{gameState.score}</span>
          </div>
          <div className="result-stat">
            <span className="metric-label">MOVES</span>
            <span className="metric-value">{gameState.moves}</span>
          </div>
          <div className="result-stat">
            <span className="metric-label">TIME LEFT</span>
            <span className="metric-value">{gameState.timeRemaining}s</span>
          </div>
        </div>

        <div className="pause-actions">
          {isWin && hasNextLevel && (
            <button
              type="button"
              className="menu-btn menu-btn-primary"
              onClick={onNextLevel}
            >
              <span>Next Sector</span>
              <ArrowRight size={18} />
            </button>
          )}
          <button type="button" className="menu-btn" onClick={onRetry}>
            <RotateCcw size={18} />
            <span>Retry Level</span>
          </button>
          <button type="button" className="menu-btn" onClick={onMainMenu}>
            <Home size={18} />
            <span>Main Menu</span>
          </button>
        </div>
      </div>
    </div>
  );
}
