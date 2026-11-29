import { useState } from 'react';
import {
  MaterialTopicId,
  Point2D,
  ReflectionAxis,
  RotationAngle,
  TransformationParams,
} from '../types/geometry';
import { formatPoint, transformPoint } from '../utils/mathTransform';
import CartesianPlane from './CartesianPlane';

interface MiniTransformPreviewProps {
  topicId: MaterialTopicId;
}

const DEFAULT_TRIANGLE: Point2D[] = [
  { x: 1, y: 1, label: 'A' },
  { x: 4, y: 1, label: 'B' },
  { x: 2, y: 4, label: 'C' },
];

export default function MiniTransformPreview({ topicId }: MiniTransformPreviewProps) {
  const [tx, setTx] = useState(3);
  const [ty, setTy] = useState(-4);
  const [axis, setAxis] = useState<ReflectionAxis>('x-axis');
  const [angle, setAngle] = useState<RotationAngle>(90);
  const [scale, setScale] = useState(2);

  const params: TransformationParams = {
    type: topicId,
    tx,
    ty,
    reflectionAxis: axis,
    rotationAngle: angle,
    dilationScale: scale,
  };

  const transformed = DEFAULT_TRIANGLE.map((p) => transformPoint(p, params));

  return (
    <div className="glass-panel hud-frame rounded-2xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-base font-semibold text-white">
            Ilustrasi Interaktif {topicId.charAt(0).toUpperCase() + topicId.slice(1)}
          </h3>
          <p className="text-xs text-slate-400">
            Ubah parameter di bawah untuk mengamati perpindahan segitiga ABC secara langsung.
          </p>
        </div>
      </div>

      {/* Controls specific to active topic */}
      {topicId === 'translasi' && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="space-y-1.5 rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <div className="flex justify-between text-xs">
              <label htmlFor="mini-tx" className="text-slate-300">
                Geser Horizontal (a)
              </label>
              <span className="font-mono-math text-[#00E5FF]">{tx} satuan</span>
            </div>
            <input
              id="mini-tx"
              type="range"
              min={-5}
              max={5}
              step={1}
              value={tx}
              onChange={(e) => setTx(Number(e.target.value))}
              className="geo-slider w-full"
            />
          </div>
          <div className="space-y-1.5 rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <div className="flex justify-between text-xs">
              <label htmlFor="mini-ty" className="text-slate-300">
                Geser Vertikal (b)
              </label>
              <span className="font-mono-math text-[#00E5FF]">{ty} satuan</span>
            </div>
            <input
              id="mini-ty"
              type="range"
              min={-5}
              max={5}
              step={1}
              value={ty}
              onChange={(e) => setTy(Number(e.target.value))}
              className="geo-slider w-full"
            />
          </div>
        </div>
      )}

      {topicId === 'refleksi' && (
        <div className="flex flex-wrap gap-2" role="group" aria-label="Pilih sumbu cermin">
          {(
            [
              { id: 'x-axis', label: 'Sumbu X' },
              { id: 'y-axis', label: 'Sumbu Y' },
              { id: 'y=x', label: 'Garis y = x' },
              { id: 'y=-x', label: 'Garis y = -x' },
            ] as { id: ReflectionAxis; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setAxis(item.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                axis === item.id
                  ? 'bg-[#00E5FF]/20 text-[#00E5FF] border border-[#00E5FF]/50'
                  : 'bg-white/5 text-slate-300 border border-white/10 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      {topicId === 'rotasi' && (
        <div className="flex flex-wrap gap-2" role="group" aria-label="Pilih sudut rotasi">
          {([90, 180, 270, 360] as RotationAngle[]).map((deg) => (
            <button
              key={deg}
              type="button"
              onClick={() => setAngle(deg)}
              className={`rounded-lg px-3 py-1.5 text-xs font-mono-math font-medium transition-colors ${
                angle === deg
                  ? 'bg-[#00E5FF]/20 text-[#00E5FF] border border-[#00E5FF]/50'
                  : 'bg-white/5 text-slate-300 border border-white/10 hover:text-white'
              }`}
            >
              {deg}°
            </button>
          ))}
        </div>
      )}

      {topicId === 'dilatasi' && (
        <div className="space-y-1.5 rounded-xl border border-white/10 bg-white/[0.03] p-3">
          <div className="flex justify-between text-xs">
            <label htmlFor="mini-scale" className="text-slate-300">
              Faktor Skala (k)
            </label>
            <span className="font-mono-math text-[#00E5FF]">
              k = {scale}{' '}
              {Math.abs(scale) > 1
                ? '(Pembesaran)'
                : Math.abs(scale) === 1
                ? '(Tetap)'
                : '(Pengecilan)'}
            </span>
          </div>
          <input
            id="mini-scale"
            type="range"
            min={-2}
            max={2.5}
            step={0.5}
            value={scale}
            onChange={(e) => {
              const v = Number(e.target.value);
              setScale(v === 0 ? 0.5 : v);
            }}
            className="geo-slider w-full"
          />
        </div>
      )}

      <CartesianPlane
        mode="segitiga"
        originalPoints={DEFAULT_TRIANGLE}
        transformedPoints={transformed}
        animatedPoints={transformed}
        hasApplied={true}
        params={params}
        compact={true}
      />

      {/* Live coordinate readout */}
      <div className="grid grid-cols-1 gap-2 text-xs font-mono-math sm:grid-cols-3">
        {DEFAULT_TRIANGLE.map((pt, i) => (
          <div
            key={pt.label}
            className="flex items-center justify-between rounded-lg border border-white/10 bg-[#050510]/75 px-3 py-2"
          >
            <span className="text-[#00E5FF]">
              {pt.label}
              {formatPoint(pt)}
            </span>
            <span className="text-slate-400">→</span>
            <span className="text-[#E9D5FF]">
              {pt.label}'{formatPoint(transformed[i])}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
