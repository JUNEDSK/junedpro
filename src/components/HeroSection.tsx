import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  Layers,
  ShieldCheck,
  Search,
  Code2,
  Zap,
  CheckCircle2,
} from 'lucide-react';
import { HERO_CONTENT, HERO_SLIDES } from '../data/siteData';

interface HeroSectionProps {
  onOpenConceptModal: () => void;
}

const SLIDE_INTERVAL_MS = 4000;

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenConceptModal }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const activeSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 pt-10 pb-10 dark:border-[#27272a]/70 sm:pt-14 sm:pb-12 lg:pt-16 lg:pb-14"
    >
      {/* Subtle studio dot-grid & layered radial glows */}
      <div className="bg-studio-grid pointer-events-none absolute inset-0 opacity-70 dark:opacity-60" />
      <div
        className="pointer-events-none absolute -top-32 left-1/4 h-[520px] w-[780px] -translate-x-1/2 rounded-full opacity-15 blur-[130px] dark:opacity-20"
        style={{
          background:
            'radial-gradient(circle at 40% 40%, #38bdf8 0%, rgba(52, 211, 153, 0.45) 45%, transparent 75%)',
        }}
      />
      <div
        className="pointer-events-none absolute top-10 right-0 h-[500px] w-[620px] rounded-full opacity-15 blur-[130px] dark:opacity-20"
        style={{
          background:
            'radial-gradient(circle at 60% 45%, #8b5cf6 0%, rgba(56, 189, 248, 0.45) 48%, transparent 75%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 2-Column Split Hero */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8 xl:gap-12">
          {/* LEFT COLUMN: Crossfading Copy + CTAs + Tech Stack */}
          <div
            className="touch-pan-y lg:col-span-6"
            onTouchStart={(e) => {
              setIsPaused(true);
              const t = e.touches[0];
              if (t) touchStart.current = { x: t.clientX, y: t.clientY };
            }}
            onTouchEnd={(e) => {
              const start = touchStart.current;
              touchStart.current = null;
              if (start && e.changedTouches[0]) {
                const dx = e.changedTouches[0].clientX - start.x;
                const dy = e.changedTouches[0].clientY - start.y;
                if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
                  setActiveIndex((prev) =>
                    dx < 0
                      ? (prev + 1) % HERO_SLIDES.length
                      : (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                  );
                }
              }
              setIsPaused(false);
            }}
            onTouchCancel={() => setIsPaused(false)}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') setIsPaused(true);
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') setIsPaused(false);
            }}
          >
            {/* Rotating Eyebrow Pill */}
            <div className="mb-5 min-h-[34px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`eyebrow-${activeSlide.id}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3 }}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-3.5 py-1.5 text-[11px] font-medium text-zinc-700 shadow-xs backdrop-blur-md dark:border-[#27272a] dark:bg-[#111114]/90 dark:text-zinc-300 sm:text-xs"
                >
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-[#34d399]" />
                  <span>{activeSlide.eyebrow}</span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Crossfading Headline & Subheadline (in-place fade, not a horizontal slider) */}
            <div className="min-h-[190px] sm:min-h-[200px] lg:min-h-[210px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.38, ease: 'easeOut' }}
                >
                  {activeSlide.kicker && (
                    <div className="mb-1.5 text-lg font-semibold tracking-[0.06em] text-zinc-600 uppercase dark:text-zinc-200 sm:text-2xl">
                      {activeSlide.kicker}
                    </div>
                  )}

                  <h1
                    className={`font-extrabold tracking-tight text-zinc-900 dark:text-white ${
                      activeSlide.kicker
                        ? 'text-4xl leading-[1.05] sm:text-5xl xl:text-[3.35rem]'
                        : 'text-xl leading-[1.24] sm:text-2xl lg:text-[1.45rem] xl:text-[1.68rem]'
                    }`}
                  >
                    <span className={!activeSlide.kicker ? 'lg:whitespace-nowrap' : undefined}>
                      {activeSlide.headlineBefore}
                    </span>
                    {!activeSlide.kicker ? <br className="hidden lg:inline" /> : null}
                    {activeSlide.kicker ? '' : ' '}
                    <span className="bg-gradient-to-r from-sky-600 via-cyan-600 to-emerald-600 bg-clip-text text-transparent dark:from-[#38bdf8] dark:via-cyan-200 dark:to-[#34d399]">
                      {activeSlide.headlineAccent}
                    </span>
                  </h1>

                  <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-[17px]">
                    {activeSlide.subheadline}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Subtle 3-Message Indicator Switcher */}
            <div
              className="mt-4 flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Hero value propositions"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`group relative inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-lg border px-3 py-1.5 text-[11px] font-medium transition-all ${
                      isActive
                        ? 'border-sky-400/60 bg-white text-zinc-900 shadow-sm shadow-sky-500/10 dark:border-[#38bdf8]/40 dark:bg-[#111114] dark:text-white'
                        : 'border-slate-200 bg-white/70 text-zinc-500 hover:border-slate-300 hover:text-zinc-800 dark:border-[#27272a]/80 dark:bg-[#0d0d10]/70 dark:text-zinc-500 dark:hover:border-zinc-700 dark:hover:text-zinc-300'
                    }`}
                  >
                    <span
                      className={`font-mono text-[10px] ${
                        isActive ? 'text-sky-600 dark:text-[#38bdf8]' : 'text-zinc-400 dark:text-zinc-600'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span>{slide.indicatorLabel}</span>
                    {isActive && (
                      <motion.span
                        key={`bar-${activeSlide.id}-${isPaused ? 'paused' : 'play'}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: isPaused ? 0 : 1 }}
                        transition={{
                          duration: isPaused ? 0.2 : SLIDE_INTERVAL_MS / 1000,
                          ease: 'linear',
                        }}
                        style={{ transformOrigin: 'left' }}
                        className="absolute right-0 bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#38bdf8] to-[#34d399]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-col items-stretch gap-3.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onOpenConceptModal}
                className="cta-sheen group inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#38bdf8] via-cyan-300 to-[#34d399] px-6 py-3.5 text-sm font-bold text-zinc-950 shadow-lg shadow-sky-500/25 ring-1 ring-inset ring-white/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-400/35 active:translate-y-0"
              >
                <Sparkles className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <a
                href="#work"
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl border border-slate-200/90 bg-white/90 px-6 py-3.5 text-sm font-semibold text-zinc-800 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/60 hover:bg-gradient-to-r hover:from-sky-500/10 hover:to-emerald-500/10 hover:text-zinc-950 hover:shadow-md dark:border-zinc-700/80 dark:bg-zinc-900/80 dark:text-zinc-100 dark:hover:border-[#38bdf8]/60 dark:hover:text-white"
              >
                <Layers className="h-4 w-4 text-sky-600 transition-transform duration-300 group-hover:scale-110 dark:text-[#38bdf8]" />
                <span>{HERO_CONTENT.secondaryCta}</span>
                <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-600 dark:group-hover:text-[#38bdf8]" />
              </a>
            </div>

            {/* Tech Stack Icons Bar (inspired by reference banner) */}
            <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-slate-200/90 pt-6 dark:border-[#27272a]/70">
              {/* React */}
              <div className="flex items-center gap-2 text-zinc-600 transition-colors hover:text-sky-600 dark:text-zinc-400 dark:hover:text-[#38bdf8]">
                <svg
                  className="h-6 w-6 text-sky-500 dark:text-[#38bdf8]"
                  viewBox="-11.5 -10.23174 23 20.46348"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="0" cy="0" r="2.05" fill="currentColor" />
                  <g stroke="currentColor" strokeWidth="1" fill="none">
                    <ellipse rx="11" ry="4.2" />
                    <ellipse rx="11" ry="4.2" transform="rotate(60)" />
                    <ellipse rx="11" ry="4.2" transform="rotate(120)" />
                  </g>
                </svg>
                <span className="font-mono text-xs font-semibold tracking-wide">React</span>
              </div>

              {/* Next.js */}
              <div className="flex items-center gap-2 text-zinc-800 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.6" />
                  <path
                    d="M8.5 16V8L16.8 18.2"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M15.5 8V13"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="font-sans text-xs font-bold tracking-wider uppercase">
                  NEXT<span className="text-[10px] font-medium text-zinc-500 dark:text-zinc-400">.js</span>
                </span>
              </div>

              {/* TypeScript / Vite */}
              <div className="flex items-center gap-2 text-zinc-600 transition-colors hover:text-emerald-600 dark:text-zinc-400 dark:hover:text-[#34d399]">
                <div className="flex h-5 w-5 items-center justify-center rounded border border-emerald-500/40 bg-emerald-500/10 font-mono text-[10px] font-bold text-emerald-700 dark:border-[#34d399]/40 dark:bg-[#34d399]/10 dark:text-[#34d399]">
                  TS
                </div>
                <span className="font-mono text-xs font-semibold tracking-wide">TypeScript</span>
              </div>

              {/* Tailwind */}
              <div className="flex items-center gap-2 text-zinc-600 transition-colors hover:text-violet-600 dark:text-zinc-400 dark:hover:text-violet-300">
                <svg
                  className="h-5 w-5 text-violet-500 dark:text-violet-400"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12z" />
                </svg>
                <span className="font-mono text-xs font-semibold tracking-wide">Tailwind</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Layered Code + Laptop + UI Cards + Mobile Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="relative mx-auto w-full max-w-[600px] lg:col-span-6 lg:max-w-none"
          >
            {/* Stage Container */}
            <div className="relative pt-4 pb-10 sm:pt-6 sm:pb-12">
              {/* Ambient glowing backdrop behind devices */}
              <div
                className="pointer-events-none absolute inset-4 rounded-3xl opacity-45 blur-3xl"
                style={{
                  background:
                    'radial-gradient(circle at 60% 45%, rgba(139, 92, 246, 0.35), rgba(56, 189, 248, 0.25) 50%, transparent 80%)',
                }}
              />

              {/* 1. Floating Code Panel (Top-Left behind Laptop) */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 mb-[-44px] w-[72%] rounded-xl border border-white/10 bg-[#0d0d14]/90 p-3.5 shadow-2xl shadow-black/70 backdrop-blur-xl sm:mb-[-110px] sm:w-[54%] sm:p-4"
              >
                <div className="mb-2 flex items-center justify-between border-b border-white/5 pb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                    <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                    <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="font-mono text-[10px] text-zinc-500">Hero.tsx</span>
                </div>
                <pre className="overflow-hidden font-mono text-[9.5px] leading-[1.55] text-zinc-300 sm:text-[10.5px]">
                  <code>
                    <span className="text-violet-400">import</span>{' '}
                    <span className="text-sky-300">React</span>{' '}
                    <span className="text-violet-400">from</span>{' '}
                    <span className="text-emerald-300">"react"</span>;{'\n'}
                    <span className="text-violet-400">import</span> {'{ '}
                    <span className="text-sky-300">motion</span> {'}'}{' '}
                    <span className="text-violet-400">from</span>{' '}
                    <span className="text-emerald-300">"framer-motion"</span>;{'\n\n'}
                    <span className="text-violet-400">const</span>{' '}
                    <span className="text-amber-300">Hero</span> = () =&gt; ({'\n'}
                    {'  '}&lt;<span className="text-sky-400">motion.div</span>{' '}
                    <span className="text-zinc-400">animate</span>={'{{ '}opacity: 1, y: 0{' }}'}
                    &gt;{'\n'}
                    {'    '}&lt;<span className="text-sky-400">h1</span>&gt;
                    <span className="text-white">Building the web.</span>
                    &lt;/<span className="text-sky-400">h1</span>&gt;{'\n'}
                    {'  '}&lt;/<span className="text-sky-400">motion.div</span>&gt;{'\n'}
                    );
                  </code>
                </pre>
              </motion.div>

              {/* 2. Main Laptop Mockup (Right-Center Foreground) */}
              <div className="relative z-20 ml-auto w-[92%] sm:w-[86%]">
                {/* Laptop Screen Frame */}
                <div className="rounded-t-2xl border border-white/15 bg-gradient-to-b from-[#1a1a24] to-[#0b0b10] p-2 shadow-2xl shadow-black/90 sm:p-2.5">
                  {/* Top Camera Dot */}
                  <div className="mb-1.5 flex justify-center">
                    <span className="h-1 w-1 rounded-full bg-zinc-700" />
                  </div>

                  {/* Screen Content */}
                  <div className="relative overflow-hidden rounded-lg border border-white/10 bg-gradient-to-br from-[#0e1022] via-[#0b0d17] to-[#08090e] p-3.5 sm:p-5">
                    {/* Subtle screen glow */}
                    <div
                      className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full opacity-35 blur-2xl"
                      style={{
                        background:
                          'radial-gradient(circle, rgba(168,85,247,0.65), rgba(56,189,248,0.25), transparent 70%)',
                      }}
                    />

                    {/* Mock App Navbar */}
                    <div className="relative flex items-center justify-between border-b border-white/10 pb-2.5">
                      <div className="flex items-center gap-1.5">
                        <span className="flex h-4 w-4 items-center justify-center rounded bg-gradient-to-br from-[#38bdf8] to-[#34d399] text-[8px] font-black text-zinc-950">
                          J
                        </span>
                        <span className="font-mono text-[10px] font-semibold text-white">
                          juned.pro
                        </span>
                      </div>
                      <div className="hidden items-center gap-3 text-[9px] text-zinc-400 sm:flex">
                        <span className="text-white">Home</span>
                        <span>Services</span>
                        <span>Work</span>
                        <span>Direct</span>
                      </div>
                      <span className="rounded bg-violet-500/80 px-2 py-0.5 text-[8.5px] font-semibold text-white">
                        Contact
                      </span>
                    </div>

                    {/* Mock App Body: 2-Column Split Inside Laptop */}
                    <div className="relative mt-4 grid grid-cols-12 items-center gap-3">
                      {/* Left screen text */}
                      <div className="col-span-6 space-y-2.5">
                        <h3 className="text-sm font-extrabold leading-tight tracking-tight text-white sm:text-base">
                          Design. Build.
                          <br />
                          Ship.{' '}
                          <span className="bg-gradient-to-r from-violet-400 via-[#38bdf8] to-[#34d399] bg-clip-text text-transparent">
                            Repeat.
                          </span>
                        </h3>
                        <p className="text-[9px] leading-relaxed text-zinc-400 sm:text-[10px]">
                          Scalable web apps with clean architecture, direct developer communication &amp;
                          rapid launch.
                        </p>
                        <div className="flex items-center gap-1.5 pt-0.5">
                          <span className="inline-flex items-center gap-1 rounded-md bg-gradient-to-r from-violet-500 to-[#38bdf8] px-2.5 py-1 text-[8.5px] font-semibold text-white">
                            View Work →
                          </span>
                          <span className="rounded-md border border-white/15 bg-white/5 px-2 py-1 text-[8.5px] font-medium text-zinc-300">
                            Get Started
                          </span>
                        </div>
                      </div>

                      {/* Right screen Analytics Dashboard Widget */}
                      <div className="col-span-6 rounded-xl border border-white/10 bg-[#121324]/90 p-2.5 shadow-inner">
                        <div className="mb-2 flex items-center justify-between">
                          <span className="text-[8.5px] font-semibold text-zinc-400">
                            Live Conversion
                          </span>
                          <span className="rounded-full bg-[#34d399]/15 px-1.5 py-0.5 font-mono text-[8px] text-[#34d399]">
                            +42%
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div className="rounded-lg border border-white/5 bg-black/30 p-1.5">
                            <div className="text-[8px] text-zinc-500">Visitors</div>
                            <div className="font-mono text-xs font-bold text-white">12.5K</div>
                          </div>
                          <div className="rounded-lg border border-white/5 bg-black/30 p-1.5">
                            <div className="text-[8px] text-zinc-500">Requests</div>
                            <div className="font-mono text-xs font-bold text-[#38bdf8]">34.5K</div>
                          </div>
                        </div>

                        {/* Glowing Area Wave Chart SVG */}
                        <svg
                          viewBox="0 0 180 56"
                          className="mt-2 h-11 w-full overflow-visible"
                          aria-hidden="true"
                        >
                          <defs>
                            <linearGradient id="heroWaveFill" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.55" />
                              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.0" />
                            </linearGradient>
                            <linearGradient id="heroWaveStroke" x1="0" y1="0" x2="1" y2="0">
                              <stop offset="0%" stopColor="#38bdf8" />
                              <stop offset="50%" stopColor="#a78bfa" />
                              <stop offset="100%" stopColor="#34d399" />
                            </linearGradient>
                          </defs>
                          <path
                            d="M0 46 Q 22 44, 38 30 T 76 34 T 114 14 T 148 24 T 180 8 L 180 56 L 0 56 Z"
                            fill="url(#heroWaveFill)"
                          />
                          <path
                            d="M0 46 Q 22 44, 38 30 T 76 34 T 114 14 T 148 24 T 180 8"
                            fill="none"
                            stroke="url(#heroWaveStroke)"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                          />
                          <circle cx="114" cy="14" r="3" fill="#38bdf8" />
                          <circle cx="180" cy="8" r="3" fill="#34d399" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Laptop Base Lip */}
                <div className="mx-auto h-2.5 w-[104%] -translate-x-[2%] rounded-b-xl border-x border-b border-white/10 bg-gradient-to-r from-[#18181f] via-[#272732] to-[#18181f]" />
              </div>

              {/* 3. Floating UI Component Chips + Smartphone (tightly overlapping Laptop) */}
              <div className="relative z-30 -mt-6 flex items-start justify-end gap-2.5 px-1 sm:-mt-9 sm:gap-3 sm:px-2">
                {/* Left Mini Tool Palette Card */}
                <motion.div
                  animate={{ y: [0, 3, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="mt-2 hidden rounded-xl border border-white/15 bg-[#12121b]/95 p-2.5 shadow-xl shadow-black/80 backdrop-blur-xl sm:block"
                >
                  <div className="mb-1.5 flex items-center gap-1.5 text-[9px] font-medium text-zinc-400">
                    <Code2 className="h-3 w-3 text-[#38bdf8]" />
                    <span>UI Kit</span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    <div className="flex h-6 w-6 items-center justify-center rounded bg-violet-500/20 text-violet-300">
                      <Search className="h-3 w-3" />
                    </div>
                    <div className="flex h-6 w-6 items-center justify-center rounded bg-white/5 text-zinc-400">
                      <Sparkles className="h-3 w-3" />
                    </div>
                    <div className="flex h-6 w-6 items-center justify-center rounded bg-white/5 text-zinc-400">
                      <Layers className="h-3 w-3" />
                    </div>
                    <div className="flex h-6 w-6 items-center justify-center rounded bg-[#34d399]/15 text-[#34d399]">
                      <Zap className="h-3 w-3" />
                    </div>
                  </div>
                </motion.div>

                {/* Center Button & Design Tokens Card */}
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                  className="mt-1 rounded-xl border border-white/15 bg-[#12121b]/95 p-3 shadow-2xl shadow-black/80 backdrop-blur-xl"
                >
                  <div className="font-mono text-[9px] text-zinc-400">
                    &lt;<span className="text-[#38bdf8]">button</span>{' '}
                    <span className="text-violet-300">variant</span>=
                    <span className="text-[#34d399]">"primary"</span>&gt;
                  </div>
                  <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-md bg-gradient-to-r from-violet-500 to-[#38bdf8] px-3 py-1 text-[10px] font-semibold text-white shadow-sm">
                    <span>Get Started</span>
                  </div>
                  <div className="mt-2.5 flex items-center gap-1.5">
                    <span className="h-3.5 w-3.5 rounded bg-[#38bdf8]" />
                    <span className="h-3.5 w-3.5 rounded bg-[#34d399]" />
                    <span className="h-3.5 w-3.5 rounded bg-violet-400" />
                    <span className="h-3.5 w-3.5 rounded bg-indigo-400" />
                    <span className="h-3.5 w-3.5 rounded bg-fuchsia-400" />
                  </div>
                </motion.div>

                {/* 4. Smartphone Mockup (Bottom-Right Foreground) */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
                  className="-mt-10 w-[132px] shrink-0 rounded-[22px] border-2 border-white/20 bg-[#0d0d14] p-2 shadow-2xl shadow-black/95 sm:-mt-16 sm:w-[148px]"
                >
                  {/* Dynamic Island */}
                  <div className="mx-auto mb-2 h-2 w-10 rounded-full bg-zinc-800" />

                  {/* Mobile Screen Content */}
                  <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-[#141326] to-[#0a0a0f] p-2.5 text-center">
                    {/* 98% Radial Score Ring */}
                    <div className="relative mx-auto flex h-16 w-16 items-center justify-center">
                      <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64" aria-hidden="true">
                        <circle
                          cx="32"
                          cy="32"
                          r="26"
                          stroke="rgba(255,255,255,0.08)"
                          strokeWidth="5"
                          fill="none"
                        />
                        <circle
                          cx="32"
                          cy="32"
                          r="26"
                          stroke="url(#phoneRingGrad)"
                          strokeWidth="5"
                          strokeLinecap="round"
                          strokeDasharray="163.36"
                          strokeDashoffset="4"
                          fill="none"
                        />
                        <defs>
                          <linearGradient id="phoneRingGrad" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#38bdf8" />
                            <stop offset="50%" stopColor="#a78bfa" />
                            <stop offset="100%" stopColor="#34d399" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <span className="absolute font-mono text-sm font-extrabold text-white">
                        98%
                      </span>
                    </div>

                    <div className="mt-1.5 rounded-md bg-gradient-to-r from-violet-500 to-[#38bdf8] py-1 text-[9px] font-semibold text-white">
                      PageSpeed Ready
                    </div>

                    <div className="mt-2.5 space-y-1.5 rounded-lg border border-white/5 bg-black/30 p-2 text-left">
                      <div className="flex items-center justify-between gap-1 text-[8px] text-zinc-400">
                        <span className="whitespace-nowrap">Performance</span>
                        <span className="flex shrink-0 items-center gap-0.5 font-mono text-[#34d399]">
                          <CheckCircle2 className="h-2.5 w-2.5" /> 98+
                        </span>
                      </div>
                      <div className="h-1 w-full overflow-hidden rounded-full bg-zinc-800">
                        <div className="h-full w-[96%] rounded-full bg-gradient-to-r from-[#38bdf8] to-[#34d399]" />
                      </div>
                      <div className="flex items-center justify-between gap-1 text-[8px] text-zinc-500">
                        <span className="whitespace-nowrap">Direct Dev</span>
                        <span className="shrink-0 font-mono text-zinc-300">100%</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
