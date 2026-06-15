'use client';

import React from 'react';
import { Achievement } from '@/types';
import { useLocale } from '@/context/LocaleContext';

interface AchievementCardProps {
  achievement: Achievement;
  unlocked: boolean;
}

export default function AchievementCard({ achievement, unlocked }: AchievementCardProps) {
  const { t } = useLocale();

  return (
    <div
      className={`rounded-xl border p-4 flex items-center gap-4 transition-all ${
        unlocked
          ? 'bg-yellow-500/5 border-yellow-500/20'
          : 'bg-gray-900 border-gray-800 opacity-50'
      }`}
    >
      <div className={`text-3xl ${unlocked ? '' : 'grayscale'}`}>
        {achievement.icon}
      </div>
      <div className="flex-1">
        <h3 className={`font-bold ${unlocked ? 'text-white' : 'text-gray-500'}`}>
          {t(`achieve.${achievement.id}`)}
        </h3>
        <p className={`text-sm ${unlocked ? 'text-gray-400' : 'text-gray-600'}`}>
          {t(`achieveDesc.${achievement.id}`)}
        </p>
        <div className={`text-xs font-bold mt-1 ${unlocked ? 'text-yellow-400' : 'text-gray-600'}`}>
          {t('achievements.reward', { gold: achievement.reward })}
        </div>
      </div>
      <div>
        {unlocked ? (
          <span className="text-green-400 text-xl">✓</span>
        ) : (
          <span className="text-gray-600 text-xl">?</span>
        )}
      </div>
    </div>
  );
}
