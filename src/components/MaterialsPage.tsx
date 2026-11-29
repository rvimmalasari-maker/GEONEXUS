import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Compass,
  Home,
} from 'lucide-react';
import { MATERIAL_TOPICS } from '../data/materialsData';
import { MaterialTopicId, PageId } from '../types/geometry';
import MiniTransformPreview from './MiniTransformPreview';

interface MaterialsPageProps {
  activeTopic: MaterialTopicId;
  onSelectTopic: (topic: MaterialTopicId) => void;
  onNavigate: (page: PageId) => void;
  onOpenInExplorer: (topic: MaterialTopicId) => void;
}

export default function MaterialsPage({
  activeTopic,
  onSelectTopic,
  onNavigate,
  onOpenInExplorer,
}: MaterialsPageProps) {
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({
    'trans-1': true,
    'refl-1': true,
    'rot-1': true,
    'dil-1': true,
  });

  const currentIndex = MATERIAL_TOPICS.findIndex((t) => t.id === activeTopic);
  const topic = MATERIAL_TOPICS[currentIndex] || MATERIAL_TOPICS[0];

  const toggleSolution = (id: string) => {
    setOpenSolutions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Header & Topic Tabs */}
      <div className="flex flex-col gap-5 border-b border-white/10 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-slate-400">
              Materi Pembelajaran · Matematika SMA Kelas XII
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-white sm:text-4xl">
              <span className="text-holo-gradient">Transformasi Geometri</span>
            </h1>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('beranda')}
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0B1026] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-[#00E5FF]/50 hover:text-white transition-colors"
          >
            <Home className="h-3.5 w-3.5" />
            <span>Kembali ke Beranda</span>
          </button>
        </div>

        {/* Interactive Topic Tabs */}
        <div
          role="tablist"
          aria-label="Pilih topik materi Transformasi Geometri"
          className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"
        >
          {MATERIAL_TOPICS.map((item) => {
            const isSelected = item.id === topic.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectTopic(item.id)}
                className={`rounded-xl px-4 py-3 text-left transition-all ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#A855F7]/25 via-[#2563EB]/20 to-[#00E5FF]/20 border border-[#00E5FF]/60 text-white shadow-[0_0_20px_-8px_rgba(34,211,238,0.5)]'
                    : 'glass-panel text-slate-300 hover:text-white hover:border-white/25'
                }`}
              >
                <div className="font-mono-math text-xs text-[#00E5FF]">
                  Bagian {item.code}
                </div>
                <div className="mt-0.5 font-display text-sm font-semibold truncate">
                  {item.title.split(' ')[0]}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Split */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Column: Theory, Formulas, Properties */}
        <div className="space-y-6 lg:col-span-6">
          <article className="glass-panel hud-frame rounded-2xl p-6 space-y-5">
            <div>
              <span className="font-mono-math text-xs font-semibold text-[#A855F7]">
                Topik {topic.code}
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-white">
                {topic.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {topic.definition}
              </p>
            </div>

            <div className="border-t border-white/10 pt-4">
              <h3 className="font-display text-sm font-semibold text-white">
                Sifat dan Konsep Penting
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm text-slate-300">
                {topic.keyProperties.map((prop, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00E5FF]"
                      aria-hidden="true"
                    />
                    <span>{prop}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-white/10 pt-4">
              <h3 className="font-display text-sm font-semibold text-white">
                Koneksi Aplikasi STEM
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                {topic.stemConnection}
              </p>
            </div>
          </article>

          {/* Formulas Card */}
          <section className="glass-panel rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-lg font-bold text-white">
                Rumus &amp; Persamaan Matriks
              </h3>
              <button
                type="button"
                onClick={() => onOpenInExplorer(topic.id)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#00E5FF]/40 bg-[#00E5FF]/10 px-3 py-1.5 text-xs font-medium text-[#00E5FF] hover:bg-[#00E5FF]/20 transition-colors"
              >
                <Compass className="h-3.5 w-3.5" />
                <span>Uji di Eksplorasi</span>
              </button>
            </div>

            <div className="space-y-3">
              {topic.formulas.map((f, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-white/10 bg-[#050510]/70 p-4 space-y-1.5"
                >
                  <div className="text-xs font-medium text-slate-300">
                    {f.label}
                  </div>
                  <div className="font-mono-math text-sm font-semibold text-[#00E5FF]">
                    {f.rule}
                  </div>
                  <div className="font-mono-math text-xs text-[#E9D5FF]">
                    Bentuk Matriks: {f.matrix}
                  </div>
                  {f.note && (
                    <p className="text-xs text-slate-400 pt-0.5">{f.note}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Interactive Illustration & Worked Examples */}
        <div className="space-y-6 lg:col-span-6">
          <MiniTransformPreview topicId={topic.id} />

          <section className="glass-panel hud-frame rounded-2xl p-6 space-y-4">
            <div>
              <h3 className="font-display text-lg font-bold text-white">
                Contoh Soal dan Pembahasan
              </h3>
              <p className="text-xs text-slate-400">
                Klik tombol pembahasan untuk melihat langkah penyelesaian lengkap.
              </p>
            </div>

            <div className="space-y-4">
              {topic.examples.map((ex) => {
                const isOpen = !!openSolutions[ex.id];
                return (
                  <div
                    key={ex.id}
                    className="rounded-xl border border-white/10 bg-[#050510]/70 p-4 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="text-xs font-medium text-[#A855F7]">
                          {ex.title}
                        </div>
                        <p className="text-sm leading-relaxed text-white">
                          {ex.problem}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleSolution(ex.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#00E5FF] hover:bg-white/10 transition-colors"
                    >
                      <span>
                        {isOpen ? 'Sembunyikan Pembahasan' : 'Lihat Pembahasan'}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="space-y-2 border-t border-white/10 pt-3 text-sm">
                        <ol className="space-y-1.5 text-slate-300">
                          {ex.steps.map((step, sIdx) => (
                            <li key={sIdx} className="flex gap-2">
                              <span className="font-mono-math text-xs text-[#00E5FF] pt-0.5">
                                {sIdx + 1}.
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                        <div className="rounded-lg border border-[#00E5FF]/30 bg-[#00E5FF]/10 px-3 py-2 font-medium text-[#00E5FF]">
                          {ex.answer}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      {/* Bottom Topic Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
        <button
          type="button"
          disabled={currentIndex === 0}
          onClick={() => onSelectTopic(MATERIAL_TOPICS[currentIndex - 1].id)}
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0B1026] px-4 py-2.5 text-sm font-medium text-white disabled:opacity-40 disabled:cursor-not-allowed hover:border-[#00E5FF]/50 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>
            {currentIndex > 0
              ? `Sebelumnya: ${MATERIAL_TOPICS[currentIndex - 1].title.split(' ')[0]}`
              : 'Topik Pertama'}
          </span>
        </button>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenInExplorer(topic.id)}
            className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white btn-neon-outline"
          >
            <Compass className="h-4 w-4 text-[#00E5FF]" />
            <span>Buka Lab Eksplorasi</span>
          </button>

          {currentIndex < MATERIAL_TOPICS.length - 1 ? (
            <button
              type="button"
              onClick={() => onSelectTopic(MATERIAL_TOPICS[currentIndex + 1].id)}
              className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white btn-neon-primary"
            >
              <span>
                Selanjutnya: {MATERIAL_TOPICS[currentIndex + 1].title.split(' ')[0]}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('evaluasi')}
              className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white btn-neon-primary"
            >
              <span>Lanjut ke Evaluasi</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
