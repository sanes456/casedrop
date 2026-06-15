'use client';

import React from 'react';
import { useLocale } from '@/context/LocaleContext';
import CaseGrid from '@/components/cases/CaseGrid';
import Banner from '@/components/ui/Banner';

export default function CasesPage() {
  const { t } = useLocale();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-bold text-white">{t('cases.title')}</h1>
        <span className="text-sm text-gray-500">20 {t('cases.available')}</span>
      </div>

      <Banner position="top" />

      <CaseGrid />
    </div>
  );
}
