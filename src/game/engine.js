import { LEVELS, RING_DEFINITIONS } from './constants.js';

/**
 * Creates the initial planisphere state for a given level (1-3).
 */
export function createInitialState(levelId = 1) {
  const level = LEVELS.find((l) => l.id === levelId) || LEVELS[0];

  return {
    levelId: level.id,
    status: 'ready', // 'ready' | 'active' | 'paused'
    moves: 0,
    timeRemaining: level.timeLimitSec,
    compassBearingDeg: 0,
    puzzleProgress: 0,
    combo: 1,
    starsCollected: 0,
    selectedRingId: RING_DEFINITIONS[0].id,
    rings: RING_DEFINITIONS.map((ring) => ({
      id: ring.id,
      label: ring.label,
      radius: ring.radius,
      stepDeg: ring.stepDeg,
      color: ring.color,
      angleDeg: 0,
    })),
  };
}

/**
 * Rotates a specific ring by its step angle in the given direction (+1 or -1).
 */
export function rotateRing(state, ringId, direction = 1) {
  if (state.status === 'paused') return state;
  const nextRings = state.rings.map((ring) => {
    if (ring.id !== ringId) return ring;
    const delta = ring.stepDeg * direction;
    const normalized = (ring.angleDeg + delta + 360) % 360;
    return { ...ring, angleDeg: normalized };
  });

  return {
    ...state,
    status: 'active',
    moves: state.moves + 1,
    rings: nextRings,
  };
}

/**
 * Selects the active ring for keyboard/control interactions.
 */
export function selectRing(state, ringId) {
  if (state.status === 'paused') return state;
  return {
    ...state,
    selectedRingId: ringId,
  };
}

/**
 * Resets the planisphere state to its initial configuration.
 */
export function resetPlanisphere() {
  return createInitialState();
}

/**
 * Toggles between active/ready and paused states.
 */
export function togglePause(state) {
  return {
    ...state,
    status: state.status === 'paused' ? 'active' : 'paused',
  };
}
