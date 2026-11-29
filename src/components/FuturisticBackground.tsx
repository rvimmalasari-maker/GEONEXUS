import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

const TETRA_VERTICES: Vec3[] = [
  { x: 1, y: 1, z: 1 },
  { x: -1, y: -1, z: 1 },
  { x: -1, y: 1, z: -1 },
  { x: 1, y: -1, z: -1 },
];

const TETRA_EDGES: [number, number][] = [
  [0, 1], [0, 2], [0, 3],
  [1, 2], [1, 3], [2, 3],
];

const CUBE_VERTICES: Vec3[] = [
  { x: -1, y: -1, z: -1 },
  { x: 1, y: -1, z: -1 },
  { x: 1, y: 1, z: -1 },
  { x: -1, y: 1, z: -1 },
  { x: -1, y: -1, z: 1 },
  { x: 1, y: -1, z: 1 },
  { x: 1, y: 1, z: 1 },
  { x: -1, y: 1, z: 1 },
];

const CUBE_EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 0],
  [4, 5], [5, 6], [6, 7], [7, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
];

export default function FuturisticBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const particleCount = width < 768 ? 22 : 42;
    const colors = ['#00E5FF', '#A855F7', '#2563EB'];
    const particles: Particle[] = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      radius: Math.random() * 1.6 + 0.8,
      color: colors[i % colors.length],
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let rot = 0;

    const drawShape3D = (
      verts: Vec3[],
      edges: [number, number][],
      cx: number,
      cy: number,
      scale: number,
      angleY: number,
      angleX: number,
      strokeColor: string
    ) => {
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      const proj = verts.map((v) => {
        const x1 = v.x * cosY - v.z * sinY;
        const z1 = v.z * cosY + v.x * sinY;
        const y1 = v.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + v.y * sinX;
        const p = 3.5 / (3.5 - z2);
        return { x: cx + x1 * scale * p, y: cy - y1 * scale * p };
      });

      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1.1;
      edges.forEach(([a, b]) => {
        ctx.beginPath();
        ctx.moveTo(proj[a].x, proj[a].y);
        ctx.lineTo(proj[b].x, proj[b].y);
        ctx.stroke();
      });
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      if (!prefersReducedMotion) {
        rot += 0.0045;
      }

      // Draw drifting digital particles & connected neon lines
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.48;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 145) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = i % 2 === 0 ? 'rgba(168, 85, 247, 0.16)' : 'rgba(37, 99, 235, 0.16)';
            ctx.globalAlpha = 1 - dist / 145;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }

      ctx.globalAlpha = 1;

      // Subtle floating 3D wireframe polyhedra in background margins
      if (width >= 768) {
        drawShape3D(
          CUBE_VERTICES,
          CUBE_EDGES,
          width * 0.08,
          height * 0.72 + Math.sin(rot * 1.4) * 10,
          30,
          rot,
          rot * 0.7,
          'rgba(168, 85, 247, 0.2)'
        );
        drawShape3D(
          TETRA_VERTICES,
          TETRA_EDGES,
          width * 0.92,
          height * 0.24 + Math.cos(rot * 1.2) * 12,
          28,
          -rot * 1.1,
          rot * 0.6,
          'rgba(0, 229, 255, 0.22)'
        );
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Soft moving ambient light orbs */}
      <div
        className="ambient-orb absolute -top-24 left-[10%] h-80 w-80 rounded-full blur-[120px]"
        style={{ background: 'rgba(168, 85, 247, 0.18)' }}
      />
      <div
        className="ambient-orb absolute top-[32%] right-[6%] h-96 w-96 rounded-full blur-[130px]"
        style={{ background: 'rgba(37, 99, 235, 0.16)', animationDelay: '-4s' }}
      />
      <div
        className="ambient-orb absolute bottom-[-60px] left-[40%] h-72 w-72 rounded-full blur-[120px]"
        style={{ background: 'rgba(0, 229, 255, 0.13)', animationDelay: '-7s' }}
      />

      {/* Connected neon constellation lines, digital particles & floating 3D polyhedra */}
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
