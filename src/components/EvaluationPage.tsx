import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Home,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quizData';

interface EvaluationPageProps {
  onNavigateHome: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function EvaluationPage({ onNavigateHome }: EvaluationPageProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [confirmEarlySubmit, setConfirmEarlySubmit] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong'>('all');

  const totalQuestions = QUIZ_QUESTIONS.length;
  const answeredCount = Object.keys(answers).length;
  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const progressPct = Math.round((answeredCount / totalQuestions) * 100);

  const handleSelectOption = (questionId: number, optionIdx: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
    setConfirmEarlySubmit(false);
  };

  const handleFinishClick = () => {
    if (answeredCount < totalQuestions && !confirmEarlySubmit) {
      setConfirmEarlySubmit(true);
      return;
    }
    setConfirmEarlySubmit(false);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetry = () => {
    setAnswers({});
    setCurrentIndex(0);
    setSubmitted(false);
    setConfirmEarlySubmit(false);
    setReviewFilter('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (submitted) {
    const correctCount = QUIZ_QUESTIONS.filter(
      (q) => answers[q.id] === q.correctIndex
    ).length;
    const wrongCount = totalQuestions - correctCount;
    const score = Math.round((correctCount / totalQuestions) * 100);

    const predicate =
      score >= 85
        ? 'Sangat Baik · Penguasaan Konsep Kuat'
        : score >= 70
        ? 'Baik · Sudah Memenuhi Target Ketuntasan'
        : 'Perlu Penguatan · Pelajari Ulang Pembahasan';

    const reviewList =
      reviewFilter === 'wrong'
        ? QUIZ_QUESTIONS.filter((q) => answers[q.id] !== q.correctIndex)
        : QUIZ_QUESTIONS;

    return (
      <div className="space-y-8 pb-12">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
          <div>
            <p className="text-xs font-medium text-slate-400">
              Hasil Evaluasi Akhir · Transformasi Geometri
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              <span className="text-holo-gradient">Rekap Nilai &amp; Pembahasan</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0B1026] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-[#00E5FF]/50 hover:text-white transition-colors"
            >
              <Home className="h-3.5 w-3.5" />
              <span>Kembali ke Beranda</span>
            </button>
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-white btn-neon-primary"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Ulangi Evaluasi</span>
            </button>
          </div>
        </div>

        {/* Score Summary Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <div className="glass-panel rounded-2xl p-6 md:col-span-2 flex flex-col justify-between">
            <span className="text-xs font-medium text-slate-400">Nilai Akhir</span>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="font-display text-5xl font-bold tabular-nums text-[#00E5FF]">
                {score}
              </span>
              <span className="font-mono-math text-sm text-slate-400">/ 100</span>
            </div>
            <p className="mt-3 text-sm font-medium text-white">{predicate}</p>
          </div>

          <div className="glass-panel rounded-2xl p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between text-emerald-400">
              <span className="text-xs font-medium">Jawaban Benar</span>
              <CheckCircle2 className="h-4 w-4" />
            </div>
            <div className="mt-2 font-display text-4xl font-bold tabular-nums text-white">
              {correctCount}
            </div>
            <p className="mt-2 text-xs text-slate-400">
              dari {totalQuestions} soal pilihan ganda
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between text-rose-400">
              <span className="text-xs font-medium">Jawaban Salah</span>
              <XCircle className="h-4 w-4" />
            </div>
            <div className="mt-2 font-display text-4xl font-bold tabular-nums text-white">
              {wrongCount}
            </div>
            <p className="mt-2 text-xs text-slate-400">
              {answeredCount < totalQuestions
                ? `${totalQuestions - answeredCount} soal tidak dijawab`
                : 'Semua soal telah dijawab'}
            </p>
          </div>
        </div>

        {/* Review Header & Filter */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl font-bold text-white">
            Pembahasan Lengkap Setiap Soal
          </h2>

          <div className="flex items-center gap-2" role="group" aria-label="Filter pembahasan soal">
            <button
              type="button"
              onClick={() => setReviewFilter('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                reviewFilter === 'all'
                  ? 'bg-[#00E5FF]/20 text-[#00E5FF] border border-[#00E5FF]/50'
                  : 'bg-white/5 text-slate-300 border border-white/10 hover:text-white'
              }`}
            >
              Semua Soal ({totalQuestions})
            </button>
            <button
              type="button"
              onClick={() => setReviewFilter('wrong')}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                reviewFilter === 'wrong'
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-400/50'
                  : 'bg-white/5 text-slate-300 border border-white/10 hover:text-white'
              }`}
            >
              Salah Saja ({wrongCount})
            </button>
          </div>
        </div>

        {/* Explanations List */}
        {reviewList.length === 0 ? (
          <div className="glass-panel rounded-2xl p-8 text-center space-y-2">
            <p className="font-display text-lg font-semibold text-emerald-400">
              Selamat! Tidak ada jawaban yang salah.
            </p>
            <p className="text-sm text-slate-300">
              Kamu menjawab seluruh 12 soal dengan benar.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {reviewList.map((q) => {
              const userChoice = answers[q.id];
              const isCorrect = userChoice === q.correctIndex;

              return (
                <article
                  key={q.id}
                  className="glass-panel rounded-2xl p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span className="font-mono-math font-semibold text-white">
                        Soal {q.id}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{q.topicLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>Tingkat {q.difficulty}</span>
                    </div>

                    <div
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                        isCorrect ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" />
                          <span>Benar</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4" />
                          <span>
                            {userChoice === undefined ? 'Tidak Dijawab' : 'Salah'}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-white sm:text-base">
                    {q.question}
                  </p>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {q.options.map((opt, idx) => {
                      const isAnswerKey = idx === q.correctIndex;
                      const isUserSelected = idx === userChoice;

                      let styleClass =
                        'border-white/10 bg-[#050510]/60 text-slate-300';
                      if (isAnswerKey) {
                        styleClass =
                          'border-emerald-400/60 bg-emerald-500/15 text-emerald-200';
                      } else if (isUserSelected && !isAnswerKey) {
                        styleClass =
                          'border-rose-400/60 bg-rose-500/15 text-rose-200';
                      }

                      return (
                        <div
                          key={idx}
                          className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm ${styleClass}`}
                        >
                          <span>
                            <strong className="font-mono-math mr-2">
                              {OPTION_LETTERS[idx]}.
                            </strong>
                            {opt}
                          </span>
                          {isAnswerKey && (
                            <span className="text-xs font-semibold text-emerald-300">
                              Kunci
                            </span>
                          )}
                          {isUserSelected && !isAnswerKey && (
                            <span className="text-xs font-semibold text-rose-300">
                              Pilihanmu
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="rounded-xl border border-white/10 bg-[#050510]/80 p-4 space-y-1.5">
                    <div className="text-xs font-semibold text-[#00E5FF]">
                      Pembahasan
                    </div>
                    <ol className="space-y-1 text-sm text-slate-300">
                      {q.explanation.map((line, lIdx) => (
                        <li key={lIdx}>{line}</li>
                      ))}
                    </ol>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            type="button"
            onClick={handleRetry}
            className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white btn-neon-primary"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Ulangi Evaluasi</span>
          </button>
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white btn-neon-outline"
          >
            <Home className="h-4 w-4" />
            <span>Kembali ke Beranda</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
        <div>
          <p className="text-xs font-medium text-slate-400">
            Evaluasi Pemahaman · 12 Soal Pilihan Ganda
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
            <span className="text-holo-gradient">Evaluasi Transformasi Geometri</span>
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

      {/* Progress Bar */}
      <div className="glass-panel rounded-2xl p-4 sm:p-5 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-mono-math font-semibold text-white">
            Soal {currentIndex + 1} dari {totalQuestions}
          </span>
          <span className="text-slate-300 tabular-nums">
            Terjawab: {answeredCount} / {totalQuestions} ({progressPct}%)
          </span>
        </div>
        <div
          className="h-2 w-full overflow-hidden rounded-full bg-white/10"
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progres pengerjaan evaluasi"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#00E5FF] via-[#2563EB] to-[#A855F7] transition-all duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Main Quiz Split */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Question Card */}
        <div className="glass-panel hud-frame rounded-2xl p-6 space-y-6 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <span className="font-mono-math font-semibold text-[#00E5FF]">
                Nomor {currentQuestion.id}
              </span>
              <span aria-hidden="true">·</span>
              <span>{currentQuestion.topicLabel}</span>
              <span aria-hidden="true">·</span>
              <span>Tingkat {currentQuestion.difficulty}</span>
            </div>
          </div>

          <h2 className="text-base font-medium leading-relaxed text-white sm:text-lg">
            {currentQuestion.question}
          </h2>

          <div className="space-y-3" role="radiogroup" aria-label={`Pilihan jawaban soal ${currentQuestion.id}`}>
            {currentQuestion.options.map((option, idx) => {
              const isSelected = answers[currentQuestion.id] === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleSelectOption(currentQuestion.id, idx)}
                  className={`flex w-full items-center gap-3.5 rounded-xl border px-4 py-3.5 text-left text-sm transition-all ${
                    isSelected
                      ? 'border-[#00E5FF] bg-[#00E5FF]/15 text-white shadow-[0_0_18px_-6px_rgba(34,211,238,0.55)]'
                      : 'border-white/10 bg-[#050510]/70 text-slate-200 hover:border-white/30 hover:bg-white/5'
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono-math text-xs font-bold ${
                      isSelected
                        ? 'bg-[#00E5FF] text-[#050510]'
                        : 'border border-white/20 bg-white/5 text-slate-300'
                    }`}
                  >
                    {OPTION_LETTERS[idx]}
                  </span>
                  <span className="font-mono-math sm:font-sans">{option}</span>
                </button>
              );
            })}
          </div>

          {/* Inline confirmation if unanswered questions exist */}
          {confirmEarlySubmit && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-400/40 bg-amber-500/10 p-4 text-xs text-amber-100">
              <span>
                Masih ada {totalQuestions - answeredCount} soal yang belum dijawab. Tetap selesaikan evaluasi sekarang?
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmEarlySubmit(false)}
                  className="rounded-lg border border-white/20 bg-white/5 px-3 py-1.5 font-medium text-white hover:bg-white/10"
                >
                  Periksa Lagi
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmEarlySubmit(false);
                    setSubmitted(true);
                  }}
                  className="rounded-lg bg-[#A855F7] px-3 py-1.5 font-semibold text-white hover:bg-[#9333EA]"
                >
                  Ya, Selesaikan
                </button>
              </div>
            </div>
          )}

          {/* Question Navigation Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-white/10 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Sebelumnya</span>
            </button>

            <div className="flex items-center gap-2.5">
              {currentIndex < totalQuestions - 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((i) => Math.min(totalQuestions - 1, i + 1))
                  }
                  className="inline-flex items-center gap-2 rounded-xl border border-[#00E5FF]/40 bg-[#00E5FF]/10 px-4 py-2.5 text-xs font-semibold text-[#00E5FF] hover:bg-[#00E5FF]/20 transition-colors"
                >
                  <span>Berikutnya</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}

              <button
                type="button"
                onClick={handleFinishClick}
                className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold text-white btn-neon-primary"
              >
                <span>Selesai</span>
              </button>
            </div>
          </div>
        </div>

        {/* Question Map Panel */}
        <aside className="glass-panel rounded-2xl p-5 space-y-4 lg:col-span-4">
          <div>
            <h3 className="font-display text-sm font-bold text-white">
              Navigasi Nomor Soal
            </h3>
            <p className="text-xs text-slate-400">
              Pilih nomor untuk langsung berpindah soal.
            </p>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {QUIZ_QUESTIONS.map((q, idx) => {
              const isCurrent = idx === currentIndex;
              const isAnswered = answers[q.id] !== undefined;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-10 rounded-xl font-mono-math text-xs font-semibold transition-all ${
                    isCurrent
                      ? 'border-2 border-[#00E5FF] bg-[#00E5FF]/20 text-white'
                      : isAnswered
                      ? 'border border-[#A855F7]/60 bg-[#A855F7]/20 text-[#E9D5FF]'
                      : 'border border-white/10 bg-[#050510]/70 text-slate-400 hover:text-white'
                  }`}
                >
                  {q.id}
                </button>
              );
            })}
          </div>

          <div className="space-y-1.5 border-t border-white/10 pt-3 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded border border-[#00E5FF] bg-[#00E5FF]/25" />
              <span>Sedang dibuka</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded border border-[#A855F7]/60 bg-[#A855F7]/25" />
              <span>Sudah dijawab</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded border border-white/15 bg-[#050510]" />
              <span>Belum dijawab</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
