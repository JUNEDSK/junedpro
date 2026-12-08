import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface SubHeroBentoProps {
  onOpenConceptModal: () => void;
}

export const SubHeroBento: React.FC<SubHeroBentoProps> = ({ onOpenConceptModal }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.3 }}
      className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:grid-rows-2"
    >
      {/* CARD 1: Large Featured Left Bento Card (Spans 2 rows on desktop) */}
      <a
        href="#experience"
        className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-sky-200/70 bg-gradient-to-br from-sky-50/95 via-white/95 to-emerald-50/85 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_16px_36px_-16px_rgba(14,165,233,0.18)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/80 hover:shadow-xl hover:shadow-sky-500/15 dark:border-slate-700/60 dark:from-[#172133]/90 dark:via-[#141722]/95 dark:to-[#112221]/90 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_22px_48px_-18px_rgba(0,0,0,0.85)] dark:hover:border-[#38bdf8]/60 sm:p-7 lg:col-span-6 lg:row-span-2 lg:min-h-[340px]"
      >
        {/* Ambient corner glow orb */}
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-sky-400/15 blur-3xl transition-opacity duration-500 group-hover:opacity-100 dark:bg-[#38bdf8]/15" />
        {/* Subtle decorative concentric rings like reference */}
        <div className="pointer-events-none absolute -top-20 -right-20 h-80 w-80 rounded-full border border-sky-500/10 dark:border-sky-400/10" />
        <div className="pointer-events-none absolute -top-8 -right-8 h-56 w-56 rounded-full border border-emerald-500/10 dark:border-emerald-400/10" />

        {/* Top Badge + 3D Isometric Illustration */}
        <div className="relative flex items-start justify-between gap-4">
          <span className="inline-flex items-center rounded-full border border-slate-200/90 bg-white/95 px-3 py-1 text-xs font-semibold text-zinc-700 shadow-xs dark:border-zinc-700/80 dark:bg-zinc-900/90 dark:text-zinc-200">
            Most in demand
          </span>

          {/* 3D Isometric Engineering Platform Illustration */}
          <div className="relative -mt-2 -mr-2 h-40 w-44 shrink-0 transition-transform duration-500 group-hover:scale-105 group-hover:-translate-y-1 sm:h-48 sm:w-56">
            <svg
              viewBox="0 0 240 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-full w-full drop-shadow-[0_18px_22px_rgba(14,165,233,0.18)] dark:drop-shadow-[0_20px_24px_rgba(0,0,0,0.65)]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="bentoBaseTop" x1="40" y1="115" x2="200" y2="165" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#1e293b" />
                  <stop offset="100%" stopColor="#0f172a" />
                </linearGradient>
                <linearGradient id="bentoAccent" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#34d399" />
                </linearGradient>
                <linearGradient id="bentoGlass" x1="65" y1="30" x2="180" y2="135" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#1e293b" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#09090b" stopOpacity="0.98" />
                </linearGradient>
              </defs>

              <ellipse cx="122" cy="172" rx="82" ry="16" fill="rgba(15, 23, 42, 0.14)" />
              <path d="M36 135 L122 174 L208 135 L208 147 L122 186 L36 147 Z" fill="#09090b" />
              <path
                d="M122 96 L208 135 L122 174 L36 135 Z"
                fill="url(#bentoBaseTop)"
                stroke="#38bdf8"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
              <path d="M62 135 L122 162 L182 135" stroke="url(#bentoAccent)" strokeWidth="2.5" strokeLinecap="round" />

              <path d="M56 108 L76 117 L76 139 L56 130 Z" fill="#0284c7" />
              <path d="M76 117 L96 108 L96 130 L76 139 Z" fill="#0369a1" />
              <path d="M76 99 L96 108 L76 117 L56 108 Z" fill="#38bdf8" />

              <path d="M150 108 L170 117 L170 139 L150 130 Z" fill="#059669" />
              <path d="M170 117 L190 108 L190 130 L170 139 Z" fill="#047857" />
              <path d="M170 99 L190 108 L170 117 L150 108 Z" fill="#34d399" />

              <g transform="translate(0, -4)">
                <rect
                  x="72"
                  y="24"
                  width="112"
                  height="86"
                  rx="12"
                  fill="url(#bentoGlass)"
                  stroke="rgba(56, 189, 248, 0.55)"
                  strokeWidth="1.5"
                />
                <circle cx="86" cy="37" r="2.5" fill="#fb7185" />
                <circle cx="95" cy="37" r="2.5" fill="#fbbf24" />
                <circle cx="104" cy="37" r="2.5" fill="#34d399" />
                <rect x="118" y="34" width="52" height="5" rx="2.5" fill="#334155" />

                <rect x="84" y="49" width="40" height="22" rx="5" fill="#1e293b" stroke="#334155" />
                <rect x="90" y="55" width="20" height="4" rx="2" fill="#38bdf8" />
                <rect x="90" y="62" width="28" height="3" rx="1.5" fill="#64748b" />

                <rect x="130" y="49" width="42" height="22" rx="5" fill="#1e293b" stroke="#334155" />
                <rect x="136" y="55" width="18" height="4" rx="2" fill="#34d399" />
                <rect x="136" y="62" width="26" height="3" rx="1.5" fill="#64748b" />

                <path
                  d="M84 96 Q 102 82, 118 89 T 148 78 T 172 82"
                  stroke="url(#bentoAccent)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>

              <g transform="translate(30, 38)">
                <rect
                  x="0"
                  y="0"
                  width="46"
                  height="34"
                  rx="9"
                  fill="#0f172a"
                  stroke="#38bdf8"
                  strokeWidth="1.5"
                />
                <path d="M16 12 L10 17 L16 22" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M30 12 L36 17 L30 22" stroke="#34d399" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M25 10 L21 24" stroke="#f8fafc" strokeWidth="1.8" strokeLinecap="round" />
              </g>

              <g transform="translate(154, 10)">
                <rect x="0" y="0" width="44" height="24" rx="12" fill="url(#bentoAccent)" />
                <path
                  d="M14 12 L18 16 L28 8"
                  stroke="#09090b"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            </svg>
          </div>
        </div>

        {/* Bottom Copy & Action Link */}
        <div className="relative mt-4 max-w-md">
          <div className="font-mono text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-3xl">
            <span className="text-sky-600 dark:text-[#38bdf8]">9+</span> Years
          </div>
          <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-[1.75rem]">
            Production UI/UX &amp; Frontend
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Enterprise portals, high-converting D2C storefronts &amp; custom web apps engineered across
            India, UAE, US &amp; UK.
          </p>
          <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-zinc-900 transition-colors group-hover:text-sky-600 dark:text-zinc-100 dark:group-hover:text-[#38bdf8]">
            <span>Explore career &amp; craft</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </a>

      {/* CARD 2: Top-Right Wide Card (15+ Live Sites) */}
      <a
        href="#work"
        className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-br from-white/95 via-slate-50/90 to-sky-50/85 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_14px_32px_-16px_rgba(15,23,42,0.12)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/80 hover:shadow-lg hover:shadow-sky-500/15 dark:border-slate-700/60 dark:from-[#191d2b]/90 dark:via-[#141720]/95 dark:to-[#112030]/90 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_20px_42px_-18px_rgba(0,0,0,0.85)] dark:hover:border-[#38bdf8]/60 lg:col-span-6"
      >
        <div className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-sky-400/15 blur-2xl dark:bg-[#38bdf8]/15" />
        <div className="relative flex items-start justify-between gap-4">
          <span className="inline-flex items-center rounded-full border border-slate-200/90 bg-white px-3 py-1 font-mono text-[11px] font-semibold text-zinc-700 shadow-xs dark:border-zinc-700/80 dark:bg-zinc-900/90 dark:text-zinc-200">
            15+ live sites
          </span>

          {/* 3D Global Deployments Illustration */}
          <div className="-mt-3 -mr-2 h-24 w-36 shrink-0 transition-transform duration-500 group-hover:scale-105 sm:h-28 sm:w-44">
            <svg
              viewBox="0 0 180 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-full w-full drop-shadow-[0_12px_16px_rgba(14,165,233,0.18)] dark:drop-shadow-[0_14px_18px_rgba(0,0,0,0.65)]"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="globeGrad" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="55%" stopColor="#0284c7" />
                  <stop offset="100%" stopColor="#0f172a" />
                </radialGradient>
              </defs>
              <ellipse cx="95" cy="108" rx="46" ry="8" fill="rgba(15, 23, 42, 0.14)" />
              <circle cx="95" cy="58" r="38" fill="url(#globeGrad)" />
              <ellipse cx="95" cy="58" rx="38" ry="15" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" transform="rotate(-14 95 58)" />
              <ellipse cx="95" cy="58" rx="18" ry="38" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
              <rect x="26" y="42" width="54" height="36" rx="7" fill="#0f172a" stroke="#34d399" strokeWidth="1.4" />
              <rect x="33" y="50" width="24" height="4" rx="2" fill="#34d399" />
              <rect x="33" y="58" width="38" height="3" rx="1.5" fill="#475569" />
              <rect x="33" y="64" width="30" height="3" rx="1.5" fill="#475569" />
              <circle cx="122" cy="34" r="7" fill="#34d399" stroke="#09090b" strokeWidth="2" />
              <circle cx="136" cy="64" r="6" fill="#38bdf8" stroke="#09090b" strokeWidth="2" />
              <circle cx="96" cy="24" r="5" fill="#a78bfa" stroke="#09090b" strokeWidth="1.5" />
            </svg>
          </div>
        </div>

        <div className="relative mt-2 flex items-end justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-white sm:text-xl">
              Global Deployments
            </h3>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
              Battle-tested across India, UAE, EU, US &amp; UK
            </p>
          </div>

          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-zinc-700 transition-all duration-300 group-hover:border-transparent group-hover:bg-gradient-to-br group-hover:from-[#38bdf8] group-hover:to-[#34d399] group-hover:text-zinc-950 dark:border-zinc-700/80 dark:bg-zinc-800/80 dark:text-zinc-300">
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </a>

      {/* CARD 3: Bottom-Right Left Card (98+ PageSpeed) */}
      <a
        href="#services-extra"
        className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-br from-white/95 via-slate-50/90 to-emerald-50/85 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_14px_32px_-16px_rgba(15,23,42,0.12)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/80 hover:shadow-lg hover:shadow-emerald-500/15 dark:border-slate-700/60 dark:from-[#161c22]/90 dark:via-[#13171d]/95 dark:to-[#102420]/90 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_20px_42px_-18px_rgba(0,0,0,0.85)] dark:hover:border-[#34d399]/60 lg:col-span-3"
      >
        <div className="pointer-events-none absolute -right-10 -bottom-10 h-32 w-32 rounded-full bg-emerald-400/15 blur-2xl dark:bg-[#34d399]/15" />
        <div className="relative flex items-start justify-between gap-2">
          <span className="inline-flex items-center rounded-full border border-slate-200/90 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-zinc-700 shadow-xs dark:border-zinc-700/80 dark:bg-zinc-900/90 dark:text-zinc-200">
            98+
          </span>

          {/* 3D Performance Gauge Illustration */}
          <div className="-mt-1 -mr-1 h-20 w-24 shrink-0 transition-transform duration-500 group-hover:scale-105">
            <svg
              viewBox="0 0 110 90"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-full w-full drop-shadow-[0_10px_14px_rgba(16,185,129,0.2)] dark:drop-shadow-[0_12px_16px_rgba(0,0,0,0.65)]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="speedGaugeGrad" x1="15" y1="70" x2="95" y2="20" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#34d399" />
                </linearGradient>
              </defs>
              <ellipse cx="56" cy="79" rx="34" ry="6" fill="rgba(15, 23, 42, 0.14)" />
              <circle cx="56" cy="45" r="32" fill="#0f172a" stroke="#334155" strokeWidth="3" />
              <circle
                cx="56"
                cy="45"
                r="23"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="6"
                strokeDasharray="110 144"
                strokeLinecap="round"
                transform="rotate(135 56 45)"
              />
              <circle
                cx="56"
                cy="45"
                r="23"
                stroke="url(#speedGaugeGrad)"
                strokeWidth="6"
                strokeDasharray="104 144"
                strokeLinecap="round"
                transform="rotate(135 56 45)"
              />
              <path d="M56 45 L71 30" stroke="#f8fafc" strokeWidth="2.8" strokeLinecap="round" />
              <circle cx="56" cy="45" r="4.5" fill="#34d399" />
            </svg>
          </div>
        </div>

        <div className="relative mt-2 flex items-end justify-between gap-2">
          <div>
            <h3 className="text-base font-bold tracking-tight text-zinc-900 dark:text-white sm:text-lg">
              PageSpeed
            </h3>
            <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
              Core Web Vitals ready
            </p>
          </div>

          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-zinc-700 transition-all duration-300 group-hover:border-transparent group-hover:bg-gradient-to-br group-hover:from-[#38bdf8] group-hover:to-[#34d399] group-hover:text-zinc-950 dark:border-zinc-700/80 dark:bg-zinc-800/80 dark:text-zinc-300">
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </a>

      {/* CARD 4: Bottom-Right Right Card (48–72 Hrs Concept) */}
      <button
        type="button"
        onClick={onOpenConceptModal}
        className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-br from-white/95 via-slate-50/90 to-violet-50/85 p-5 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_14px_32px_-16px_rgba(15,23,42,0.12)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/80 hover:shadow-lg hover:shadow-violet-500/15 dark:border-slate-700/60 dark:from-[#1a1828]/90 dark:via-[#141520]/95 dark:to-[#161a2e]/90 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_20px_42px_-18px_rgba(0,0,0,0.85)] dark:hover:border-[#38bdf8]/60 lg:col-span-3"
      >
        <div className="pointer-events-none absolute -right-10 -bottom-10 h-32 w-32 rounded-full bg-violet-400/15 blur-2xl dark:bg-violet-500/15" />
        <div className="relative flex w-full items-start justify-between gap-2">
          <span className="inline-flex items-center rounded-full border border-slate-200/90 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-zinc-700 shadow-xs dark:border-zinc-700/80 dark:bg-zinc-900/90 dark:text-zinc-200">
            48–72 hrs
          </span>

          {/* 3D Rapid Concept Rocket / Bolt Card Illustration */}
          <div className="-mt-1 -mr-1 h-20 w-24 shrink-0 transition-transform duration-500 group-hover:scale-105">
            <svg
              viewBox="0 0 110 90"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-full w-full drop-shadow-[0_10px_14px_rgba(139,92,246,0.2)] dark:drop-shadow-[0_12px_16px_rgba(0,0,0,0.65)]"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="boltCardGrad" x1="25" y1="15" x2="85" y2="75" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="50%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#34d399" />
                </linearGradient>
              </defs>
              <ellipse cx="56" cy="79" rx="30" ry="6" fill="rgba(15, 23, 42, 0.14)" />
              <rect
                x="24"
                y="14"
                width="62"
                height="56"
                rx="14"
                fill="#0f172a"
                stroke="#475569"
                strokeWidth="1.8"
              />
              <rect x="33" y="23" width="44" height="6" rx="3" fill="#1e293b" />
              <path
                d="M59 27 L44 46 H55 L52 61 L68 41 H57 L59 27 Z"
                fill="url(#boltCardGrad)"
              />
            </svg>
          </div>
        </div>

        <div className="relative mt-2 flex w-full items-end justify-between gap-2">
          <div>
            <h3 className="text-base font-bold tracking-tight text-zinc-900 dark:text-white sm:text-lg">
              First Concept
            </h3>
            <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
              AI-accelerated delivery
            </p>
          </div>

          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#38bdf8] to-[#34d399] text-zinc-950 shadow-md shadow-[#38bdf8]/25 transition-transform duration-300 group-hover:scale-105">
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </button>
    </motion.div>
  );
};
