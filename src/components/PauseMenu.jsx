import { useState } from 'react';
import {
  Play,
  RotateCcw,
  Home,
  Settings,
  BookOpen,
  ArrowLeft,
} from 'lucide-react';
import { SettingsPanel } from './SettingsPanel.jsx';

export function PauseMenu({
  settings,
  onChangeSettings,
  onResume,
  onRestart,
  onMainMenu,
}) {
  const [subView, setSubView] = useState('main'); // 'main' | 'settings' | 'howToPlay'

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Game Paused">
      <div className="modal-card pause-card">
        <div className="modal-header">
          {subView !== 'main' ? (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setSubView('main')}
            >
              <ArrowLeft size={15} />
              <span>Back</span>
            </button>
          ) : (
            <span className="pause-badge">SYSTEM PAUSED</span>
          )}
          <h2 className="modal-title">
            {subView === 'settings'
              ? 'Settings'
              : subView === 'howToPlay'
                ? 'How to Play'
                : 'Navigation Paused'}
          </h2>
        </div>

        {subView === 'main' && (
          <div className="pause-actions">
            <button
              type="button"
              className="menu-btn menu-btn-primary"
              onClick={onResume}
            >
              <Play size={18} />
              <span>Resume</span>
            </button>
            <button
              type="button"
              className="menu-btn"
              onClick={onRestart}
            >
              <RotateCcw size={18} />
              <span>Restart Level</span>
            </button>
            <button
              type="button"
              className="menu-btn"
              onClick={() => setSubView('settings')}
            >
              <Settings size={18} />
              <span>Settings</span>
            </button>
            <button
              type="button"
              className="menu-btn"
              onClick={() => setSubView('howToPlay')}
            >
              <BookOpen size={18} />
              <span>How to Play</span>
            </button>
            <button
              type="button"
              className="menu-btn"
              onClick={onMainMenu}
            >
              <Home size={18} />
              <span>Main Menu</span>
            </button>
          </div>
        )}

        {subView === 'settings' && (
          <SettingsPanel settings={settings} onChange={onChangeSettings} />
        )}

        {subView === 'howToPlay' && (
          <p className="modal-text">
            Select concentric planisphere rings and rotate them clockwise or
            counter-clockwise to align celestial bearings with the golden
            compass needle before the timer expires.
          </p>
        )}
      </div>
    </div>
  );
}
