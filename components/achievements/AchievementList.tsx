'use client';

import React from 'react';
import { useGame } from '@/context/GameContext';
import { useLocale } from '@/context/LocaleContext';
import { achievements } from '@/data/achievements';
import AchievementCard from './AchievementCard';

export default function AchievementList() {
  const { userData } = useGame();
  const { t } = useLocale();

  const unlocked = userData.unlockedAchievements;
  const total = achievements.length;

  return (
    <div className="space-y-4">
      <div className="bg-gray-900 rounded-xl border border-gray-800 p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-white font-bold">{t('achievements.progress')}</h3>
          <span className="text-yellow-400 font-bold">{unlocked.length} / {total}</span>
        </div>
        <div className="w-full bg-gray-800 rounded-full h-2.5 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 transition-all duration-500"
            style={{ width: `${(unlocked.length / total) * 100}%` }}
          />
        </div>
      </div>

      <div className="grid gap-3">
        {achievements.map(a => (
          <AchievementCard
            key={a.id}
            achievement={a}
            unlocked={unlocked.includes(a.id)}
          />
        ))}
      </div>
    </div>
  );
}
