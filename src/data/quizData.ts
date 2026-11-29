import { QuizQuestion } from '../types/geometry';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topic: 'translasi',
    topicLabel: 'Translasi',
    difficulty: 'Mudah',
    question:
      'Titik P(4, -5) ditranslasikan oleh T(-2, 7). Koordinat bayangan titik P adalah ...',
    options: ['(2, 2)', '(6, 2)', '(2, -12)', '(-2, 2)'],
    correctIndex: 0,
    explanation: [
      'Gunakan rumus translasi: (x\', y\') = (x + a, y + b).',
      "x' = 4 + (-2) = 2 dan y' = -5 + 7 = 2.",
      "Jadi, koordinat bayangannya adalah P'(2, 2).",
    ],
  },
  {
    id: 2,
    topic: 'translasi',
    topicLabel: 'Translasi',
    difficulty: 'Sedang',
    question:
      'Bayangan titik Q(-3, 8) oleh translasi T(a, b) adalah Q\'(4, 2). Nilai dari a + b adalah ...',
    options: ['-1', '1', '13', '-13'],
    correctIndex: 1,
    explanation: [
      'Dari rumus translasi: -3 + a = 4 → a = 7.',
      'Untuk ordinat: 8 + b = 2 → b = -6.',
      'Maka a + b = 7 + (-6) = 1.',
    ],
  },
  {
    id: 3,
    topic: 'translasi',
    topicLabel: 'Translasi',
    difficulty: 'Sukar',
    question:
      'Garis 2x - y + 3 = 0 ditranslasikan oleh T(1, -2). Persamaan bayangan garis tersebut adalah ...',
    options: [
      '2x - y + 7 = 0',
      '2x - y + 1 = 0',
      '2x - y - 1 = 0',
      '2x + y - 1 = 0',
    ],
    correctIndex: 2,
    explanation: [
      "Diketahui x' = x + 1 → x = x' - 1 dan y' = y - 2 → y = y' + 2.",
      "Substitusikan ke persamaan asal: 2(x' - 1) - (y' + 2) + 3 = 0.",
      "Sederhanakan: 2x' - 2 - y' - 2 + 3 = 0 → 2x' - y' - 1 = 0.",
      'Jadi, persamaan bayangan garisnya adalah 2x - y - 1 = 0.',
    ],
  },
  {
    id: 4,
    topic: 'refleksi',
    topicLabel: 'Refleksi',
    difficulty: 'Mudah',
    question:
      'Titik A(6, -4) dicerminkan terhadap sumbu X. Koordinat bayangan titik A adalah ...',
    options: ['(-6, -4)', '(-6, 4)', '(6, 4)', '(-4, 6)'],
    correctIndex: 2,
    explanation: [
      'Aturan refleksi terhadap sumbu X adalah (x, y) → (x, -y).',
      "Dengan x = 6 dan y = -4, diperoleh A'(6, -(-4)) = A'(6, 4).",
    ],
  },
  {
    id: 5,
    topic: 'refleksi',
    topicLabel: 'Refleksi',
    difficulty: 'Sedang',
    question:
      'Titik B(-2, 7) dicerminkan terhadap garis y = x. Koordinat bayangannya adalah ...',
    options: ['(-7, 2)', '(7, -2)', '(2, -7)', '(-2, -7)'],
    correctIndex: 1,
    explanation: [
      'Aturan refleksi terhadap garis y = x adalah (x, y) → (y, x).',
      "Tukar posisi x dan y dari B(-2, 7), sehingga diperoleh B'(7, -2).",
    ],
  },
  {
    id: 6,
    topic: 'refleksi',
    topicLabel: 'Refleksi',
    difficulty: 'Sukar',
    question:
      'Titik C(5, -3) dicerminkan terhadap garis y = -x, kemudian hasilnya dicerminkan lagi terhadap sumbu Y. Koordinat bayangan akhir titik C adalah ...',
    options: ['(-3, -5)', '(3, 5)', '(-5, 3)', '(3, -5)'],
    correctIndex: 0,
    explanation: [
      "Tahap 1 — Refleksi terhadap garis y = -x: (x, y) → (-y, -x). Maka C(5, -3) → C'(3, -5).",
      "Tahap 2 — Refleksi C'(3, -5) terhadap sumbu Y: (x, y) → (-x, y). Maka C'(3, -5) → C''(-3, -5).",
    ],
  },
  {
    id: 7,
    topic: 'rotasi',
    topicLabel: 'Rotasi',
    difficulty: 'Mudah',
    question:
      'Titik D(3, 5) dirotasikan sebesar 90° berlawanan arah jarum jam terhadap titik pusat O(0,0). Koordinat bayangan titik D adalah ...',
    options: ['(5, -3)', '(-3, -5)', '(-5, 3)', '(5, 3)'],
    correctIndex: 2,
    explanation: [
      'Aturan rotasi +90° pusat O(0,0) adalah (x, y) → (-y, x).',
      "Untuk D(3, 5), diperoleh D'(-5, 3).",
    ],
  },
  {
    id: 8,
    topic: 'rotasi',
    topicLabel: 'Rotasi',
    difficulty: 'Sedang',
    question:
      'Sebuah drone berada pada koordinat E(-4, 6) dan berputar 270° berlawanan arah jarum jam mengelilingi menara kontrol di pusat O(0,0). Posisi baru drone adalah ...',
    options: ['(-6, -4)', '(4, -6)', '(-6, 4)', '(6, 4)'],
    correctIndex: 3,
    explanation: [
      'Aturan rotasi +270° pusat O(0,0) adalah (x, y) → (y, -x).',
      "Substitusikan E(-4, 6): x' = 6 dan y' = -(-4) = 4.",
      "Posisi baru drone adalah E'(6, 4).",
    ],
  },
  {
    id: 9,
    topic: 'rotasi',
    topicLabel: 'Rotasi',
    difficulty: 'Sukar',
    question:
      'Titik F\'(8, -3) adalah bayangan titik F setelah dirotasikan 180° terhadap pusat O(0,0) dan dilanjutkan rotasi 90° berlawanan arah jarum jam terhadap O(0,0). Koordinat titik asal F adalah ...',
    options: ['(-8, 3)', '(3, 8)', '(-3, -8)', '(8, 3)'],
    correctIndex: 1,
    explanation: [
      'Gabungan rotasi 180° + 90° = 270° berlawanan arah jarum jam terhadap O(0,0).',
      "Aturan R[O, 270°]: (x, y) → (y, -x) = (8, -3).",
      'Didapat y = 8 dan -x = -3 → x = 3. Jadi titik asal F adalah (3, 8).',
    ],
  },
  {
    id: 10,
    topic: 'dilatasi',
    topicLabel: 'Dilatasi',
    difficulty: 'Mudah',
    question:
      'Titik G(-2, 4) didilatasikan dengan pusat O(0,0) dan faktor skala k = 3. Koordinat bayangan titik G adalah ...',
    options: ['(-6, 12)', '(6, -12)', '(-5, 7)', '(-6, 4)'],
    correctIndex: 0,
    explanation: [
      'Aturan dilatasi pusat O(0,0) faktor skala k adalah (x, y) → (k·x, k·y).',
      "Dengan k = 3: G'(3 × (-2), 3 × 4) = G'(-6, 12).",
    ],
  },
  {
    id: 11,
    topic: 'dilatasi',
    topicLabel: 'Dilatasi',
    difficulty: 'Sedang',
    question:
      'Segitiga ABC memiliki luas 12 cm². Jika segitiga tersebut didilatasikan terhadap pusat O(0,0) dengan faktor skala k = -2, luas segitiga bayangannya adalah ...',
    options: ['24 cm²', '-48 cm²', '48 cm²', '6 cm²'],
    correctIndex: 2,
    explanation: [
      'Perubahan luas pada dilatasi memenuhi: Luas bayangan = k² × Luas asal.',
      'Luas bayangan = (-2)² × 12 = 4 × 12 = 48 cm² (luas selalu bernilai positif).',
    ],
  },
  {
    id: 12,
    topic: 'dilatasi',
    topicLabel: 'Dilatasi',
    difficulty: 'Sukar',
    question:
      'Dalam desain rekayasa CAD, titik sudut komponen H(7, -1) diperbesar dengan dilatasi berpusat di P(3, 1) dengan faktor skala k = 2. Koordinat bayangan H\' adalah ...',
    options: ['(14, -2)', '(11, -3)', '(5, -3)', '(11, 3)'],
    correctIndex: 1,
    explanation: [
      "Gunakan rumus dilatasi pusat P(a, b): x' = a + k(x - a) dan y' = b + k(y - b).",
      "x' = 3 + 2(7 - 3) = 3 + 8 = 11.",
      "y' = 1 + 2(-1 - 1) = 1 - 4 = -3.",
      "Jadi koordinat bayangan H' adalah (11, -3).",
    ],
  },
];
