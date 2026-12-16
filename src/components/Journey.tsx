import { motion } from 'motion/react';
import { DEFAULT_JOURNEY } from '../data/portfolioData';

export function Journey() {
  return (
    <section id="journey" className="py-5 sm:py-7 px-4 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[1320px] mx-auto rounded-2xl bg-cream-paper text-[#241212] shadow-2xl overflow-hidden"
      >
        <div className="px-6 sm:px-12 lg:px-16 py-10 sm:py-14">
          {/* Top Index Row */}
          <div className="flex items-center justify-between text-xs font-mono text-[#B31E1D] mb-6">
            <span>MY DEVELOPMENT JOURNEY</span>
            <span>04</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Side: Script + Giant Headline + Bold Crimson Arch Motif (Slide 04) */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="font-script text-3xl sm:text-4xl text-[#B31E1D] leading-none">
                  My
                </p>
                <h2 className="font-condensed uppercase text-5xl sm:text-6xl lg:text-[4.25rem] text-[#B31E1D] leading-[0.9] mt-1">
                  Journey
                </h2>
                <p className="mt-3 font-semibold text-base text-[#241212]">
                  The Journey to Building Bigger.
                </p>
                <p className="mt-2 text-sm text-[#4A2E2E] leading-relaxed">
                  A transparent, beginner-friendly roadmap from foundational web code to building
                  full-stack applications and intelligent tools.
                </p>
              </div>

              {/* Signature Crimson Semi-Circle Studio Graphic */}
              <div className="mt-8 relative rounded-xl bg-[#EFE7DC] border border-[#B31E1D]/15 pt-8 px-6 pb-0 overflow-hidden flex flex-col items-center text-center">
                <div className="relative z-10 max-w-xs pb-6">
                  <p className="font-script text-2xl text-[#B31E1D]">Step-by-Step Growth</p>
                  <p className="mt-1 font-condensed uppercase text-2xl text-[#241212]">
                    Learn · Build · Explore · Grow
                  </p>
                  <p className="mt-2 text-xs text-[#5C4444]">
                    Focused on steady fundamentals and real practice projects.
                  </p>
                </div>
                <div
                  aria-hidden="true"
                  className="w-56 h-24 rounded-t-full bg-[#B31E1D] mt-1"
                />
              </div>
            </div>

            {/* Right Side: Vertical Red Timeline with Outlined Stage Markers */}
            <div className="lg:col-span-7 relative pl-7 sm:pl-9">
              <div
                aria-hidden="true"
                className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-[2px] bg-[#B31E1D]"
              />

              <div className="space-y-7">
                {DEFAULT_JOURNEY.map((stage) => (
                  <div key={stage.id} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-7 sm:-left-9 top-1.5 w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 border-[#B31E1D] flex items-center justify-center ${
                        stage.status === 'Completed' ? 'bg-[#B31E1D]' : 'bg-[#FAF6F0]'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          stage.status === 'Completed' ? 'bg-[#FAF6F0]' : 'bg-[#B31E1D]'
                        }`}
                      />
                    </span>

                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center px-3.5 py-0.5 rounded-full border border-[#B31E1D] text-xs font-mono font-semibold text-[#B31E1D] tabular-nums">
                        {stage.number} — {stage.title.toUpperCase()}
                      </span>
                      <span className="font-mono text-xs text-[#5C4444]">
                        {stage.status}
                      </span>
                    </div>

                    <div className="mt-2">
                      <h3 className="font-semibold text-base text-[#241212]">
                        {stage.summary}
                      </h3>
                      <p className="mt-1 text-sm text-[#4A2E2E] leading-relaxed">
                        {stage.details}
                      </p>
                      <p className="mt-1.5 font-mono text-[11px] text-[#7A5454]">
                        {stage.focusAreas.join(' · ')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
