import { ArrowRight, Compass } from 'lucide-react';
import { MaterialTopicId, PageId } from '../types/geometry';
import { MATERIAL_TOPICS } from '../data/materialsData';
import Hero3DCanvas from './Hero3DCanvas';
import { GeoNexusLogo } from './Navbar';

interface HomePageProps {
  onNavigate: (page: PageId, topic?: MaterialTopicId) => void;
}

function GeoIconMateri() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <polygon
        points="12,2 21,7 21,17 12,22 3,17 3,7"
        stroke="#00E5FF"
        strokeWidth="1.6"
        fill="rgba(0, 229, 255, 0.1)"
      />
      <path d="M12 2V12M12 12L21 7M12 12L3 7M12 12V22" stroke="#A855F7" strokeWidth="1.4" />
    </svg>
  );
}

function GeoIconEksplorasi() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2V22M2 12H22" stroke="#2563EB" strokeWidth="1.4" strokeDasharray="2 2" />
      <polygon points="5,15 10,15 8,10" stroke="#00E5FF" strokeWidth="1.5" fill="rgba(0,229,255,0.18)" />
      <polygon points="14,9 19,9 17,4" stroke="#A855F7" strokeWidth="1.5" fill="rgba(168,85,247,0.22)" />
    </svg>
  );
}

function GeoIconLkpd() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <polygon points="12,3 21,8 12,13 3,8" stroke="#00E5FF" strokeWidth="1.5" fill="rgba(0,229,255,0.12)" />
      <polyline points="3,12.5 12,17.5 21,12.5" stroke="#2563EB" strokeWidth="1.5" />
      <polyline points="3,16.5 12,21.5 21,16.5" stroke="#A855F7" strokeWidth="1.5" />
    </svg>
  );
}

