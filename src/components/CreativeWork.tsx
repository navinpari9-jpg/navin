import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Play, X, Youtube } from 'lucide-react';
import { CREATIVE_WORKS, PERSONAL_INFO } from '../data/portfolioData';
import type { CreativeCategory, CreativeWorkItem } from '../types/portfolio';
import { ResilientImage } from './ResilientImage';

const CREATIVE_CATEGORIES: Array<'All' | CreativeCategory> = [
  'All',
  'Anime Edits',
  'Motion Graphics',
  'Video Editing',
  'Creative Experiments',
];

function StudioVisualFrame({ variant }: { variant: 'timeline' | 'experiment' }) {
  if (variant === 'timeline') {
    return (
      <div className="w-full h-full bg-[#1C0707] flex items-center justify-center p-4">
        <svg
          viewBox="0 0 640 360"
          className="w-full h-full"
          role="img"
          aria-label="Cinema editing timeline and waveform visual study"
        >
          <rect width="640" height="360" fill="#180505" />
          <g stroke="#FAF6F0" strokeOpacity="0.14" strokeWidth="1">
            <line x1="36" y1="64" x2="604" y2="64" />
            <line x1="36" y1="146" x2="604" y2="146" />
            <line x1="36" y1="212" x2="604" y2="212" />
            <line x1="36" y1="278" x2="604" y2="278" />
          </g>
          <rect x="44" y="82" width="168" height="44" rx="4" fill="#3B0B0B" stroke="#FAF6F0" strokeOpacity="0.2" />
          <rect x="224" y="82" width="214" height="44" rx="4" fill="#B31E1D" stroke="#FAF6F0" strokeOpacity="0.6" />
          <rect x="450" y="82" width="146" height="44" rx="4" fill="#2E0909" stroke="#FAF6F0" strokeOpacity="0.2" />
          <rect x="112" y="160" width="140" height="36" rx="4" fill="#2E0909" stroke="#FAF6F0" strokeOpacity="0.2" />
          <rect x="266" y="160" width="188" height="36" rx="4" fill="#4B1010" stroke="#FAF6F0" strokeOpacity="0.3" />
          <path
            d="M44 246 L68 238 L86 254 L110 226 L132 262 L156 232 L180 248 L212 242 L236 222 L258 268 L284 220 L308 264 L334 228 L360 256 L388 236 L418 250 L446 228 L472 262 L500 236 L532 252 L564 240 L596 246"
            fill="none"
            stroke="#FAF6F0"
            strokeWidth="2.5"
          />
          <line x1="284" y1="40" x2="284" y2="316" stroke="#FAF6F0" strokeWidth="1.5" />
          <polygon points="276,40 292,40 284,52" fill="#FAF6F0" />
        </svg>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#1C0707] flex items-center justify-center p-4">
      <svg
        viewBox="0 0 640 360"
        className="w-full h-full"
        role="img"
        aria-label="Monochrome geometric light and shadow visual experiment"
      >
        <rect width="640" height="360" fill="#180505" />
        <rect x="68" y="42" width="504" height="276" fill="none" stroke="#FAF6F0" strokeOpacity="0.16" />
        <rect x="128" y="76" width="384" height="208" fill="none" stroke="#FAF6F0" strokeOpacity="0.25" />
        <rect x="196" y="114" width="248" height="132" fill="#3B0B0B" stroke="#FAF6F0" strokeOpacity="0.35" />
        <line x1="90" y1="318" x2="550" y2="42" stroke="#FAF6F0" strokeWidth="3" />
        <circle cx="320" cy="180" r="34" fill="none" stroke="#FAF6F0" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export function CreativeWork() {
  const [activeCategory, setActiveCategory] = useState<'All' | CreativeCategory>('All');
  const [previewItem, setPreviewItem] = useState<CreativeWorkItem | null>(null);

  useEffect(() => {
    if (!previewItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewItem]);

  const featuredWork = CREATIVE_WORKS.find((item) => item.featured) ?? CREATIVE_WORKS[0];
  const filteredWorks =
    activeCategory === 'All'
      ? CREATIVE_WORKS
      : CREATIVE_WORKS.filter((item) => item.category === activeCategory);

  return (
    <section id="creative" className="py-5 sm:py-7 px-4 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[1320px] mx-auto rounded-2xl bg-cream-paper text-[#241212] shadow-2xl overflow-hidden"
      >
        <div className="px-6 sm:px-12 lg:px-16 py-10 sm:py-14">
          {/* Top Slide 09 Index */}
          <div className="flex items-center justify-between text-xs font-mono text-[#B31E1D] mb-6">
            <span>MY CREATIVE SIDE · {PERSONAL_INFO.creatorIdentity}</span>
            <span>09</span>
          </div>

          {/* Header Lockup (Slide 09 style: Script + Bold Crimson Headline + Subscribe CTA) */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="font-script text-3xl sm:text-4xl text-[#B31E1D] leading-none">
                My Creative Side
              </p>
              <h2 className="font-condensed uppercase text-5xl sm:text-6xl text-[#B31E1D] leading-[0.9] mt-1">
                {PERSONAL_INFO.creatorIdentity}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#4A2E2E] max-w-2xl leading-relaxed">
                Video editing, anime edits, motion graphics, and visual storytelling experiments
                published under {PERSONAL_INFO.creatorIdentity}.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={PERSONAL_INFO.youtubeSubscribeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#FAF6F0] bg-[#B31E1D] hover:bg-[#8F1515] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <Youtube className="w-4 h-4" />
                Subscribe to LUFFYEDITZ26
              </a>
              <a
                href={PERSONAL_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-semibold text-[#241212] bg-[#EFE7DC] hover:bg-[#E4D8C7] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                Channel
                <ArrowUpRight className="w-4 h-4 text-[#B31E1D]" />
              </a>
            </div>
          </div>

          {/* Latest Video Spotlight Banner */}
          <div className="mt-9 rounded-xl overflow-hidden bg-[#B31E1D] text-[#FAF6F0] grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <button
              type="button"
              onClick={() => setPreviewItem(featuredWork)}
              className="lg:col-span-6 relative aspect-[16/9] lg:aspect-auto min-h-[240px] bg-[#180505] overflow-hidden group text-left cursor-pointer"
              aria-label={`Preview ${featuredWork.title}`}
            >
              {featuredWork.image && (
                <ResilientImage
                  src={featuredWork.image}
                  alt={featuredWork.title}
                  fallbackTitle={featuredWork.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#3B0606]/80 via-transparent to-transparent"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="w-14 h-14 rounded-full bg-[#FAF6F0] text-[#B31E1D] group-hover:scale-105 transition-transform flex items-center justify-center shadow-lg">
                  <Play className="w-5 h-5 fill-[#B31E1D] ml-0.5" />
                </span>
              </div>
              <span className="absolute left-4 bottom-3 font-mono text-xs text-[#FAF6F0]">
                Latest Video · {featuredWork.duration}
              </span>
            </button>

            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs text-[#FAF6F0]/80">
                  LATEST RELEASE · {PERSONAL_INFO.creatorIdentity}
                </p>
                <h3 className="mt-2 font-condensed uppercase text-3xl sm:text-4xl text-[#FAF6F0] leading-tight">
                  {featuredWork.title}
                </h3>
                <p className="mt-3 text-sm text-[#FAF6F0]/90 leading-relaxed">
                  {featuredWork.summary}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#FAF6F0]/20 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setPreviewItem(featuredWork)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-[#B31E1D] bg-[#FAF6F0] hover:bg-white rounded-md transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5 fill-[#B31E1D]" />
                  Open Edit Breakdown
                </button>
                <a
                  href={PERSONAL_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#FAF6F0] hover:underline whitespace-nowrap"
                >
                  Watch on YouTube
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter creative work by category"
            className="mt-9 flex items-center gap-1.5 overflow-x-auto pb-2"
          >
            {CREATIVE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#B31E1D] text-[#FAF6F0]'
                      : 'bg-[#EFE7DC] text-[#4A2E2E] hover:bg-[#E4D8C7]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* 4-Column Row of Crimson Rounded Cards (Slide 09 exact motif) */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredWorks.map((item) => (
              <motion.article
                key={item.id}
                layout="position"
                className="rounded-xl bg-[#B31E1D] text-[#FAF6F0] p-4 flex flex-col justify-between shadow-md"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setPreviewItem(item)}
                    className="relative aspect-[16/10] w-full rounded-lg overflow-hidden bg-[#180505] group cursor-pointer block"
                    aria-label={`Preview ${item.title}`}
                  >
                    {item.image ? (
                      <ResilientImage
                        src={item.image}
                        alt={item.title}
                        fallbackTitle={item.title}
                        className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                      />
                    ) : (
                      <StudioVisualFrame variant={item.visualVariant ?? 'timeline'} />
                    )}
                    <span className="absolute right-2.5 bottom-2.5 w-8 h-8 rounded-full bg-[#FAF6F0] text-[#B31E1D] flex items-center justify-center shadow">
                      <Play className="w-3.5 h-3.5 fill-[#B31E1D] ml-0.5" />
                    </span>
                  </button>

                  <p className="mt-3.5 font-mono text-[11px] text-[#FAF6F0]/80">
                    {item.category} · {item.duration}
                  </p>
                  <h3 className="mt-1 font-condensed uppercase text-xl text-[#FAF6F0] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#FAF6F0]/85 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#FAF6F0]/20 flex items-center justify-between gap-2 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setPreviewItem(item)}
                    className="text-[#FAF6F0] hover:underline cursor-pointer whitespace-nowrap"
                  >
                    Preview Notes
                  </button>
                  <a
                    href={item.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#FAF6F0]/85 hover:text-[#FAF6F0] whitespace-nowrap"
                  >
                    YouTube
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Creative Preview Modal */}
      <AnimatePresence>
        {previewItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-[#1F0404]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            onClick={() => setPreviewItem(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="creative-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl bg-[#FAF6F0] text-[#241212] border-2 border-[#B31E1D] overflow-hidden my-auto max-h-[90vh] flex flex-col shadow-2xl"
            >
              <div className="relative aspect-[16/9] bg-[#180505] shrink-0">
                {previewItem.image ? (
                  <ResilientImage
                    src={previewItem.image}
                    alt={previewItem.title}
                    fallbackTitle={previewItem.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <StudioVisualFrame variant={previewItem.visualVariant ?? 'timeline'} />
                )}
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#FAF6F0] text-[#B31E1D] hover:bg-[#B31E1D] hover:text-[#FAF6F0] flex items-center justify-center transition-colors cursor-pointer shadow-md"
                  aria-label="Close creative preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8 overflow-y-auto space-y-5">
                <div>
                  <p className="font-mono text-xs text-[#B31E1D]">
                    {previewItem.category} · {PERSONAL_INFO.creatorIdentity} · {previewItem.duration}
                  </p>
                  <h3
                    id="creative-modal-title"
                    className="mt-1 font-condensed uppercase text-3xl text-[#241212]"
                  >
                    {previewItem.title}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-[#3A2222] leading-relaxed">
                  {previewItem.summary}
                </p>

                <div>
                  <h4 className="font-mono text-xs text-[#B31E1D] mb-2">
                    Editing &amp; Visual Breakdown
                  </h4>
                  <ul className="space-y-1.5">
                    {previewItem.craftNotes.map((note) => (
                      <li key={note} className="text-sm text-[#3A2222] flex items-start gap-2">
                        <span className="text-[#B31E1D] font-bold">•</span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="font-mono text-xs text-[#5C4444] pt-2 border-t border-[#B31E1D]/15">
                  {previewItem.toolsUsed.join(' · ')}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={previewItem.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-semibold bg-[#B31E1D] hover:bg-[#8F1515] text-[#FAF6F0] transition-colors whitespace-nowrap"
                  >
                    <Youtube className="w-4 h-4" />
                    Watch on LUFFYEDITZ26 YouTube
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewItem(null)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-semibold bg-[#EFE7DC] hover:bg-[#E4D8C7] text-[#241212] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
