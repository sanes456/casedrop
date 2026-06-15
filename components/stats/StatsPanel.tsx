'use client';

import React from 'react';
import { useGame } from '@/context/GameContext';
import { useLocale } from '@/context/LocaleContext';
import { items } from '@/data/items';
import { formatGold, rarityColor } from '@/lib/utils';
import { generateInventoryValue } from '@/lib/gameLogic';

export default function StatsPanel() {
  const { userData } = useGame();
  const { t } = useLocale();
  const { stats } = userData;

  const rarestItem = stats.rarestItem ? items.find(i => i.id === stats.rarestItem) : null;
  const invValue = generateInventoryValue(stats);

  const rarityLabels = [t('rarity.common'), t('rarity.uncommon'), t('rarity.rare'), t('rarity.epic'), t('rarity.legendary'), t('rarity.mythic')];

  const statCards = [
    { label: t('stats.casesOpened'), value: stats.casesOpened.toLocaleString(), icon: '📦' },
    { label: t('stats.totalSpent'), value: `${formatGold(stats.totalSpent)} ${t('gold')}`, icon: '💸' },
    { label: t('stats.totalEarned'), value: `${formatGold(stats.totalEarned)} ${t('gold')}`, icon: '💰' },
    { label: t('stats.inventoryValue'), value: `${formatGold(invValue)} ${t('gold')}`, icon: '💎' },
    { label: t('stats.uniqueItems'), value: `${stats.uniqueItems} / 600`, icon: '🎯' },
    { label: t('stats.bestStreak'), value: `${stats.bestStreak} ${stats.bestStreak === 1 ? t('home.day') : t('home.days')}`, icon: '🔥' },
    { label: t('stats.wheelSpins'), value: stats.wheelSpins.toLocaleString(), icon: '🎡' },
    { label: t('stats.achievementsUnlocked'), value: `${stats.achievementsUnlocked} / 30`, icon: '🏆' },
  ];

  const rarityStats = [
    { rarity: 0, value: stats.commonFound },
    { rarity: 1, value: stats.uncommonFound },
    { rarity: 2, value: stats.rareFound },
    { rarity: 3, value: stats.epicFound },
    { rarity: 4, value: stats.legendaryFound },
    { rarity: 5, value: stats.mythicFound },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statCards.map(card => (
          <div key={card.label} className="bg-gray-900 rounded-xl border border-gray-800 p-4 text-center">
            <div className="text-2xl mb-2">{card.icon}</div>
            <div className="text-2xl font-bold text-white mb-1">{card.value}</div>
            <div className="text-xs text-gray-500">{card.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {rarityStats.map((r, i) => (
          <div
            key={r.rarity}
            className="bg-gray-900 rounded-xl border p-4 text-center"
            style={{ borderColor: `${rarityColor(r.rarity)}20` }}
          >
            <div className="text-lg font-bold" style={{ color: rarityColor(r.rarity) }}>
              {r.value}
            </div>
            <div className="text-xs text-gray-500 mt-1">{rarityLabels[i]}</div>
          </div>
        ))}
      </div>

      {rarestItem && (
        <div className="bg-gray-900 rounded-xl border border-gray-800 p-4 flex items-center gap-4">
          <span className="text-2xl">👑</span>
          <div>
            <p className="text-xs text-gray-500">{t('stats.rarestItem')}</p>
            <p className="text-white font-bold">{rarestItem.name}</p>
            <p className="text-sm" style={{ color: rarityColor(rarestItem.rarity) }}>
              {rarityLabels[rarestItem.rarity]} &middot; {rarestItem.weapon}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
