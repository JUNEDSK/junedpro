import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { MobileAutoSlider } from './MobileAutoSlider';

interface WhyChooseMeSectionProps {
  onOpenConceptModal: () => void;
}

interface PillarItem {
  id: string;
  number: string;
  eyebrow: string;
  headlineHighlight: string;
  title: string;
  description: string;
  bullets: string[];
  accent: 'sky' | 'emerald' | 'violet' | 'cyan' | 'amber';
  colSpan: string;
  hasCta?: boolean;
  iconSvg: React.ReactNode;
}

const PILLARS: PillarItem[] = [
  {
    id: 'direct-dev',
    number: '01',
    eyebrow: 'Zero Middlemen',
    headlineHighlight: '100% Direct',
    title: 'Talk Straight to the Developer Building Your Product',
    description:
      'Skip account managers and confusing handoffs. Discuss requirements, architecture, and revisions directly with the senior engineer writing your code.',
    bullets: ['No requirement loss in translation', 'Fast WhatsApp & call feedback loops'],
    accent: 'sky',
    colSpan: 'lg:col-span-6',
    iconSvg: (
      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" aria-hidden="true">
        <rect x="6" y="10" width="26" height="20" rx="6" className="fill-sky-500/20 stroke-sky-400" strokeWidth="2.2" />
        <path d="M13 30L10 37L19 30" className="fill-sky-500/20 stroke-sky-400" strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="15" cy="20" r="2" className="fill-sky-400" />
        <circle cx="21" cy="20" r="2" className="fill-emerald-400" />
        <path d="M26 18H36C39.3 18 42 20.7 42 24V31C42 34.3 39.3 37 36 37H35L38 42L29 37H26C22.7 37 20 34.3 20 31" className="stroke-emerald-400" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'ai-velocity',
    number: '02',
    eyebrow: 'AI-Accelerated Build',
    headlineHighlight: '2x Faster Delivery',
    title: 'Latest AI Tools for Full-Fledged Websites & Mobile Apps',
    description:
      'Leveraging cutting-edge AI engineering workflows to slash build time and turnaround costs while delivering complete, production-ready websites and mobile apps.',
    bullets: ['Rapid wireframes to live deployment', 'Full-stack web, SaaS & iOS/Android craft'],
    accent: 'emerald',
    colSpan: 'lg:col-span-6',
    iconSvg: (
      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" aria-hidden="true">
        <path d="M24 6L28.2 17.8L40 22L28.2 26.2L24 38L19.8 26.2L8 22L19.8 17.8L24 6Z" className="fill-emerald-500/20 stroke-emerald-400" strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="38" cy="11" r="3" className="fill-sky-400/30 stroke-sky-400" strokeWidth="2" />
        <circle cx="11" cy="36" r="2.5" className="fill-violet-400/30 stroke-violet-400" strokeWidth="2" />
        <path d="M21 22H27M24 19V25" className="stroke-emerald-300" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'no-platform-fees',
    number: '03',
    eyebrow: 'Zero Markups',
    headlineHighlight: 'Save 20% - 40%',
    title: 'No Agency or Fiverr / Upwork Fees',
    description:
      'Stop losing 20% to 40% of your project budget to agency overhead or marketplace commissions. Every dollar goes straight into your product.',
    bullets: ['Direct invoice & full code ownership'],
    accent: 'violet',
    colSpan: 'lg:col-span-4',
    iconSvg: (
      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" aria-hidden="true">
        <rect x="7" y="13" width="34" height="24" rx="5" className="fill-violet-500/20 stroke-violet-400" strokeWidth="2.2" />
        <path d="M7 20H41" className="stroke-violet-400" strokeWidth="2.2" />
        <rect x="27" y="25" width="14" height="7" rx="3" className="fill-sky-400/25 stroke-sky-400" strokeWidth="2" />
        <circle cx="32" cy="28.5" r="1.5" className="fill-sky-300" />
        <path d="M13 13L18 7H32L35 13" className="stroke-violet-400/80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'india-rates',
    number: '04',
    eyebrow: 'India-Direct Pricing',
    headlineHighlight: 'Low Hourly & AMC',
    title: 'Cost-Effective Hourly & Monthly Retainers',
    description:
      'Operating from India keeps hourly rates, sprint costs, and monthly AMC support noticeably lower while maintaining global enterprise standards.',
    bullets: ['Flexible hourly, fixed & AMC plans'],
    accent: 'cyan',
    colSpan: 'lg:col-span-4',
    iconSvg: (
      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="16" className="fill-sky-500/15 stroke-sky-400" strokeWidth="2.2" />
        <ellipse cx="24" cy="24" rx="7" ry="16" className="stroke-sky-400/80" strokeWidth="2" />
        <path d="M8.5 19H39.5M8.5 29H39.5" className="stroke-emerald-400/80" strokeWidth="2" strokeLinecap="round" />
        <circle cx="34" cy="14" r="4" className="fill-emerald-400/30 stroke-emerald-400" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: 'free-demo',
    number: '05',
    eyebrow: 'Zero Risk Guarantee',
    headlineHighlight: 'Free Demo First',
    title: 'Free Demo Page Before You Pay Anything',
    description:
      'Receive a free homepage demo or UI concept to confirm quality first. Pay only if you love it. Walk away with zero cost if not.',
    bullets: ['No upfront lock-in or pressure'],
    accent: 'amber',
    colSpan: 'lg:col-span-4',
    hasCta: true,
    iconSvg: (
      <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none" aria-hidden="true">
        <path d="M24 6L38 11.5V23.5C38 32.5 31.8 39.8 24 42C16.2 39.8 10 32.5 10 23.5V11.5L24 6Z" className="fill-emerald-500/15 stroke-emerald-400" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M18 24L22.2 28.2L31 19" className="stroke-amber-400" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const ACCENT_STYLE: Record<
  PillarItem['accent'],
  {
    glow: string;
    iconBox: string;
    badge: string;
    highlight: string;
    borderHover: string;
  }
> = {
  sky: {
    glow: 'from-sky-500/20 via-sky-500/5 to-transparent',
    iconBox:
      'border-sky-400/40 bg-gradient-to-br from-sky-500/20 to-indigo-500/10 shadow-lg shadow-sky-500/15',
    badge:
      'border-sky-500/35 bg-sky-500/10 text-sky-700 dark:border-[#38bdf8]/40 dark:text-[#38bdf8]',
    highlight: 'text-sky-600 dark:text-[#38bdf8]',
    borderHover: 'hover:border-sky-400/70 dark:hover:border-[#38bdf8]/60',
  },
  emerald: {
    glow: 'from-emerald-500/20 via-emerald-500/5 to-transparent',
    iconBox:
      'border-emerald-400/40 bg-gradient-to-br from-emerald-500/20 to-cyan-500/10 shadow-lg shadow-emerald-500/15',
    badge:
      'border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:border-[#34d399]/40 dark:text-[#34d399]',
    highlight: 'text-emerald-600 dark:text-[#34d399]',
    borderHover: 'hover:border-emerald-400/70 dark:hover:border-[#34d399]/60',
  },
  violet: {
    glow: 'from-violet-500/20 via-violet-500/5 to-transparent',
    iconBox:
      'border-violet-400/40 bg-gradient-to-br from-violet-500/20 to-sky-500/10 shadow-lg shadow-violet-500/15',
    badge:
      'border-violet-500/35 bg-violet-500/10 text-violet-700 dark:border-violet-400/40 dark:text-violet-300',
    highlight: 'text-violet-600 dark:text-violet-300',
    borderHover: 'hover:border-violet-400/70 dark:hover:border-violet-400/60',
  },
  cyan: {
    glow: 'from-cyan-500/20 via-sky-500/5 to-transparent',
    iconBox:
      'border-cyan-400/40 bg-gradient-to-br from-cyan-500/20 to-emerald-500/10 shadow-lg shadow-cyan-500/15',
    badge:
      'border-cyan-500/35 bg-cyan-500/10 text-cyan-700 dark:border-cyan-400/40 dark:text-cyan-300',
    highlight: 'text-cyan-600 dark:text-cyan-300',
    borderHover: 'hover:border-cyan-400/70 dark:hover:border-cyan-400/60',
  },
  amber: {
    glow: 'from-emerald-500/20 via-amber-500/5 to-transparent',
    iconBox:
      'border-emerald-400/40 bg-gradient-to-br from-emerald-500/20 to-amber-500/10 shadow-lg shadow-emerald-500/15',
    badge:
      'border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:border-[#34d399]/40 dark:text-[#34d399]',
    highlight: 'text-emerald-600 dark:text-[#34d399]',
    borderHover: 'hover:border-emerald-400/70 dark:hover:border-[#34d399]/60',
  },
};

export const WhyChooseMeSection: React.FC<WhyChooseMeSectionProps> = ({
  onOpenConceptModal,
}) => {
  const renderPillarCard = (pillar: PillarItem, idx: number, isDesktopGrid: boolean) => {
    const style = ACCENT_STYLE[pillar.accent];
    const isHeroRow = pillar.colSpan === 'lg:col-span-6';
    const ipadSpan = pillar.id === 'free-demo' ? 'md:col-span-2 lg:col-span-4' : '';

    return (
      <motion.div
        key={pillar.id}
        initial={isDesktopGrid ? { opacity: 0, y: 20 } : false}
        whileInView={isDesktopGrid ? { opacity: 1, y: 0 } : undefined}
        viewport={isDesktopGrid ? { once: true, amount: 0.15 } : undefined}
        transition={isDesktopGrid ? { duration: 0.45, delay: idx * 0.06 } : undefined}
        className={`${isDesktopGrid ? `${pillar.colSpan} ${ipadSpan}` : 'h-full'} group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/95 bg-white/95 p-5 shadow-lg shadow-slate-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-700/75 dark:bg-gradient-to-b dark:from-[#151c2c] dark:to-[#101521] dark:shadow-[0_22px_50px_-16px_rgba(0,0,0,0.8)] ${style.borderHover} sm:rounded-3xl sm:p-7`}
      >
        <div
          className={`pointer-events-none absolute -top-12 -left-12 h-48 w-48 rounded-full bg-gradient-to-br ${style.glow} blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
        />

        <span className="pointer-events-none absolute top-4 right-5 font-mono text-4xl font-black tracking-tighter text-slate-200/60 select-none dark:text-slate-800/70 sm:top-5 sm:right-6 sm:text-5xl">
          {pillar.number}
        </span>

        <div className="relative">
          <div className="flex items-center gap-3.5 sm:gap-4">
            <div
              className={`flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border backdrop-blur-md transition-transform duration-300 group-hover:scale-105 sm:h-16 sm:w-16 ${style.iconBox}`}
            >
              {pillar.iconSvg}
            </div>
            <div>
              <span
                className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wide uppercase sm:px-3 sm:text-[11px] ${style.badge}`}
              >
                {pillar.eyebrow}
              </span>
              <div
                className={`mt-1 text-base font-extrabold tracking-tight sm:mt-1.5 sm:text-xl ${style.highlight}`}
              >
                {pillar.headlineHighlight}
              </div>
            </div>
          </div>

          <h3
            className={`mt-4 font-extrabold tracking-tight text-zinc-900 dark:text-white sm:mt-6 ${
              isHeroRow ? 'text-lg sm:text-[26px]' : 'text-lg sm:text-2xl'
            }`}
          >
            {pillar.title}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-slate-300 sm:mt-3 sm:text-base">
            {pillar.description}
          </p>

          <ul className="mt-3.5 space-y-1.5 sm:mt-4 sm:space-y-2">
            {pillar.bullets.map((bullet) => (
              <li
                key={bullet}
                className="flex items-center gap-2 text-xs font-medium text-zinc-700 dark:text-slate-200 sm:text-sm"
              >
                <CheckCircle2 className={`h-4 w-4 shrink-0 ${style.highlight}`} />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        {pillar.hasCta && (
          <div className="relative mt-5 border-t border-slate-200/80 pt-3.5 dark:border-slate-700/70 sm:mt-6 sm:pt-4">
            <button
              type="button"
              onClick={onOpenConceptModal}
              className="inline-flex w-full cursor-pointer items-center justify-between rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-2.5 text-xs font-bold text-emerald-700 transition-all hover:bg-emerald-500/20 dark:border-[#34d399]/40 dark:text-[#34d399] dark:hover:bg-[#34d399]/20 sm:py-3 sm:text-sm"
            >
              <span>Claim Your Free Demo Concept</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        )}
      </motion.div>
    );
  };

  return (
    <section
      id="why-choose-me"
      className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-slate-50 via-white to-slate-50/80 py-10 dark:border-[#27272a]/70 dark:from-[#0b101b] dark:via-[#0a0d14] dark:to-[#09090b] sm:py-16 lg:py-20"
    >
      {/* Ambient Radial Spotlights */}
      <div
        className="pointer-events-none absolute -top-24 left-1/4 h-[380px] w-[620px] -translate-x-1/2 rounded-full opacity-20 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(56,189,248,0.5) 0%, rgba(52,211,153,0.3) 50%, transparent 80%)',
        }}
      />
      <div
        className="pointer-events-none absolute right-0 bottom-0 h-[360px] w-[520px] rounded-full opacity-15 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(139,92,246,0.45) 0%, rgba(56,189,248,0.25) 55%, transparent 80%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Bold Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end"
        >
          <div className="max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1 font-mono text-[11px] font-bold tracking-wider text-emerald-700 uppercase dark:border-[#34d399]/35 dark:text-[#34d399] sm:mb-4 sm:px-4 sm:py-1.5 sm:text-xs">
              <ShieldCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span>Why Founders &amp; Agencies Choose Me</span>
            </div>
            <h2 className="text-2xl leading-[1.15] font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-4xl lg:text-5xl">
              Direct Engineering,{' '}
              <span className="bg-gradient-to-r from-sky-600 via-cyan-500 to-emerald-500 bg-clip-text text-transparent dark:from-[#38bdf8] dark:via-cyan-300 dark:to-[#34d399]">
                AI-Speed Delivery
              </span>{' '}
              &amp; Zero Agency Fees
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-slate-300 sm:mt-4 sm:text-lg">
              Build faster without middlemen, platform commissions, or upfront financial risk. Get
              full-fledged websites and mobile apps shipped at India-direct rates.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenConceptModal}
            className="cta-sheen inline-flex shrink-0 cursor-pointer items-center gap-2.5 self-start rounded-xl bg-gradient-to-r from-[#38bdf8] via-cyan-300 to-[#34d399] px-5 py-3 text-xs font-extrabold text-zinc-950 shadow-lg shadow-sky-500/25 transition-all hover:-translate-y-0.5 hover:shadow-xl sm:px-6 sm:py-3.5 sm:text-sm lg:self-auto"
          >
            <Sparkles className="h-4 w-4" />
            <span>Request Free Demo Page</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>

        {/* Mobile (< 768px): Compact Auto-Rotating Slider */}
        <div className="mt-6">
          <MobileAutoSlider label="Why Choose Me pillars">
            {PILLARS.map((pillar, idx) => renderPillarCard(pillar, idx, false))}
          </MobileAutoSlider>
        </div>

        {/* iPad & Desktop (>= 768px): Responsive Bento Grid */}
        <div className="mt-10 hidden grid-cols-1 gap-5 md:grid md:grid-cols-2 lg:mt-12 lg:grid-cols-12 lg:gap-6">
          {PILLARS.map((pillar, idx) => renderPillarCard(pillar, idx, true))}
        </div>
      </div>
    </section>
  );
};
