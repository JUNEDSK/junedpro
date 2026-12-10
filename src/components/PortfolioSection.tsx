import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Globe2,
  Code2,
  FolderGit2,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  GalleryHorizontalEnd,
} from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  PortfolioCategory,
  PortfolioProject,
} from '../data/siteData';

function getDisplayHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

const BADGE_ACCENT: Record<PortfolioProject['accent'], { badge: string }> = {
  sky: {
    badge: 'border-sky-500/30 bg-sky-500/10 text-sky-700',
  },
  emerald: {
    badge: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700',
  },
  indigo: {
    badge: 'border-indigo-500/30 bg-indigo-500/10 text-indigo-700',
  },
  amber: {
    badge: 'border-amber-500/30 bg-amber-500/10 text-amber-800',
  },
};

function getCircularOffset(index: number, activeIndex: number, total: number): number {
  if (total <= 1) return 0;
  let diff = index - activeIndex;
  const half = total / 2;
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

const PortfolioCard: React.FC<{
  project: PortfolioProject;
  variant?: 'center' | 'side' | 'grid';
  onSelectSide?: () => void;
}> = ({ project, variant = 'center', onSelectSide }) => {
  const accent = BADGE_ACCENT[project.accent];
  const isSide = variant === 'side';
  const isCenter = variant === 'center';
  const isGrid = variant === 'grid';

  return (
    <article
      onClick={isSide ? onSelectSide : undefined}
      className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border bg-gradient-to-b from-white via-white to-slate-50/95 text-zinc-900 transition-shadow duration-300 ${
        isCenter
          ? 'border-sky-400/80 shadow-[0_24px_60px_-14px_rgba(14,165,233,0.3)] dark:border-[#38bdf8]/75 dark:shadow-[0_28px_68px_-14px_rgba(0,0,0,0.9)]'
          : isSide
            ? 'cursor-pointer border-slate-200/90 shadow-lg hover:border-sky-300 dark:border-slate-200/80 dark:shadow-[0_18px_42px_-16px_rgba(0,0,0,0.75)]'
            : 'border-slate-200/95 shadow-[0_14px_32px_-14px_rgba(15,23,42,0.14)] hover:-translate-y-1 hover:border-sky-400 hover:shadow-xl dark:shadow-[0_20px_46px_-16px_rgba(0,0,0,0.65)]'
      }`}
    >
      {/* Browser Preview Frame + Live Website Screenshot */}
      <div className="border-b border-slate-200/90 bg-slate-100/90">
        {/* Mini macOS Chrome Header */}
        <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 bg-white/95 px-3.5 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400" />
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
          </div>
          <span className="truncate rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-600">
            {getDisplayHost(project.url)}
          </span>
          {project.isNew ? (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 font-mono text-[9px] font-bold tracking-wide text-emerald-700 uppercase">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              New
            </span>
          ) : (
            <span className="w-6 shrink-0" />
          )}
        </div>

        {/* Captured Screenshot */}
        <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
          <img
            src={project.previewImage}
            alt={`${project.title} live website preview`}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-black/10 to-transparent" />
        </div>
      </div>

      {/* Card Body (Uniform Crisp White with Dark Text) */}
      <div className={`flex flex-1 flex-col justify-between ${isGrid ? 'p-5 sm:p-6' : 'p-4 sm:p-5'}`}>
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[10.5px] font-semibold ${accent.badge}`}
              >
                <Code2 className="h-3 w-3" />
                {project.techStack}
              </span>
              <span className="rounded-md border border-slate-200 bg-slate-100/90 px-2 py-0.5 text-[10.5px] font-medium text-zinc-700">
                {project.category}
              </span>
            </div>

            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-zinc-500">
              <Globe2 className="h-3 w-3 text-zinc-400" />
              {project.region}
            </span>
          </div>

          <h3 className="mt-3 text-base font-bold tracking-tight text-zinc-950 transition-colors group-hover:text-sky-600 sm:text-lg">
            {project.title}
          </h3>

          {isGrid && (
            <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-zinc-600 sm:text-sm">
              {project.description}
            </p>
          )}
        </div>

        {/* Action Button */}
        <div className="mt-4 border-t border-slate-200/80 pt-3">
          {isSide ? (
            <div className="flex items-center justify-between text-xs font-semibold text-zinc-600 group-hover:text-sky-600">
              <span>Click to bring forward</span>
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </div>
          ) : project.secondaryUrl ? (
            <div className="flex items-center gap-2">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex flex-1 items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-bold transition-all duration-300 ${
                  isCenter
                    ? 'cta-sheen bg-gradient-to-r from-[#38bdf8] via-cyan-300 to-[#34d399] text-zinc-950 shadow-md shadow-sky-500/20 hover:-translate-y-0.5 hover:shadow-lg'
                    : 'border border-slate-200 bg-slate-50 text-zinc-900 hover:border-sky-400 hover:bg-sky-50 hover:text-sky-700'
                }`}
              >
                <span>{project.primaryLabel || 'Live Menu'}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={project.secondaryUrl.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-zinc-900 transition-all hover:border-sky-400 hover:bg-sky-50 hover:text-sky-700"
              >
                <span>{project.secondaryUrl.label}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          ) : (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-xs font-bold transition-all duration-300 ${
                isCenter
                  ? 'cta-sheen bg-gradient-to-r from-[#38bdf8] via-cyan-300 to-[#34d399] text-zinc-950 shadow-md shadow-sky-500/20 hover:-translate-y-0.5 hover:shadow-lg'
                  : 'border border-slate-200 bg-slate-50 text-zinc-900 hover:border-sky-400 hover:bg-sky-50 hover:text-sky-700'
              }`}
            >
              <span>{project.primaryLabel || 'Visit Live Website'}</span>
              <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export const PortfolioSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All Projects');
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'slider' | 'grid'>('slider');
  const [isPaused, setIsPaused] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All Projects') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const count = filteredProjects.length;
  const safeIndex = count > 0 ? activeIndex % count : 0;

  const goPrev = useCallback(() => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  const goNext = useCallback(() => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  // Auto-slide every 3.2s when not paused
  useEffect(() => {
    if (viewMode !== 'slider' || isPaused || count <= 1) return;
    const timer = window.setInterval(goNext, 3200);
    return () => window.clearInterval(timer);
  }, [viewMode, isPaused, count, goNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsPaused(true);
    const t = e.touches[0];
    if (t) touchStart.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (start && e.changedTouches[0]) {
      const dx = e.changedTouches[0].clientX - start.x;
      const dy = e.changedTouches[0].clientY - start.y;
      if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) goNext();
        else goPrev();
      }
    }
    setIsPaused(false);
  };

  // Keyboard ArrowLeft / ArrowRight navigation
  useEffect(() => {
    if (viewMode !== 'slider') return;
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowLeft') {
        goPrev();
      } else if (e.key === 'ArrowRight') {
        goNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode, goPrev, goNext]);

  const categoryCounts = useMemo(() => {
    const counts: Record<PortfolioCategory, number> = {
      'All Projects': PORTFOLIO_PROJECTS.length,
      'Enterprise & Gov': 0,
      'SaaS & EdTech': 0,
      'D2C E-Commerce': 0,
      'Corporate & Landing': 0,
    };
    for (const project of PORTFOLIO_PROJECTS) {
      counts[project.category] += 1;
    }
    return counts;
  }, []);

  const handleCategoryChange = (category: PortfolioCategory) => {
    setActiveCategory(category);
    setActiveIndex(0);
  };

  return (
    <section id="work" className="relative overflow-hidden py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-[#38bdf8]">
              <FolderGit2 className="h-3.5 w-3.5" />
              <span>Selected Production Work</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
              Live Websites &amp; Platforms Engineered to Perform
            </h2>
            <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
              Preview real live designs below, spanning UAE government portals, US/global SaaS &amp;
              EdTech platforms, and high-converting D2C storefronts.
            </p>
          </div>

          {/* Right: View Switcher (3D Slider vs Grid) */}
          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-xs dark:border-[#27272a] dark:bg-[#111114]">
              <button
                type="button"
                onClick={() => setViewMode('slider')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  viewMode === 'slider'
                    ? 'bg-gradient-to-r from-[#38bdf8] to-[#34d399] text-zinc-950 shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                <GalleryHorizontalEnd className="h-3.5 w-3.5" />
                <span>3D Showcase</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  viewMode === 'grid'
                    ? 'bg-gradient-to-r from-[#38bdf8] to-[#34d399] text-zinc-950 shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>All ({filteredProjects.length})</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Filter Pills */}
        <div
          className="mt-8 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter portfolio projects by category"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category)}
                className={`relative inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  isActive
                    ? 'text-zinc-950'
                    : 'border border-slate-200 bg-white text-zinc-700 hover:border-slate-300 hover:text-zinc-950 dark:border-[#27272a] dark:bg-[#111114] dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="portfolioCategoryPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#38bdf8] to-[#34d399]"
                  />
                )}
                <span className="relative z-10">{category}</span>
                <span
                  className={`relative z-10 rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                    isActive
                      ? 'bg-zinc-950/15 text-zinc-950'
                      : 'bg-slate-100 text-zinc-600 dark:bg-zinc-800/90 dark:text-zinc-400'
                  }`}
                >
                  {categoryCounts[category]}
                </span>
              </button>
            );
          })}
        </div>

        {/* VIEW 1: TRUE HORIZONTAL SLIDING 3-CARD COVERFLOW */}
        {viewMode === 'slider' ? (
          <div
            className="relative mt-8 touch-pan-y"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={() => setIsPaused(false)}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') setIsPaused(true);
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') setIsPaused(false);
            }}
          >
            {/* Ambient Stage Glow behind Center Card */}
            <div
              className="pointer-events-none absolute top-1/2 left-1/2 h-[340px] w-[580px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[110px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(56,189,248,0.65) 0%, rgba(52,211,153,0.4) 50%, transparent 80%)',
              }}
            />

            {/* Left & Right Floating Arrow Buttons on the Stage */}
            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous project (Left arrow)"
                  className="absolute top-1/2 left-1 z-40 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200/90 bg-white/95 text-zinc-800 shadow-lg shadow-slate-900/15 backdrop-blur-md transition-all hover:scale-105 hover:border-sky-400 hover:text-sky-600 dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-white dark:shadow-black/70 dark:hover:border-[#38bdf8] dark:hover:text-[#38bdf8] sm:left-2 sm:h-11 sm:w-11"
                >
                  <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next project (Right arrow)"
                  className="absolute top-1/2 right-1 z-40 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200/90 bg-white/95 text-zinc-800 shadow-lg shadow-slate-900/15 backdrop-blur-md transition-all hover:scale-105 hover:border-sky-400 hover:text-sky-600 dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-white dark:shadow-black/70 dark:hover:border-[#38bdf8] dark:hover:text-[#38bdf8] sm:right-2 sm:h-11 sm:w-11"
                >
                  <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
              </>
            )}

            {/* Shared Relative Sliding Stage: Generous vertical clearance so rounded corners & shadows never clip */}
            <div className="relative mx-auto flex h-[395px] w-full items-center justify-center overflow-x-clip px-4 sm:h-[455px] lg:h-[475px]">
              {filteredProjects.map((project, idx) => {
                const diff = getCircularOffset(idx, safeIndex, count);
                if (Math.abs(diff) > 2 && count > 4) return null;

                const isCenter = diff === 0;
                const isSide = Math.abs(diff) === 1;

                // Horizontal slide offset: side cards sit at ±76% on desktop, ±105% off-screen on mobile
                const xPercent = isDesktop ? diff * 78 : diff * 108;
                const scale = isCenter ? 1 : isSide ? (isDesktop ? 0.85 : 0.9) : 0.72;
                const opacity = isCenter ? 1 : isSide ? (isDesktop ? 0.82 : 0) : 0;
                const zIndex = isCenter ? 30 : isSide ? 20 : 10;

                return (
                  <motion.div
                    key={project.id}
                    initial={false}
                    animate={{
                      x: `${xPercent}%`,
                      scale,
                      opacity,
                      zIndex,
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 260,
                      damping: 28,
                      mass: 0.9,
                    }}
                    style={{
                      pointerEvents: isCenter || (isDesktop && isSide) ? 'auto' : 'none',
                    }}
                    className="absolute w-[92%] max-w-[400px] sm:w-[410px] lg:w-[420px]"
                  >
                    <PortfolioCard
                      project={project}
                      variant={isCenter ? 'center' : 'side'}
                      onSelectSide={() => setActiveIndex(idx)}
                    />
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom Controls & Dots */}
            {count > 1 && (
              <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous project"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-zinc-700 shadow-xs transition-all hover:border-sky-400 hover:text-sky-600 dark:border-[#27272a] dark:bg-[#111114] dark:text-zinc-300 dark:hover:border-[#38bdf8] dark:hover:text-[#38bdf8]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                {/* Indicator Dots */}
                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  {filteredProjects.map((proj, idx) => {
                    const active = idx === safeIndex;
                    return (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`View ${proj.title}`}
                        className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                          active
                            ? 'w-7 bg-gradient-to-r from-[#38bdf8] to-[#34d399]'
                            : 'w-2 bg-slate-300 hover:bg-slate-400 dark:bg-zinc-700 dark:hover:bg-zinc-500'
                        }`}
                      />
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next project"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-zinc-700 shadow-xs transition-all hover:border-sky-400 hover:text-sky-600 dark:border-[#27272a] dark:bg-[#111114] dark:text-zinc-300 dark:hover:border-[#38bdf8] dark:hover:text-[#38bdf8]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>

                <span className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs font-semibold text-zinc-600 dark:border-[#27272a] dark:bg-[#111114] dark:text-zinc-400">
                  {String(safeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                </span>
              </div>
            )}
          </div>
        ) : (
          /* VIEW 2: FULL GRID VIEW */
          <motion.div
            layout
            className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 8 }}
                  transition={{ duration: 0.25 }}
                >
                  <PortfolioCard project={project} variant="grid" />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
};
