import { Compass, RotateCcw, ArrowLeft } from 'lucide-react';
import { GAME_META } from '../game/constants.js';

export function HudBar({ moves, status, onReset, onBackToMenu }) {
  return (
    <header className="hud-bar">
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
        <Compass className="hud-icon" size={22} />
        <div>
          <h1 className="hud-title">{GAME_META.title}</h1>
          <span className="hud-code">[{GAME_META.code}]</span>
        </div>
      </div>

      <div className="hud-stats">
        <div className="hud-stat">
          <span className="hud-stat-label">STATUS</span>
          <span className="hud-stat-value">{status.toUpperCase()}</span>
        </div>
        <div className="hud-stat">
          <span className="hud-stat-label">MOVES</span>
          <span className="hud-stat-value">{moves}</span>
        </div>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onReset}
          title="Reset Planisphere"
        >
          <RotateCcw size={16} />
          <span>Reset</span>
        </button>
      </div>
    </header>
  );
}
