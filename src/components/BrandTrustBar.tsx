import React, { useState } from 'react';
import { BrandLogo, ENTERPRISE_BRANDS } from '../data/siteData';

const BrandLogoTile: React.FC<{ brand: BrandLogo }> = ({ brand }) => {
  const [failed, setFailed] = useState(false);

  return (
    <div
      title={`${brand.name}: ${brand.subtitle}`}
      aria-label={`${brand.name} (${brand.subtitle})`}
      className="group flex h-16 w-44 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-3 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-400/70 hover:shadow-md dark:border-zinc-700/70 dark:bg-white/95 dark:hover:border-[#38bdf8]/70 sm:h-[72px] sm:w-48"
    >
      {!failed ? (
        brand.wordmarkText ? (
          <div className="flex items-center justify-center gap-2 transition-transform duration-300 group-hover:scale-105">
            <img
              src={brand.logoPath}
              alt={`${brand.name} icon`}
              loading="lazy"
              decoding="async"
              onError={() => setFailed(true)}
              className="h-7 w-auto object-contain"
            />
            <span className="bg-gradient-to-r from-[#1e3a8a] to-[#0284c7] bg-clip-text text-base font-black tracking-tight text-transparent">
              {brand.wordmarkText}
            </span>
          </div>
        ) : (
          <img
            src={brand.logoPath}
            alt={brand.name}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className={`max-h-10 max-w-full object-contain transition-transform duration-300 group-hover:scale-105 ${
              brand.invertOnLight ? 'invert hue-rotate-180' : ''
            }`}
          />
        )
      ) : (
        <span className="font-mono text-sm font-bold tracking-wider text-zinc-700">
          {brand.monogram}
        </span>
      )}
    </div>
  );
};

export const BrandTrustBar: React.FC = () => {
  // Duplicate array for seamless infinite ticker loop
  const tickerItems = [...ENTERPRISE_BRANDS, ...ENTERPRISE_BRANDS];

  return (
    <section
      aria-label="Corporate teams and direct partner brands engineered by Juned Shaikh"
      className="border-b border-slate-200/80 bg-gradient-to-b from-sky-50/60 via-white to-white py-9 dark:border-[#27272a]/70 dark:from-[#0e1524] dark:via-[#0b0e14] dark:to-[#0b0b0e]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex justify-center">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-1.5 text-center shadow-xs dark:border-[#38bdf8]/35 dark:bg-[#38bdf8]/10">
            <span className="h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-[#38bdf8] to-[#34d399]" />
            <p className="bg-gradient-to-r from-sky-700 via-zinc-900 to-emerald-700 bg-clip-text font-mono text-[11px] font-bold tracking-[0.14em] text-transparent uppercase dark:from-[#38bdf8] dark:via-white dark:to-[#34d399] sm:text-xs">
              Working Across Global Corporates &amp; Directly as a Technical Partner
            </p>
          </div>
        </div>
      </div>

      <div className="brand-marquee-wrapper relative overflow-hidden">
        {/* Left & Right edge gradients */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent dark:from-[#0b0b0e] sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent dark:from-[#0b0b0e] sm:w-28" />

        <div className="animate-brand-marquee flex items-center gap-4">
          {tickerItems.map((brand, idx) => (
            <BrandLogoTile key={`${brand.name}-${idx}`} brand={brand} />
          ))}
        </div>
      </div>
    </section>
  );
};
