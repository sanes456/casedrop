'use client';

import React from 'react';
import { useLocale } from '@/context/LocaleContext';

interface BannerProps {
  position: 'top' | 'bottom' | 'after-open';
}

export default function Banner({ position }: BannerProps) {
  const { t } = useLocale();
  const dimensions = position === 'after-open'
    ? 'w-full max-w-md h-24'
    : 'w-full max-w-[728px] h-20 md:h-24';

  return (
    <div className={`mx-auto ${dimensions} bg-gray-800/50 rounded-xl border border-gray-700/50 flex items-center justify-center overflow-hidden`}>
      <div className="text-center px-4">
        <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">{t('banner.advertisement')}</div>
        <div className="text-gray-600 text-sm">
          <ins
            className="adsbygoogle"
            style={{ display: 'block' }}
            data-ad-client="ca-pub-xxxxxxxxxxxxxx"
            data-ad-slot="xxxxxxxxxx"
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        </div>
      </div>
    </div>
  );
}
