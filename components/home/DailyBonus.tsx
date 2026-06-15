'use client';

import React, { useState, useCallback } from 'react';
import { useGame } from '@/context/GameContext';
import { useLocale } from '@/context/LocaleContext';
import Button from '@/components/ui/Button';
import StreakCounter from './StreakCounter';
import { formatGold } from '@/lib/utils';

export default function DailyBonus() {
  const { userData, dispatch, canClaimBonus, checkAndUnlockAchievements } = useGame();
  const { t } = useLocale();
  const [claimed, setClaimed] = useState(false);

  const handleClaim = useCallback(() => {
    if (!canClaimBonus) return;
    setClaimed(true);
    dispatch({ type: 'CLAIM_DAILY_BONUS' });
    setTimeout(() => checkAndUnlockAchievements(), 300);
  }, [canClaimBonus, dispatch, checkAndUnlockAchievements]);

  const nextStreak = !userData.lastLoginDate ? 1 : userData.streak + 1;
  const nextReward = 50 + Math.min(nextStreak, 30) * 15;
  const currentStreak = claimed ? nextStreak : userData.streak;

  return (
    <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 rounded-2xl p-5">
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div className="text-3xl">🎁</div>
        <div className="flex-1 text-center sm:text-left">
          <h3 className="text-lg font-bold text-white">{t('home.dailyBonus')}</h3>
          <p className="text-sm text-gray-400">
            {canClaimBonus && !claimed
              ? `${t('home.dailyBonusDesc')} ${t('home.dailyBonusNext', { gold: formatGold(nextReward) })}`
              : claimed
                ? t('home.dailyBonusClaimed')
                : t('home.dailyBonusWait')
            }
          </p>
          <div className="mt-2">
            <StreakCounter streak={currentStreak} />
          </div>
        </div>
        <Button
          onClick={handleClaim}
          disabled={!canClaimBonus || claimed}
          glowColor="rgba(251,191,36,0.5)"
        >
          {claimed ? t('home.claimed') : canClaimBonus ? t('home.claim') : t('home.claimed')}
        </Button>
      </div>
    </div>
  );
}
