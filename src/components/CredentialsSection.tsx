import React, { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileCheck2,
  Award,
  Eye,
  X,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  GalleryHorizontalEnd,
} from 'lucide-react';
import { CREDENTIALS_ITEMS, CredentialItem, SITE_META } from '../data/siteData';

type CredentialFilter = 'All Credentials' | 'Certificates' | 'Experience Letters';

const CREDENTIAL_FILTERS: CredentialFilter[] = [
  'All Credentials',
  'Certificates',
  'Experience Letters',
];

const CRED_ACCENT: Record<CredentialItem['accent'], { badge: string; icon: string }> = {
  sky: {
    badge: 'border-sky-500/30 bg-sky-500/10 text-sky-700',
    icon: 'text-sky-600',
  },
  emerald: {
    badge: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700',
    icon: 'text-emerald-600',
  },
  violet: {
    badge: 'border-violet-500/30 bg-violet-500/10 text-violet-700',
    icon: 'text-violet-600',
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

const CredentialCard: React.FC<{
  item: CredentialItem;
  variant?: 'center' | 'side' | 'grid';
  onSelectSide?: () => void;
  onPreview: (item: CredentialItem) => void;
}> = ({ item, variant = 'center', onSelectSide, onPreview }) => {
  const style = CRED_ACCENT[item.accent];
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
      {/* Document Image Preview */}
      <div className="border-b border-slate-200/90 bg-slate-100/90">
        <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 bg-white/95 px-3.5 py-2">
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[9.5px] font-semibold ${style.badge}`}
          >
            <Award className="h-2.5 w-2.5" />
            {item.type}
          </span>
          <span className="truncate rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-600">
            {item.period}
          </span>
        </div>

        <div
          onClick={
            !isSide && item.documentUrl
              ? (e) => {
                  e.stopPropagation();
                  onPreview(item);
                }
              : undefined
          }
          className={`relative aspect-[16/10] overflow-hidden bg-slate-100 ${
            !isSide && item.documentUrl ? 'cursor-zoom-in' : ''
          }`}
        >
          {item.documentUrl ? (
            <img
              src={item.documentUrl}
              alt={`${item.title} document preview`}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs text-zinc-400">
              Preview available on request
            </div>
          )}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-black/10 to-transparent" />
        </div>
      </div>

      {/* Card Body */}
      <div className={`flex flex-1 flex-col justify-between ${isGrid ? 'p-5 sm:p-6' : 'p-4 sm:p-5'}`}>
        <div>
          <div className={`text-xs font-semibold ${style.icon}`}>{item.issuer}</div>
          <h3 className="mt-1.5 text-base font-bold tracking-tight text-zinc-950 transition-colors group-hover:text-sky-600 sm:text-lg">
            {item.title}
          </h3>
          <div className="mt-1 truncate font-mono text-[11px] text-zinc-500">
            {item.roleOrFocus}
          </div>

          {isGrid && (
            <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-zinc-600">
              {item.summary}
            </p>
          )}
        </div>

        {/* Action Row */}
        <div className="mt-4 border-t border-slate-200/80 pt-3">
          {isSide ? (
            <div className="flex items-center justify-between text-xs font-semibold text-zinc-600 group-hover:text-sky-600">
              <span>Click to bring forward</span>
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </div>
          ) : item.documentUrl ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onPreview(item)}
                className={`inline-flex flex-1 cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-bold transition-all duration-300 ${
                  isCenter
                    ? 'cta-sheen bg-gradient-to-r from-[#38bdf8] via-cyan-300 to-[#34d399] text-zinc-950 shadow-md shadow-sky-500/20 hover:-translate-y-0.5 hover:shadow-lg'
                    : 'border border-slate-200 bg-slate-50 text-zinc-900 hover:border-sky-400 hover:bg-sky-50 hover:text-sky-700'
                }`}
              >
                <span>View Full Document</span>
                <Eye className="h-3.5 w-3.5" />
              </button>
              {item.verifyUrl && (
                <a
                  href={item.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3 py-2.5 text-xs font-semibold text-emerald-700 transition-all hover:bg-emerald-500/20"
                  title="Verify original credential"
                >
                  <span>Verify</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          ) : (
            <a
              href={`https://wa.me/${SITE_META.whatsappNumberRaw}?text=${encodeURIComponent(
                `Hi Juned, could you share a verification copy of your ${item.type} (${item.issuer})?`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-zinc-800 transition-all hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-700"
            >
              <span>Request Verification Copy</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export const CredentialsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<CredentialFilter>('All Credentials');
  const [viewMode, setViewMode] = useState<'slider' | 'grid'>('slider');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [previewItem, setPreviewItem] = useState<CredentialItem | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'All Credentials') return CREDENTIALS_ITEMS;
    if (activeFilter === 'Certificates') {
      return CREDENTIALS_ITEMS.filter((item) => item.type === 'Certificate');
    }
    return CREDENTIALS_ITEMS.filter((item) => item.type === 'Experience Letter');
  }, [activeFilter]);

  const filterCounts = useMemo(
    () => ({
      'All Credentials': CREDENTIALS_ITEMS.length,
      Certificates: CREDENTIALS_ITEMS.filter((i) => i.type === 'Certificate').length,
      'Experience Letters': CREDENTIALS_ITEMS.filter((i) => i.type === 'Experience Letter').length,
    }),
    []
  );

  const count = filteredItems.length;
  const safeIndex = count > 0 ? activeIndex % count : 0;

  const goNext = useCallback(() => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  const goPrev = useCallback(() => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  // Auto-rotate every 3.2s when in slider mode and not hovered/modal open
  useEffect(() => {
    if (viewMode !== 'slider' || isPaused || Boolean(previewItem) || count <= 1) return;
    const timer = window.setInterval(goNext, 3200);
    return () => window.clearInterval(timer);
  }, [viewMode, isPaused, previewItem, count, goNext]);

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

  const handleFilterChange = (filter: CredentialFilter) => {
    setActiveFilter(filter);
    setActiveIndex(0);
  };

  return (
    <section
      id="credentials"
      className="relative overflow-hidden border-t border-slate-200 bg-slate-100/60 py-14 dark:border-zinc-800 dark:bg-[#0b0b0e]/70 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + View Switcher */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-[#34d399]">
              <FileCheck2 className="h-3.5 w-3.5" />
              <span>Experience Letters &amp; Certificates</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
              Verified Employment Records &amp; Credentials
            </h2>
            <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
              Browse official experience letters, relieving certificates, and technical
              certifications backing 9+ years of enterprise and agency delivery.
            </p>
          </div>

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
                <span>All ({filteredItems.length})</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Filter Tabs */}
        <div
          className="mt-8 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter credentials by type"
        >
          {CREDENTIAL_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleFilterChange(filter)}
                className={`relative inline-flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  isActive
                    ? 'text-zinc-950'
                    : 'border border-slate-200 bg-white text-zinc-700 hover:border-slate-300 hover:text-zinc-950 dark:border-[#27272a] dark:bg-[#111114] dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="credentialsCategoryPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#38bdf8] to-[#34d399]"
                  />
                )}
                <span className="relative z-10">{filter}</span>
                <span
                  className={`relative z-10 rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                    isActive
                      ? 'bg-zinc-950/15 text-zinc-950'
                      : 'bg-slate-100 text-zinc-600 dark:bg-zinc-800/90 dark:text-zinc-400'
                  }`}
                >
                  {filterCounts[filter]}
                </span>
              </button>
            );
          })}
        </div>

        {/* VIEW 1: 3D SLIDER */}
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
            <div
              className="pointer-events-none absolute top-1/2 left-1/2 h-[340px] w-[580px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[110px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(52,211,153,0.6) 0%, rgba(56,189,248,0.4) 50%, transparent 80%)',
              }}
            />

            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous credential"
                  className="absolute top-1/2 left-1 z-40 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200/90 bg-white/95 text-zinc-800 shadow-lg shadow-slate-900/15 backdrop-blur-md transition-all hover:scale-105 hover:border-sky-400 hover:text-sky-600 dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-white dark:shadow-black/70 dark:hover:border-[#38bdf8] dark:hover:text-[#38bdf8] sm:left-2 sm:h-11 sm:w-11"
                >
                  <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next credential"
                  className="absolute top-1/2 right-1 z-40 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-200/90 bg-white/95 text-zinc-800 shadow-lg shadow-slate-900/15 backdrop-blur-md transition-all hover:scale-105 hover:border-sky-400 hover:text-sky-600 dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-white dark:shadow-black/70 dark:hover:border-[#38bdf8] dark:hover:text-[#38bdf8] sm:right-2 sm:h-11 sm:w-11"
                >
                  <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
              </>
            )}

            <div className="relative mx-auto flex h-[395px] w-full items-center justify-center overflow-x-clip px-4 sm:h-[455px] lg:h-[475px]">
              {filteredItems.map((item, idx) => {
                const diff = getCircularOffset(idx, safeIndex, count);
                if (Math.abs(diff) > 2 && count > 4) return null;

                const isCenter = diff === 0;
                const isSide = Math.abs(diff) === 1;

                const xPercent = isDesktop ? diff * 78 : diff * 108;
                const scale = isCenter ? 1 : isSide ? (isDesktop ? 0.85 : 0.9) : 0.72;
                const opacity = isCenter ? 1 : isSide ? (isDesktop ? 0.82 : 0) : 0;
                const zIndex = isCenter ? 30 : isSide ? 20 : 10;

                return (
                  <motion.div
                    key={item.id}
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
                    className={`absolute w-[90%] max-w-[390px] sm:max-w-[420px] lg:max-w-[445px] ${
                      !isCenter && !isSide ? 'pointer-events-none' : ''
                    }`}
                  >
                    <CredentialCard
                      item={item}
                      variant={isCenter ? 'center' : 'side'}
                      onSelectSide={
                        isSide ? () => (diff < 0 ? goPrev() : goNext()) : undefined
                      }
                      onPreview={setPreviewItem}
                    />
                  </motion.div>
                );
              })}
            </div>

            {count > 1 && (
              <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous credential"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-zinc-700 transition-colors hover:border-sky-400 hover:text-sky-600 dark:border-[#27272a] dark:bg-[#111114] dark:text-zinc-300 dark:hover:border-[#38bdf8] dark:hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <div className="flex items-center gap-1.5">
                  {filteredItems.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Show ${item.title}`}
                      className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                        idx === safeIndex
                          ? 'w-7 bg-gradient-to-r from-[#38bdf8] to-[#34d399]'
                          : 'w-2 bg-slate-300 hover:bg-slate-400 dark:bg-zinc-700 dark:hover:bg-zinc-500'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next credential"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-zinc-700 transition-colors hover:border-sky-400 hover:text-sky-600 dark:border-[#27272a] dark:bg-[#111114] dark:text-zinc-300 dark:hover:border-[#38bdf8] dark:hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>

                <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-600 dark:border-[#27272a] dark:bg-[#111114] dark:text-zinc-400">
                  {String(safeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                </span>
              </div>
            )}
          </div>
        ) : (
          /* VIEW 2: FULL GRID */
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <CredentialCard
                key={item.id}
                item={item}
                variant="grid"
                onPreview={setPreviewItem}
              />
            ))}
          </div>
        )}
      </div>

      {/* Document Lightbox Modal */}
      <AnimatePresence>
        {previewItem && previewItem.documentUrl && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={previewItem.title}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPreviewItem(null)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl dark:border-zinc-800 dark:bg-[#111114]"
            >
              <div className="mb-3 flex items-center justify-between border-b border-slate-200 pb-3 dark:border-zinc-800">
                <div>
                  <h3 className="text-sm font-bold text-zinc-900 dark:text-white">
                    {previewItem.title}
                  </h3>
                  <p className="text-xs text-zinc-500">
                    {previewItem.issuer} • {previewItem.period}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {previewItem.verifyUrl && (
                    <a
                      href={previewItem.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-700 transition-all hover:bg-emerald-500/20 dark:border-[#34d399]/30 dark:text-[#34d399]"
                    >
                      <span>Verify Original</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setPreviewItem(null)}
                    className="cursor-pointer rounded-lg border border-slate-200 p-1.5 text-zinc-500 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-400 dark:hover:text-white"
                    aria-label="Close document preview"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="max-h-[75vh] overflow-auto rounded-xl bg-slate-100 p-2 dark:bg-zinc-950">
                <img
                  src={previewItem.documentUrl}
                  alt={previewItem.title}
                  className="mx-auto max-w-full rounded-lg shadow-sm"
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
