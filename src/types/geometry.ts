export type PageId = 'beranda' | 'materi' | 'eksplorasi' | 'lkpd' | 'evaluasi';

export type MaterialTopicId = 'translasi' | 'refleksi' | 'rotasi' | 'dilatasi';

export type TransformationType = 'translasi' | 'refleksi' | 'rotasi' | 'dilatasi';

export type ReflectionAxis = 'x-axis' | 'y-axis' | 'y=x' | 'y=-x';

export type RotationAngle = 90 | 180 | 270 | 360;

export type ObjectMode = 'segitiga' | 'titik';

export interface Point2D {
  x: number;
  y: number;
  label?: string;
}

export interface TransformationParams {
  type: TransformationType;
  tx: number;
  ty: number;
  reflectionAxis: ReflectionAxis;
  rotationAngle: RotationAngle;
  dilationScale: number;
}

export interface QuizQuestion {
  id: number;
  topic: MaterialTopicId;
  topicLabel: string;
  difficulty: 'Mudah' | 'Sedang' | 'Sukar';
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string[];
}

export interface LkpdData {
  nama: string;
  kelas: string;
  kelompok: string;
  tanggal: string;
  guru: string;
  amati1: string;
  amati2: string;
  eksplorasiTranslasi: string;
  eksplorasiRefleksi: string;
  eksplorasiRotasi: string;
  eksplorasiDilatasi: string;
  stemScience: string;
  stemTech: string;
  stemEngineering: string;
  diskusi1: string;
  diskusi2: string;
  diskusi3: string;
  diskusi4: string;
  kesimpulan: string;
}
