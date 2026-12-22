import { Volume2, Music, Gauge, Sparkles } from 'lucide-react';

const DIFFICULTIES = ['Initiate', 'Navigator', 'Master'];

export function SettingsPanel({ settings, onChange }) {
  const update = (key, value) => {
    onChange({ ...settings, [key]: value });
  };

  return (
    <div className="settings-panel">
      <div className="setting-row">
        <div className="setting-info">
          <Volume2 size={16} className="metric-icon cyan" />
          <span>Sound Effects</span>
        </div>
        <button
          type="button"
          className={`toggle-pill ${settings.soundEnabled ? 'is-on' : ''}`}
          onClick={() => update('soundEnabled', !settings.soundEnabled)}
          aria-pressed={settings.soundEnabled}
        >
          {settings.soundEnabled ? 'ON' : 'OFF'}
        </button>
      </div>

      <div className="setting-row">
        <div className="setting-info">
          <Music size={16} className="metric-icon gold" />
          <span>Music Volume ({settings.musicVolume}%)</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={settings.musicVolume}
          onChange={(e) => update('musicVolume', Number(e.target.value))}
          className="celestial-slider"
          aria-label="Music Volume"
        />
      </div>

      <div className="setting-row">
        <div className="setting-info">
          <Gauge size={16} className="metric-icon amber" />
          <span>Difficulty</span>
        </div>
        <div className="segmented-control">
          {DIFFICULTIES.map((diff) => (
            <button
              key={diff}
              type="button"
              className={`seg-btn ${settings.difficulty === diff ? 'is-active' : ''}`}
              onClick={() => update('difficulty', diff)}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>

      <div className="setting-row">
        <div className="setting-info">
          <Sparkles size={16} className="metric-icon gold" />
          <span>Celestial Animations</span>
        </div>
        <button
          type="button"
          className={`toggle-pill ${settings.animationsEnabled ? 'is-on' : ''}`}
          onClick={() => update('animationsEnabled', !settings.animationsEnabled)}
          aria-pressed={settings.animationsEnabled}
        >
          {settings.animationsEnabled ? 'FULL' : 'REDUCED'}
        </button>
      </div>
    </div>
  );
}
