import { motion } from 'motion/react';
import { ABOUT_CONTENT, PERSONAL_INFO } from '../data/portfolioData';
import { useRouter } from '../context/RouterContext';
import { ResilientImage } from './ResilientImage';

export function About() {
  const { navigate } = useRouter();

  return (
    <section id="about" className="py-5 sm:py-7 px-4 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[1320px] mx-auto rounded-2xl bg-cream-paper text-[#241212] shadow-2xl overflow-hidden"
      >
        <div className="px-6 sm:px-12 lg:px-16 py-10 sm:py-14">
          {/* Top Slide Number */}
          <div className="flex items-center justify-between text-xs font-mono text-[#B31E1D] mb-6">
            <span>MORE THAN JUST CODE</span>
            <span>02</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Side: Giant Crimson ABOUT ME + Studio Frame (Slide 02 composition) */}
            <div className="lg:col-span-5 flex flex-col">
              <h2 className="font-condensed uppercase text-5xl sm:text-6xl lg:text-[4.5rem] leading-[0.9] text-[#B31E1D]">
                About Me
              </h2>

              <div className="mt-5 relative rounded-xl overflow-hidden border-2 border-[#B31E1D] bg-[#080808] aspect-[4/5] max-w-md">
                <ResilientImage
                  src="/assets/aistudio/nk_42b50194.jpeg"
                  alt="Navin Kumar portrait"
                  fallbackTitle="Navin Kumar"
                  className="w-full h-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#080808]/85 via-transparent to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 text-[#FAF6F0]">
                  <p className="font-mono text-[11px] opacity-85">
                    {PERSONAL_INFO.brandAlias} · {PERSONAL_INFO.creatorIdentity}
                  </p>
                  <p className="font-semibold text-sm mt-0.5">
                    {PERSONAL_INFO.mainTagline}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Side: Script + Condensed Name Lockup + Bio + Dual Identity Lists */}
            <div className="lg:col-span-7">
              <p className="font-script text-3xl sm:text-4xl text-[#B31E1D] leading-none">
                Navin
              </p>
              <p className="font-condensed uppercase text-4xl sm:text-5xl lg:text-6xl text-[#B31E1D] leading-[0.92] mt-1">
                Kumar
              </p>

              <p className="mt-2 font-semibold text-base text-[#241212]">
                {ABOUT_CONTENT.heading}
              </p>

              <div className="mt-4 space-y-3 text-sm sm:text-[15px] text-[#4A2E2E] leading-relaxed">
                {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {/* Dual Identity Bullet Columns (Core Expertise style from Slide 02) */}
              <div className="mt-8 pt-6 border-t border-[#B31E1D]/20 grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold text-sm text-[#B31E1D] uppercase tracking-wide mb-3">
                    Technical Side
                  </h3>
                  <ul className="space-y-2 text-sm text-[#241212]">
                    {ABOUT_CONTENT.technicalSide.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="text-[#B31E1D] font-bold leading-5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-sm text-[#B31E1D] uppercase tracking-wide mb-3">
                    Creative Side
                  </h3>
                  <ul className="space-y-2 text-sm text-[#241212]">
                    {ABOUT_CONTENT.creativeSide.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="text-[#B31E1D] font-bold leading-5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="/cv"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/cv');
                  }}
                  className="inline-flex items-center justify-center px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#FAF6F0] bg-[#B31E1D] hover:bg-[#8F1515] rounded-md transition-colors whitespace-nowrap"
                >
                  View Resume &amp; CV
                </a>
                <a
                  href="/journey"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/journey');
                  }}
                  className="inline-flex items-center justify-center px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#241212] bg-[#EFE7DC] hover:bg-[#E4D8C7] rounded-md transition-colors whitespace-nowrap"
                >
                  View Learning Journey
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
