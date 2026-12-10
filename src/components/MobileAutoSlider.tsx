import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface MobileAutoSliderProps {
  children: React.ReactNode[];
  autoRotateMs?: number;
  label?: string;
}

export const MobileAutoSlider: React.FC<MobileAutoSliderProps> = ({
  children,
  autoRotateMs = 3000,
  label = 'Card slider',
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const count = children.length;
  const safeIndex = count > 0 ? activeIndex % count : 0;

  const goNext = useCallback(() => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  const goPrev = useCallback(() => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    if (isPaused || count <= 1) return;
    const timer = window.setInterval(goNext, autoRotateMs);
    return () => window.clearInterval(timer);
  }, [isPaused, count, autoRotateMs, goNext]);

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
    <div
      className="relative touch-pan-y md:hidden"
      aria-label={label}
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
      <div className="overflow-hidden pt-3 pb-2">
        <motion.div
          className="flex"
          animate={{ x: `-${safeIndex * 100}%` }}
          transition={{
            type: 'spring',
            stiffness: 220,
            damping: 26,
            mass: 0.85,
          }}
        >
          {children.map((child, idx) => (
            <div key={idx} className="w-full shrink-0 px-0.5">
              {child}
            </div>
          ))}
        </motion.div>
      </div>

      {count > 1 && (
        <div className="mt-4 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-zinc-700 transition-colors hover:border-sky-400 hover:text-sky-600 dark:border-[#27272a] dark:bg-[#111114] dark:text-zinc-300"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-1.5">
            {children.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                  idx === safeIndex
                    ? 'w-6 bg-gradient-to-r from-[#38bdf8] to-[#34d399]'
                    : 'w-2 bg-slate-300 dark:bg-zinc-700'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-zinc-700 transition-colors hover:border-sky-400 hover:text-sky-600 dark:border-[#27272a] dark:bg-[#111114] dark:text-zinc-300"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <span className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10.5px] font-medium text-zinc-600 dark:border-[#27272a] dark:bg-[#111114] dark:text-zinc-400">
            {String(safeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
        </div>
      )}
    </div>
  );
};
