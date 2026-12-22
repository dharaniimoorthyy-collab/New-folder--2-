import { useEffect, useRef } from 'react';

const STAR_COUNT = 85;
const PARTICLE_COUNT = 28;

const CONSTELLATION_NODES = [
  { x: 0.14, y: 0.22 },
  { x: 0.22, y: 0.15 },
  { x: 0.31, y: 0.24 },
  { x: 0.26, y: 0.35 },
  { x: 0.72, y: 0.18 },
  { x: 0.81, y: 0.26 },
  { x: 0.88, y: 0.16 },
  { x: 0.79, y: 0.38 },
];

const CONSTELLATION_EDGES = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 0],
  [4, 5],
  [5, 6],
  [5, 7],
];

export function CelestialBackdrop() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const stars = Array.from({ length: STAR_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.4,
      alpha: Math.random() * 0.7 + 0.2,
      speed: Math.random() * 0.015 + 0.004,
      phase: Math.random() * Math.PI * 2,
    }));

    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -Math.random() * 0.3 - 0.08,
      r: Math.random() * 2 + 0.8,
      alpha: Math.random() * 0.45 + 0.15,
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const render = (time) => {
      ctx.clearRect(0, 0, width, height);

      // Midnight blue radial gradient
      const bg = ctx.createRadialGradient(
        width * 0.5,
        height * 0.38,
        40,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.75
      );
      bg.addColorStop(0, '#0f1d3d');
      bg.addColorStop(0.55, '#081024');
      bg.addColorStop(1, '#040814');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Constellation lines
      ctx.save();
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.16)';
      ctx.lineWidth = 1;
      CONSTELLATION_EDGES.forEach(([a, b]) => {
        const na = CONSTELLATION_NODES[a];
        const nb = CONSTELLATION_NODES[b];
        ctx.beginPath();
        ctx.moveTo(na.x * width, na.y * height);
        ctx.lineTo(nb.x * width, nb.y * height);
        ctx.stroke();
      });

      CONSTELLATION_NODES.forEach((node) => {
        ctx.beginPath();
        ctx.arc(node.x * width, node.y * height, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(245, 196, 81, 0.55)';
        ctx.fill();
      });
      ctx.restore();

      // Twinkling stars
      stars.forEach((star) => {
        const twinkle =
          star.alpha + Math.sin(time * star.speed + star.phase) * 0.25;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226, 232, 240, ${Math.max(0.1, twinkle)})`;
        ctx.fill();
      });

      // Drifting golden particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 196, 81, ${p.alpha})`;
        ctx.fill();
      });

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="celestial-backdrop" aria-hidden="true" />;
}
