import { useEffect, useState } from 'react';
import { Compass, Home, Printer, RotateCcw } from 'lucide-react';
import { LkpdData, PageId } from '../types/geometry';

interface LkpdPageProps {
  onNavigate: (page: PageId) => void;
}

const STORAGE_KEY = 'geonexus_lkpd_v1';

const EMPTY_LKPD: LkpdData = {
  nama: '',
  kelas: 'XII',
  kelompok: '',
  tanggal: new Date().toISOString().slice(0, 10),
  guru: '',
  amati1: '',
  amati2: '',
  eksplorasiTranslasi: '',
  eksplorasiRefleksi: '',
  eksplorasiRotasi: '',
  eksplorasiDilatasi: '',
  stemScience: '',
  stemTech: '',
  stemEngineering: '',
  diskusi1: '',
  diskusi2: '',
  diskusi3: '',
  diskusi4: '',
  kesimpulan: '',
};

export default function LkpdPage({ onNavigate }: LkpdPageProps) {
  const [data, setData] = useState<LkpdData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...EMPTY_LKPD, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage errors
    }
    return EMPTY_LKPD;
  });

  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage errors
    }
  }, [data]);

  const updateField = (field: keyof LkpdData, value: string) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  const handleClear = () => {
    setData({ ...EMPTY_LKPD, tanggal: new Date().toISOString().slice(0, 10) });
    setConfirmClear(false);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="print-container space-y-6 pb-12">
      {/* Header Bar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
        <div>
          <p className="text-xs font-medium text-slate-400">
            Lembar Kerja Peserta Didik · Deep Learning Berbasis STEM
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
            <span className="text-holo-gradient">LKPD Digital Transformasi Geometri</span>
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('beranda')}
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0B1026] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-[#00E5FF]/50 hover:text-white transition-colors"
          >
            <Home className="h-3.5 w-3.5" />
            <span>Beranda</span>
          </button>

          <button
            type="button"
            onClick={() => setConfirmClear(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0B1026] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-rose-400/50 hover:text-white transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Bersihkan Isian</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-white btn-neon-primary"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Cetak / Simpan PDF</span>
          </button>
        </div>
      </div>

      {/* Inline confirmation banner for clearing LKPD */}
      {confirmClear && (
        <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-400/40 bg-amber-500/10 p-4 text-sm text-amber-100">
          <span>Yakin ingin menghapus seluruh jawaban yang sudah kamu ketik pada LKPD ini?</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setConfirmClear(false)}
              className="rounded-lg border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/10"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-500"
            >
              Ya, Bersihkan
            </button>
          </div>
        </div>
      )}

      {/* Print-only Header */}
      <div className="hidden print-only border-b-2 border-slate-800 pb-3 mb-4">
        <h1 className="text-xl font-bold text-slate-900">
          GEONEXUS — LKPD DIGITAL TRANSFORMASI GEOMETRI (STEM)
        </h1>
        <p className="text-xs text-slate-600">
          Matematika SMA Kelas XII · Pendekatan Deep Learning Berbasis STEM
        </p>
      </div>

      {/* 1. Identitas Peserta Didik */}
      <section className="glass-panel hud-frame print-card rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-white print-text-dark">
            A. Identitas Peserta Didik
          </h2>
          <span className="no-print text-xs text-[#00E5FF]">
            Tersimpan otomatis di browser
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-1">
            <label htmlFor="lkpd-nama" className="block text-xs text-slate-300 print-text-muted">
              Nama Lengkap
            </label>
            <input
              id="lkpd-nama"
              type="text"
              placeholder="Tuliskan nama lengkap..."
              value={data.nama}
              onChange={(e) => updateField('nama', e.target.value)}
              className="print-input w-full rounded-xl border border-white/15 bg-[#050510]/80 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#00E5FF] focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="lkpd-kelas" className="block text-xs text-slate-300 print-text-muted">
              Kelas
            </label>
            <input
              id="lkpd-kelas"
              type="text"
              placeholder="Contoh: XII IPA 1"
              value={data.kelas}
              onChange={(e) => updateField('kelas', e.target.value)}
              className="print-input w-full rounded-xl border border-white/15 bg-[#050510]/80 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#00E5FF] focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="lkpd-kelompok" className="block text-xs text-slate-300 print-text-muted">
              Kelompok
            </label>
            <input
              id="lkpd-kelompok"
              type="text"
              placeholder="Contoh: Kelompok 2"
              value={data.kelompok}
              onChange={(e) => updateField('kelompok', e.target.value)}
              className="print-input w-full rounded-xl border border-white/15 bg-[#050510]/80 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#00E5FF] focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="lkpd-tanggal" className="block text-xs text-slate-300 print-text-muted">
              Tanggal Pengerjaan
            </label>
            <input
              id="lkpd-tanggal"
              type="date"
              value={data.tanggal}
              onChange={(e) => updateField('tanggal', e.target.value)}
              className="print-input w-full rounded-xl border border-white/15 bg-[#050510]/80 px-3.5 py-2 text-sm text-white focus:border-[#00E5FF] focus:outline-none"
            />
          </div>

          <div className="space-y-1 sm:col-span-2">
            <label htmlFor="lkpd-guru" className="block text-xs text-slate-300 print-text-muted">
              Nama Guru Pengampu
            </label>
            <input
              id="lkpd-guru"
              type="text"
              placeholder="Tuliskan nama guru matematika..."
              value={data.guru}
              onChange={(e) => updateField('guru', e.target.value)}
              className="print-input w-full rounded-xl border border-white/15 bg-[#050510]/80 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#00E5FF] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* 2. Tujuan Pembelajaran & Petunjuk */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="glass-panel print-card rounded-2xl p-6 space-y-3">
          <h2 className="font-display text-lg font-bold text-white print-text-dark">
            B. Tujuan Pembelajaran
          </h2>
          <ol className="space-y-2 text-sm text-slate-300 print-text-muted list-decimal pl-5">
            <li>
              Menemukan pola perubahan koordinat titik dan bangun pada Translasi, Refleksi, Rotasi, dan Dilatasi secara mandiri.
            </li>
            <li>
              Menganalisis keterkaitan konsep transformasi geometri dengan permasalahan nyata bidang Sains, Teknologi, dan Rekayasa (STEM).
            </li>
            <li>
              Menyelesaikan masalah kontekstual menggunakan pemodelan koordinat Kartesius dan matriks transformasi.
            </li>
          </ol>
        </section>

        <section className="glass-panel print-card rounded-2xl p-6 space-y-3">
          <h2 className="font-display text-lg font-bold text-white print-text-dark">
            C. Petunjuk Pengerjaan
          </h2>
          <ol className="space-y-2 text-sm text-slate-300 print-text-muted list-decimal pl-5">
            <li>Lengkapi identitas diri terlebih dahulu pada bagian A.</li>
            <li>Amati stimulus permasalahan teknik pada Kegiatan 1.</li>
            <li>
              Gunakan fitur <strong>Eksplorasi Geometri</strong> di GEONEXUS untuk menguji koordinat dan catat temuanmu pada Kegiatan 2.
            </li>
            <li>
              Ketik jawaban pada setiap kolom secara lengkap, lalu tekan tombol <strong>Cetak / Simpan PDF</strong> untuk mengumpulkan hasil kerjamu.
            </li>
          </ol>
        </section>
      </div>

      {/* 3. Kegiatan 1: Mengamati Permasalahan */}
      <section className="glass-panel print-card rounded-2xl p-6 space-y-4">
        <h2 className="font-display text-lg font-bold text-white print-text-dark">
          D. Kegiatan 1 — Mengamati Permasalahan (Konteks STEM)
        </h2>
        <div className="rounded-xl border border-[#00E5FF]/30 bg-[#00E5FF]/5 p-4 text-sm leading-relaxed text-slate-200 print-text-dark">
          <strong>Studi Kasus: Kalibrasi Lengan Robot Manufaktur &amp; Desain CAD</strong>
          <p className="mt-1.5">
            Sebuah tim rekayasa mekatronika memprogram lengan robot pemotong laser pada meja koordinat Kartesius. Pelat segitiga awal memiliki titik sudut <strong>A(1, 2), B(4, 2), C(2, 5)</strong>. Untuk efisiensi produksi, pelat tersebut harus: (1) digeser ke zona perakitan melalui translasi <strong>T(4, -3)</strong>, (2) dibuat pasangan simetrisnya terhadap sumbu Y, (3) diputar <strong>90°</strong> menyesuaikan orientasi mesin, dan (4) diperbesar <strong>2 kali lipat</strong> untuk versi prototipe industri.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="amati-1" className="block text-sm font-medium text-white print-text-dark">
              1. Mengapa insinyur perlu menggunakan sistem koordinat Kartesius daripada mengira-ngira posisi komponen secara manual?
            </label>
            <textarea
              id="amati-1"
              rows={3}
              placeholder="Ketik hasil pengamatanmu di sini..."
              value={data.amati1}
              onChange={(e) => updateField('amati1', e.target.value)}
              className="no-print w-full rounded-xl border border-white/15 bg-[#050510]/80 p-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00E5FF] focus:outline-none"
            />
            <div className="hidden print-only print-input whitespace-pre-wrap rounded-xl p-3 text-sm min-h-[54px]">
              {data.amati1 || '—'}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="amati-2" className="block text-sm font-medium text-white print-text-dark">
              2. Dari keempat langkah produksi di atas, transformasi mana saja yang mempertahankan ukuran pelat dan mana yang mengubah ukurannya?
            </label>
            <textarea
              id="amati-2"
              rows={3}
              placeholder="Ketik analisis awalmu di sini..."
              value={data.amati2}
              onChange={(e) => updateField('amati2', e.target.value)}
              className="no-print w-full rounded-xl border border-white/15 bg-[#050510]/80 p-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00E5FF] focus:outline-none"
            />
            <div className="hidden print-only print-input whitespace-pre-wrap rounded-xl p-3 text-sm min-h-[54px]">
              {data.amati2 || '—'}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Kegiatan 2: Eksplorasi Transformasi Geometri */}
      <section className="glass-panel print-card rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-white print-text-dark">
              E. Kegiatan 2 — Eksplorasi Transformasi Geometri
            </h2>
            <p className="text-xs text-slate-400 print-text-muted">
              Uji segitiga A(1, 2), B(4, 2), C(2, 5) di menu Eksplorasi Geometri, lalu catat hasil koordinat bayangannya.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('eksplorasi')}
            className="no-print inline-flex items-center gap-2 rounded-lg border border-[#00E5FF]/40 bg-[#00E5FF]/10 px-3.5 py-2 text-xs font-semibold text-[#00E5FF] hover:bg-[#00E5FF]/20 transition-colors"
          >
            <Compass className="h-3.5 w-3.5" />
            <span>Buka Lab Eksplorasi</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="eksp-trans" className="block text-xs font-semibold text-[#00E5FF] print-text-dark">
              1. Uji Translasi T(4, -3) pada Segitiga ABC:
            </label>
            <textarea
              id="eksp-trans"
              rows={3}
              placeholder="Tuliskan koordinat A', B', C' dan pola perubahan (x, y)..."
              value={data.eksplorasiTranslasi}
              onChange={(e) => updateField('eksplorasiTranslasi', e.target.value)}
              className="no-print w-full rounded-xl border border-white/15 bg-[#050510]/80 p-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00E5FF] focus:outline-none"
            />
            <div className="hidden print-only print-input whitespace-pre-wrap rounded-xl p-3 text-sm min-h-[54px]">
              {data.eksplorasiTranslasi || '—'}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="eksp-refl" className="block text-xs font-semibold text-[#00E5FF] print-text-dark">
              2. Uji Refleksi terhadap Sumbu Y dan Garis y = x:
            </label>
            <textarea
              id="eksp-refl"
              rows={3}
              placeholder="Tuliskan hasil koordinat dan perubahan tanda (x, y)..."
              value={data.eksplorasiRefleksi}
              onChange={(e) => updateField('eksplorasiRefleksi', e.target.value)}
              className="no-print w-full rounded-xl border border-white/15 bg-[#050510]/80 p-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00E5FF] focus:outline-none"
            />
            <div className="hidden print-only print-input whitespace-pre-wrap rounded-xl p-3 text-sm min-h-[54px]">
              {data.eksplorasiRefleksi || '—'}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="eksp-rot" className="block text-xs font-semibold text-[#00E5FF] print-text-dark">
              3. Uji Rotasi 90° dan 270° Pusat O(0,0):
            </label>
            <textarea
              id="eksp-rot"
              rows={3}
              placeholder="Tuliskan hasil koordinat A', B', C' dan perbandingan kuadran..."
              value={data.eksplorasiRotasi}
              onChange={(e) => updateField('eksplorasiRotasi', e.target.value)}
              className="no-print w-full rounded-xl border border-white/15 bg-[#050510]/80 p-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00E5FF] focus:outline-none"
            />
            <div className="hidden print-only print-input whitespace-pre-wrap rounded-xl p-3 text-sm min-h-[54px]">
              {data.eksplorasiRotasi || '—'}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="eksp-dil" className="block text-xs font-semibold text-[#00E5FF] print-text-dark">
              4. Uji Dilatasi Faktor Skala k = 2 dan k = 0,5 Pusat O(0,0):
            </label>
            <textarea
              id="eksp-dil"
              rows={3}
              placeholder="Tuliskan hasil koordinat dan perubahan luas bangun..."
              value={data.eksplorasiDilatasi}
              onChange={(e) => updateField('eksplorasiDilatasi', e.target.value)}
              className="no-print w-full rounded-xl border border-white/15 bg-[#050510]/80 p-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00E5FF] focus:outline-none"
            />
            <div className="hidden print-only print-input whitespace-pre-wrap rounded-xl p-3 text-sm min-h-[54px]">
              {data.eksplorasiDilatasi || '—'}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Kegiatan 3: Koneksi STEM */}
      <section className="glass-panel print-card rounded-2xl p-6 space-y-4">
        <h2 className="font-display text-lg font-bold text-white print-text-dark">
          F. Kegiatan 3 — Aktivitas Koneksi STEM (Science, Technology, Engineering)
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="space-y-2 rounded-xl border border-white/10 bg-[#050510]/60 p-4 print-card">
            <div className="font-display text-sm font-bold text-[#00E5FF] print-text-dark">
              Science (Sains / Fisika)
            </div>
            <p className="text-xs leading-relaxed text-slate-300 print-text-muted">
              Seberkas sinar laser ditembakkan dari titik (2, 4) menuju cermin datar pada sumbu X di titik (0, 0). Menggunakan konsep refleksi, tentukan arah bayangan sumber sinar dan jelaskan kaitannya dengan hukum pemantulan cahaya!
            </p>
            <textarea
              rows={3}
              placeholder="Jawaban aspek Science..."
              value={data.stemScience}
              onChange={(e) => updateField('stemScience', e.target.value)}
              className="no-print w-full rounded-lg border border-white/15 bg-[#0B1026] p-2.5 text-xs text-white placeholder:text-slate-500 focus:border-[#00E5FF] focus:outline-none"
            />
            <div className="hidden print-only print-input whitespace-pre-wrap rounded-lg p-2.5 text-xs min-h-[54px]">
              {data.stemScience || '—'}
            </div>
          </div>

          <div className="space-y-2 rounded-xl border border-white/10 bg-[#050510]/60 p-4 print-card">
            <div className="font-display text-sm font-bold text-[#2563EB] print-text-dark">
              Technology (Teknologi Digital)
            </div>
            <p className="text-xs leading-relaxed text-slate-300 print-text-muted">
              Dalam pembuatan animasi game 2D, sebuah pesawat luar angkasa berpindah 5 piksel ke kanan dan 2 piksel ke atas setiap detik sambil berputar 90°. Jenis transformasi apa saja yang bekerja secara bersamaan?
            </p>
            <textarea
              rows={3}
              placeholder="Jawaban aspek Technology..."
              value={data.stemTech}
              onChange={(e) => updateField('stemTech', e.target.value)}
              className="no-print w-full rounded-lg border border-white/15 bg-[#0B1026] p-2.5 text-xs text-white placeholder:text-slate-500 focus:border-[#00E5FF] focus:outline-none"
            />
            <div className="hidden print-only print-input whitespace-pre-wrap rounded-lg p-2.5 text-xs min-h-[54px]">
              {data.stemTech || '—'}
            </div>
          </div>

          <div className="space-y-2 rounded-xl border border-white/10 bg-[#050510]/60 p-4 print-card">
            <div className="font-display text-sm font-bold text-[#A855F7] print-text-dark">
              Engineering (Rekayasa)
            </div>
            <p className="text-xs leading-relaxed text-slate-300 print-text-muted">
              Seorang arsitek mencetak maket jembatan dengan skala 1 : 50 (faktor skala k = 1/50). Jika luas lantai miniatur 12 cm², berapakah luas lantai jembatan sesungguhnya saat didilatasikan dengan k = 50?
            </p>
            <textarea
              rows={3}
              placeholder="Jawaban aspek Engineering..."
              value={data.stemEngineering}
              onChange={(e) => updateField('stemEngineering', e.target.value)}
              className="no-print w-full rounded-lg border border-white/15 bg-[#0B1026] p-2.5 text-xs text-white placeholder:text-slate-500 focus:border-[#00E5FF] focus:outline-none"
            />
            <div className="hidden print-only print-input whitespace-pre-wrap rounded-lg p-2.5 text-xs min-h-[54px]">
              {data.stemEngineering || '—'}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Pertanyaan Diskusi */}
      <section className="glass-panel print-card rounded-2xl p-6 space-y-4">
        <h2 className="font-display text-lg font-bold text-white print-text-dark">
          G. Pertanyaan Diskusi (Deep Learning)
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="disk-1" className="block text-sm font-medium text-white print-text-dark">
              1. Apakah urutan komposisi dua transformasi (misalnya Translasi lalu Refleksi sumbu X vs Refleksi sumbu X lalu Translasi) selalu menghasilkan bayangan yang sama? Buktikan dengan satu contoh titik!
            </label>
            <textarea
              id="disk-1"
              rows={3}
              placeholder="Tuliskan hasil pembuktian kelompokmu..."
              value={data.diskusi1}
              onChange={(e) => updateField('diskusi1', e.target.value)}
              className="no-print w-full rounded-xl border border-white/15 bg-[#050510]/80 p-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00E5FF] focus:outline-none"
            />
            <div className="hidden print-only print-input whitespace-pre-wrap rounded-xl p-3 text-sm min-h-[54px]">
              {data.diskusi1 || '—'}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="disk-2" className="block text-sm font-medium text-white print-text-dark">
              2. Mengapa rotasi 90° berlawanan arah jarum jam memiliki hasil koordinat yang sama persis dengan rotasi -270° searah jarum jam?
            </label>
            <textarea
              id="disk-2"
              rows={3}
              placeholder="Jelaskan alasan geometrisnya..."
              value={data.diskusi2}
              onChange={(e) => updateField('diskusi2', e.target.value)}
              className="no-print w-full rounded-xl border border-white/15 bg-[#050510]/80 p-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00E5FF] focus:outline-none"
            />
            <div className="hidden print-only print-input whitespace-pre-wrap rounded-xl p-3 text-sm min-h-[54px]">
              {data.diskusi2 || '—'}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="disk-3" className="block text-sm font-medium text-white print-text-dark">
              3. Apa yang terjadi pada posisi dan orientasi bangun segitiga ketika didilatasikan dengan faktor skala negatif, misalnya k = -2?
            </label>
            <textarea
              id="disk-3"
              rows={3}
              placeholder="Jelaskan pengaruh tanda negatif pada faktor skala..."
              value={data.diskusi3}
              onChange={(e) => updateField('diskusi3', e.target.value)}
              className="no-print w-full rounded-xl border border-white/15 bg-[#050510]/80 p-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00E5FF] focus:outline-none"
            />
            <div className="hidden print-only print-input whitespace-pre-wrap rounded-xl p-3 text-sm min-h-[54px]">
              {data.diskusi3 || '—'}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="disk-4" className="block text-sm font-medium text-white print-text-dark">
              4. Jika titik P(x, y) direfleksikan terhadap garis y = x lalu direfleksikan lagi terhadap garis y = x, di manakah posisi akhirnya? Mengapa demikian?
            </label>
            <textarea
              id="disk-4"
              rows={3}
              placeholder="Tuliskan jawaban analisismu..."
              value={data.diskusi4}
              onChange={(e) => updateField('diskusi4', e.target.value)}
              className="no-print w-full rounded-xl border border-white/15 bg-[#050510]/80 p-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00E5FF] focus:outline-none"
            />
            <div className="hidden print-only print-input whitespace-pre-wrap rounded-xl p-3 text-sm min-h-[54px]">
              {data.diskusi4 || '—'}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Kesimpulan Pembelajaran */}
      <section className="glass-panel print-card rounded-2xl p-6 space-y-3">
        <h2 className="font-display text-lg font-bold text-white print-text-dark">
          H. Kesimpulan Pembelajaran
        </h2>
        <p className="text-xs text-slate-400 print-text-muted">
          Tuliskan rangkuman rumus utama keempat transformasi geometri serta manfaatnya dalam kehidupan dan bidang STEM.
        </p>
        <textarea
          rows={4}
          placeholder="Ketik kesimpulan pembelajaranmu di sini..."
          value={data.kesimpulan}
          onChange={(e) => updateField('kesimpulan', e.target.value)}
          className="no-print w-full rounded-xl border border-white/15 bg-[#050510]/80 p-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#00E5FF] focus:outline-none"
        />
        <div className="hidden print-only print-input whitespace-pre-wrap rounded-xl p-3.5 text-sm min-h-[72px]">
          {data.kesimpulan || '—'}
        </div>

        <div className="no-print flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('beranda')}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0B1026] px-4 py-2.5 text-xs font-medium text-slate-200 hover:border-[#00E5FF]/50 hover:text-white transition-colors"
          >
            <Home className="h-3.5 w-3.5" />
            <span>Kembali ke Beranda</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white btn-neon-primary"
          >
            <Printer className="h-4 w-4" />
            <span>Cetak / Simpan sebagai PDF</span>
          </button>
        </div>
      </section>
    </div>
  );
}
