export const GAME_META = {
  title: 'COMPASS PLANISPHERE',
  code: 'G1016',
  version: '0.1.0',
};

export const CANVAS_CONFIG = {
  width: 640,
  height: 640,
  backgroundColor: '#070b14',
};

export const RING_DEFINITIONS = [
  { id: 'outer', label: 'Outer Azimuth', radius: 250, stepDeg: 15, color: '#38bdf8' },
  { id: 'middle', label: 'Middle Ecliptic', radius: 185, stepDeg: 30, color: '#818cf8' },
  { id: 'inner', label: 'Inner Horizon', radius: 120, stepDeg: 45, color: '#f59e0b' },
];
