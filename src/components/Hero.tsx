import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Github, Play } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { PORTFOLIO_PAGES, useRouter } from '../context/RouterContext';
import { ResilientImage } from './ResilientImage';

export function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const { navigate } = useRouter();

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.hero-reveal', {
          y: 22,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }, heroRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const directoryPages = PORTFOLIO_PAGES.filter((p) => p.path !== '/');

  return (
    <section id="home" ref={heroRef} className="pt-4 sm:pt-6 pb-6 sm:pb-10 px-4 sm:px-8">
      <div className="max-w-[1320px] mx-auto rounded-2xl bg-crimson-textured text-[#FAF6F0] shadow-2xl overflow-hidden border border-[#FAF6F0]/10">
        <div className="px-6 sm:px-12 lg:px-16 pt-10 sm:pt-14 pb-10 sm:pb-14">
          {/* Top editorial index row */}
          <div className="hero-reveal flex items-center justify-between text-xs font-mono text-[#FAF6F0]/75 mb-6">
            <span>NK. / DEVELOPER &amp; CREATOR</span>
            <span>01</span>
          </div>

          {/* Centerpiece Slide 01 Composition */}
          <div className="text-center max-w-5xl mx-auto">
            <p className="hero-reveal font-script text-3xl sm:text-4xl lg:text-5xl text-[#FAF6F0] -mb-1 sm:-mb-3">
              Creative
            </p>
            <h1 className="hero-reveal font-condensed uppercase text-[clamp(3.6rem,11.5vw,9.25rem)] leading-[0.88] tracking-tight text-[#FAF6F0]">
              Portfolio
            </h1>
          </div>

          {/* Center Visual + Flanked Dual Identity Row */}
          <div className="hero-reveal mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-3 text-center lg:text-left order-2 lg:order-1">
              <p className="font-condensed uppercase text-2xl sm:text-3xl tracking-wide text-[#FAF6F0]">
                {PERSONAL_INFO.name}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#FAF6F0]/80">
                {PERSONAL_INFO.roleTitle}
              </p>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="relative aspect-[16/9] rounded-xl overflow-hidden border-4 border-[#FAF6F0] shadow-xl bg-[#1A0505]">
                <ResilientImage
                  src={PERSONAL_INFO.heroImage}
                  alt="Navin Kumar full-stack development and video editing desk setup"
                  fallbackTitle="NK — Developer & Creative Studio"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#2A0404]/80 via-transparent to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="font-script text-xl sm:text-2xl text-[#FAF6F0] leading-none">
                    I Build Digital Experiences.
                  </p>
                  <p className="mt-1 text-xs text-[#FAF6F0]/85">
                    {PERSONAL_INFO.mainTagline}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3 text-center lg:text-right order-3">
              <p className="font-condensed uppercase text-2xl sm:text-3xl tracking-wide text-[#FAF6F0]">
                {PERSONAL_INFO.creatorIdentity}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#FAF6F0]/80">
                Video Editor &amp; Digital Creator
              </p>
            </div>
          </div>

          {/* Supporting Narrative & Actions Strip */}
          <div className="hero-reveal mt-10 pt-8 border-t border-[#FAF6F0]/20 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6 space-y-2 text-center lg:text-left">
              <p className="text-sm sm:text-base text-[#FAF6F0]/95 leading-relaxed">
                Passionate about building modern web applications, developing intelligent solutions,
                and creating engaging digital experiences.
              </p>
              <p className="font-mono text-xs text-[#FAF6F0]/75">
                Video Editor × Creative Thinker × Digital Creator · &ldquo;{PERSONAL_INFO.secondaryTagline}&rdquo;
              </p>
            </div>

            <div className="lg:col-span-6 flex flex-wrap items-center justify-center lg:justify-end gap-3">
              <button
                type="button"
                onClick={() => navigate('/projects')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#B31E1D] bg-[#FAF6F0] hover:bg-white rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
              >
                Explore My Projects
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#FAF6F0] bg-[#8F1515]/70 hover:bg-[#7A1111] border border-[#FAF6F0]/35 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <Github className="w-4 h-4" />
                View My GitHub
              </a>

              <button
                type="button"
                onClick={() => navigate('/creative')}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-[#FAF6F0] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
              >
                <Play className="w-4 h-4 fill-[#FAF6F0]" />
                Watch My Edits
              </button>
            </div>
          </div>

          {/* Separate Pages Quick Directory */}
          <div className="hero-reveal mt-8 pt-6 border-t border-[#FAF6F0]/15">
            <p className="font-mono text-[11px] text-[#FAF6F0]/70 mb-3 text-center lg:text-left">
              PORTFOLIO CHAPTERS — OPEN ANY PAGE
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
              {directoryPages.map((page) => (
                <a
                  key={page.path}
                  href={page.path}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(page.path);
                  }}
                  className="group rounded-lg bg-[#8F1515]/45 hover:bg-[#FAF6F0] text-[#FAF6F0] hover:text-[#B31E1D] border border-[#FAF6F0]/20 px-3.5 py-2.5 transition-colors flex items-center justify-between gap-2"
                >
                  <span className="text-xs font-semibold truncate">{page.label}</span>
                  <span className="font-mono text-[10px] opacity-75 shrink-0">{page.number}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
