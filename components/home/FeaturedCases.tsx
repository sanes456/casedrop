'use client';

import React from 'react';
import { useLocale } from '@/context/LocaleContext';
import { cases } from '@/data/cases';
import CaseCard from '@/components/cases/CaseCard';

export default function FeaturedCases() {
  const { t } = useLocale();
  const featured = cases.slice(0, 6);

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white">{t('home.featuredCases')}</h2>
        <a href="/cases" className="text-sm text-yellow-400 hover:text-yellow-300 transition-colors">
          {t('home.viewAll')} &rarr;
        </a>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {featured.map(c => (
          <CaseCard key={c.id} caseData={c} />
        ))}
      </div>
    </section>
  );
}
