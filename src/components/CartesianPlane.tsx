import {
  ObjectMode,
  Point2D,
  TransformationParams,
} from '../types/geometry';
import { formatCoordValue } from '../utils/mathTransform';

interface CartesianPlaneProps {
  mode: ObjectMode;
  originalPoints: Point2D[];
  transformedPoints: Point2D[];
  animatedPoints: Point2D[];
  hasApplied: boolean;
  params: TransformationParams;
  compact?: boolean;
}

export default function CartesianPlane({
  mode,
  originalPoints,
  transformedPoints,
  animatedPoints,
  hasApplied,
  params,
  compact = false,
}: CartesianPlaneProps) {
  const allPoints = [
    ...originalPoints,
    ...(hasApplied ? transformedPoints : []),
    ...(hasApplied ? animatedPoints : []),
  ];

  const maxCoord = allPoints.reduce((acc, p) => {
    return Math.max(acc, Math.abs(p.x), Math.abs(p.y));
  }, 6);

  const range = Math.max(8, Math.ceil((maxCoord + 2) / 2) * 2);
  const viewSize = compact ? 420 : 560;
  const padding = 34;
  const plotSize = viewSize - padding * 2;
  const stepPx = plotSize / (range * 2);

  const toSvgX = (x: number) => viewSize / 2 + x * stepPx;
  const toSvgY = (y: number) => viewSize / 2 - y * stepPx;

  const tickStep = range <= 10 ? 2 : range <= 18 ? 3 : Math.ceil(range / 6);
  const ticks: number[] = [];
  for (let i = -range; i <= range; i += 1) {
    ticks.push(i);
  }

  const origPolyStr = originalPoints
    .map((p) => `${toSvgX(p.x)},${toSvgY(p.y)}`)
    .join(' ');

  const animPolyStr = animatedPoints
    .map((p) => `${toSvgX(p.x)},${toSvgY(p.y)}`)
    .join(' ');

  const renderMirrorLine = () => {
    if (params.type !== 'refleksi') return null;
    let x1 = -range;
    let y1 = 0;
    let x2 = range;
    let y2 = 0;
    let label = 'Sumbu X';

    if (params.reflectionAxis === 'y-axis') {
      x1 = 0;
      y1 = -range;
      x2 = 0;
      y2 = range;
      label = 'Sumbu Y';
    } else if (params.reflectionAxis === 'y=x') {
      x1 = -range;
      y1 = -range;
      x2 = range;
      y2 = range;
      label = 'y = x';
    } else if (params.reflectionAxis === 'y=-x') {
      x1 = -range;
      y1 = range;
      x2 = range;
      y2 = -range;
      label = 'y = -x';
    }

    return (
      <g>
        <line
          x1={toSvgX(x1)}
          y1={toSvgY(y1)}
          x2={toSvgX(x2)}
          y2={toSvgY(y2)}
          stroke="#F59E0B"
          strokeWidth="2.2"
          strokeDasharray="7 5"
        />
        <text
          x={
            params.reflectionAxis === 'y-axis'
              ? toSvgX(0) + 10
              : toSvgX(range * 0.72)
          }
          y={
            params.reflectionAxis === 'y-axis'
              ? toSvgY(range * 0.85)
              : params.reflectionAxis === 'y=-x'
              ? toSvgY(-range * 0.72) - 10
              : params.reflectionAxis === 'y=x'
              ? toSvgY(range * 0.72) - 10
              : toSvgY(0) - 10
          }
          fill="#FBBF24"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="600"
        >
          Cermin: {label}
        </text>
      </g>
    );
  };

  const renderRotationArc = (p: Point2D, idx: number) => {
    if (params.type !== 'rotasi' || !hasApplied) return null;
    const radius = Math.hypot(p.x, p.y);
    if (radius < 0.05) return null;
    const rPx = radius * stepPx;
    const startAngle = Math.atan2(p.y, p.x);
    const sweepRad = (params.rotationAngle * Math.PI) / 180;

    if (params.rotationAngle === 360) {
      return (
        <circle
          key={`rot-arc-${idx}`}
          cx={toSvgX(0)}
          cy={toSvgY(0)}
          r={rPx}
          fill="none"
          stroke="rgba(168, 85, 247, 0.42)"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
      );
    }

    const endAngle = startAngle + sweepRad;
    const sx = toSvgX(radius * Math.cos(startAngle));
    const sy = toSvgY(radius * Math.sin(startAngle));
    const ex = toSvgX(radius * Math.cos(endAngle));
    const ey = toSvgY(radius * Math.sin(endAngle));
    const largeArc = params.rotationAngle > 180 ? 1 : 0;

    return (
      <path
        key={`rot-arc-${idx}`}
        d={`M ${sx} ${sy} A ${rPx} ${rPx} 0 ${largeArc} 0 ${ex} ${ey}`}
        fill="none"
        stroke="rgba(168, 85, 247, 0.52)"
        strokeWidth="1.4"
        strokeDasharray="4 4"
      />
    );
  };

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-[#00E5FF]/25 bg-[#060610]/95 shadow-[inset_0_0_40px_rgba(34,211,238,0.06)]">
      <svg
        viewBox={`0 0 ${viewSize} ${viewSize}`}
        className="block h-auto w-full select-none"
        role="img"
        aria-label="Bidang Koordinat Kartesius Interaktif"
      >
        <defs>
          <radialGradient id="stage-glow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="rgba(37, 99, 235, 0.14)" />
            <stop offset="65%" stopColor="rgba(168, 85, 247, 0.06)" />
            <stop offset="100%" stopColor="rgba(6, 6, 16, 0)" />
          </radialGradient>
          <filter id="glow-cyan" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="glow-purple" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <marker
            id="arrow-axis"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="rgba(0, 229, 255, 0.85)" />
          </marker>
          <marker
            id="arrow-vector"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#2563EB" />
          </marker>
        </defs>

        <rect x="0" y="0" width={viewSize} height={viewSize} fill="url(#stage-glow)" />

        {/* Radar-like faint polar ring around origin */}
        <circle
          cx={toSvgX(0)}
          cy={toSvgY(0)}
          r={stepPx * (range * 0.5)}
          fill="none"
          stroke="rgba(0, 229, 255, 0.09)"
          strokeDasharray="3 6"
        />

        {/* Grid lines */}
        {ticks.map((t) => {
          const isMajor = t % tickStep === 0;
          const posX = toSvgX(t);
          const posY = toSvgY(t);
          return (
            <g key={`grid-${t}`}>
              <line
                x1={posX}
                y1={padding}
                x2={posX}
                y2={viewSize - padding}
                stroke={
                  t === 0
                    ? 'transparent'
                    : isMajor
                    ? 'rgba(0, 229, 255, 0.16)'
                    : 'rgba(255, 255, 255, 0.045)'
                }
                strokeWidth="1"
              />
              <line
                x1={padding}
                y1={posY}
                x2={viewSize - padding}
                y2={posY}
                stroke={
                  t === 0
                    ? 'transparent'
                    : isMajor
                    ? 'rgba(0, 229, 255, 0.16)'
                    : 'rgba(255, 255, 255, 0.045)'
                }
                strokeWidth="1"
              />
            </g>
          );
        })}

        {/* Main X & Y Axes */}
        <line
          x1={padding - 8}
          y1={toSvgY(0)}
          x2={viewSize - padding + 10}
          y2={toSvgY(0)}
          stroke="rgba(0, 229, 255, 0.65)"
          strokeWidth="1.5"
          markerEnd="url(#arrow-axis)"
        />
        <line
          x1={toSvgX(0)}
          y1={viewSize - padding + 8}
          x2={toSvgX(0)}
          y2={padding - 10}
          stroke="rgba(0, 229, 255, 0.65)"
          strokeWidth="1.5"
          markerEnd="url(#arrow-axis)"
        />

        {/* Axis labels */}
        <text
          x={viewSize - padding + 14}
          y={toSvgY(0) + 4}
          fill="#00E5FF"
          fontSize="12"
          fontWeight="700"
          fontFamily="Outfit, sans-serif"
        >
          X
        </text>
        <text
          x={toSvgX(0) + 8}
          y={padding - 12}
          fill="#00E5FF"
          fontSize="12"
          fontWeight="700"
          fontFamily="Outfit, sans-serif"
        >
          Y
        </text>

        {/* Numeric Tick Labels */}
        {ticks
          .filter((t) => t !== 0 && t % tickStep === 0 && Math.abs(t) <= range)
          .map((t) => (
            <g key={`label-${t}`}>
              <text
                x={toSvgX(t)}
                y={toSvgY(0) + 14}
                textAnchor="middle"
                fill="rgba(203, 213, 225, 0.78)"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
              >
                {t}
              </text>
              <text
                x={toSvgX(0) - 8}
                y={toSvgY(t) + 3.5}
                textAnchor="end"
                fill="rgba(203, 213, 225, 0.78)"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
              >
                {t}
              </text>
            </g>
          ))}

        {/* Origin O(0,0) */}
        <circle cx={toSvgX(0)} cy={toSvgY(0)} r="3.5" fill="#00E5FF" />
        <text
          x={toSvgX(0) - 10}
          y={toSvgY(0) + 14}
          textAnchor="end"
          fill="#E2E8F0"
          fontSize="10"
          fontFamily="JetBrains Mono, monospace"
        >
          O
        </text>

        {renderMirrorLine()}

        {/* Guide lines connecting original and transformed points */}
        {hasApplied &&
          originalPoints.map((orig, idx) => {
            const anim = animatedPoints[idx];
            if (!anim) return null;

            if (params.type === 'rotasi') {
              return renderRotationArc(orig, idx);
            }

            if (params.type === 'dilatasi') {
              return (
                <line
                  key={`dil-ray-${idx}`}
                  x1={toSvgX(0)}
                  y1={toSvgY(0)}
                  x2={toSvgX(anim.x)}
                  y2={toSvgY(anim.y)}
                  stroke="rgba(168, 85, 247, 0.45)"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />
              );
            }

            if (params.type === 'translasi') {
              return (
                <line
                  key={`trans-vec-${idx}`}
                  x1={toSvgX(orig.x)}
                  y1={toSvgY(orig.y)}
                  x2={toSvgX(anim.x)}
                  y2={toSvgY(anim.y)}
                  stroke="rgba(37, 99, 235, 0.8)"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                  markerEnd="url(#arrow-vector)"
                />
              );
            }

            return (
              <line
                key={`refl-guide-${idx}`}
                x1={toSvgX(orig.x)}
                y1={toSvgY(orig.y)}
                x2={toSvgX(anim.x)}
                y2={toSvgY(anim.y)}
                stroke="rgba(251, 191, 36, 0.45)"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
            );
          })}

        {/* Original Polygon */}
        {mode === 'segitiga' && originalPoints.length === 3 && (
          <polygon
            points={origPolyStr}
            fill="rgba(0, 229, 255, 0.16)"
            stroke="#00E5FF"
            strokeWidth="2.2"
            strokeLinejoin="round"
            filter="url(#glow-cyan)"
          />
        )}

        {/* Transformed Polygon */}
        {hasApplied && mode === 'segitiga' && animatedPoints.length === 3 && (
          <polygon
            points={animPolyStr}
            fill="rgba(168, 85, 247, 0.24)"
            stroke="#A855F7"
            strokeWidth="2.4"
            strokeLinejoin="round"
            filter="url(#glow-purple)"
          />
        )}

        {/* Original Points & Labels */}
        {originalPoints.map((p, idx) => {
          const sx = toSvgX(p.x);
          const sy = toSvgY(p.y);
          const labelName = p.label || (mode === 'titik' ? 'P' : ['A', 'B', 'C'][idx]);
          return (
            <g key={`orig-pt-${idx}`}>
              <circle cx={sx} cy={sy} r="9" fill="rgba(0, 229, 255, 0.2)" />
              <circle
                cx={sx}
                cy={sy}
                r="5"
                fill="#00E5FF"
                stroke="#050510"
                strokeWidth="1.6"
              />
              <text
                x={sx + 9}
                y={sy - 8}
                fill="#00E5FF"
                fontSize={compact ? '10.5' : '11.5'}
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
              >
                {labelName}({formatCoordValue(p.x)},{formatCoordValue(p.y)})
              </text>
            </g>
          );
        })}

        {/* Transformed Points & Labels */}
        {hasApplied &&
          animatedPoints.map((p, idx) => {
            const sx = toSvgX(p.x);
            const sy = toSvgY(p.y);
            const baseName = p.label || (mode === 'titik' ? 'P' : ['A', 'B', 'C'][idx]);
            return (
              <g key={`img-pt-${idx}`}>
                <circle cx={sx} cy={sy} r="9.5" fill="rgba(168, 85, 247, 0.28)" />
                <circle
                  cx={sx}
                  cy={sy}
                  r="5.2"
                  fill="#A855F7"
                  stroke="#F8FAFC"
                  strokeWidth="1.5"
                />
                <text
                  x={sx + 9}
                  y={sy + 14}
                  fill="#F3E8FF"
                  fontSize={compact ? '10.5' : '11.5'}
                  fontWeight="600"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {baseName}'({formatCoordValue(p.x)},{formatCoordValue(p.y)})
                </text>
              </g>
            );
          })}
      </svg>

      {/* Legend Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#00E5FF]/25 bg-[#0B1026]/90 px-3.5 py-2.5 text-xs">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2 text-slate-200">
            <span className="h-3 w-3 rounded-sm bg-[#00E5FF] shadow-[0_0_8px_#00E5FF]" aria-hidden="true" />
            <span>Bangun Asal (Cyan)</span>
          </div>
          <div className="flex items-center gap-2 text-slate-200">
            <span className="h-3 w-3 rounded-sm bg-[#A855F7] shadow-[0_0_8px_#A855F7]" aria-hidden="true" />
            <span>Bayangan Hasil (Ungu)</span>
          </div>
        </div>
        <span className="font-mono-math text-slate-400">
          Skala sumbu: -{range} s.d. {range}
        </span>
      </div>
    </div>
  );
}
