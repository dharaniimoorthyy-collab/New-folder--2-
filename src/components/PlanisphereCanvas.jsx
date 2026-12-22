import { useEffect, useRef } from 'react';
import { CANVAS_CONFIG } from '../game/constants.js';
import { renderPlanisphere } from '../game/renderer.js';

export function PlanisphereCanvas({ gameState }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    renderPlanisphere(ctx, gameState);
  }, [gameState]);

  return (
    <div className="canvas-frame">
      <canvas
        ref={canvasRef}
        width={CANVAS_CONFIG.width}
        height={CANVAS_CONFIG.height}
        className="planisphere-canvas"
        aria-label="Compass Planisphere interactive canvas"
      />
    </div>
  );
}
