import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, ExternalLink, Github, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import type { ProjectItem } from '../types/portfolio';
import { useRouter } from '../context/RouterContext';
import { ResilientImage } from './ResilientImage';

function PortfolioGraphicVisual() {
  return (
    <div className="relative w-full h-full bg-[#1C0707] overflow-hidden flex items-center justify-center p-5">
      <svg
        viewBox="0 0 640 360"
        className="w-full h-full"
        role="img"
        aria-label="NK Creator Portfolio architectural spread diagram"
      >
        <rect width="640" height="360" fill="#220808" />
        <rect x="44" y="34" width="552" height="292" rx="12" fill="#B31E1D" />
        <rect x="310" y="54" width="264" height="252" rx="8" fill="#FAF6F0" />
        <text
          x="72"
          y="114"
          fill="#FAF6F0"
          fontFamily="Caveat, cursive"
          fontSize="36"
        >
          Creative
        </text>
        <text
          x="72"
          y="174"
          fill="#FAF6F0"
          fontFamily="Anton, sans-serif"
          fontSize="56"
        >
          PORTFOLIO
        </text>
        <text
          x="72"
          y="212"
          fill="#FAF6F0"
          fillOpacity="0.85"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="14"
        >
          Navin Kumar · LUFFYEDITZ26
        </text>
        <text
          x="336"
          y="120"
          fill="#B31E1D"
          fontFamily="Anton, sans-serif"
          fontSize="40"
        >
          NK STUDIO
        </text>
        <rect x="336" y="142" width="180" height="6" rx="3" fill="#241212" fillOpacity="0.2" />
        <rect x="336" y="158" width="140" height="6" rx="3" fill="#241212" fillOpacity="0.12" />
        <rect x="336" y="190" width="212" height="90" rx="6" fill="#B31E1D" fillOpacity="0.12" stroke="#B31E1D" />
        <text
          x="356"
          y="240"
          fill="#B31E1D"
          fontFamily="JetBrains Mono, monospace"
          fontSize="13"
        >
          REACT · TS · EXPRESS · REST APIs
        </text>
      </svg>
    </div>
  );
}

const ORDINAL_LABELS = ['First', 'Second', 'Third', 'Fourth'];

