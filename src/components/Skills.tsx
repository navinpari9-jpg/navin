import { useState } from 'react';
import { motion } from 'motion/react';
import { DEFAULT_SKILLS, SKILL_CATEGORIES } from '../data/portfolioData';
import type { SkillCategory, SkillStage } from '../types/portfolio';

const STAGE_LEVEL_INDEX: Record<SkillStage, number> = {
  Exploring: 1,
  Learning: 2,
  'Building With': 3,
  Comfortable: 4,
};

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<'All' | SkillCategory>('All');

  const filteredSkills =
    activeCategory === 'All'
      ? DEFAULT_SKILLS
      : DEFAULT_SKILLS.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="py-5 sm:py-7 px-4 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[1320px] mx-auto rounded-2xl bg-cream-paper text-[#241212] shadow-2xl overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Editorial Column (Slide 03 style) */}
          <div className="lg:col-span-5 px-6 sm:px-10 lg:px-14 py-10 sm:py-14 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#B31E1D]/15">
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-[#B31E1D] mb-6">
                <span>TECHNICAL SKILLS</span>
                <span>03</span>
              </div>

              <p className="font-script text-3xl sm:text-4xl text-[#B31E1D] leading-none">
                My Development
              </p>
              <h2 className="font-condensed uppercase text-5xl sm:text-6xl text-[#B31E1D] leading-[0.9] mt-1">
                Toolkit
              </h2>

              <p className="mt-5 text-sm sm:text-[15px] text-[#4A2E2E] leading-relaxed">
                Technologies I am learning and building with across frontend, backend, databases,
                developer tools, and AI integration. Each indicator reflects my current beginner to
                intermediate familiarity.
              </p>

              {/* Category Summary List */}
              <ul className="mt-6 space-y-2 text-sm text-[#241212]">
                {SKILL_CATEGORIES.map((category) => {
                  const items = DEFAULT_SKILLS.filter((s) => s.category === category)
                    .map((s) => s.name)
                    .join(' · ');
                  return (
                    <li key={category} className="flex items-start gap-2.5">
                      <span className="text-[#B31E1D] font-bold leading-5">•</span>
                      <span>
                        <strong className="font-semibold text-[#B31E1D]">{category}:</strong>{' '}
                        <span className="text-[#4A2E2E]">{items}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-[#B31E1D]/15 text-xs font-mono text-[#7A5454]">
              STAGES: EXPLORING → LEARNING → BUILDING WITH → COMFORTABLE
            </div>
          </div>

          {/* Right Interactive Category Filter Panel */}
          <div className="lg:col-span-7 bg-[#F3ECE2] px-6 sm:px-10 py-10 sm:py-14 flex flex-col justify-between">
            <div>
              <div
                role="tablist"
                aria-label="Filter skills by category"
                className="flex items-center gap-1.5 overflow-x-auto pb-3"
              >
                {(['All', ...SKILL_CATEGORIES] as const).map((category) => {
                  const isActive = activeCategory === category;
                  const count =
                    category === 'All'
                      ? DEFAULT_SKILLS.length
                      : DEFAULT_SKILLS.filter((s) => s.category === category).length;
                  return (
                    <button
                      key={category}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#B31E1D] text-[#FAF6F0]'
                          : 'bg-[#FAF6F0] text-[#4A2E2E] border border-[#B31E1D]/20 hover:border-[#B31E1D]'
                      }`}
                    >
                      {category}{' '}
                      <span className="font-mono text-[11px] opacity-75 tabular-nums">{count}</span>
                    </button>
                  );
                })}
              </div>

              {/* Skills Grid */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredSkills.map((skill) => {
                  const activeBars = STAGE_LEVEL_INDEX[skill.stage];
                  return (
                    <motion.div
                      key={skill.id}
                      layout="position"
                      className="rounded-xl bg-[#FAF6F0] border border-[#B31E1D]/20 p-4 sm:p-5 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="font-mono text-[10px] uppercase tracking-wider text-[#7A5454]">
                              {skill.category}
                            </p>
                            <h3 className="font-condensed uppercase text-xl text-[#241212] tracking-wide mt-0.5">
                              {skill.name}
                            </h3>
                          </div>
                          <span className="font-mono text-[11px] font-medium text-[#B31E1D] whitespace-nowrap shrink-0">
                            {skill.stage}
                          </span>
                        </div>

                        <div
                          className="mt-3 grid grid-cols-4 gap-1.5"
                          aria-label={`${skill.name} familiarity: ${skill.stage}`}
                        >
                          {[1, 2, 3, 4].map((step) => (
                            <span
                              key={step}
                              className={`h-1.5 rounded-full transition-colors duration-150 ${
                                step <= activeBars ? 'bg-[#B31E1D]' : 'bg-[#B31E1D]/15'
                              }`}
                            />
                          ))}
                        </div>

                        <p className="mt-3 text-xs sm:text-[13px] text-[#5C4444] leading-relaxed">
                          {skill.note}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
