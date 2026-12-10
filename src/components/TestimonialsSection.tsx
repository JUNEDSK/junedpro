import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Star,
  Quote,
  MessageSquareHeart,
  BadgeCheck,
  User,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { TESTIMONIALS, TestimonialItem } from '../data/siteData';

const BADGE_STYLE: Record<TestimonialItem['categoryColor'], string> = {
  emerald:
    'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:border-[#34d399]/30 dark:text-[#34d399]',
  sky: 'border-sky-500/30 bg-sky-500/10 text-sky-700 dark:border-[#38bdf8]/30 dark:text-[#38bdf8]',
  violet:
    'border-violet-500/30 bg-violet-500/10 text-violet-700 dark:border-violet-400/30 dark:bg-violet-400/10 dark:text-violet-300',
};

const AVATAR_GRADIENT: Record<TestimonialItem['categoryColor'], string> = {
  emerald: 'from-emerald-500/20 to-teal-400/20 text-emerald-600 dark:text-[#34d399]',
  sky: 'from-sky-500/20 to-indigo-500/20 text-sky-600 dark:text-[#38bdf8]',
  violet: 'from-violet-500/20 to-fuchsia-500/20 text-violet-600 dark:text-violet-300',
};

export const TestimonialsSection: React.FC = () => {
  const [startIndex, setStartIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(() => {
    if (typeof window === 'undefined') return 3;
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  });

  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth >= 1024) setVisibleCount(3);
      else if (window.innerWidth >= 768) setVisibleCount(2);
      else setVisibleCount(1);
    };
    window.addEventListener('resize', updateCount);
    return () => window.removeEventListener('resize', updateCount);
  }, []);

  const total = TESTIMONIALS.length;
  const maxIndex = Math.max(0, total - visibleCount);
  const safeIndex = Math.min(startIndex, maxIndex);

  const goNext = useCallback(() => {
    if (maxIndex <= 0) return;
    setStartIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const goPrev = useCallback(() => {
    if (maxIndex <= 0) return;
    setStartIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  // Auto-rotate smoothly every 3.2s when not hovered
  useEffect(() => {
    if (isPaused || maxIndex <= 0) return;
    const timer = window.setInterval(goNext, 3200);
    return () => window.clearInterval(timer);
  }, [isPaused, maxIndex, goNext]);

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

  return (
    <section
      id="reviews"
      className="relative border-t border-slate-200 py-14 dark:border-zinc-800 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-[#38bdf8]">
              <MessageSquareHeart className="h-3.5 w-3.5" />
              <span>Client &amp; Stakeholder Reviews</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
              Trusted by Enterprise Teams &amp; High-Growth Founders
            </h2>
            <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
              Detailed feedback from stakeholders across UAE government portals, international EdTech
              platforms, agency partners, and D2C commerce launches.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-3.5 py-2 font-mono text-xs text-zinc-700 shadow-xs dark:border-[#27272a] dark:bg-[#111114] dark:text-zinc-300 lg:self-auto">
            <BadgeCheck className="h-4 w-4 text-emerald-600 dark:text-[#34d399]" />
            <span>{total} Verified Engagements</span>
          </div>
        </motion.div>

        {/* Smooth Horizontal 3-Card Slider */}
        <div
          className="relative mt-10 touch-pan-y"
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
          <div className="-mx-2.5 overflow-hidden py-2">
            <motion.div
              className="flex"
              animate={{ x: `-${(safeIndex * 100) / visibleCount}%` }}
              transition={{
                type: 'spring',
                stiffness: 190,
                damping: 26,
                mass: 0.9,
              }}
            >
              {TESTIMONIALS.map((review) => (
                <div
                  key={review.id}
                  className="w-full shrink-0 px-2.5 md:w-1/2 lg:w-1/3"
                >
                  <blockquote className="glass-card flex h-full flex-col justify-between rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/50 dark:hover:border-[#38bdf8]/45">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div
                          className="flex items-center gap-1"
                          aria-label={`${review.rating} out of 5 stars`}
                        >
                          {Array.from({ length: 5 }).map((_, starIdx) => (
                            <Star
                              key={starIdx}
                              className={`h-4 w-4 ${
                                starIdx < review.rating
                                  ? 'fill-amber-400 text-amber-400'
                                  : 'text-slate-300 dark:text-zinc-700'
                              }`}
                            />
                          ))}
                        </div>
                        <Quote className="h-5 w-5 text-slate-300 dark:text-zinc-700" />
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${BADGE_STYLE[review.categoryColor]}`}
                        >
                          {review.regionBadge}
                        </span>
                        <span className="rounded-full border border-slate-200 bg-slate-100/80 px-2.5 py-0.5 font-mono text-[10px] font-medium text-zinc-600 dark:border-zinc-700/80 dark:bg-zinc-900 dark:text-zinc-400">
                          {review.outcomeMetric}
                        </span>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                        &ldquo;{review.quote}&rdquo;
                      </p>
                    </div>

                    <footer className="mt-6 flex items-center gap-3 border-t border-slate-200/80 pt-4 dark:border-[#27272a]/80">
                      {review.avatarUrl ? (
                        <img
                          src={review.avatarUrl}
                          alt={review.author}
                          loading="lazy"
                          className="h-11 w-11 shrink-0 rounded-full border border-slate-200 object-cover dark:border-zinc-700"
                        />
                      ) : (
                        <div
                          aria-label={`${review.author} profile placeholder`}
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-gradient-to-br ${AVATAR_GRADIENT[review.categoryColor]} shadow-sm dark:border-zinc-700`}
                        >
                          <User className="h-5 w-5" />
                        </div>
                      )}

                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="truncate text-sm font-bold text-zinc-900 dark:text-white">
                            {review.author}
                          </span>
                          <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-[#38bdf8]" />
                        </div>
                        <div className="truncate text-xs text-zinc-600 dark:text-zinc-400">
                          {review.role}
                        </div>
                        <div className="truncate font-mono text-[11px] font-medium text-zinc-500">
                          {review.company}
                        </div>
                      </div>
                    </footer>
                  </blockquote>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Slider Navigation Controls */}
          {maxIndex > 0 && (
            <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous review"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-zinc-700 transition-colors hover:border-sky-400 hover:text-sky-600 dark:border-[#27272a] dark:bg-[#111114] dark:text-zinc-300 dark:hover:border-[#38bdf8] dark:hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-1.5">
                {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setStartIndex(idx)}
                    aria-label={`Show review slide ${idx + 1}`}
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
                aria-label="Next review"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-zinc-700 transition-colors hover:border-sky-400 hover:text-sky-600 dark:border-[#27272a] dark:bg-[#111114] dark:text-zinc-300 dark:hover:border-[#38bdf8] dark:hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-600 dark:border-[#27272a] dark:bg-[#111114] dark:text-zinc-400">
                {String(safeIndex + 1).padStart(2, '0')} / {String(maxIndex + 1).padStart(2, '0')}
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
