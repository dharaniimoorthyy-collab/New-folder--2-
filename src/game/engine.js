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
    score: 0,
    starsCollected: 0,
    connectedNodeIds: [level.nodes[0].id],
    pathError: null,
    portalActive: false,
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

/**
 * Snaps any angle in degrees to the nearest valid step (default 15°).
 */
export function snapAngle(deg, step = 15) {
  const normalized = ((deg % 360) + 360) % 360;
  return (Math.round(normalized / step) * step) % 360;
}

/**
 * Computes puzzle progress (0-100%) from compass orientation and ring alignment.
 */
export function computePuzzleProgress(state) {
  const level = LEVELS.find((l) => l.id === state.levelId) || LEVELS[0];
  const target = level.targetBearingDeg;

  const compassDiff = Math.min(
    Math.abs(state.compassBearingDeg - target),
    360 - Math.abs(state.compassBearingDeg - target)
  );
  const compassScore = Math.max(0, 1 - compassDiff / 180) * 50;

  const ringScores = state.rings.map((ring) => {
    const diff = Math.min(
      Math.abs(ring.angleDeg - target),
      360 - Math.abs(ring.angleDeg - target)
    );
    return Math.max(0, 1 - diff / 180);
  });
  const avgRingScore =
    (ringScores.reduce((sum, s) => sum + s, 0) / state.rings.length) * 50;

  return Math.round(compassScore + avgRingScore);
}

/**
 * Rotates the compass by deltaDeg (snapped to 15° increments) and updates progress.
 */
export function rotateCompass(state, deltaDeg) {
  if (state.status === 'paused') return state;
  const nextBearing = snapAngle(state.compassBearingDeg + deltaDeg, 15);
  const nextState = {
    ...state,
    status: 'active',
    moves: state.moves + 1,
    compassBearingDeg: nextBearing,
  };
  return {
    ...nextState,
    puzzleProgress: computePuzzleProgress(nextState),
  };
}

/**
 * Sets the compass bearing directly (snapped to 15° increments).
 */
export function setCompassBearing(state, rawDeg) {
  if (state.status === 'paused') return state;
  const nextBearing = snapAngle(rawDeg, 15);
  if (nextBearing === state.compassBearingDeg) return state;
  const nextState = {
    ...state,
    status: 'active',
    moves: state.moves + 1,
    compassBearingDeg: nextBearing,
  };
  return {
    ...nextState,
    puzzleProgress: computePuzzleProgress(nextState),
  };
}

/**
 * Checks if compass orientation and constellation rings are aligned to the level target.
 */
export function isPlanisphereAligned(state) {
  const level = LEVELS.find((l) => l.id === state.levelId) || LEVELS[0];
  const compassOk = state.compassBearingDeg === level.targetBearingDeg;
  const ringsOk = state.rings.every((r) => r.angleDeg === level.targetBearingDeg);
  return compassOk && ringsOk;
}

/**
 * Connects the next node in the directional path if valid.
 * Destination portal activates only when the full path is connected AND aligned.
 */
export function connectNode(state, nodeId) {
  if (state.status === 'paused' || state.portalActive) return state;

  const level = LEVELS.find((l) => l.id === state.levelId) || LEVELS[0];
  const nextIndex = state.connectedNodeIds.length;
  const expectedNode = level.nodes[nextIndex];

  if (!expectedNode || expectedNode.id !== nodeId) {
    return {
      ...state,
      combo: 1,
      pathError: 'Incorrect route order — follow the celestial sequence.',
    };
  }

  if (expectedNode.type === 'destination' && !isPlanisphereAligned(state)) {
    return {
      ...state,
      combo: 1,
      pathError:
        'Align compass bearing and constellation rings before opening the Sky Portal.',
    };
  }

  const nextConnected = [...state.connectedNodeIds, nodeId];
  const isComplete = nextConnected.length === level.nodes.length;
  const nextCombo = state.combo + 1;
  const stepPoints = 150 * state.combo;

  let totalScore = state.score + stepPoints;
  let stars = state.starsCollected;

  if (isComplete) {
    const timeBonus = state.timeRemaining * 10;
    const efficiencyBonus = Math.max(0, 500 - state.moves * 15);
    totalScore += timeBonus + efficiencyBonus;

    const timeRatio = state.timeRemaining / level.timeLimitSec;
    stars = timeRatio >= 0.5 ? 3 : timeRatio >= 0.25 ? 2 : 1;
  }

  return {
    ...state,
    status: isComplete ? 'completed' : 'active',
    moves: state.moves + 1,
    combo: nextCombo,
    score: totalScore,
    connectedNodeIds: nextConnected,
    pathError: null,
    portalActive: isComplete,
    starsCollected: stars,
    puzzleProgress: isComplete ? 100 : computePuzzleProgress(state),
  };
}

/**
 * Advances the countdown timer by 1 second; triggers game-over at 0.
 */
export function tickTimer(state) {
  if (
    state.status === 'paused' ||
    state.status === 'completed' ||
    state.status === 'gameover'
  ) {
    return state;
  }
  if (state.timeRemaining <= 1) {
    return {
      ...state,
      timeRemaining: 0,
      status: 'gameover',
    };
  }
  return {
    ...state,
    timeRemaining: state.timeRemaining - 1,
  };
}
