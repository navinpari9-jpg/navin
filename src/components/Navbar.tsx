import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { PORTFOLIO_PAGES, useRouter } from '../context/RouterContext';
import type { PagePath } from '../context/RouterContext';

const TOP_BAR_PAGES = PORTFOLIO_PAGES.filter((p) => p.path !== '/contact');

export function Navbar() {
  const { currentPath, navigate } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (path: PagePath) => {
    setMobileOpen(false);
    navigate(path);
  };

  return (
    <header
      className={`sticky top-0 z-50 h-16 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#4A0808]/95 backdrop-blur-md border-b border-[#FAF6F0]/12'
          : 'bg-[#4A0808] border-b border-transparent'
      }`}
    >
      <div className="max-w-[1320px] mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="font-condensed text-2xl tracking-wider text-[#FAF6F0] whitespace-nowrap shrink-0"
          aria-label="Navin Kumar — Home"
        >
          NK<span className="text-[#FAF6F0]/60">.</span>
        </a>

        {/* Zone 2: Clean Single-Line Page Links */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
          {TOP_BAR_PAGES.map((page) => {
            const isActive = currentPath === page.path;
            return (
              <a
                key={page.path}
                href={page.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(page.path);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#FAF6F0]'
                    : 'text-[#FAF6F0]/70 hover:text-[#FAF6F0]'
                }`}
              >
                {page.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#FAF6F0]"
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/contact');
            }}
            aria-current={currentPath === '/contact' ? 'page' : undefined}
            className={`hidden lg:inline-flex items-center justify-center px-5 py-2 text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
              currentPath === '/contact'
                ? 'bg-white text-[#8F1515] ring-2 ring-[#FAF6F0]/50'
                : 'text-[#B31E1D] bg-[#FAF6F0] hover:bg-white'
            }`}
          >
            Contact
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#FAF6F0]/25 bg-[#3B0606] text-[#FAF6F0] hover:bg-[#5E0C0C] transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-[#FAF6F0] text-[#241212] border-b border-[#B31E1D]/20 px-5 pt-4 pb-6 shadow-2xl"
          >
            <div className="mb-3 pb-3 border-b border-[#B31E1D]/15 text-xs font-medium text-[#5C4444]">
              {PERSONAL_INFO.name} · {PERSONAL_INFO.roleTitle} &amp; {PERSONAL_INFO.creatorIdentity}
            </div>
            <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-1.5">
              {PORTFOLIO_PAGES.map((page) => {
                const isActive = currentPath === page.path;
                return (
                  <a
                    key={page.path}
                    href={page.path}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(page.path);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`px-3 py-2.5 rounded-md text-sm font-medium transition-colors flex items-center justify-between ${
                      isActive
                        ? 'bg-[#B31E1D] text-[#FAF6F0]'
                        : 'text-[#241212] bg-[#EFE7DC]/60 hover:bg-[#EFE7DC]'
                    }`}
                  >
                    <span>{page.label}</span>
                    <span className="font-mono text-[11px] opacity-70">{page.number}</span>
                  </a>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
