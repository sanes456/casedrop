'use client';

import React from 'react';
import Link from 'next/link';
import { Case } from '@/types';
import { useLocale } from '@/context/LocaleContext';
import { formatGold } from '@/lib/utils';

interface CaseCardProps {
  caseData: Case;
}

export default function CaseCard({ caseData }: CaseCardProps) {
  const { t } = useLocale();

  return (
    <Link
      href={`/cases/${caseData.id}`}
      className="group relative bg-gray-900 rounded-xl border border-gray-800 overflow-hidden hover:border-yellow-500/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(251,191,36,0.1)]"
    >
      <div className="aspect-square flex items-center justify-center bg-gradient-to-b from-gray-800 to-gray-900 p-6">
        <svg
          viewBox="0 0 24 24"
          className="w-24 h-24 text-yellow-500/80 group-hover:text-yellow-400 transition-colors duration-300"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={caseData.image} />
          <circle cx="12" cy="12" r="3" fill="currentColor" opacity="0.2" />
        </svg>
      </div>

      <div className="p-4">
        <h3 className="font-bold text-white text-sm mb-2 group-hover:text-yellow-400 transition-colors">
          {t(`caseNames.${caseData.id}`)}
        </h3>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-yellow-400 text-sm font-bold">
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
            </svg>
            {formatGold(caseData.price)}
          </div>
          <span className="text-xs text-gray-500">{caseData.items.length} {t('cases.itemsCount')}</span>
        </div>
      </div>
    </Link>
  );
}