export function Projects() {
  const { navigate } = useRouter();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const [firstProject, secondProject, thirdProject, fourthProject] = PROJECTS;

  return (
    <section id="projects" className="py-5 sm:py-7 px-4 sm:px-8 space-y-6 sm:space-y-8">
      {/* Slide 05: Selected PROJECTS Interlude Banner (Red Textured Spread with Polaroid Frames) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[1320px] mx-auto rounded-2xl bg-crimson-textured text-[#FAF6F0] shadow-2xl overflow-hidden border border-[#FAF6F0]/10"
      >
        <div className="px-6 sm:px-12 lg:px-16 py-12 sm:py-16 relative">
          <div className="flex items-center justify-between text-xs font-mono text-[#FAF6F0]/75 mb-4">
            <span>SELECTED DEVELOPMENT PROJECTS</span>
            <span>05</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Polaroid Thumbnail */}
            <div className="hidden lg:flex lg:col-span-2 justify-start">
              {secondProject.image && (
                <div className="w-36 bg-[#FAF6F0] p-2 pb-5 shadow-xl -rotate-6 rounded-sm">
                  <ResilientImage
                    src={secondProject.image}
                    alt={secondProject.title}
                    className="w-full aspect-square object-cover"
                  />
                </div>
              )}
            </div>

            {/* Center Monumental Title */}
            <div className="lg:col-span-8 text-center">
              <p className="font-script text-3xl sm:text-4xl lg:text-5xl text-[#FAF6F0] -rotate-3">
                Selected
              </p>
              <h2 className="font-condensed uppercase text-[clamp(3.25rem,8vw,6.75rem)] leading-[0.88] text-[#FAF6F0] tracking-tight -rotate-1">
                Projects
              </h2>
              <p className="mt-4 text-base sm:text-lg font-semibold text-[#FAF6F0]">
                Code That Solves Problems.
              </p>
              <p className="mt-1.5 text-sm text-[#FAF6F0]/80 max-w-xl mx-auto">
                Practical full-stack and AI-assisted applications I am designing and building.
                Repository and live demo links are included only where published.
              </p>
            </div>

            {/* Right Polaroid Thumbnail */}
            <div className="hidden lg:flex lg:col-span-2 justify-end">
              {firstProject.image && (
                <div className="w-36 bg-[#FAF6F0] p-2 pb-5 shadow-xl rotate-6 rounded-sm">
                  <ResilientImage
                    src={firstProject.image}
                    alt={firstProject.title}
                    className="w-full aspect-square object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Slide 06: First PROJECT — SignBridge AI (Left Cream Text + Right Crimson Collage) */}
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-70px' }}
        transition={{ duration: 0.45 }}
        className="max-w-[1320px] mx-auto rounded-2xl bg-cream-paper text-[#241212] shadow-2xl overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 px-6 sm:px-10 lg:px-14 py-10 sm:py-12 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-[#B31E1D] mb-6">
                <span>{firstProject.status}</span>
                <span>06</span>
              </div>

              <p className="font-script text-3xl sm:text-4xl text-[#B31E1D] leading-none">
                {ORDINAL_LABELS[0]}
              </p>
              <h3 className="font-condensed uppercase text-5xl sm:text-6xl text-[#B31E1D] leading-[0.9] mt-1">
                Project
              </h3>

              <h4 className="mt-5 font-bold text-xl sm:text-2xl text-[#241212]">
                {firstProject.title}
              </h4>
              <p className="mt-2 text-sm text-[#4A2E2E] leading-relaxed">
                {firstProject.description}
              </p>

              <p className="mt-4 font-mono text-xs text-[#B31E1D]">
                {firstProject.stack.join(' · ')}
              </p>

              <ul className="mt-4 space-y-1.5 text-xs sm:text-sm text-[#3A2222]">
                {firstProject.features.slice(0, 3).map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="text-[#B31E1D] font-bold">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-[#B31E1D]/15 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setSelectedProject(firstProject)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md text-xs sm:text-sm font-semibold bg-[#B31E1D] text-[#FAF6F0] hover:bg-[#8F1515] transition-colors cursor-pointer whitespace-nowrap"
              >
                Project Overview
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <span className="font-mono text-xs text-[#7A5454]">Repository in progress</span>
            </div>
          </div>

          {/* Right Crimson Collage Frame (Slide 06 exact style) */}
          <div className="lg:col-span-7 bg-[#B31E1D] p-3 sm:p-4 grid grid-cols-12 gap-3">
            <button
              type="button"
              onClick={() => setSelectedProject(firstProject)}
              className="col-span-12 sm:col-span-7 rounded-lg overflow-hidden bg-[#120404] aspect-[16/10] sm:aspect-auto cursor-pointer group"
              aria-label={`Inspect ${firstProject.title}`}
            >
              {firstProject.image && (
                <ResilientImage
                  src={firstProject.image}
                  alt={firstProject.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              )}
            </button>
            <div className="col-span-12 sm:col-span-5 grid grid-rows-2 gap-3">
              <div className="rounded-lg bg-[#FAF6F0] text-[#241212] p-5 flex flex-col justify-between">
                <span className="font-mono text-[11px] text-[#B31E1D]">ACCESSIBILITY FOCUS</span>
                <p className="font-condensed uppercase text-2xl text-[#B31E1D] leading-tight mt-2">
                  Sign Language to Readable Text
                </p>
              </div>
              <div className="rounded-lg bg-[#241212] text-[#FAF6F0] p-5 flex flex-col justify-between">
                <span className="font-mono text-[11px] text-[#FAF6F0]/65">STATUS</span>
                <p className="text-xs sm:text-sm text-[#FAF6F0]/90 leading-relaxed mt-2">
                  {firstProject.honestNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.article>

      {/* Slide 07: Second PROJECT — SmartPrep SSC CGL Portal (Top 3-Frame Crimson Strip + Bottom Cream Split) */}
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-70px' }}
        transition={{ duration: 0.45 }}
        className="max-w-[1320px] mx-auto rounded-2xl bg-cream-paper text-[#241212] shadow-2xl overflow-hidden"
      >
        {/* Top Crimson 3-Panel Showcase Strip */}
        <div className="bg-[#B31E1D] p-3 sm:p-4">
          <div className="flex items-center justify-between text-xs font-mono text-[#FAF6F0]/85 px-1 pb-2.5">
            <span>{secondProject.status.toUpperCase()}</span>
            <span>07</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setSelectedProject(secondProject)}
              className="rounded-lg overflow-hidden bg-[#120404] aspect-[16/9] cursor-pointer group"
              aria-label={`Inspect ${secondProject.title}`}
            >
              {secondProject.image && (
                <ResilientImage
                  src={secondProject.image}
                  alt={secondProject.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              )}
            </button>
            <div className="rounded-lg bg-[#FAF6F0] text-[#241212] p-5 flex flex-col justify-between">
              <span className="font-mono text-[11px] text-[#B31E1D]">MODULE 01 · PRACTICE</span>
              <p className="font-condensed uppercase text-2xl text-[#241212] mt-2">
                Timed SSC CGL Mock Assessments
              </p>
              <p className="text-xs text-[#5C4444] mt-1">
                Structured Quantitative, Reasoning, English &amp; General Awareness sections.
              </p>
            </div>
            <div className="rounded-lg bg-[#241212] text-[#FAF6F0] p-5 flex flex-col justify-between">
              <span className="font-mono text-[11px] text-[#FAF6F0]/65">MODULE 02 · INSIGHTS</span>
              <p className="font-condensed uppercase text-2xl text-[#FAF6F0] mt-2">
                Score Breakdown &amp; Weak-Topic Review
              </p>
              <p className="text-xs text-[#FAF6F0]/75 mt-1">
                Built with HTML, CSS, and Python for structured exam preparation.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Cream Spread Band */}
        <div className="px-6 sm:px-12 lg:px-16 py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-4">
            <p className="font-script text-3xl sm:text-4xl text-[#B31E1D] leading-none">
              {ORDINAL_LABELS[1]}
            </p>
            <h3 className="font-condensed uppercase text-5xl sm:text-6xl text-[#B31E1D] leading-[0.9] mt-1">
              Project
            </h3>
          </div>

          <div className="lg:col-span-5">
            <h4 className="font-bold text-xl text-[#241212]">{secondProject.title}</h4>
            <p className="mt-1.5 text-sm text-[#4A2E2E] leading-relaxed">
              {secondProject.description}
            </p>
            <p className="mt-2.5 font-mono text-xs text-[#B31E1D]">
              {secondProject.stack.join(' · ')}
            </p>
          </div>

          <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-3">
            <button
              type="button"
              onClick={() => setSelectedProject(secondProject)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md text-xs sm:text-sm font-semibold bg-[#B31E1D] text-[#FAF6F0] hover:bg-[#8F1515] transition-colors cursor-pointer whitespace-nowrap"
            >
              Project Overview
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <span className="font-mono text-xs text-[#7A5454]">Repo &amp; demo pending</span>
          </div>
        </div>
      </motion.article>

      {/* Slide 08: Third PROJECT — Social Media Content Manager (3-Column Triptych) */}
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-70px' }}
        transition={{ duration: 0.45 }}
        className="max-w-[1320px] mx-auto rounded-2xl bg-cream-paper text-[#241212] shadow-2xl overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Crimson Panel */}
          <div className="lg:col-span-4 bg-[#B31E1D] p-3 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => setSelectedProject(thirdProject)}
              className="rounded-lg overflow-hidden bg-[#120404] aspect-[16/10] cursor-pointer group"
              aria-label={`Inspect ${thirdProject.title}`}
            >
              {thirdProject.image && (
                <ResilientImage
                  src={thirdProject.image}
                  alt={thirdProject.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              )}
            </button>
            <div className="flex-1 rounded-lg bg-[#FAF6F0] text-[#241212] p-5 flex flex-col justify-between">
              <span className="font-mono text-[11px] text-[#B31E1D]">CREATOR WORKFLOW</span>
              <p className="font-condensed uppercase text-2xl text-[#241212] mt-2">
                Concept → Script → Edit → Scheduled Upload
              </p>
            </div>
          </div>

          {/* Center Cream Title & Description Panel (Slide 08 center) */}
          <div className="lg:col-span-4 px-6 sm:px-8 py-10 flex flex-col justify-between text-center">
            <div className="text-xs font-mono text-[#B31E1D] flex items-center justify-between">
              <span>{thirdProject.status}</span>
              <span>08</span>
            </div>

            <div className="my-6">
              <p className="font-script text-3xl sm:text-4xl text-[#B31E1D] leading-none">
                {ORDINAL_LABELS[2]}
              </p>
              <h3 className="font-condensed uppercase text-5xl sm:text-6xl text-[#B31E1D] leading-[0.9] mt-1">
                Project
              </h3>
              <h4 className="mt-4 font-bold text-xl text-[#241212]">{thirdProject.title}</h4>
              <p className="mt-2.5 text-sm text-[#4A2E2E] leading-relaxed">
                {thirdProject.description}
              </p>
              <p className="mt-4 font-mono text-xs text-[#B31E1D]">
                {thirdProject.stack.join(' · ')}
              </p>
            </div>

            <div className="flex flex-col items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedProject(thirdProject)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-md text-xs sm:text-sm font-semibold bg-[#B31E1D] text-[#FAF6F0] hover:bg-[#8F1515] transition-colors cursor-pointer whitespace-nowrap"
              >
                Project Overview
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <span className="font-mono text-xs text-[#7A5454]">Repository in development</span>
            </div>
          </div>

          {/* Right Crimson Feature Checklist Panel */}
          <div className="lg:col-span-4 bg-[#B31E1D] p-3 flex flex-col gap-3">
            <div className="flex-1 rounded-lg bg-[#241212] text-[#FAF6F0] p-6 flex flex-col justify-between">
              <span className="font-mono text-[11px] text-[#FAF6F0]/65">KEY FEATURES</span>
              <ul className="mt-3 space-y-2.5 text-xs sm:text-sm text-[#FAF6F0]/90">
                {thirdProject.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#FAF6F0] shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg bg-[#FAF6F0] text-[#241212] p-5">
              <p className="text-xs text-[#5C4444] leading-relaxed">
                <strong className="text-[#B31E1D]">Status Note:</strong> {thirdProject.honestNote}
              </p>
            </div>
          </div>
        </div>
      </motion.article>

      {/* Fourth Project Spread: NK Creator Portfolio (Live GitHub Link) */}
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-70px' }}
        transition={{ duration: 0.45 }}
        className="max-w-[1320px] mx-auto rounded-2xl bg-cream-paper text-[#241212] shadow-2xl overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 bg-[#B31E1D] p-3 sm:p-4">
            <button
              type="button"
              onClick={() => setSelectedProject(fourthProject)}
              className="w-full h-full min-h-[260px] rounded-lg overflow-hidden cursor-pointer block"
              aria-label={`Inspect ${fourthProject.title}`}
            >
              <PortfolioGraphicVisual />
            </button>
          </div>

          <div className="lg:col-span-6 px-6 sm:px-10 lg:px-14 py-10 sm:py-12 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-[#B31E1D] mb-5">
                <span>{fourthProject.status}</span>
                <span>04 / 04</span>
              </div>
              <p className="font-script text-3xl sm:text-4xl text-[#B31E1D] leading-none">
                {ORDINAL_LABELS[3]}
              </p>
              <h3 className="font-condensed uppercase text-5xl sm:text-6xl text-[#B31E1D] leading-[0.9] mt-1">
                Project
              </h3>
              <h4 className="mt-4 font-bold text-2xl text-[#241212]">{fourthProject.title}</h4>
              <p className="mt-2 text-sm text-[#4A2E2E] leading-relaxed">
                {fourthProject.description}
              </p>
              <p className="mt-3 font-mono text-xs text-[#B31E1D]">
                {fourthProject.stack.join(' · ')}
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-[#B31E1D]/15 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setSelectedProject(fourthProject)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md text-xs sm:text-sm font-semibold bg-[#B31E1D] text-[#FAF6F0] hover:bg-[#8F1515] transition-colors cursor-pointer whitespace-nowrap"
              >
                Project Overview
                <ArrowUpRight className="w-4 h-4" />
              </button>
              {fourthProject.githubUrl && (
                <a
                  href={fourthProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md text-xs sm:text-sm font-semibold border border-[#B31E1D]/30 text-[#241212] hover:bg-[#EFE7DC] transition-colors whitespace-nowrap"
                >
                  <Github className="w-4 h-4 text-[#B31E1D]" />
                  View GitHub
                </a>
              )}
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/');
                }}
                className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#B31E1D] hover:underline whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Live Here
              </a>
            </div>
          </div>
        </div>
      </motion.article>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-[#1F0404]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl bg-[#FAF6F0] text-[#241212] border-2 border-[#B31E1D] overflow-hidden my-auto max-h-[90vh] flex flex-col shadow-2xl"
            >
              <div className="relative aspect-[16/9] bg-[#1C0707] shrink-0">
                {selectedProject.visualType === 'image' && selectedProject.image ? (
                  <ResilientImage
                    src={selectedProject.image}
                    alt={`${selectedProject.title} preview`}
                    fallbackTitle={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <PortfolioGraphicVisual />
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#FAF6F0] text-[#B31E1D] hover:bg-[#B31E1D] hover:text-[#FAF6F0] flex items-center justify-center transition-colors cursor-pointer shadow-md"
                  aria-label="Close project details"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8 overflow-y-auto space-y-5">
                <div>
                  <p className="font-mono text-xs text-[#B31E1D]">
                    {selectedProject.number} · {selectedProject.status}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-1 font-condensed uppercase text-3xl sm:text-4xl text-[#241212]"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="text-sm text-[#5C4444] mt-0.5">{selectedProject.subtitle}</p>
                </div>

                <p className="text-sm sm:text-base text-[#3A2222] leading-relaxed">
                  {selectedProject.longDescription}
                </p>

                <div>
                  <h4 className="font-mono text-xs text-[#B31E1D] mb-1.5">Technology Stack</h4>
                  <p className="font-mono text-xs sm:text-sm text-[#241212]">
                    {selectedProject.stack.join(' · ')}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs text-[#B31E1D] mb-2">Key Features</h4>
                  <ul className="space-y-1.5">
                    {selectedProject.features.map((feature) => (
                      <li key={feature} className="text-sm text-[#3A2222] flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#B31E1D] shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-lg bg-[#EFE7DC] border border-[#B31E1D]/20 text-xs sm:text-sm text-[#4A2E2E] leading-relaxed">
                  <strong className="text-[#B31E1D]">Project Status Note: </strong>
                  {selectedProject.honestNote}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-sm font-semibold bg-[#B31E1D] hover:bg-[#8F1515] text-[#FAF6F0] transition-colors whitespace-nowrap"
                    >
                      <Github className="w-4 h-4" />
                      View Repository
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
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