function GeoIconEvaluasi() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <polygon
        points="8.5,2.5 15.5,2.5 21.5,8.5 21.5,15.5 15.5,21.5 8.5,21.5 2.5,15.5 2.5,8.5"
        stroke="#00E5FF"
        strokeWidth="1.5"
        fill="rgba(37, 99, 235, 0.14)"
      />
      <path d="M8.5 12.2L11 14.8L16 9.5" stroke="#A855F7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const MENU_CARDS: {
  id: PageId;
  title: string;
  subtitle: string;
  description: string;
  actionLabel: string;
  renderIcon: () => React.ReactNode;
}[] = [
  {
    id: 'materi',
    title: 'Materi Pembelajaran',
    subtitle: 'SMA Kelas XII · 4 Topik Lengkap',
    description:
      'Pelajari konsep, rumus matriks, ilustrasi dinamis, dan pembahasan contoh soal Translasi, Refleksi, Rotasi, serta Dilatasi.',
    actionLabel: 'Pelajari Materi',
    renderIcon: () => <GeoIconMateri />,
  },
  {
    id: 'eksplorasi',
    title: 'Eksplorasi Geometri',
    subtitle: 'Laboratorium Kartesius Interaktif',
    description:
      'Uji pergeseran, pencerminan, perputaran, dan penskalaan titik maupun segitiga secara langsung dengan hasil koordinat otomatis.',
    actionLabel: 'Buka Eksplorasi',
    renderIcon: () => <GeoIconEksplorasi />,
  },
  {
    id: 'lkpd',
    title: 'LKPD Digital',
    subtitle: 'Deep Learning Berbasis STEM',
    description:
      'Kerjakan lembar aktivitas ilmiah terhubung dengan sains, teknologi, dan rekayasa, lalu simpan hasil kerja menjadi PDF.',
    actionLabel: 'Isi LKPD Digital',
    renderIcon: () => <GeoIconLkpd />,
  },
  {
    id: 'evaluasi',
    title: 'Evaluasi Interaktif',
    subtitle: '12 Soal Pilihan Ganda & Pembahasan',
    description:
      'Ukur pemahamanmu melalui soal bervariasi lengkap dengan penilaian otomatis, rincian benar/salah, dan pembahasan langkah demi langkah.',
    actionLabel: 'Mulai Evaluasi',
    renderIcon: () => <GeoIconEvaluasi />,
  },
];

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="space-y-16 pb-14">
      {/* Hero Section: Futuristic Geometry Lab Dashboard */}
      <section className="grid grid-cols-1 items-stretch gap-8 pt-2 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col justify-center space-y-6 lg:col-span-6">
          <div className="flex items-center gap-3.5">
            <GeoNexusLogo size={42} />
            <div>
              <p className="font-mono-math text-xs font-medium tracking-widest text-[#00E5FF]">
                THE FUTURE OF GEOMETRY
              </p>
              <p className="text-xs text-slate-400">
                Laboratorium Pembelajaran Transformasi Geometri SMA Kelas XII
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-[64px] leading-[1.05]">
              <span className="text-brand-gradient">GEONEXUS</span>
            </h1>
            <h2 className="font-display text-xl font-semibold leading-snug text-[#F8FAFC] text-balance sm:text-2xl">
              Eksplorasi <span className="text-holo-gradient">Transformasi Geometri</span> dalam Ruang Digital Interaktif
            </h2>
          </div>

          <p className="max-w-xl text-base leading-relaxed text-slate-300">
            Media pembelajaran interaktif untuk memahami Transformasi Geometri.
            Visualisasikan Translasi, Refleksi, Rotasi, dan Dilatasi secara langsung
            melalui simulasi Kartesius, LKPD STEM, dan evaluasi otomatis.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('materi')}
              className="inline-flex items-center gap-2.5 rounded-xl px-7 py-4 text-sm font-bold tracking-wide text-white btn-neon-primary whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF]"
            >
              <span className="font-display">MULAI BELAJAR</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('eksplorasi')}
              className="inline-flex items-center gap-2 rounded-xl px-5 py-4 text-sm font-semibold text-white btn-neon-outline whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF]"
            >
              <Compass className="h-4 w-4 text-[#00E5FF]" />
              <span>Buka Lab Koordinat</span>
            </button>
          </div>

          <div className="holo-divider" aria-hidden="true" />
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-300">
            <span>4 Materi Utama</span>
            <span aria-hidden="true" className="text-[#00E5FF]">·</span>
            <span>Simulasi Kartesius Real-Time</span>
            <span aria-hidden="true" className="text-[#00E5FF]">·</span>
            <span>LKPD STEM Cetak PDF</span>
            <span aria-hidden="true" className="text-[#00E5FF]">·</span>
            <span>12 Soal Evaluasi</span>
          </div>
        </div>

        <div className="lg:col-span-6">
          <Hero3DCanvas />
        </div>
      </section>

      {/* Four Main Menu Cards */}
      <section aria-labelledby="menu-utama-heading" className="space-y-6">
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="menu-utama-heading"
              className="font-display text-2xl font-bold text-white sm:text-3xl"
            >
              Modul <span className="text-holo-gradient">GEONEXUS</span>
            </h2>
            <p className="text-sm text-slate-300">
              Pilih ruang kerja pembelajaran untuk memulai dari konsep hingga evaluasi mandiri.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MENU_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onNavigate(card.id)}
              className="glass-panel hud-frame glass-card-hover group flex h-full flex-col justify-between rounded-2xl p-6 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF]"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#00E5FF]/35 bg-[#050510]/80 shadow-[0_0_20px_-6px_rgba(0,229,255,0.55)] transition-transform duration-200 group-hover:scale-105">
                    {card.renderIcon()}
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-1.5 group-hover:text-[#00E5FF]" />
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-400">
                    {card.subtitle}
                  </p>
                  <h3 className="mt-1 font-display text-base font-bold text-white">
                    {card.title}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-slate-300">
                  {card.description}
                </p>
              </div>

              <div className="mt-5 border-t border-[#00E5FF]/15 pt-3.5 text-xs font-semibold text-[#00E5FF] group-hover:text-white transition-colors">
                {card.actionLabel} →
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Curriculum Topics Quick Access */}
      <section aria-labelledby="topik-transformasi-heading" className="space-y-5">
        <div>
          <h2
            id="topik-transformasi-heading"
            className="font-display text-xl font-bold text-white sm:text-2xl"
          >
            Peta Materi Transformasi Geometri
          </h2>
          <p className="text-sm text-slate-300">
            Akses langsung keempat topik utama Matematika SMA Kelas XII.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {MATERIAL_TOPICS.map((topic) => (
            <button
              key={topic.id}
              type="button"
              onClick={() => onNavigate('materi', topic.id)}
              className="glass-panel hud-frame glass-card-hover group flex items-start justify-between gap-4 rounded-xl p-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF]"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="font-mono-math font-semibold text-[#A855F7]">
                    Bagian {topic.code}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{topic.formulas.length} Rumus</span>
                  <span aria-hidden="true">·</span>
                  <span>{topic.examples.length} Contoh Soal</span>
                </div>
                <h3 className="font-display text-base font-bold text-white group-hover:text-[#00E5FF] transition-colors">
                  {topic.title}
                </h3>
                <p className="text-sm text-slate-300">{topic.subtitle}</p>
              </div>
              <span className="shrink-0 rounded-lg border border-[#00E5FF]/35 bg-[#050510]/80 px-3 py-1.5 text-xs font-semibold text-[#00E5FF] group-hover:bg-[#00E5FF]/15 transition-colors">
                Buka
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
