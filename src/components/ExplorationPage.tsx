import { useEffect, useRef, useState } from 'react';
import { Home, Play, RotateCcw } from 'lucide-react';
import {
  ObjectMode,
  Point2D,
  ReflectionAxis,
  RotationAngle,
  TransformationParams,
  TransformationType,
} from '../types/geometry';
import {
  formatPoint,
  getFormulaDetails,
  interpolatePoint,
  transformPoint,
} from '../utils/mathTransform';
import CartesianPlane from './CartesianPlane';

interface ExplorationPageProps {
  initialTransformType?: TransformationType;
  onNavigateHome: () => void;
}

interface NumericInputProps {
  id: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onCommit: (val: number) => void;
  className?: string;
}

function NumericInput({
  id,
  value,
  min,
  max,
  step = 1,
  onCommit,
  className = '',
}: NumericInputProps) {
  const [text, setText] = useState(String(value));

  useEffect(() => {
    setText(String(value));
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    setText(raw);
    if (raw === '' || raw === '-' || raw === '.' || raw === '-.') {
      return;
    }
    const num = Number(raw);
    if (Number.isFinite(num)) {
      const clamped = Math.max(min, Math.min(max, num));
      onCommit(clamped);
    }
  };

  const handleBlur = () => {
    const num = Number(text);
    if (!Number.isFinite(num) || text.trim() === '') {
      setText(String(value));
    } else {
      const clamped = Math.max(min, Math.min(max, num));
      onCommit(clamped);
      setText(String(clamped));
    }
  };

  return (
    <input
      id={id}
      type="number"
      min={min}
      max={max}
      step={step}
      value={text}
      onChange={handleChange}
      onBlur={handleBlur}
      className={className}
    />
  );
}

const DEFAULT_TRIANGLE: Point2D[] = [
  { x: 1, y: 1, label: 'A' },
  { x: 5, y: 1, label: 'B' },
  { x: 2, y: 4, label: 'C' },
];

const DEFAULT_SINGLE_POINT: Point2D[] = [{ x: 3, y: 2, label: 'P' }];

const DEFAULT_PARAMS: TransformationParams = {
  type: 'translasi',
  tx: 3,
  ty: 2,
  reflectionAxis: 'x-axis',
  rotationAngle: 90,
  dilationScale: 2,
};

export default function ExplorationPage({
  initialTransformType,
  onNavigateHome,
}: ExplorationPageProps) {
  const [objectMode, setObjectMode] = useState<ObjectMode>('segitiga');
  const [trianglePoints, setTrianglePoints] = useState<Point2D[]>(DEFAULT_TRIANGLE);
  const [singlePoint, setSinglePoint] = useState<Point2D[]>(DEFAULT_SINGLE_POINT);

  const [draftParams, setDraftParams] = useState<TransformationParams>({
    ...DEFAULT_PARAMS,
    type: initialTransformType || 'translasi',
  });

  const [appliedState, setAppliedState] = useState<{
    applied: boolean;
    mode: ObjectMode;
    origPoints: Point2D[];
    targetPoints: Point2D[];
    params: TransformationParams;
  }>({
    applied: false,
    mode: 'segitiga',
    origPoints: DEFAULT_TRIANGLE,
    targetPoints: DEFAULT_TRIANGLE,
    params: { ...DEFAULT_PARAMS, type: initialTransformType || 'translasi' },
  });

  const [animatedPoints, setAnimatedPoints] = useState<Point2D[]>(DEFAULT_TRIANGLE);
  const animFrameRef = useRef<number>(0);

  useEffect(() => {
    if (initialTransformType) {
      setDraftParams((prev) => ({ ...prev, type: initialTransformType }));
    }
  }, [initialTransformType]);

  const currentOriginals = objectMode === 'segitiga' ? trianglePoints : singlePoint;

  const isDirty =
    appliedState.applied &&
    (appliedState.mode !== objectMode ||
      JSON.stringify(appliedState.origPoints) !== JSON.stringify(currentOriginals) ||
      JSON.stringify(appliedState.params) !== JSON.stringify(draftParams));

  const runApplyAnimation = (
    origs: Point2D[],
    targets: Point2D[],
    params: TransformationParams
  ) => {
    window.cancelAnimationFrame(animFrameRef.current);
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setAnimatedPoints(targets);
      return;
    }

    const duration = 450;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const rawT = Math.min(1, elapsed / duration);
      const t = 1 - Math.pow(1 - rawT, 3);

      const framePts = origs.map((p, idx) =>
        interpolatePoint(p, targets[idx], t, params)
      );
      setAnimatedPoints(framePts);

      if (rawT < 1) {
        animFrameRef.current = window.requestAnimationFrame(tick);
      } else {
        setAnimatedPoints(targets);
      }
    };

    animFrameRef.current = window.requestAnimationFrame(tick);
  };

  useEffect(() => {
    return () => window.cancelAnimationFrame(animFrameRef.current);
  }, []);

  const handleApply = () => {
    const origs = currentOriginals.map((p) => ({
      ...p,
      x: Number.isFinite(p.x) ? p.x : 0,
      y: Number.isFinite(p.y) ? p.y : 0,
    }));
    const targets = origs.map((p) => transformPoint(p, draftParams));

    setAppliedState({
      applied: true,
      mode: objectMode,
      origPoints: origs,
      targetPoints: targets,
      params: { ...draftParams },
    });

    runApplyAnimation(origs, targets, draftParams);
  };

  const handleReset = () => {
    window.cancelAnimationFrame(animFrameRef.current);
    setObjectMode('segitiga');
    setTrianglePoints(DEFAULT_TRIANGLE);
    setSinglePoint(DEFAULT_SINGLE_POINT);
    setDraftParams(DEFAULT_PARAMS);
    setAppliedState({
      applied: false,
      mode: 'segitiga',
      origPoints: DEFAULT_TRIANGLE,
      targetPoints: DEFAULT_TRIANGLE,
      params: DEFAULT_PARAMS,
    });
    setAnimatedPoints(DEFAULT_TRIANGLE);
  };

  const updatePointCoord = (index: number, axis: 'x' | 'y', val: number) => {
    if (objectMode === 'segitiga') {
      setTrianglePoints((prev) =>
        prev.map((pt, i) => (i === index ? { ...pt, [axis]: val } : pt))
      );
    } else {
      setSinglePoint((prev) =>
        prev.map((pt, i) => (i === 0 ? { ...pt, [axis]: val } : pt))
      );
    }
  };

  const formulaInfo = getFormulaDetails(
    appliedState.applied ? appliedState.params : draftParams
  );

  const displayOriginals = appliedState.applied ? appliedState.origPoints : currentOriginals;

  return (
    <div className="space-y-6 pb-12">
      {/* Page Title */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
        <div>
          <p className="text-xs font-medium text-slate-400">
            Laboratorium Koordinat Kartesius Interaktif
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
            <span className="text-holo-gradient">Eksplorasi Transformasi Geometri</span>
          </h1>
        </div>

        <button
          type="button"
          onClick={onNavigateHome}
          className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0B1026] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-[#00E5FF]/50 hover:text-white transition-colors"
        >
          <Home className="h-3.5 w-3.5" />
          <span>Kembali ke Beranda</span>
        </button>
      </div>

      {/* Two-Zone Sandbox Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Zone (60%): Interactive Cartesian Stage */}
        <div className="space-y-4 lg:col-span-7">
          <CartesianPlane
            mode={appliedState.applied ? appliedState.mode : objectMode}
            originalPoints={displayOriginals}
            transformedPoints={appliedState.targetPoints}
            animatedPoints={animatedPoints}
            hasApplied={appliedState.applied}
            params={appliedState.applied ? appliedState.params : draftParams}
          />

          {/* Automatic Coordinate Output Panel */}
          <div className="glass-panel hud-frame rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold text-white">
                Hasil Perhitungan Koordinat Otomatis
              </h2>
              <span className="font-mono-math text-xs text-[#00E5FF]">
                {formulaInfo.formula}
              </span>
            </div>

            {!appliedState.applied ? (
              <p className="text-sm text-slate-300">
                Atur koordinat bangun dan parameter transformasi pada panel kontrol,
                lalu klik tombol <strong className="text-white">Terapkan Transformasi</strong> untuk menampilkan bayangan dan koordinat hasil secara otomatis.
              </p>
            ) : (
              <div className="space-y-3">
                {isDirty && (
                  <p className="rounded-lg border border-amber-400/40 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
                    Koordinat atau parameter telah diubah. Klik <strong>Terapkan Transformasi</strong> untuk memperbarui bayangan pada bidang Kartesius.
                  </p>
                )}

                <div className="rounded-xl border border-white/10 bg-[#050510]/70 px-3.5 py-2.5 text-xs font-mono-math text-slate-300">
                  <span className="text-[#A855F7] font-semibold">
                    {formulaInfo.title}
                  </span>{' '}
                  · {formulaInfo.matrix}
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {appliedState.origPoints.map((orig, idx) => {
                    const img = appliedState.targetPoints[idx];
                    const name =
                      orig.label ||
                      (appliedState.mode === 'titik' ? 'P' : ['A', 'B', 'C'][idx]);
                    return (
                      <div
                        key={name}
                        className="rounded-xl border border-white/10 bg-[#050510]/80 p-3 space-y-1"
                      >
                        <div className="flex items-center justify-between text-xs font-mono-math">
                          <span className="text-[#00E5FF]">
                            {name}
                            {formatPoint(orig)}
                          </span>
                          <span className="text-slate-500">→</span>
                          <span className="font-semibold text-[#E9D5FF]">
                            {name}'{formatPoint(img)}
                          </span>
                        </div>
                        <p className="text-[11px] font-mono-math text-slate-400">
                          {formulaInfo.explainPoint(orig, img)}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Zone (40%): Control Deck */}
        <div className="glass-panel hud-frame rounded-2xl p-5 space-y-5 lg:col-span-5">
          {/* Step 1: Object Mode */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-bold text-white">
                1. Objek Geometri
              </h2>
              <span className="text-xs text-slate-400">Pilih titik atau segitiga</span>
            </div>

            <div className="grid grid-cols-2 gap-2" role="group" aria-label="Pilih objek geometri">
              <button
                type="button"
                onClick={() => setObjectMode('segitiga')}
                className={`rounded-xl px-3 py-2.5 text-xs font-semibold transition-colors ${
                  objectMode === 'segitiga'
                    ? 'bg-[#00E5FF]/20 text-[#00E5FF] border border-[#00E5FF]/50'
                    : 'bg-white/5 text-slate-300 border border-white/10 hover:text-white'
                }`}
              >
                Bangun Segitiga (ABC)
              </button>
              <button
                type="button"
                onClick={() => setObjectMode('titik')}
                className={`rounded-xl px-3 py-2.5 text-xs font-semibold transition-colors ${
                  objectMode === 'titik'
                    ? 'bg-[#00E5FF]/20 text-[#00E5FF] border border-[#00E5FF]/50'
                    : 'bg-white/5 text-slate-300 border border-white/10 hover:text-white'
                }`}
              >
                Titik Tunggal (P)
              </button>
            </div>

            {/* Coordinate Inputs */}
            <div className="space-y-2 pt-1">
              {currentOriginals.map((pt, idx) => {
                const label =
                  pt.label || (objectMode === 'titik' ? 'P' : ['A', 'B', 'C'][idx]);
                return (
                  <div
                    key={label}
                    className="grid grid-cols-12 items-center gap-2 rounded-xl border border-white/10 bg-[#050510]/65 px-3 py-2"
                  >
                    <span className="col-span-4 font-mono-math text-xs font-semibold text-[#00E5FF]">
                      Titik {label}
                    </span>
                    <div className="col-span-4 flex items-center gap-1.5">
                      <label
                        htmlFor={`coord-x-${label}`}
                        className="text-xs text-slate-400 font-mono-math"
                      >
                        x:
                      </label>
                      <NumericInput
                        id={`coord-x-${label}`}
                        min={-15}
                        max={15}
                        step={1}
                        value={pt.x}
                        onCommit={(val) => updatePointCoord(idx, 'x', val)}
                        className="w-full rounded-lg border border-white/15 bg-[#0B1026] px-2 py-1 text-xs font-mono-math text-white focus:border-[#00E5FF] focus:outline-none"
                      />
                    </div>
                    <div className="col-span-4 flex items-center gap-1.5">
                      <label
                        htmlFor={`coord-y-${label}`}
                        className="text-xs text-slate-400 font-mono-math"
                      >
                        y:
                      </label>
                      <NumericInput
                        id={`coord-y-${label}`}
                        min={-15}
                        max={15}
                        step={1}
                        value={pt.y}
                        onCommit={(val) => updatePointCoord(idx, 'y', val)}
                        className="w-full rounded-lg border border-white/15 bg-[#0B1026] px-2 py-1 text-xs font-mono-math text-white focus:border-[#00E5FF] focus:outline-none"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step 2: Transformation Type */}
          <div className="space-y-2.5 border-t border-white/10 pt-4">
            <h2 className="font-display text-sm font-bold text-white">
              2. Jenis Transformasi
            </h2>

            <div className="grid grid-cols-2 gap-2" role="tablist" aria-label="Pilih jenis transformasi">
              {(
                [
                  { id: 'translasi', label: 'Translasi' },
                  { id: 'refleksi', label: 'Refleksi' },
                  { id: 'rotasi', label: 'Rotasi' },
                  { id: 'dilatasi', label: 'Dilatasi' },
                ] as { id: TransformationType; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={draftParams.type === item.id}
                  onClick={() =>
                    setDraftParams((prev) => ({ ...prev, type: item.id }))
                  }
                  className={`rounded-xl px-3 py-2.5 text-xs font-semibold transition-colors ${
                    draftParams.type === item.id
                      ? 'bg-[#A855F7]/25 text-white border border-[#A855F7]/70'
                      : 'bg-white/5 text-slate-300 border border-white/10 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Transformation Parameters */}
          <div className="space-y-3 border-t border-white/10 pt-4">
            <h2 className="font-display text-sm font-bold text-white">
              3. Parameter Transformasi
            </h2>

            {draftParams.type === 'translasi' && (
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label htmlFor="param-tx" className="block text-xs text-slate-300">
                    Pergeseran X (a)
                  </label>
                  <NumericInput
                    id="param-tx"
                    min={-15}
                    max={15}
                    step={1}
                    value={draftParams.tx}
                    onCommit={(val) =>
                      setDraftParams((prev) => ({ ...prev, tx: val }))
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#050510] px-3 py-2 text-sm font-mono-math text-white focus:border-[#00E5FF] focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="param-ty" className="block text-xs text-slate-300">
                    Pergeseran Y (b)
                  </label>
                  <NumericInput
                    id="param-ty"
                    min={-15}
                    max={15}
                    step={1}
                    value={draftParams.ty}
                    onCommit={(val) =>
                      setDraftParams((prev) => ({ ...prev, ty: val }))
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#050510] px-3 py-2 text-sm font-mono-math text-white focus:border-[#00E5FF] focus:outline-none"
                  />
                </div>
              </div>
            )}

            {draftParams.type === 'refleksi' && (
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: 'x-axis', label: 'Sumbu X' },
                    { id: 'y-axis', label: 'Sumbu Y' },
                    { id: 'y=x', label: 'Garis y = x' },
                    { id: 'y=-x', label: 'Garis y = -x' },
                  ] as { id: ReflectionAxis; label: string }[]
                ).map((ax) => (
                  <button
                    key={ax.id}
                    type="button"
                    onClick={() =>
                      setDraftParams((prev) => ({ ...prev, reflectionAxis: ax.id }))
                    }
                    className={`rounded-xl px-3 py-2.5 text-xs font-medium transition-colors ${
                      draftParams.reflectionAxis === ax.id
                        ? 'bg-[#2563EB]/25 text-white border border-[#2563EB]'
                        : 'bg-[#050510]/70 text-slate-300 border border-white/10 hover:text-white'
                    }`}
                  >
                    {ax.label}
                  </button>
                ))}
              </div>
            )}

            {draftParams.type === 'rotasi' && (
              <div className="space-y-2">
                <p className="text-xs text-slate-400">
                  Sudut putar berlawanan jarum jam terhadap O(0,0):
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {([90, 180, 270, 360] as RotationAngle[]).map((deg) => (
                    <button
                      key={deg}
                      type="button"
                      onClick={() =>
                        setDraftParams((prev) => ({ ...prev, rotationAngle: deg }))
                      }
                      className={`rounded-xl py-2.5 text-xs font-mono-math font-semibold transition-colors ${
                        draftParams.rotationAngle === deg
                          ? 'bg-[#2563EB]/25 text-white border border-[#2563EB]'
                          : 'bg-[#050510]/70 text-slate-300 border border-white/10 hover:text-white'
                      }`}
                    >
                      {deg}°
                    </button>
                  ))}
                </div>
              </div>
            )}

            {draftParams.type === 'dilatasi' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="param-k" className="text-slate-300">
                    Faktor Skala (k) Pusat O(0,0)
                  </label>
                  <span className="font-mono-math text-[#00E5FF]">
                    k = {draftParams.dilationScale}
                  </span>
                </div>
                <NumericInput
                  id="param-k"
                  min={-4}
                  max={4}
                  step={0.5}
                  value={draftParams.dilationScale}
                  onCommit={(val) =>
                    setDraftParams((prev) => ({
                      ...prev,
                      dilationScale: val,
                    }))
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#050510] px-3 py-2 text-sm font-mono-math text-white focus:border-[#00E5FF] focus:outline-none"
                />
                <div className="flex flex-wrap gap-1.5">
                  {[-2, -1, 0.5, 1.5, 2, 3].map((presetK) => (
                    <button
                      key={presetK}
                      type="button"
                      onClick={() =>
                        setDraftParams((prev) => ({
                          ...prev,
                          dilationScale: presetK,
                        }))
                      }
                      className={`rounded-lg px-2.5 py-1 text-xs font-mono-math transition-colors ${
                        draftParams.dilationScale === presetK
                          ? 'bg-[#00E5FF]/25 text-[#00E5FF] border border-[#00E5FF]/60'
                          : 'bg-white/5 text-slate-300 border border-white/10 hover:text-white'
                      }`}
                    >
                      k = {presetK}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-2.5 border-t border-white/10 pt-4 sm:flex-row">
            <button
              type="button"
              onClick={handleApply}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white btn-neon-primary"
            >
              <Play className="h-4 w-4" />
              <span>Terapkan Transformasi</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-white transition-colors"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
