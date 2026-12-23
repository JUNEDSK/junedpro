import React from 'react';

// 'collapsed' = clean vertical spacing only (production default until an ad network approves the site)
// 'reserved' = subtle dashed preview box for testing layout spacing locally
// 'live' = renders network snippet once approved (AdSense / Carbon Ads / EthicalAds)
export const AD_SLOT_MODE: 'collapsed' | 'reserved' | 'live' = 'collapsed';

export type AdSlotId = 'free-top-banner' | 'free-mid-content' | 'free-bottom-banner';

interface AdSlotProps {
  id: AdSlotId;
  className?: string;
}

const SLOT_HEIGHT_CLASS: Record<AdSlotId, string> = {
  'free-top-banner': 'min-h-[50px] md:min-h-[90px]',
  'free-mid-content': 'min-h-[100px] md:min-h-[90px]',
  'free-bottom-banner': 'min-h-[90px]',
};

export const AdSlot: React.FC<AdSlotProps> = ({ id, className = '' }) => {
  if (AD_SLOT_MODE === 'collapsed') {
    return <div className={`my-8 ${className}`} data-ad-slot={id} aria-hidden="true" />;
  }

  if (AD_SLOT_MODE === 'reserved') {
    return (
      <div
        data-ad-slot={id}
        className={`my-8 flex w-full items-center justify-center rounded-xl border border-dashed border-slate-300/80 bg-slate-100/50 px-4 py-3 text-center font-mono text-xs text-zinc-500 dark:border-zinc-700/80 dark:bg-zinc-900/40 dark:text-zinc-400 ${SLOT_HEIGHT_CLASS[id]} ${className}`}
      >
        Reserved Ad Slot - {id}
      </div>
    );
  }

  // Future live ad network snippet (Google AdSense / Carbon Ads / EthicalAds) goes here once approved.
  return (
    <div
      data-ad-slot={id}
      className={`my-8 flex w-full items-center justify-center ${SLOT_HEIGHT_CLASS[id]} ${className}`}
    />
  );
};
