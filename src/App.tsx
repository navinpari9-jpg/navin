import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PORTFOLIO_PAGES, RouterProvider, useRouter } from './context/RouterContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { BeginnerCV } from './components/BeginnerCV';
import { Skills } from './components/Skills';
import { Journey } from './components/Journey';
import { Projects } from './components/Projects';
import { CreativeWork } from './components/CreativeWork';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function PagePagination() {
  const { currentPath, navigate } = useRouter();
  const currentIndex = PORTFOLIO_PAGES.findIndex((p) => p.path === currentPath);
  const prevPage = currentIndex > 0 ? PORTFOLIO_PAGES[currentIndex - 1] : null;
  const nextPage =
    currentIndex >= 0 && currentIndex < PORTFOLIO_PAGES.length - 1
      ? PORTFOLIO_PAGES[currentIndex + 1]
      : null;

  return (
    <div className="no-print max-w-[1320px] mx-auto px-4 sm:px-8 pt-2 pb-4">
      <div className="flex items-center justify-between gap-4 border-t border-[#FAF6F0]/15 pt-5">
        {prevPage ? (
          <a
            href={prevPage.path}
            onClick={(e) => {
              e.preventDefault();
              navigate(prevPage.path);
            }}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#FAF6F0]/80 hover:text-[#FAF6F0] transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>
              {prevPage.number} · {prevPage.label}
            </span>
          </a>
        ) : (
          <span />
        )}

        <span className="font-mono text-xs text-[#FAF6F0]/60 hidden sm:inline tabular-nums">
          Page {PORTFOLIO_PAGES[currentIndex]?.number ?? '01'} / 0{PORTFOLIO_PAGES.length}
        </span>

        {nextPage ? (
          <a
            href={nextPage.path}
            onClick={(e) => {
              e.preventDefault();
              navigate(nextPage.path);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs sm:text-sm font-semibold bg-[#FAF6F0] text-[#B31E1D] hover:bg-white transition-colors whitespace-nowrap"
          >
            <span>
              Next: {nextPage.label} ({nextPage.number})
            </span>
            <ArrowRight className="w-4 h-4" />
          </a>
        ) : (
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs sm:text-sm font-semibold bg-[#FAF6F0] text-[#B31E1D] hover:bg-white transition-colors whitespace-nowrap"
          >
            <span>Back to Home (01)</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        )}
      </div>
    </div>
  );
}

function ActivePageView() {
  const { currentPath } = useRouter();

  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return <Hero />;
      case '/about':
        return <About />;
      case '/cv':
        return <BeginnerCV />;
      case '/skills':
        return <Skills />;
      case '/journey':
        return <Journey />;
      case '/projects':
        return <Projects />;
      case '/creative':
        return <CreativeWork />;
      case '/contact':
        return <Contact />;
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={currentPath}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      >
        {renderPage()}
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider>
        <div className="min-h-screen flex flex-col justify-between bg-[#4A0808] text-[#241212]">
          <a
            href="#main-content"
            className="no-print sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#FAF6F0] focus:text-[#B31E1D] focus:rounded-md focus:text-sm focus:font-semibold"
          >
            Skip to main content
          </a>

          <div className="no-print">
            <Navbar />
          </div>

          <main id="main-content" className="flex-1 pb-2">
            <ActivePageView />
            <PagePagination />
          </main>

          <div className="no-print">
            <Footer />
          </div>
        </div>
      </RouterProvider>
    </MotionConfig>
  );
}
