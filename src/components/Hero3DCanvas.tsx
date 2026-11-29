import { useEffect, useRef, useState } from 'react';
import { TransformationType } from '../types/geometry';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

type SolidType = 'kubus' | 'bola' | 'prisma' | 'poligon';

const CUBE_VERTS: Vec3[] = [
  { x: -0.95, y: -0.95, z: -0.95 },
  { x: 0.95, y: -0.95, z: -0.95 },
  { x: 0.95, y: 0.95, z: -0.95 },
  { x: -0.95, y: 0.95, z: -0.95 },
  { x: -0.95, y: -0.95, z: 0.95 },
  { x: 0.95, y: -0.95, z: 0.95 },
  { x: 0.95, y: 0.95, z: 0.95 },
  { x: -0.95, y: 0.95, z: 0.95 },
];

const CUBE_EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 0],
  [4, 5], [5, 6], [6, 7], [7, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
];

const PRISM_VERTS: Vec3[] = [
  // Top triangle
  { x: 0, y: 1.05, z: -0.82 },
  { x: 0.78, y: 1.05, z: 0.55 },
  { x: -0.78, y: 1.05, z: 0.55 },
  // Bottom triangle
  { x: 0, y: -1.05, z: -0.82 },
  { x: 0.78, y: -1.05, z: 0.55 },
  { x: -0.78, y: -1.05, z: 0.55 },
];

const PRISM_EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 0],
  [3, 4], [4, 5], [5, 3],
  [0, 3], [1, 4], [2, 5],
];

const PHI = (1 + Math.sqrt(5)) / 2;
const ICO_VERTS: Vec3[] = [
  { x: -1, y: PHI, z: 0 },
  { x: 1, y: PHI, z: 0 },
  { x: -1, y: -PHI, z: 0 },
  { x: 1, y: -PHI, z: 0 },
  { x: 0, y: -1, z: PHI },
  { x: 0, y: 1, z: PHI },
  { x: 0, y: -1, z: -PHI },
  { x: 0, y: 1, z: -PHI },
  { x: PHI, y: 0, z: -1 },
  { x: PHI, y: 0, z: 1 },
  { x: -PHI, y: 0, z: -1 },
  { x: -PHI, y: 0, z: 1 },
].map((v) => {
  const len = Math.hypot(v.x, v.y, v.z);
  return { x: (v.x / len) * 1.15, y: (v.y / len) * 1.15, z: (v.z / len) * 1.15 };
});

const ICO_EDGES: [number, number][] = [
  [0, 11], [0, 5], [0, 1], [0, 7], [0, 10],
  [1, 5], [5, 11], [11, 10], [10, 7], [7, 1],
  [3, 9], [3, 4], [3, 2], [3, 6], [3, 8],
  [4, 9], [2, 4], [6, 2], [8, 6], [9, 8],
  [4, 5], [5, 9], [9, 1], [1, 8], [8, 7],
  [7, 6], [6, 10], [10, 2], [2, 11], [11, 4],
];

// Build wireframe geodesic sphere rings
function buildSphereSegments(radius: number): [Vec3, Vec3][] {
  const segs: [Vec3, Vec3][] = [];
  const latCount = 5;
  const lonCount = 12;

  for (let i = 1; i < latCount; i++) {
    const phi = (i / latCount) * Math.PI;
    const y = Math.cos(phi) * radius;
    const r = Math.sin(phi) * radius;
    for (let j = 0; j < lonCount; j++) {
      const t1 = (j / lonCount) * Math.PI * 2;
      const t2 = ((j + 1) / lonCount) * Math.PI * 2;
      segs.push([
        { x: Math.cos(t1) * r, y, z: Math.sin(t1) * r },
        { x: Math.cos(t2) * r, y, z: Math.sin(t2) * r },
      ]);
    }
  }

  for (let j = 0; j < lonCount; j += 2) {
    const theta = (j / lonCount) * Math.PI * 2;
    const steps = 16;
    for (let i = 0; i < steps; i++) {
      const p1 = (i / steps) * Math.PI;
      const p2 = ((i + 1) / steps) * Math.PI;
      segs.push([
        {
          x: Math.sin(p1) * Math.cos(theta) * radius,
          y: Math.cos(p1) * radius,
          z: Math.sin(p1) * Math.sin(theta) * radius,
        },
        {
          x: Math.sin(p2) * Math.cos(theta) * radius,
          y: Math.cos(p2) * radius,
          z: Math.sin(p2) * Math.sin(theta) * radius,
        },
      ]);
    }
  }
  return segs;
}

