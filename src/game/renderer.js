import { CANVAS_CONFIG } from './constants.js';

/**
 * Renders the planisphere rings, degree ticks, and center compass onto a 2D canvas.
 */
export function renderPlanisphere(ctx, state) {
  const { width, height, backgroundColor } = CANVAS_CONFIG;
  const cx = width / 2;
  const cy = height / 2;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = backgroundColor;
  ctx.fillRect(0, 0, width, height);

  drawBackgroundGrid(ctx, cx, cy);

  state.rings.forEach((ring) => {
    const isSelected = ring.id === state.selectedRingId;
    drawRing(ctx, cx, cy, ring, isSelected);
  });

  drawCenterCompass(ctx, cx, cy);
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

function drawCenterCompass(ctx, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);

  ctx.beginPath();
  ctx.arc(0, 0, 26, 0, Math.PI * 2);
  ctx.fillStyle = '#0f172a';
  ctx.fill();
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.stroke();

  // North pointer
  ctx.beginPath();
  ctx.moveTo(0, -18);
  ctx.lineTo(6, 0);
  ctx.lineTo(-6, 0);
  ctx.closePath();
  ctx.fillStyle = '#f59e0b';
  ctx.fill();

  ctx.restore();
}
