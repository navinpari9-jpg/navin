import { motion } from 'motion/react';
import {
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Printer,
  Youtube,
} from 'lucide-react';
import { DEFAULT_BEGINNER_CV, PERSONAL_INFO, PROJECTS } from '../data/portfolioData';

export function BeginnerCV() {
  const cv = DEFAULT_BEGINNER_CV;

  return (
    <section id="cv" className="py-5 sm:py-7 px-4 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="print-cv-sheet max-w-[1320px] mx-auto rounded-2xl bg-cream-paper text-[#241212] shadow-2xl overflow-hidden"
      >
        <div className="px-6 sm:px-12 lg:px-16 py-10 sm:py-14">
          {/* Top Index & PDF Actions */}
          <div className="no-print flex flex-wrap items-center justify-between gap-4 mb-6">
            <span className="text-xs font-mono text-[#B31E1D]">
              RESUME &amp; CURRICULUM VITAE · 03
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={PERSONAL_INFO.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-semibold bg-[#EFE7DC] text-[#241212] hover:bg-[#E4D8C7] transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#B31E1D]" />
                View PDF
              </a>
              <a
                href={PERSONAL_INFO.resumePdfUrl}
                download="Navin_Kumar_P_Resume.pdf"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-semibold bg-[#EFE7DC] text-[#241212] hover:bg-[#E4D8C7] transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 text-[#B31E1D]" />
                Download PDF
              </a>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-semibold bg-[#B31E1D] text-[#FAF6F0] hover:bg-[#8F1515] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Printer className="w-3.5 h-3.5" />
                Print Resume
              </button>
            </div>
          </div>

          {/* Editorial Resume Header */}
          <div className="pb-7 border-b-2 border-[#B31E1D] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="font-script text-3xl sm:text-4xl text-[#B31E1D] leading-none">
                Curriculum Vitae
              </p>
              <h2 className="font-condensed uppercase text-5xl sm:text-6xl text-[#B31E1D] leading-[0.9] mt-1">
                {PERSONAL_INFO.name}
              </h2>
              <p className="mt-2 font-semibold text-base sm:text-lg text-[#241212]">
                {cv.headline}
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#5C4444]">
                <MapPin className="w-3.5 h-3.5 text-[#B31E1D]" />
                <span>
                  {cv.location} · {cv.availability}
                </span>
              </p>
            </div>

            {/* Direct Resume Contact Links */}
            <div className="flex flex-col sm:items-end gap-1.5 text-xs sm:text-sm text-[#241212]">
              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="inline-flex items-center gap-2 hover:text-[#B31E1D] transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#B31E1D]" />
                <span>{PERSONAL_INFO.phone}</span>
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-2 hover:text-[#B31E1D] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#B31E1D]" />
                <span>{PERSONAL_INFO.email}</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#B31E1D] transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#B31E1D]" />
                <span>{PERSONAL_INFO.linkedinLabel}</span>
              </a>
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#B31E1D] transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-[#B31E1D]" />
                <span>github.com/navinzoro3108-code</span>
              </a>
            </div>
          </div>

          {/* 2-Column Editorial Resume Body */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Left Column: Summary, Education, Technical Skills, Interests, Languages, Objective */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h3 className="font-condensed uppercase text-2xl text-[#B31E1D] tracking-wide mb-2">
                  Professional Summary
                </h3>
                <p className="text-sm text-[#3A2222] leading-relaxed">
                  {cv.professionalSummary}
                </p>
              </div>

              <div className="pt-5 border-t border-[#B31E1D]/15">
                <h3 className="font-condensed uppercase text-2xl text-[#B31E1D] tracking-wide mb-2">
                  Education
                </h3>
                <p className="font-semibold text-sm text-[#241212]">{cv.educationTitle}</p>
                <p className="mt-0.5 text-sm text-[#4A2E2E]">{cv.educationInstitution}</p>
              </div>

              <div className="pt-5 border-t border-[#B31E1D]/15">
                <h3 className="font-condensed uppercase text-2xl text-[#B31E1D] tracking-wide mb-2.5">
                  Technical Skills
                </h3>
                <ul className="space-y-2 text-sm text-[#3A2222]">
                  <li className="flex items-start gap-2">
                    <span className="text-[#B31E1D] font-bold">•</span>
                    <span>
                      <strong className="text-[#241212]">Frontend:</strong> {cv.resumeSkills.frontend}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#B31E1D] font-bold">•</span>
                    <span>
                      <strong className="text-[#241212]">Programming:</strong>{' '}
                      {cv.resumeSkills.programming}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#B31E1D] font-bold">•</span>
                    <span>
                      <strong className="text-[#241212]">Tools:</strong> {cv.resumeSkills.tools}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="pt-5 border-t border-[#B31E1D]/15">
                <h3 className="font-condensed uppercase text-2xl text-[#B31E1D] tracking-wide mb-2">
                  Areas of Interest
                </h3>
                <p className="text-sm text-[#3A2222] leading-relaxed">
                  {cv.areasOfInterest.join(' · ')}
                </p>
              </div>

              <div className="pt-5 border-t border-[#B31E1D]/15">
                <h3 className="font-condensed uppercase text-2xl text-[#B31E1D] tracking-wide mb-2">
                  Languages
                </h3>
                <p className="text-sm text-[#3A2222]">{cv.languages.join(' · ')}</p>
              </div>

              <div className="pt-5 border-t border-[#B31E1D]/15">
                <h3 className="font-condensed uppercase text-2xl text-[#B31E1D] tracking-wide mb-2">
                  Career Objective
                </h3>
                <p className="text-sm text-[#3A2222] leading-relaxed">{cv.careerObjective}</p>
              </div>
            </div>

            {/* Right Column: Featured Academic Project + Additional Portfolio Projects + Creative Identity */}
            <div className="lg:col-span-7 space-y-7 lg:border-l lg:border-[#B31E1D]/15 lg:pl-10">
              {/* Featured Academic Project Box in Crimson */}
              <div className="rounded-xl bg-[#B31E1D] text-[#FAF6F0] p-6 sm:p-7">
                <p className="font-mono text-xs text-[#FAF6F0]/80">ACADEMIC PROJECT</p>
                <h3 className="mt-1 font-condensed uppercase text-3xl text-[#FAF6F0]">
                  {cv.academicProject.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#FAF6F0]/85">
                  Technologies: {cv.academicProject.technologies}
                </p>
                <p className="mt-3 text-sm text-[#FAF6F0]/95 leading-relaxed">
                  {cv.academicProject.description}
                </p>
                <ul className="mt-4 space-y-1.5 text-sm text-[#FAF6F0]/90">
                  {cv.academicProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Additional Portfolio & Learning Projects */}
              <div>
                <h3 className="font-condensed uppercase text-2xl text-[#B31E1D] tracking-wide mb-3">
                  Additional Portfolio &amp; Practice Work
                </h3>
                <div className="space-y-4">
                  {PROJECTS.filter((p) => p.id !== 'smartprep-ssc-cgl').map((project) => (
                    <div
                      key={project.id}
                      className="pb-4 border-b border-[#B31E1D]/12 last:border-b-0 last:pb-0"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-bold text-base text-[#241212]">{project.title}</h4>
                        <span className="font-mono text-xs text-[#B31E1D]">{project.status}</span>
                      </div>
                      <p className="mt-1 text-xs sm:text-sm text-[#4A2E2E] leading-relaxed">
                        {project.description}
                      </p>
                      <p className="mt-1.5 font-mono text-[11px] text-[#7A5454]">
                        Technologies: {project.stack.join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Creative Identity Note */}
              <div className="rounded-xl bg-[#EFE7DC] border border-[#B31E1D]/15 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-condensed uppercase text-xl text-[#B31E1D]">
                    Creative Side — {PERSONAL_INFO.creatorIdentity}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#4A2E2E]">
                    Video editing, motion graphics, and anime edits on YouTube.
                  </p>
                </div>
                <a
                  href={PERSONAL_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-semibold bg-[#B31E1D] text-[#FAF6F0] hover:bg-[#8F1515] transition-colors whitespace-nowrap shrink-0"
                >
                  <Youtube className="w-3.5 h-3.5" />
                  Channel
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
