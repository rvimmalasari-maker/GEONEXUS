import { MaterialTopicId } from '../types/geometry';

export interface WorkedExample {
  id: string;
  title: string;
  problem: string;
  steps: string[];
  answer: string;
}

export interface FormulaCardItem {
  label: string;
  rule: string;
  matrix: string;
  note?: string;
}

export interface MaterialTopic {
  id: MaterialTopicId;
  code: string;
  title: string;
  subtitle: string;
  definition: string;
  keyProperties: string[];
  formulas: FormulaCardItem[];
  examples: WorkedExample[];
  stemConnection: string;
}

export const MATERIAL_TOPICS: MaterialTopic[] = [
  {
    id: 'translasi',
    code: 'A',
    title: 'Translasi (Pergeseran)',
    subtitle: 'Memindahkan setiap titik bangun geometri dengan jarak dan arah yang tetap.',
    definition:
      'Translasi adalah transformasi geometri yang menggeser setiap titik pada bidang koordinat sejauh arah mendatar (a) dan arah vertikal (b) tertentu tanpa mengubah bentuk, ukuran, maupun orientasi bangun tersebut.',
    keyProperties: [
      'Bangun asal dan bangun bayangan selalu kongruen (bentuk dan ukuran sama persis).',
      'Komponen a > 0 menggeser ke kanan, sedangkan a < 0 menggeser ke kiri.',
      'Komponen b > 0 menggeser ke atas, sedangkan b < 0 menggeser ke bawah.',
      'Jika T₁ dilanjutkan T₂, translasi gabungan bernilai T = T₁ + T₂.',
    ],
    formulas: [
      {
        label: 'Translasi Titik P(x, y) oleh T(a, b)',
        rule: "P(x, y) → P'(x + a, y + b)",
        matrix: "(x', y') = (x, y) + (a, b)",
        note: 'a = pergeseran sumbu X, b = pergeseran sumbu Y',
      },
      {
        label: 'Komposisi Dua Translasi T₁(a₁, b₁) dan T₂(a₂, b₂)',
        rule: "x' = x + a₁ + a₂,  y' = y + b₁ + b₂",
        matrix: 'T = (a₁ + a₂, b₁ + b₂)',
        note: 'Berlaku sifat komutatif penjumlahan vektor.',
      },
    ],
    examples: [
      {
        id: 'trans-1',
        title: 'Contoh 1 · Translasi Titik Tunggal',
        problem:
          'Tentukan koordinat bayangan titik A(3, -2) jika ditranslasikan oleh T(-4, 5)!',
        steps: [
          'Diketahui titik asal A(x, y) = (3, -2) dan vektor translasi T(a, b) = (-4, 5).',
          "Gunakan rumus x' = x + a → x' = 3 + (-4) = -1.",
          "Gunakan rumus y' = y + b → y' = -2 + 5 = 3.",
        ],
        answer: "Jadi, koordinat bayangan titik A adalah A'(-1, 3).",
      },
      {
        id: 'trans-2',
        title: 'Contoh 2 · Translasi Bangun Segitiga',
        problem:
          'Segitiga PQR memiliki titik sudut P(1, 2), Q(4, 2), dan R(2, 5). Jika segitiga tersebut digeser sejauh 3 satuan ke kanan dan 4 satuan ke bawah, tentukan koordinat bayangan P\', Q\', dan R\'!',
        steps: [
          'Geser 3 satuan ke kanan dan 4 satuan ke bawah berarti translasi T(3, -4).',
          "Untuk P(1, 2): P'(1 + 3, 2 - 4) = P'(4, -2).",
          "Untuk Q(4, 2): Q'(4 + 3, 2 - 4) = Q'(7, -2).",
          "Untuk R(2, 5): R'(2 + 3, 5 - 4) = R'(5, 1).",
        ],
        answer: "Koordinat bayangan segitiga adalah P'(4, -2), Q'(7, -2), dan R'(5, 1).",
      },
    ],
    stemConnection:
      'Dalam teknologi robotika industri dan grafika game 2D, pergerakan linear lengan CNC atau karakter pada layar menggunakan operasi penjumlahan vektor translasi pada setiap frame.',
  },
  {
    id: 'refleksi',
    code: 'B',
    title: 'Refleksi (Pencerminan)',
    subtitle: 'Memetakan bangun geometri terhadap suatu garis cermin dengan jarak tegak lurus yang sama.',
    definition:
      'Refleksi adalah transformasi yang memindahkan setiap titik dengan memanfaatkan sifat bayangan cermin datar. Jarak antara titik asal ke garis cermin selalu sama dengan jarak garis cermin ke titik bayangan, dan garis penghubungnya tegak lurus terhadap sumbu cermin.',
    keyProperties: [
      'Bentuk dan ukuran bangun tetap (kongruen), namun orientasi/arah bangun menjadi terbalik seperti bayangan cermin.',
      'Titik yang terletak tepat pada garis cermin tidak berpindah posisi (titik invarian).',
      'Garis penghubung antara titik P dan bayangan P\' selalu tegak lurus terhadap cermin.',
    ],
    formulas: [
      {
        label: 'Refleksi terhadap Sumbu X (y = 0)',
        rule: "P(x, y) → P'(x, -y)",
        matrix: 'Mₓ = [[1, 0], [0, -1]]',
        note: 'Nilai absis (x) tetap, nilai ordinat (y) berubah tanda.',
      },
      {
        label: 'Refleksi terhadap Sumbu Y (x = 0)',
        rule: "P(x, y) → P'(-x, y)",
        matrix: 'Mᵧ = [[-1, 0], [0, 1]]',
        note: 'Nilai absis (x) berubah tanda, nilai ordinat (y) tetap.',
      },
      {
        label: 'Refleksi terhadap Garis y = x',
        rule: "P(x, y) → P'(y, x)",
        matrix: 'M = [[0, 1], [1, 0]]',
        note: 'Posisi koordinat x dan y saling bertukar.',
      },
      {
        label: 'Refleksi terhadap Garis y = -x',
        rule: "P(x, y) → P'(-y, -x)",
        matrix: 'M = [[0, -1], [-1, 0]]',
        note: 'Posisi x dan y bertukar sekaligus berubah tanda.',
      },
    ],
    examples: [
      {
        id: 'refl-1',
        title: 'Contoh 1 · Refleksi Berurutan Sumbu X dan Sumbu Y',
        problem:
          'Titik B(-3, 5) direfleksikan terhadap sumbu X, kemudian hasilnya direfleksikan kembali terhadap sumbu Y. Tentukan bayangan akhirnya!',
        steps: [
          "Tahap 1 — Refleksi terhadap sumbu X: (x, y) → (x, -y). Maka B(-3, 5) → B'(-3, -5).",
          "Tahap 2 — Refleksi B'(-3, -5) terhadap sumbu Y: (x, y) → (-x, y). Maka B'(-3, -5) → B''(3, -5).",
        ],
        answer: "Bayangan akhir titik B adalah B''(3, -5).",
      },
      {
        id: 'refl-2',
        title: 'Contoh 2 · Refleksi terhadap Garis y = x dan y = -x',
        problem:
          'Diketahui titik C(4, -7). Tentukan bayangan titik C jika dicerminkan terhadap garis y = x dan garis y = -x!',
        steps: [
          "Terhadap garis y = x, berlaku (x, y) → (y, x): C(4, -7) → C'(-7, 4).",
          "Terhadap garis y = -x, berlaku (x, y) → (-y, -x): C(4, -7) → C''(-(-7), -4) = C''(7, -4).",
        ],
        answer: "Terhadap y = x diperoleh C'(-7, 4), sedangkan terhadap y = -x diperoleh C''(7, -4).",
      },
    ],
    stemConnection:
      'Dalam optika fisika dan arsitektur CAD, refleksi memodelkan hukum pemantulan sinar pada cermin datar serta mempercepat desain komponen simetris kiri-kanan pada pesawat atau jembatan.',
  },
  {
    id: 'rotasi',
    code: 'C',
    title: 'Rotasi (Perputaran)',
    subtitle: 'Memutar bangun geometri mengelilingi titik pusat O(0,0) sejauh sudut tertentu.',
    definition:
      'Rotasi adalah transformasi yang memutar setiap titik pada bidang sejauh sudut α terhadap titik pusat tertentu. Berdasarkan kesepakatan trigonometri, sudut positif (+) berarti berputar berlawanan arah jarum jam, sedangkan sudut negatif (−) berarti berputar searah jarum jam.',
    keyProperties: [
      'Jarak setiap titik ke pusat rotasi O(0,0) selalu tetap selama proses pemutaran.',
      'Bangun asal dan hasil rotasi tetap kongruen (bentuk dan ukuran tidak berubah).',
      'Rotasi +90° (berlawanan jarum jam) ekuivalen dengan rotasi -270° (searah jarum jam).',
      'Rotasi +270° (berlawanan jarum jam) ekuivalen dengan rotasi -90° (searah jarum jam).',
    ],
    formulas: [
      {
        label: 'Rotasi Pusat O(0,0) Sudut 90° (Berlawanan Jarum Jam)',
        rule: "P(x, y) → P'(-y, x)",
        matrix: 'R(90°) = [[0, -1], [1, 0]]',
        note: 'cos 90° = 0, sin 90° = 1',
      },
      {
        label: 'Rotasi Pusat O(0,0) Sudut 180°',
        rule: "P(x, y) → P'(-x, -y)",
        matrix: 'R(180°) = [[-1, 0], [0, -1]]',
        note: 'Arah berlawanan maupun searah jarum jam memberi hasil sama.',
      },
      {
        label: 'Rotasi Pusat O(0,0) Sudut 270° (Berlawanan Jarum Jam)',
        rule: "P(x, y) → P'(y, -x)",
        matrix: 'R(270°) = [[0, 1], [-1, 0]]',
        note: 'Setara dengan rotasi -90° searah jarum jam.',
      },
      {
        label: 'Rotasi Pusat O(0,0) Sudut 360° (Satu Putaran Penuh)',
        rule: "P(x, y) → P'(x, y)",
        matrix: 'R(360°) = [[1, 0], [0, 1]]',
        note: 'Titik kembali tepat ke posisi semula (transformasi identitas).',
      },
    ],
    examples: [
      {
        id: 'rot-1',
        title: 'Contoh 1 · Rotasi 90° dan 180° Titik Pusat O(0,0)',
        problem:
          'Titik K(5, -2) dirotasikan terhadap pusat O(0,0) sebesar 90° berlawanan arah jarum jam. Tentukan bayangannya! Bagaimana jika dirotasikan 180°?',
        steps: [
          "Untuk rotasi 90°, berlaku (x, y) → (-y, x). Substitusi x = 5 dan y = -2.",
          "Maka K'( -(-2), 5 ) = K'(2, 5).",
          "Untuk rotasi 180°, berlaku (x, y) → (-x, -y). Maka K''(-5, -(-2)) = K''(-5, 2).",
        ],
        answer: "Hasil rotasi 90° adalah K'(2, 5), dan hasil rotasi 180° adalah K''(-5, 2).",
      },
      {
        id: 'rot-2',
        title: 'Contoh 2 · Rotasi Segitiga 270° Pusat O(0,0)',
        problem:
          'Sebuah segitiga memiliki titik sudut A(2, 1), B(4, 1), dan C(4, 3). Tentukan koordinat bayangan segitiga tersebut setelah dirotasikan 270° berlawanan arah jarum jam dengan pusat O(0,0)!',
        steps: [
          "Gunakan aturan rotasi 270° terhadap O(0,0): (x, y) → (y, -x).",
          "Titik A(2, 1) → A'(1, -2).",
          "Titik B(4, 1) → B'(1, -4).",
          "Titik C(4, 3) → C'(3, -4).",
        ],
        answer: "Koordinat bayangan segitiga adalah A'(1, -2), B'(1, -4), dan C'(3, -4).",
      },
    ],
    stemConnection:
      'Dalam sistem radar navigasi, turbin angin, dan simulasi orbit satelit, matriks rotasi menghitung perubahan posisi sudut komponen setiap milidetik secara presisi.',
  },
  {
    id: 'dilatasi',
    code: 'D',
    title: 'Dilatasi (Perkalian / Penskalaan)',
    subtitle: 'Memperbesar atau memperkecil ukuran bangun berdasarkan titik pusat dan faktor skala k.',
    definition:
      'Dilatasi adalah transformasi yang mengubah ukuran bangun geometri (memperbesar atau memperkecil) secara proporsional tanpa mengubah bentuk bangun tersebut. Perubahan ukuran ditentukan oleh pusat dilatasi dan faktor skala (k).',
    keyProperties: [
      'Bangun asal dan bayangan selalu sebangun (sudut sama, perbandingan sisi tetap).',
      'Jika |k| > 1, bangun mengalami pembesaran.',
      'Jika 0 < |k| < 1, bangun mengalami pengecilan.',
      'Jika k < 0, ukuran berubah sesuai |k| dan posisi bayangan berada di arah berlawanan terhadap pusat.',
      'Luas bangun bayangan memenuhi rumus: Luas\' = k² × Luas asal.',
    ],
    formulas: [
      {
        label: 'Dilatasi Pusat O(0,0) dengan Faktor Skala k',
        rule: "P(x, y) → P'(k·x, k·y)",
        matrix: 'D[O, k] = [[k, 0], [0, k]]',
        note: 'Setiap komponen koordinat dikalikan langsung dengan k.',
      },
      {
        label: 'Dilatasi Pusat P(a, b) dengan Faktor Skala k',
        rule: "x' = a + k(x - a),  y' = b + k(y - b)",
        matrix: 'D[P, k]: P\' - P = k(A - P)',
        note: 'Digunakan jika pusat penskalaan bukan di titik asal (0,0).',
      },
    ],
    examples: [
      {
        id: 'dil-1',
        title: 'Contoh 1 · Pembesaran dan Pengecilan Pusat O(0,0)',
        problem:
          'Titik M(-4, 6) didilatasikan dengan pusat O(0,0). Tentukan bayangannya jika faktor skala k = 2 (pembesaran) dan k = 1/2 (pengecilan)!',
        steps: [
          'Gunakan rumus pusat O(0,0): (x\', y\') = (k·x, k·y).',
          "Untuk k = 2: M'(2 × (-4), 2 × 6) = M'(-8, 12).",
          "Untuk k = 1/2: M''(1/2 × (-4), 1/2 × 6) = M''(-2, 3).",
        ],
        answer: "Untuk k = 2 diperoleh M'(-8, 12), dan untuk k = 1/2 diperoleh M''(-2, 3).",
      },
      {
        id: 'dil-2',
        title: 'Contoh 2 · Dilatasi Pusat P(a, b) dengan Skala Negatif',
        problem:
          'Tentukan bayangan titik N(5, -1) setelah didilatasikan terhadap pusat P(1, 3) dengan faktor skala k = -2!',
        steps: [
          'Diketahui (x, y) = (5, -1), pusat (a, b) = (1, 3), dan k = -2.',
          "x' = a + k(x - a) = 1 + (-2)(5 - 1) = 1 + (-2)(4) = 1 - 8 = -7.",
          "y' = b + k(y - b) = 3 + (-2)(-1 - 3) = 3 + (-2)(-4) = 3 + 8 = 11.",
        ],
        answer: "Koordinat bayangan titik N adalah N'(-7, 11).",
      },
    ],
    stemConnection:
      'Dalam rekayasa arsitektur, pencetakan 3D, dan fitur zoom peta digital, dilatasi menskalakan model prototipe dari ukuran miniatur ke ukuran konstruksi sesungguhnya tanpa merusak proporsi.',
  },
];
