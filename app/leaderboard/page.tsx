'use client';

import React from 'react';
import { useLocale } from '@/context/LocaleContext';
import LeaderboardTable from '@/components/leaderboard/LeaderboardTable';

export default function LeaderboardPage() {
  const { t } = useLocale();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl md:text-3xl font-bold text-white">{t('leaderboard.title')}</h1>
      <div className="bg-gray-900 rounded-2xl border border-gray-800 p-4 md:p-6">
        <LeaderboardTable />
      </div>
    </div>
  );
}
