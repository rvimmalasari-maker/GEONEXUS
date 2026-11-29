import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageId } from '../types/geometry';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'materi', label: 'Materi' },
  { id: 'eksplorasi', label: 'Eksplorasi' },
  { id: 'lkpd', label: 'LKPD Digital' },
  { id: 'evaluasi', label: 'Evaluasi' },
];

export function GeoNexusLogo({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0 drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]"
    >
      <defs>
        <linearGradient id="geonexus-grad" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="50%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#A855F7" />
        </linearGradient>
      </defs>
      <polygon
        points="18,2.5 31.5,10.25 31.5,25.75 18,33.5 4.5,25.75 4.5,10.25"
        stroke="url(#geonexus-grad)"
        strokeWidth="2"
        fill="rgba(11, 16, 38, 0.9)"
      />
      <polygon
        points="18,8 26.5,22.5 9.5,22.5"
        stroke="#00E5FF"
        strokeWidth="1.5"
        fill="rgba(0, 229, 255, 0.16)"
      />
      <polygon
        points="18,27.5 11.5,15.5 24.5,15.5"
        stroke="rgba(168, 85, 247, 0.75)"
        strokeWidth="1"
        fill="none"
      />
      <line x1="18" y1="2.5" x2="18" y2="33.5" stroke="rgba(168, 85, 247, 0.55)" strokeWidth="1" />
      <circle cx="18" cy="18" r="2.2" fill="#F8FAFC" />
    </svg>
  );
}

export default function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-50 bg-[#050510]/82 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('beranda')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00E5FF] rounded-md"
        >
          <GeoNexusLogo size={30} />
          <span className="font-display text-lg font-extrabold tracking-wider text-brand-gradient">
            GEONEXUS
          </span>
        </button>

        {/* Zone 2: Navigation Links */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00E5FF] rounded ${
                  isActive
                    ? 'text-[#00E5FF] text-glow-cyan'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[2px] h-[2px] rounded-full bg-gradient-to-r from-[#00E5FF] via-[#2563EB] to-[#A855F7] shadow-[0_0_12px_rgba(0,229,255,0.9)]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() =>
              handleSelect(activePage === 'materi' ? 'eksplorasi' : 'materi')
            }
            className="hidden sm:inline-flex items-center justify-center rounded-lg px-4 py-2 text-xs font-bold text-white btn-neon-primary whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E5FF]"
          >
            {activePage === 'materi' ? 'Coba Eksplorasi' : 'Mulai Belajar'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#00E5FF]/35 bg-[#0B1026] text-white md:hidden hover:border-[#00E5FF]/80 focus-visible:outline-2 focus-visible:outline-[#00E5FF]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      <div className="holo-divider" aria-hidden="true" />

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-[#22D3EE]/25 bg-[#080812]/95 px-4 py-3 md:hidden">
          <nav aria-label="Navigasi Seluler" className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#11102A] text-[#22D3EE] border border-[#22D3EE]/45 shadow-[0_0_16px_-6px_rgba(34,211,238,0.5)]'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-mono-math text-[#22D3EE]">
                      Aktif
                    </span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelect('materi')}
              className="mt-2 w-full rounded-lg px-4 py-2.5 text-sm font-semibold text-white btn-neon-primary"
            >
              Mulai Belajar
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
