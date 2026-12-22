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

export const LEVELS = [
  {
    id: 1,
    name: 'Sector I: North Star',
    difficulty: 'Initiate',
    targetDestination: 'Polaris Beacon',
    description:
      'Rotate the outer star mask to align the Polaris constellation and open the first sky portal.',
    objective: 'Align the outer azimuth ring to 0° North.',
    timeLimitSec: 120,
    targetBearingDeg: 0,
    accentColor: '#38bdf8',
    nodes: [
      { id: 'start', label: 'Origin', type: 'start', x: 320, y: 500 },
      { id: 'dir-1', label: 'North Gate', type: 'direction', x: 320, y: 390 },
      { id: 'star-1', label: 'Polaris', type: 'star', x: 320, y: 210 },
      { id: 'destination', label: 'Polaris Portal', type: 'destination', x: 320, y: 110 },
    ],
  },
  {
    id: 2,
    name: 'Sector II: Orionis',
    difficulty: 'Navigator',
    targetDestination: 'Orionis Gate',
    description:
      'Synchronize dual celestial rings to trace Orionis’ belt and bridge the astral navigation path.',
    objective: 'Synchronize azimuth and ecliptic rings to 45° NE.',
    timeLimitSec: 150,
    targetBearingDeg: 45,
    accentColor: '#818cf8',
    nodes: [
      { id: 'start', label: 'Origin', type: 'start', x: 170, y: 470 },
      { id: 'dir-1', label: 'NE Vector', type: 'direction', x: 250, y: 390 },
      { id: 'star-1', label: 'Alnilam', type: 'star', x: 390, y: 250 },
      { id: 'destination', label: 'Orionis Portal', type: 'destination', x: 480, y: 160 },
    ],
  },
  {
    id: 3,
    name: 'Sector III: Zenith',
    difficulty: 'Master',
    targetDestination: 'Zenith Core',
    description:
      'Master all three planisphere rings under cosmic drift to unlock the final Zenith sky portal.',
    objective: 'Align all three planisphere rings to 135° SE.',
    timeLimitSec: 180,
    targetBearingDeg: 135,
    accentColor: '#f59e0b',
    nodes: [
      { id: 'start', label: 'Origin', type: 'start', x: 160, y: 160 },
      { id: 'dir-1', label: 'SE Vector', type: 'direction', x: 250, y: 250 },
      { id: 'star-1', label: 'Vega', type: 'star', x: 390, y: 390 },
      { id: 'destination', label: 'Zenith Portal', type: 'destination', x: 480, y: 480 },
    ],
  },
];
