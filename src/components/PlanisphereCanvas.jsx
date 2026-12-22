import { useEffect, useRef } from 'react';
import { CANVAS_CONFIG, LEVELS } from '../game/constants.js';
import { renderPlanisphere } from '../game/renderer.js';

function getPointerAngleDeg(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const rad = Math.atan2(clientY - cy, clientX - cx);
  return ((rad * 180) / Math.PI + 90 + 360) % 360;
}

export function PlanisphereCanvas({
  gameState,
  onRotateCompass,
  onSetCompassBearing,
  onConnectNode,
}) {
  const canvasRef = useRef(null);
  const displayBearingRef = useRef(gameState.compassBearingDeg);
  const dragStateRef = useRef({ active: false, moved: false });

  // Smoothly animate compass needle toward target bearing
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animId = 0;

    const tick = () => {
      const target = gameState.compassBearingDeg;
      const current = displayBearingRef.current;
      let diff = ((target - current + 540) % 360) - 180;

      if (Math.abs(diff) < 0.25) {
        displayBearingRef.current = target;
      } else {
        displayBearingRef.current = (current + diff * 0.22 + 360) % 360;
      }

      renderPlanisphere(ctx, gameState, displayBearingRef.current);

      if (Math.abs(diff) >= 0.25) {
        animId = requestAnimationFrame(tick);
      }
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [gameState]);

  // Keyboard navigation (ArrowLeft / ArrowRight / A / D)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameState.status === 'paused') return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        onRotateCompass(-15);
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        onRotateCompass(15);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState.status, onRotateCompass]);

  const handlePointerDown = (e) => {
    if (gameState.status === 'paused') return;

    // Hit-test navigation nodes first
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = CANVAS_CONFIG.width / rect.width;
    const scaleY = CANVAS_CONFIG.height / rect.height;
    const canvasX = (e.clientX - rect.left) * scaleX;
    const canvasY = (e.clientY - rect.top) * scaleY;

    const level = LEVELS.find((l) => l.id === gameState.levelId) || LEVELS[0];
    const hitNode = level.nodes.find((n) => {
      const dx = canvasX - n.x;
      const dy = canvasY - n.y;
      return Math.hypot(dx, dy) <= 22;
    });

    if (hitNode && onConnectNode) {
      onConnectNode(hitNode.id);
      return;
    }

    dragStateRef.current = { active: true, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragStateRef.current.active || gameState.status === 'paused') return;
    dragStateRef.current.moved = true;
    const angle = getPointerAngleDeg(e.currentTarget, e.clientX, e.clientY);
    onSetCompassBearing(angle);
  };

  const handlePointerUp = (e) => {
    if (!dragStateRef.current.active) return;
    const wasMoved = dragStateRef.current.moved;
    dragStateRef.current.active = false;

    if (!wasMoved && gameState.status !== 'paused') {
      const rect = e.currentTarget.getBoundingClientRect();
      const isRightHalf = e.clientX >= rect.left + rect.width / 2;
      onRotateCompass(isRightHalf ? 15 : -15);
    }
  };

  return (
    <div className="canvas-frame">
      <canvas
        ref={canvasRef}
        width={CANVAS_CONFIG.width}
        height={CANVAS_CONFIG.height}
        className="planisphere-canvas"
        aria-label="Compass Planisphere interactive canvas"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      />
    </div>
  );
}
