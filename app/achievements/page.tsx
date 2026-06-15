'use client';

import React from 'react';
import AchievementList from '@/components/achievements/AchievementList';

export default function AchievementsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl md:text-3xl font-bold text-white">Achievements</h1>
      <AchievementList />
    </div>
  );
}
