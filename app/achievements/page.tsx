'use client';

import React from 'react';
import { useLocale } from '@/context/LocaleContext';
import AchievementList from '@/components/achievements/AchievementList';

export default function AchievementsPage() {
  const { t } = useLocale();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl md:text-3xl font-bold text-white">{t('achievements.title')}</h1>
      <AchievementList />
    </div>
  );
}
