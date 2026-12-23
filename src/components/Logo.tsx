import React from 'react';

interface LogoProps {
  showAvailability?: boolean;
  availabilityText?: string;
  href?: string;
  onNavigate?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const Logo: React.FC<LogoProps> = ({
  showAvailability = true,
  availabilityText = 'Available for New Projects',
  href = '#top',
  onNavigate,
}) => {
  return (
    <div className="flex items-center gap-3">
      <a
        href={href}
        onClick={onNavigate}
        className="group inline-flex items-center gap-2.5 focus:outline-none"
        aria-label="juned.pro home"
      >
        {/* Custom <juned.pro> SVG code-bracket mark */}
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0 transition-transform duration-300 group-hover:scale-105"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="junedLogoGrad" x1="4" y1="4" x2="32" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
          </defs>
          <rect
            x="1"
            y="1"
            width="34"
            height="34"
            rx="9"
            className="fill-white stroke-slate-200 transition-colors duration-300 group-hover:stroke-sky-400 dark:fill-[#111114] dark:stroke-[#27272a] dark:group-hover:stroke-[#38bdf8]/60"
            strokeWidth="1.5"
          />
          <path
            d="M13 12L7.5 18L13 24"
            stroke="url(#junedLogoGrad)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M23 12L28.5 18L23 24"
            stroke="url(#junedLogoGrad)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 10.5L16 25.5"
            className="stroke-zinc-700 dark:stroke-zinc-200"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>

        <div className="flex flex-col">
          <span className="font-mono text-base font-bold tracking-tight text-zinc-900 dark:text-white">
            <span className="text-sky-600 dark:text-[#38bdf8]">&lt;</span>
            juned
            <span className="text-emerald-600 dark:text-[#34d399]">.pro</span>
            <span className="text-sky-600 dark:text-[#38bdf8]">&gt;</span>
          </span>
        </div>
      </a>

      {showAvailability && (
        <div
          className="hidden items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-700 dark:border-emerald-500/25 dark:text-emerald-300 sm:inline-flex"
          title={availabilityText}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75 dark:bg-[#34d399]" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500 dark:bg-[#34d399]" />
          </span>
          <span>{availabilityText}</span>
        </div>
      )}
    </div>
  );
};
