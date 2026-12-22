import {
  Compass,
  Play,
  Map,
  BookOpen,
  Settings,
  Award,
  X,
} from 'lucide-react';
import { GAME_META } from '../game/constants.js';
import { SettingsPanel } from './SettingsPanel.jsx';

const MENU_ITEMS = [
  { id: 'start', label: 'Start Game', icon: Play, primary: true },
  { id: 'levels', label: 'Level Selection', icon: Map },
  { id: 'howToPlay', label: 'How to Play', icon: BookOpen },
  { id: 'settings', label: 'Settings', icon: Settings },
  { id: 'credits', label: 'Credits', icon: Award },
];

export function MainMenu({
  activeModal,
  settings,
  onChangeSettings,
  onAction,
  onCloseModal,
}) {
  return (
    <div className="menu-overlay">
      <div className="menu-card">
        <div className="menu-emblem">
          <div className="emblem-ring" />
          <Compass className="emblem-icon" size={44} strokeWidth={1.6} />
        </div>

        <div className="menu-header">
          <span className="menu-subtitle">CELESTIAL NAVIGATION PUZZLE</span>
          <h1 className="menu-title">{GAME_META.title}</h1>
          <span className="menu-code">ARCHIVE [{GAME_META.code}]</span>
        </div>

        <nav className="menu-actions" aria-label="Main Menu">
          {MENU_ITEMS.map(({ id, label, icon: Icon, primary }) => (
            <button
              key={id}
              type="button"
              className={`menu-btn ${primary ? 'menu-btn-primary' : ''}`}
              onClick={() => onAction(id)}
            >
              <Icon size={18} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
      </div>

      {activeModal && (
        <div className="modal-backdrop" onClick={onCloseModal}>
          <div
            className="modal-card"
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2 className="modal-title">{getModalTitle(activeModal)}</h2>
              <button
                type="button"
                className="modal-close"
                onClick={onCloseModal}
                aria-label="Close dialog"
              >
                <X size={18} />
              </button>
            </div>
            <div className="modal-body">
              {activeModal === 'settings' ? (
                <SettingsPanel settings={settings} onChange={onChangeSettings} />
              ) : (
                renderModalContent(activeModal)
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function getModalTitle(modalId) {
  switch (modalId) {
    case 'levels':
      return 'Level Selection';
    case 'howToPlay':
      return 'How to Play';
    case 'settings':
      return 'Settings';
    case 'credits':
      return 'Credits';
    default:
      return '';
  }
}

function renderModalContent(modalId) {
  switch (modalId) {
    case 'levels':
      return (
        <p className="modal-text">
          Sector charts and constellation levels will be unlocked here in the
          full release.
        </p>
      );
    case 'howToPlay':
      return (
        <p className="modal-text">
          Select concentric planisphere rings and rotate them to align celestial
          bearings with the golden compass needle.
        </p>
      );
    case 'settings':
      return (
        <p className="modal-text">
          Audio, visual effects, and control preferences will be configurable
          here.
        </p>
      );
    case 'credits':
      return (
        <p className="modal-text">
          COMPASS PLANISPHERE [G1016] — Built with React, Vite, HTML5 Canvas,
          CSS3, and Lucide React.
        </p>
      );
    default:
      return null;
  }
}
