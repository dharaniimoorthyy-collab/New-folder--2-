import { ArrowLeft, Compass, Lock, Play, Sparkles, Star } from 'lucide-react';
import { LEVELS } from '../game/constants.js';

export function LevelSelect({
  unlockedLevel,
  starsByLevel,
  onSelectLevel,
  onBack,
}) {
  return (
    <div className="level-select-shell">
      <header className="level-select-header">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onBack}
        >
          <ArrowLeft size={16} />
          <span>Back to Menu</span>
        </button>
        <h1 className="level-select-title">CELESTIAL CHART &amp; SECTORS</h1>
      </header>

      <section className="story-intro-card" aria-label="Story Introduction">
        <div className="story-icon-wrap">
          <Sparkles size={22} className="story-icon" />
        </div>
        <div className="story-content">
          <h2 className="story-heading">The Celestial Navigator&apos;s Oath</h2>
          <p className="story-text">
            As a Celestial Navigator, you command the ancient Compass
            Planisphere. Rotate the star masks, discover hidden constellations,
            connect the true navigation paths, and open each sky portal to guide
            your vessel to its destination.
          </p>
        </div>
      </section>

      <section className="levels-grid" aria-label="Puzzle Levels">
        {LEVELS.map((level) => {
          const isUnlocked = level.id <= unlockedLevel;
          const starsEarned = starsByLevel[level.id] || 0;

          return (
            <article
              key={level.id}
              className={`level-card ${isUnlocked ? 'is-unlocked' : 'is-locked'}`}
            >
              <div
                className="level-thumbnail"
                style={{ '--thumb-accent': level.accentColor }}
              >
                <div className="thumb-orbit" />
                <Compass
                  size={34}
                  className="thumb-compass"
                  strokeWidth={1.5}
                />
                {!isUnlocked && (
                  <div className="thumb-lock-overlay">
                    <Lock size={24} />
                  </div>
                )}
                <span className={`difficulty-badge diff-${level.difficulty.toLowerCase()}`}>
                  {level.difficulty}
                </span>
              </div>

              <div className="level-card-body">
                <div className="level-card-top">
                  <span className="level-sector">SECTOR 0{level.id}</span>
                  <div
                    className="star-row"
                    aria-label={`${starsEarned} of 3 stars`}
                  >
                    {[1, 2, 3].map((idx) => (
                      <Star
                        key={idx}
                        size={15}
                        className={
                          idx <= starsEarned ? 'star-filled' : 'star-empty'
                        }
                        fill={idx <= starsEarned ? 'currentColor' : 'none'}
                      />
                    ))}
                  </div>
                </div>

                <h3 className="level-card-title">{level.name}</h3>
                <p className="level-card-desc">{level.description}</p>

                <div className="level-card-footer">
                  <span className="level-dest">
                    Dest: {level.targetDestination}
                  </span>
                  <button
                    type="button"
                    className={`btn ${isUnlocked ? 'btn-primary' : 'btn-secondary'}`}
                    disabled={!isUnlocked}
                    onClick={() => onSelectLevel(level.id)}
                  >
                    {isUnlocked ? (
                      <>
                        <Play size={15} />
                        <span>Launch</span>
                      </>
                    ) : (
                      <>
                        <Lock size={15} />
                        <span>Locked</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
