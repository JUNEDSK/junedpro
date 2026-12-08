import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Sparkles, ArrowUpRight } from 'lucide-react';
import { SITE_META } from '../data/siteData';

interface FloatingChatWidgetProps {
  onOpenQuoteModal: () => void;
}

export const FloatingChatWidget: React.FC<FloatingChatWidgetProps> = ({
  onOpenQuoteModal,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [quickMessage, setQuickMessage] = useState('');
  const lastScrollY = useRef(0);

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;

      if (currentY <= 80) {
        setIsVisible(false);
      } else if (delta > 6 && currentY > 120) {
        setIsVisible(true);
      } else if (delta < -6 && !isOpen) {
        setIsVisible(false);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isOpen]);

  const handleSendQuickMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const text =
      quickMessage.trim() ||
      'Hi Juned, I saw you are available for new projects and would like to discuss a website/app.';
    const waUrl = `https://wa.me/${SITE_META.whatsappNumberRaw}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    setQuickMessage('');
  };

  return (
    <AnimatePresence>
      {(isVisible || isOpen) && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.22 }}
          className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6"
        >
      {/* Expanded Mini-Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="w-[310px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/15 dark:border-[#27272a] dark:bg-[#111114] dark:shadow-black/80 sm:w-[335px]"
            role="dialog"
            aria-label="Direct chat with Juned Shaikh"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-[#27272a] dark:bg-[#0d0d10]">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#38bdf8] to-[#34d399] font-mono text-xs font-extrabold text-zinc-950">
                  J
                </div>
                <div>
                  <div className="text-xs font-bold text-zinc-900 dark:text-white">
                    {SITE_META.ownerName}
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-600 dark:text-[#34d399]">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-[#34d399]" />
                    <span>{SITE_META.availabilityText}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="cursor-pointer rounded-md p-1 text-zinc-500 transition-colors hover:bg-slate-200/70 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                aria-label="Close chat assistant"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="space-y-3 p-4">
              <div className="rounded-xl rounded-tl-xs border border-slate-200/80 bg-slate-50 p-3 text-xs leading-relaxed text-zinc-700 dark:border-[#27272a] dark:bg-zinc-900/70 dark:text-zinc-300">
                Hi! Looking for a high-converting website, e-commerce store, or custom web app?
                Speak directly with me with zero agency middlemen.
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false);
                    onOpenQuoteModal();
                  }}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-[11px] font-semibold text-zinc-800 transition-colors hover:border-sky-400 hover:text-sky-600 dark:border-[#27272a] dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-[#38bdf8]/50 dark:hover:text-[#38bdf8]"
                >
                  <Sparkles className="h-3.5 w-3.5 text-sky-600 dark:text-[#38bdf8]" />
                  <span>Get a Quote</span>
                </button>

                <a
                  href={SITE_META.whatsappDefaultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-2 text-[11px] font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:border-[#34d399]/30 dark:text-[#34d399]"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Quick Direct Input */}
              <form onSubmit={handleSendQuickMessage} className="flex items-center gap-2 pt-1">
                <input
                  type="text"
                  value={quickMessage}
                  onChange={(e) => setQuickMessage(e.target.value)}
                  placeholder="Type your requirement..."
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-zinc-900 placeholder-zinc-400 focus:border-sky-500 focus:outline-none dark:border-[#27272a] dark:bg-zinc-950 dark:text-white dark:placeholder-zinc-600 dark:focus:border-[#38bdf8]"
                />
                <button
                  type="submit"
                  aria-label="Send message on WhatsApp"
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-gradient-to-r from-[#38bdf8] to-[#34d399] text-zinc-950 transition-transform hover:scale-105"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Collapsed Floating Trigger Pill */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-slate-200 bg-white/95 py-2 pr-3.5 pl-3 text-xs font-semibold text-zinc-800 shadow-lg shadow-slate-900/10 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-emerald-400 dark:border-[#27272a] dark:bg-[#111114]/95 dark:text-zinc-100 dark:shadow-black/60 dark:hover:border-[#34d399]/50"
        aria-expanded={isOpen}
        aria-label="Available for New Projects: Open direct chat"
      >
        <span className="relative flex h-2.5 w-2.5 shrink-0">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75 dark:bg-[#34d399]" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 dark:bg-[#34d399]" />
        </span>
        <span className="whitespace-nowrap">{SITE_META.availabilityText}</span>
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-700 dark:bg-[#34d399]/15 dark:text-[#34d399]">
          <MessageCircle className="h-3.5 w-3.5" />
        </span>
      </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
