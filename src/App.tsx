import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import FuturisticBackground from './components/FuturisticBackground';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import MaterialsPage from './components/MaterialsPage';
import ExplorationPage from './components/ExplorationPage';
import LkpdPage from './components/LkpdPage';
import EvaluationPage from './components/EvaluationPage';
import {
  MaterialTopicId,
  PageId,
  TransformationType,
} from './types/geometry';

const VALID_PAGES: PageId[] = [
  'beranda',
  'materi',
  'eksplorasi',
  'lkpd',
  'evaluasi',
];

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '').toLowerCase() as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'beranda';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => getPageFromHash());
  const [activeTopic, setActiveTopic] = useState<MaterialTopicId>('translasi');
  const [explorerInitialType, setExplorerInitialType] =
    useState<TransformationType>('translasi');

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (page: PageId, topic?: MaterialTopicId) => {
    if (topic) {
      setActiveTopic(topic);
    }
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openInExplorer = (topic: MaterialTopicId) => {
    setExplorerInitialType(topic);
    navigateTo('eksplorasi');
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-geo-lab text-[#F8FAFC]">
      <FuturisticBackground />
      <Navbar activePage={activePage} onNavigate={(p) => navigateTo(p)} />

      <main className="relative z-10 mx-auto w-full max-w-[1200px] flex-1 px-4 pt-6 sm:px-6 sm:pt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            {activePage === 'beranda' && <HomePage onNavigate={navigateTo} />}

            {activePage === 'materi' && (
              <MaterialsPage
                activeTopic={activeTopic}
                onSelectTopic={setActiveTopic}
                onNavigate={(p) => navigateTo(p)}
                onOpenInExplorer={openInExplorer}
              />
            )}

            {activePage === 'eksplorasi' && (
              <ExplorationPage
                initialTransformType={explorerInitialType}
                onNavigateHome={() => navigateTo('beranda')}
              />
            )}

            {activePage === 'lkpd' && (
              <LkpdPage onNavigate={(p) => navigateTo(p)} />
            )}

            {activePage === 'evaluasi' && (
              <EvaluationPage onNavigateHome={() => navigateTo('beranda')} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="no-print relative z-10 border-t border-[#00E5FF]/20 bg-[#050510]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-4 py-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:px-6">
          <div>
            <span className="font-display font-semibold text-white">
              GEONEXUS
            </span>{' '}
            · The Future of Geometry · Matematika SMA Kelas XII
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => navigateTo('beranda')}
              className="hover:text-white transition-colors"
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => navigateTo('materi')}
              className="hover:text-white transition-colors"
            >
              Materi
            </button>
            <button
              type="button"
              onClick={() => navigateTo('eksplorasi')}
              className="hover:text-white transition-colors"
            >
              Eksplorasi
            </button>
            <button
              type="button"
              onClick={() => navigateTo('lkpd')}
              className="hover:text-white transition-colors"
            >
              LKPD Digital
            </button>
            <button
              type="button"
              onClick={() => navigateTo('evaluasi')}
              className="hover:text-white transition-colors"
            >
              Evaluasi
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
