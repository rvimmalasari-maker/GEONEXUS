import {
  Point2D,
  ReflectionAxis,
  RotationAngle,
  TransformationParams,
} from '../types/geometry';

export function cleanNumber(n: number): number {
  const rounded = Math.round(n * 1000) / 1000;
  return Object.is(rounded, -0) ? 0 : rounded;
}

export function formatCoordValue(n: number): string {
  const c = cleanNumber(n);
  return Number.isInteger(c) ? `${c}` : c.toFixed(2).replace(/\.?0+$/, '');
}

export function formatPoint(p: Point2D): string {
  return `(${formatCoordValue(p.x)}, ${formatCoordValue(p.y)})`;
}

export function applyTranslation(p: Point2D, tx: number, ty: number): Point2D {
  return {
    ...p,
    x: cleanNumber(p.x + tx),
    y: cleanNumber(p.y + ty),
  };
}

export function applyReflection(p: Point2D, axis: ReflectionAxis): Point2D {
  switch (axis) {
    case 'x-axis':
      return { ...p, x: cleanNumber(p.x), y: cleanNumber(-p.y) };
    case 'y-axis':
      return { ...p, x: cleanNumber(-p.x), y: cleanNumber(p.y) };
    case 'y=x':
      return { ...p, x: cleanNumber(p.y), y: cleanNumber(p.x) };
    case 'y=-x':
      return { ...p, x: cleanNumber(-p.y), y: cleanNumber(-p.x) };
  }
}

export function applyRotation(p: Point2D, angle: RotationAngle): Point2D {
  switch (angle) {
    case 90:
      return { ...p, x: cleanNumber(-p.y), y: cleanNumber(p.x) };
    case 180:
      return { ...p, x: cleanNumber(-p.x), y: cleanNumber(-p.y) };
    case 270:
      return { ...p, x: cleanNumber(p.y), y: cleanNumber(-p.x) };
    case 360:
      return { ...p, x: cleanNumber(p.x), y: cleanNumber(p.y) };
  }
}

export function applyDilation(p: Point2D, k: number): Point2D {
  return {
    ...p,
    x: cleanNumber(p.x * k),
    y: cleanNumber(p.y * k),
  };
}

export function transformPoint(p: Point2D, params: TransformationParams): Point2D {
  switch (params.type) {
    case 'translasi':
      return applyTranslation(p, params.tx, params.ty);
    case 'refleksi':
      return applyReflection(p, params.reflectionAxis);
    case 'rotasi':
      return applyRotation(p, params.rotationAngle);
    case 'dilatasi':
      return applyDilation(p, params.dilationScale);
  }
}

export function interpolatePoint(
  from: Point2D,
  to: Point2D,
  t: number,
  params: TransformationParams
): Point2D {
  if (params.type === 'rotasi') {
    const radEnd = (params.rotationAngle * Math.PI) / 180;
    const rad = radEnd * t;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    return {
      ...from,
      x: cleanNumber(from.x * cos - from.y * sin),
      y: cleanNumber(from.x * sin + from.y * cos),
    };
  }
  return {
    ...from,
    x: cleanNumber(from.x + (to.x - from.x) * t),
    y: cleanNumber(from.y + (to.y - from.y) * t),
  };
}

export function getReflectionLabel(axis: ReflectionAxis): string {
  switch (axis) {
    case 'x-axis':
      return 'Sumbu X (y = 0)';
    case 'y-axis':
      return 'Sumbu Y (x = 0)';
    case 'y=x':
      return 'Garis y = x';
    case 'y=-x':
      return 'Garis y = -x';
  }
}

export function getFormulaDetails(params: TransformationParams): {
  title: string;
  formula: string;
  matrix: string;
  explainPoint: (orig: Point2D, img: Point2D) => string;
} {
  switch (params.type) {
    case 'translasi': {
      const a = formatCoordValue(params.tx);
      const b = formatCoordValue(params.ty);
      return {
        title: `Translasi T(${a}, ${b})`,
        formula: `(x', y') = (x + ${a}, y + ${b})`,
        matrix: `[x'; y'] = [x; y] + [${a}; ${b}]`,
        explainPoint: (orig, img) =>
          `(${formatCoordValue(orig.x)} + ${a}, ${formatCoordValue(orig.y)} + ${b}) = ${formatPoint(img)}`,
      };
    }
    case 'refleksi': {
      const axis = params.reflectionAxis;
      const formulaMap: Record<ReflectionAxis, { f: string; m: string }> = {
        'x-axis': { f: `(x', y') = (x, -y)`, m: `[1  0; 0 -1]` },
        'y-axis': { f: `(x', y') = (-x, y)`, m: `[-1 0; 0  1]` },
        'y=x': { f: `(x', y') = (y, x)`, m: `[0  1; 1  0]` },
        'y=-x': { f: `(x', y') = (-y, -x)`, m: `[0 -1; -1 0]` },
      };
      return {
        title: `Refleksi terhadap ${getReflectionLabel(axis)}`,
        formula: formulaMap[axis].f,
        matrix: `M = ${formulaMap[axis].m}`,
        explainPoint: (orig, img) => `${formatPoint(orig)} → ${formatPoint(img)}`,
      };
    }
    case 'rotasi': {
      const deg = params.rotationAngle;
      const formulaMap: Record<RotationAngle, { f: string; m: string }> = {
        90: { f: `(x', y') = (-y, x)`, m: `[0 -1; 1  0]` },
        180: { f: `(x', y') = (-x, -y)`, m: `[-1 0; 0 -1]` },
        270: { f: `(x', y') = (y, -x)`, m: `[0  1; -1 0]` },
        360: { f: `(x', y') = (x, y)`, m: `[1  0; 0  1]` },
      };
      return {
        title: `Rotasi Pusat O(0,0) sebesar ${deg}°`,
        formula: formulaMap[deg].f,
        matrix: `R(${deg}°) = ${formulaMap[deg].m}`,
        explainPoint: (orig, img) => `${formatPoint(orig)} → ${formatPoint(img)}`,
      };
    }
    case 'dilatasi': {
      const k = formatCoordValue(params.dilationScale);
      return {
        title: `Dilatasi Pusat O(0,0), Faktor Skala k = ${k}`,
        formula: `(x', y') = (${k}·x, ${k}·y)`,
        matrix: `D[O, ${k}] = [${k}  0; 0  ${k}]`,
        explainPoint: (orig, img) =>
          `(${k} × ${formatCoordValue(orig.x)}, ${k} × ${formatCoordValue(orig.y)}) = ${formatPoint(img)}`,
      };
    }
  }
}
