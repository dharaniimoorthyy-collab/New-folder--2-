import { CANVAS_CONFIG, LEVELS } from './constants.js';

const CARDINAL_LABELS = [
  { deg: 0, label: 'N', major: true },
  { deg: 45, label: 'NE', major: false },
  { deg: 90, label: 'E', major: true },
  { deg: 135, label: 'SE', major: false },
  { deg: 180, label: 'S', major: true },
  { deg: 225, label: 'SW', major: false },
  { deg: 270, label: 'W', major: true },
  { deg: 315, label: 'NW', major: false },
];

/**
 * Renders the planisphere rings, degree ticks, and animated compass rose.
 */
export function renderPlanisphere(ctx, state, displayBearingDeg = state.compassBearingDeg) {
  const { width, height, backgroundColor } = CANVAS_CONFIG;
  const cx = width / 2;
  const cy = height / 2;
  const level = LEVELS.find((l) => l.id === state.levelId) || LEVELS[0];
  const isAligned = state.compassBearingDeg === level.targetBearingDeg;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = backgroundColor;
  ctx.fillRect(0, 0, width, height);

  drawBackgroundGrid(ctx, cx, cy);
  drawCardinalLabels(ctx, cx, cy, level.targetBearingDeg);

  state.rings.forEach((ring) => {
    const isSelected = ring.id === state.selectedRingId;
    drawRing(ctx, cx, cy, ring, isSelected);
  });

  drawDirectionalPath(ctx, level.nodes, state.connectedNodeIds);
  drawNavigationNodes(ctx, level.nodes, state.connectedNodeIds, state.portalActive);

  drawCenterCompass(ctx, cx, cy, displayBearingDeg, isAligned);
}

function drawBackgroundGrid(ctx, cx, cy) {
  ctx.save();
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
  ctx.lineWidth = 1;

  for (let deg = 0; deg < 360; deg += 45) {
    const rad = (deg * Math.PI) / 180;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(rad) * 280, cy + Math.sin(rad) * 280);
    ctx.stroke();
  }
  ctx.restore();
}

function drawRing(ctx, cx, cy, ring, isSelected) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((ring.angleDeg * Math.PI) / 180);

  ctx.beginPath();
  ctx.arc(0, 0, ring.radius, 0, Math.PI * 2);
  ctx.strokeStyle = isSelected ? ring.color : 'rgba(148, 163, 184, 0.35)';
  ctx.lineWidth = isSelected ? 3 : 1.5;
  ctx.stroke();

  // Degree tick marks
  for (let deg = 0; deg < 360; deg += ring.stepDeg) {
    const rad = (deg * Math.PI) / 180;
    const innerR = ring.radius - 8;
    const outerR = ring.radius + 8;
    ctx.beginPath();
    ctx.moveTo(Math.cos(rad) * innerR, Math.sin(rad) * innerR);
    ctx.lineTo(Math.cos(rad) * outerR, Math.sin(rad) * outerR);
    ctx.strokeStyle = deg === 0 ? ring.color : 'rgba(226, 232, 240, 0.4)';
    ctx.lineWidth = deg === 0 ? 3 : 1;
    ctx.stroke();
  }

  ctx.restore();
}

function drawCardinalLabels(ctx, cx, cy, targetBearingDeg) {
  ctx.save();
  ctx.font = '600 13px "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  CARDINAL_LABELS.forEach(({ deg, label, major }) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    const r = 285;
    const x = cx + Math.cos(rad) * r;
    const y = cy + Math.sin(rad) * r;

    ctx.fillStyle =
      deg === targetBearingDeg
        ? '#f59e0b'
        : major
          ? '#e2e8f0'
          : 'rgba(148, 163, 184, 0.75)';
    ctx.fillText(label, x, y);
  });
  ctx.restore();
}

function drawCenterCompass(ctx, cx, cy, bearingDeg, isAligned) {
  ctx.save();
  ctx.translate(cx, cy);

  // Outer compass bezel
  ctx.beginPath();
  ctx.arc(0, 0, 44, 0, Math.PI * 2);
  ctx.fillStyle = '#0b1326';
  ctx.fill();
  ctx.strokeStyle = isAligned ? '#f59e0b' : '#38bdf8';
  ctx.lineWidth = isAligned ? 3 : 2;
  ctx.stroke();

  // Rotating needle
  ctx.rotate((bearingDeg * Math.PI) / 180);

  // North golden pointer
  ctx.beginPath();
  ctx.moveTo(0, -34);
  ctx.lineTo(8, 0);
  ctx.lineTo(-8, 0);
  ctx.closePath();
  ctx.fillStyle = isAligned ? '#fbbf24' : '#f59e0b';
  ctx.fill();

  // South cyan pointer
  ctx.beginPath();
  ctx.moveTo(0, 34);
  ctx.lineTo(6, 0);
  ctx.lineTo(-6, 0);
  ctx.closePath();
  ctx.fillStyle = '#38bdf8';
  ctx.fill();

  // Center pivot
  ctx.beginPath();
  ctx.arc(0, 0, 5, 0, Math.PI * 2);
  ctx.fillStyle = '#f8fafc';
  ctx.fill();

  ctx.restore();
}

function drawDirectionalPath(ctx, nodes, connectedNodeIds) {
  if (connectedNodeIds.length < 2) return;
  ctx.save();
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3;
  ctx.shadowColor = 'rgba(56, 189, 248, 0.6)';
  ctx.shadowBlur = 8;

  for (let i = 0; i < connectedNodeIds.length - 1; i++) {
    const fromNode = nodes.find((n) => n.id === connectedNodeIds[i]);
    const toNode = nodes.find((n) => n.id === connectedNodeIds[i + 1]);
    if (!fromNode || !toNode) continue;

    ctx.beginPath();
    ctx.moveTo(fromNode.x, fromNode.y);
    ctx.lineTo(toNode.x, toNode.y);
    ctx.stroke();

    // Directional arrowhead at midpoint
    const midX = (fromNode.x + toNode.x) / 2;
    const midY = (fromNode.y + toNode.y) / 2;
    const angle = Math.atan2(toNode.y - fromNode.y, toNode.x - fromNode.x);

    ctx.save();
    ctx.translate(midX, midY);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(8, 0);
    ctx.lineTo(-6, -5);
    ctx.lineTo(-6, 5);
    ctx.closePath();
    ctx.fillStyle = '#f59e0b';
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

function drawNavigationNodes(ctx, nodes, connectedNodeIds, portalActive) {
  const nextIndex = connectedNodeIds.length;

  nodes.forEach((node, idx) => {
    const isConnected = connectedNodeIds.includes(node.id);
    const isNext = idx === nextIndex;
    const isPortal = node.type === 'destination';

    ctx.save();
    ctx.translate(node.x, node.y);

    if (isPortal && portalActive) {
      ctx.beginPath();
      ctx.arc(0, 0, 22, 0, Math.PI * 2);
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    } else if (isNext) {
      ctx.beginPath();
      ctx.arc(0, 0, 16, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.75)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(0, 0, isPortal ? 12 : 9, 0, Math.PI * 2);
    ctx.fillStyle = isConnected
      ? '#f59e0b'
      : isPortal
        ? '#1e293b'
        : '#0f172a';
    ctx.fill();
    ctx.strokeStyle = isConnected ? '#fef3c7' : '#38bdf8';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.font = '600 11px "Segoe UI", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = isConnected ? '#fde68a' : '#cbd5e1';
    ctx.fillText(node.label, 0, 24);

    ctx.restore();
  });
}
