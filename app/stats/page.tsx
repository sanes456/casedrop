'use client';

import React from 'react';
import { useLocale } from '@/context/LocaleContext';
import StatsPanel from '@/components/stats/StatsPanel';

export default function StatsPage() {
  const { t } = useLocale();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl md:text-3xl font-bold text-white">{t('stats.title')}</h1>
      <StatsPanel />
    </div>
  );
}
