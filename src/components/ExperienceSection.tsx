import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Sparkles, MapPin, Award, Zap } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../data/siteData';
import { MobileAutoSlider } from './MobileAutoSlider';

const CORE_SKILLS = [
  'React.js',
  'Next.js SSR',
  'TypeScript',
  'Tailwind CSS',
  'React Native (iOS/Android)',
  'Angular',
  'E-Commerce & Gateways',
  'Figma & UI/UX Systems',
  'GSAP & Framer Motion',
  '.NET / Enterprise UI',
  'AWS & REST APIs',
  'Core Web Vitals (98+)',
  'WCAG AA Accessibility',
  'HTML Emails',
  'Antigravity / Cursor / Claude / Gemini',
];

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience"
      className="relative border-t border-slate-200 bg-slate-100/60 py-10 dark:border-zinc-800 dark:bg-[#0b0b0e]/70 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Story & Positioning */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-[#34d399]">
              <Award className="h-3.5 w-3.5" />
              <span>About Me &amp; Career Pedigree</span>
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
              9+ Years of Enterprise Craft, Supercharged by AI Velocity
            </h2>

            <p className="mt-5 text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
              I&apos;m <strong className="font-semibold text-zinc-950 dark:text-white">Juned Shaikh</strong>, a Senior
              Frontend UI/UX Developer with <strong className="text-zinc-950 dark:text-white">9+ years</strong> of
              hands-on production experience across <strong className="text-zinc-950 dark:text-white">India</strong>{' '}
              and the <strong className="text-zinc-950 dark:text-white">Gulf/UAE market (Abu Dhabi)</strong>.
            </p>

            <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              From mission-critical UAE government portals and global Infosys enterprise stacks to
              high-growth EdTech &amp; D2C storefronts, I combine deep frontend engineering craft
              (React, Next.js SSR, TypeScript, Tailwind CSS, GSAP, Framer Motion, WCAG standards)
              with modern <strong className="text-zinc-800 dark:text-zinc-200">AI-accelerated development workflows</strong>{' '}
              (Antigravity, Cursor, Claude, Gemini) to deliver agency-grade software in half the
              traditional timeline.
            </p>

            {/* Engineering Stack Pills */}
            <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-[#27272a] dark:bg-[#111114]">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                <Zap className="h-3.5 w-3.5 text-sky-600 dark:text-[#38bdf8]" />
                <span>Core Architecture &amp; AI Workflow Stack</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {CORE_SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-zinc-700 dark:border-[#27272a] dark:bg-zinc-950 dark:text-zinc-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3 rounded-xl border border-sky-500/25 bg-sky-500/10 px-4 py-3 text-xs text-zinc-700 dark:border-[#38bdf8]/25 dark:bg-[#38bdf8]/5 dark:text-zinc-300">
              <Sparkles className="h-4 w-4 shrink-0 text-sky-600 dark:text-[#38bdf8]" />
              <span>
                You work 1-on-1 directly with the senior architect, with no junior handoffs or agency
                account-manager bottlenecks.
              </span>
            </div>
          </motion.div>

          {/* Right Column: Mobile Slider + iPad/Desktop Career Timeline */}
          <div className="lg:col-span-7">
            {(() => {
              const renderExperienceCard = (item: (typeof EXPERIENCE_ITEMS)[number]) => (
                <div className="glass-card h-full rounded-2xl p-5 transition-colors hover:border-slate-300 dark:hover:border-zinc-600 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-zinc-900 dark:text-white sm:text-lg">
                          {item.company}
                        </h3>
                        {item.current && (
                          <span className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:border-[#34d399]/30 dark:text-[#34d399]">
                            Current
                          </span>
                        )}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-sky-600 dark:text-[#38bdf8]">
                        <span className="inline-flex items-center gap-1">
                          <Briefcase className="h-3 w-3" />
                          {item.role}
                        </span>
                        <span className="inline-flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
                          <MapPin className="h-3 w-3" />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    <span className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-700 dark:border-[#27272a] dark:bg-zinc-950 dark:text-zinc-300">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.highlights}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-slate-100/80 px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:border-[#27272a] dark:bg-zinc-900/70 dark:text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              );

              return (
                <>
                  <MobileAutoSlider label="Career experience slider">
                    {EXPERIENCE_ITEMS.map((item) => renderExperienceCard(item))}
                  </MobileAutoSlider>

                  <div className="relative hidden space-y-5 before:absolute before:top-6 before:bottom-6 before:left-[12px] before:w-[2px] before:-translate-x-1/2 before:bg-gradient-to-b before:from-sky-500 before:via-slate-300 before:to-transparent dark:before:from-[#38bdf8] dark:before:via-zinc-700 md:block">
                    {EXPERIENCE_ITEMS.map((item, idx) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: 16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.4, delay: idx * 0.07 }}
                        className="relative pl-8"
                      >
                        <span
                          className={`absolute top-6 left-[12px] z-10 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-[#f8fafc] dark:border-[#09090b] ${
                            item.current
                              ? 'bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.7)] dark:bg-[#34d399] dark:shadow-[0_0_12px_rgba(52,211,153,0.8)]'
                              : 'bg-sky-500 dark:bg-[#38bdf8]'
                          }`}
                        />
                        {renderExperienceCard(item)}
                      </motion.div>
                    ))}
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      </div>
    </section>
  );
};