const SPHERE_SEGMENTS = buildSphereSegments(1.08);

const MODE_LABELS: { id: TransformationType; label: string }[] = [
  { id: 'rotasi', label: 'Rotasi' },
  { id: 'dilatasi', label: 'Dilatasi' },
  { id: 'refleksi', label: 'Refleksi' },
  { id: 'translasi', label: 'Translasi' },
];

const SOLID_TABS: { id: SolidType; label: string }[] = [
  { id: 'poligon', label: 'Poligon 3D' },
  { id: 'kubus', label: 'Kubus' },
  { id: 'bola', label: 'Bola Geometri' },
  { id: 'prisma', label: 'Prisma' },
];

export default function Hero3DCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ targetX: 0.2, targetY: 0.16, currentX: 0.2, currentY: 0.16 });
  const [previewMode, setPreviewMode] = useState<TransformationType>('rotasi');
  const [activeSolid, setActiveSolid] = useState<SolidType>('poligon');
  const [liveVertex, setLiveVertex] = useState({ x: 0.85, y: 0.53, z: 0.12 });

  const modeRef = useRef<TransformationType>('rotasi');
  const solidRef = useRef<SolidType>('poligon');

  useEffect(() => {
    modeRef.current = previewMode;
  }, [previewMode]);

  useEffect(() => {
    solidRef.current = activeSolid;
  }, [activeSolid]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId = 0;
    let angleY = 0.6;
    let angleX = 0.35;
    let time = 0;
    let frameTick = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const rotateAndProject = (
      v: Vec3,
      w: number,
      h: number,
      scale: number,
      ay: number,
      ax: number,
      offsetX = 0,
      offsetY = 0
    ) => {
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);

      const x1 = v.x * cosY - v.z * sinY;
      const z1 = v.z * cosY + v.x * sinY;
      const y1 = v.y * cosX - z1 * sinX;
      const z2 = z1 * cosX + v.y * sinX;

      const perspective = 3.4 / (3.4 - z2);
      return {
        x: w / 2 + offsetX + x1 * scale * perspective,
        y: h / 2 + offsetY - y1 * scale * perspective,
        z: z2,
        wx: x1,
        wy: y1,
        wz: z2,
      };
    };

    const drawWireframe = (
      verts: Vec3[],
      edges: [number, number][],
      w: number,
      h: number,
      scale: number,
      ay: number,
      ax: number,
      color: string,
      glowColor: string,
      offsetX = 0,
      offsetY = 0,
      lineWidth = 1.6,
      drawNodes = true
    ) => {
      const proj = verts.map((v) =>
        rotateAndProject(v, w, h, scale, ay, ax, offsetX, offsetY)
      );

      ctx.save();
      ctx.shadowColor = glowColor;
      ctx.shadowBlur = 12;
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;

      edges.forEach(([i, j]) => {
        ctx.beginPath();
        ctx.moveTo(proj[i].x, proj[i].y);
        ctx.lineTo(proj[j].x, proj[j].y);
        ctx.stroke();
      });
      ctx.restore();

      if (drawNodes) {
        proj.forEach((p) => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(0, 229, 255, 0.25)';
          ctx.fill();

          ctx.beginPath();
          ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = '#F8FAFC';
          ctx.fill();
        });
      }

      return proj;
    };

    const draw = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;

      ctx.clearRect(0, 0, w, h);

      if (!prefersReducedMotion) {
        time += 0.022;
        const speed = modeRef.current === 'rotasi' ? 0.012 : 0.007;
        angleY += speed;
        pointerRef.current.currentX +=
          (pointerRef.current.targetX - pointerRef.current.currentX) * 0.06;
        pointerRef.current.currentY +=
          (pointerRef.current.targetY - pointerRef.current.currentY) * 0.06;
        angleX = 0.3 + pointerRef.current.currentY * 0.45;
      }

      const baseScale = Math.min(w, h) * 0.27;
      const mode = modeRef.current;
      const solid = solidRef.current;

      const scaleFactor =
        mode === 'dilatasi' ? 1 + 0.2 * Math.sin(time * 1.6) : 1;
      const tx = mode === 'translasi' ? Math.sin(time * 1.4) * 24 : 0;
      const ty = mode === 'translasi' ? Math.cos(time * 1.4) * 12 : 0;

      // Intense cybernetic halo behind central 3D assembly
      const halo = ctx.createRadialGradient(
        w / 2,
        h / 2,
        baseScale * 0.12,
        w / 2,
        h / 2,
        baseScale * 1.95
      );
      halo.addColorStop(0, 'rgba(0, 229, 255, 0.26)');
      halo.addColorStop(0.4, 'rgba(168, 85, 247, 0.22)');
      halo.addColorStop(0.75, 'rgba(37, 99, 235, 0.1)');
      halo.addColorStop(1, 'rgba(5, 5, 16, 0)');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      // Orbiting satellite 3D shapes in corners (Kubus, Prisma, Bola)
      const satScale = baseScale * 0.34;
      if (solid !== 'kubus') {
        drawWireframe(
          CUBE_VERTS,
          CUBE_EDGES,
          w,
          h,
          satScale,
          -angleY * 1.2,
          angleX + 0.4,
          'rgba(168, 85, 247, 0.55)',
          'rgba(168, 85, 247, 0.5)',
          -w * 0.32,
          -h * 0.26 + Math.sin(time) * 6,
          1.1,
          false
        );
      }
      if (solid !== 'prisma') {
        drawWireframe(
          PRISM_VERTS,
          PRISM_EDGES,
          w,
          h,
          satScale,
          angleY * 1.3,
          -angleX,
          'rgba(37, 99, 235, 0.65)',
          'rgba(37, 99, 235, 0.6)',
          w * 0.32,
          -h * 0.24 + Math.cos(time) * 6,
          1.15,
          false
        );
      }
      if (solid !== 'poligon') {
        drawWireframe(
          ICO_VERTS,
          ICO_EDGES,
          w,
          h,
          satScale,
          angleY * 0.9,
          angleX,
          'rgba(0, 229, 255, 0.55)',
          'rgba(0, 229, 255, 0.5)',
          w * 0.31,
          h * 0.24 + Math.sin(time * 0.8) * 5,
          1,
          false
        );
      }

      // Draw 3D Coordinate Axes
      const axisLen = 1.5;
      const origin = rotateAndProject({ x: 0, y: 0, z: 0 }, w, h, baseScale, angleY, angleX);
      const axisDefs: { v: Vec3; color: string; label: string }[] = [
        { v: { x: axisLen, y: 0, z: 0 }, color: '#00E5FF', label: 'X' },
        { v: { x: 0, y: axisLen, z: 0 }, color: '#2563EB', label: 'Y' },
        { v: { x: 0, y: 0, z: axisLen }, color: '#A855F7', label: 'Z' },
      ];
      axisDefs.forEach((ax) => {
        const end = rotateAndProject(ax.v, w, h, baseScale, angleY, angleX);
        ctx.beginPath();
        ctx.moveTo(origin.x, origin.y);
        ctx.lineTo(end.x, end.y);
        ctx.strokeStyle = ax.color;
        ctx.lineWidth = 1.4;
        ctx.stroke();

        ctx.fillStyle = ax.color;
        ctx.font = '600 11px "JetBrains Mono", monospace';
        ctx.fillText(ax.label, end.x + 5, end.y + 4);
      });

      // Mirror plane in Refleksi mode
      if (mode === 'refleksi') {
        const pPts = [
          rotateAndProject({ x: 0, y: -1.25, z: -1.25 }, w, h, baseScale, angleY, angleX),
          rotateAndProject({ x: 0, y: 1.25, z: -1.25 }, w, h, baseScale, angleY, angleX),
          rotateAndProject({ x: 0, y: 1.25, z: 1.25 }, w, h, baseScale, angleY, angleX),
          rotateAndProject({ x: 0, y: -1.25, z: 1.25 }, w, h, baseScale, angleY, angleX),
        ];
        ctx.beginPath();
        ctx.moveTo(pPts[0].x, pPts[0].y);
        pPts.slice(1).forEach((pt) => ctx.lineTo(pt.x, pt.y));
        ctx.closePath();
        ctx.fillStyle = 'rgba(0, 229, 255, 0.12)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.8)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      // Draw Central Hero 3D Object
      let trackedPt = { wx: 0, wy: 0, wz: 0 };

      if (solid === 'kubus') {
        const proj = drawWireframe(
          CUBE_VERTS,
          CUBE_EDGES,
          w,
          h,
          baseScale * scaleFactor,
          angleY,
          angleX,
          '#00E5FF',
          'rgba(0, 229, 255, 0.8)',
          tx,
          ty,
          2.0
        );
        // Inner glowing polygon core inside cube
        drawWireframe(
          PRISM_VERTS,
          PRISM_EDGES,
          w,
          h,
          baseScale * 0.55 * scaleFactor,
          -angleY * 1.4,
          angleX,
          '#A855F7',
          'rgba(168, 85, 247, 0.85)',
          tx,
          ty,
          1.4,
          false
        );
        trackedPt = proj[2];
      } else if (solid === 'bola') {
        ctx.save();
        ctx.shadowColor = 'rgba(0, 229, 255, 0.75)';
        ctx.shadowBlur = 10;
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.82)';
        ctx.lineWidth = 1.3;
        SPHERE_SEGMENTS.forEach(([a, b]) => {
          const pa = rotateAndProject(a, w, h, baseScale * scaleFactor, angleY, angleX, tx, ty);
          const pb = rotateAndProject(b, w, h, baseScale * scaleFactor, angleY, angleX, tx, ty);
          ctx.beginPath();
          ctx.moveTo(pa.x, pa.y);
          ctx.lineTo(pb.x, pb.y);
          ctx.stroke();
        });
        ctx.restore();

        // Inner glowing icosahedron inside sphere
        const proj = drawWireframe(
          ICO_VERTS,
          ICO_EDGES,
          w,
          h,
          baseScale * 0.55 * scaleFactor,
          -angleY * 1.2,
          angleX,
          '#A855F7',
          'rgba(168, 85, 247, 0.85)',
          tx,
          ty,
          1.4
        );
        trackedPt = proj[0];
      } else if (solid === 'prisma') {
        const proj = drawWireframe(
          PRISM_VERTS,
          PRISM_EDGES,
          w,
          h,
          baseScale * scaleFactor,
          angleY,
          angleX,
          '#00E5FF',
          'rgba(0, 229, 255, 0.8)',
          tx,
          ty,
          2.0
        );
        drawWireframe(
          CUBE_VERTS,
          CUBE_EDGES,
          w,
          h,
          baseScale * 0.45 * scaleFactor,
          -angleY * 1.5,
          angleX,
          '#A855F7',
          'rgba(168, 85, 247, 0.85)',
          tx,
          ty,
          1.3,
          false
        );
        trackedPt = proj[0];
      } else {
        // Default: Poligon Bercahaya (Icosahedron + Outer Cube Wireframe)
        drawWireframe(
          CUBE_VERTS,
          CUBE_EDGES,
          w,
          h,
          baseScale * 1.08 * scaleFactor,
          -angleY * 0.5,
          angleX * 0.8,
          'rgba(37, 99, 235, 0.55)',
          'rgba(37, 99, 235, 0.6)',
          tx,
          ty,
          1.2,
          false
        );
        const proj = drawWireframe(
          ICO_VERTS,
          ICO_EDGES,
          w,
          h,
          baseScale * scaleFactor,
          angleY,
          angleX,
          '#00E5FF',
          'rgba(0, 229, 255, 0.85)',
          tx,
          ty,
          1.85
        );
        drawWireframe(
          PRISM_VERTS,
          PRISM_EDGES,
          w,
          h,
          baseScale * 0.46 * scaleFactor,
          -angleY * 1.4,
          angleX,
          '#A855F7',
          'rgba(168, 85, 247, 0.9)',
          tx,
          ty,
          1.4,
          false
        );
        trackedPt = proj[1];
      }

      // Ghost translated/reflected wireframe preview
      if (mode === 'refleksi' || mode === 'translasi') {
        drawWireframe(
          CUBE_VERTS,
          CUBE_EDGES,
          w,
          h,
          baseScale * 0.72,
          angleY,
          angleX,
          'rgba(168, 85, 247, 0.48)',
          'rgba(168, 85, 247, 0.5)',
          mode === 'translasi' ? -tx : 0,
          mode === 'translasi' ? -ty : 0,
          1.1,
          false
        );
      }

      frameTick += 1;
      if (frameTick % 8 === 0) {
        setLiveVertex({
          x: Math.round(trackedPt.wx * 100) / 100,
          y: Math.round(trackedPt.wy * 100) / 100,
          z: Math.round(trackedPt.wz * 100) / 100,
        });
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current.targetX = nx;
    pointerRef.current.targetY = ny;
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      className="glass-panel hud-frame relative flex flex-col justify-between overflow-hidden rounded-2xl p-4 sm:p-5 h-full min-h-[410px] lg:min-h-[480px]"
    >
      {/* Top Lab Control Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-[#00E5FF]/20 pb-3">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Pilih objek 3D utama">
          {SOLID_TABS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveSolid(s.id)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-all ${
                activeSolid === s.id
                  ? 'bg-[#A855F7]/25 text-white border border-[#A855F7] shadow-[0_0_14px_-4px_rgba(168,85,247,0.8)]'
                  : 'bg-white/5 text-slate-300 border border-white/10 hover:text-white'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <span className="font-mono-math text-[11px] text-[#00E5FF] tabular-nums">
          V({liveVertex.x.toFixed(2)}, {liveVertex.y.toFixed(2)}, {liveVertex.z.toFixed(2)})
        </span>
      </div>

      {/* 3D Hologram Stage + Perspective Floor Grid */}
      <div className="relative flex-1 min-h-[260px] w-full overflow-hidden">
        <div
          aria-hidden="true"
          className="perspective-grid-floor pointer-events-none absolute inset-x-[-20%] bottom-[-15%] h-[58%]"
        />
        <canvas
          ref={canvasRef}
          aria-label="Dashboard simulasi bangun geometri 3D: kubus wireframe, bola geometri, prisma, dan poligon bercahaya"
          className="relative z-10 h-full w-full block cursor-crosshair"
        />
      </div>

      {/* Bottom Transformation Mode Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-[#00E5FF]/20 pt-3">
        <span className="text-xs text-slate-400">Simulasi Transformasi:</span>
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Pilih mode simulasi transformasi 3D">
          {MODE_LABELS.map((item) => {
            const active = previewMode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setPreviewMode(item.id)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-all ${
                  active
                    ? 'bg-[#00E5FF]/20 text-[#00E5FF] border border-[#00E5FF]/70 shadow-[0_0_16px_-4px_rgba(0,229,255,0.7)]'
                    : 'bg-white/5 text-slate-300 border border-white/10 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
