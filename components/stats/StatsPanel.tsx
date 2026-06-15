'use client';

import React from 'react';
import { useGame } from '@/context/GameContext';
import { items } from '@/data/items';
import { formatGold, rarityColor, rarityName } from '@/lib/utils';
import { generateInventoryValue } from '@/lib/gameLogic';

export default function StatsPanel() {
  const { userData } = useGame();
  const { stats } = userData;

  const rarestItem = stats.rarestItem ? items.find(i => i.id === stats.rarestItem) : null;
  const invValue = generateInventoryValue(stats);

  const statCards = [
    { label: 'Cases Opened', value: stats.casesOpened.toLocaleString(), icon: '📦' },
    { label: 'Total Spent', value: `${formatGold(stats.totalSpent)} Gold`, icon: '💸' },
    { label: 'Total Earned', value: `${formatGold(stats.totalEarned)} Gold`, icon: '💰' },
    { label: 'Inventory Value', value: `${formatGold(invValue)} Gold`, icon: '💎' },
    { label: 'Unique Items', value: `${stats.uniqueItems} / 500`, icon: '🎯' },
    { label: 'Best Streak', value: `${stats.bestStreak} days`, icon: '🔥' },
    { label: 'Wheel Spins', value: stats.wheelSpins.toLocaleString(), icon: '🎡' },
    { label: 'Achievements', value: `${stats.achievementsUnlocked} / 30`, icon: '🏆' },
  ];

  const rarityStats = [
    { rarity: 0, label: 'Common', value: stats.commonFound },
    { rarity: 1, label: 'Uncommon', value: stats.uncommonFound },
    { rarity: 2, label: 'Rare', value: stats.rareFound },
    { rarity: 3, label: 'Epic', value: stats.epicFound },
    { rarity: 4, label: 'Legendary', value: stats.legendaryFound },
    { rarity: 5, label: 'Mythic', value: stats.mythicFound },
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
        {rarityStats.map(r => (
          <div
            key={r.rarity}
            className="bg-gray-900 rounded-xl border p-4 text-center"
            style={{ borderColor: `${rarityColor(r.rarity)}20` }}
          >
            <div className="text-lg font-bold" style={{ color: rarityColor(r.rarity) }}>
              {r.value}
            </div>
            <div className="text-xs text-gray-500 mt-1">{r.label}</div>
          </div>
        ))}
      </div>

      {rarestItem && (
        <div className="bg-gray-900 rounded-xl border border-gray-800 p-4 flex items-center gap-4">
          <span className="text-2xl">👑</span>
          <div>
            <p className="text-xs text-gray-500">Rarest Item Found</p>
            <p className="text-white font-bold">{rarestItem.name}</p>
            <p className="text-sm" style={{ color: rarityColor(rarestItem.rarity) }}>
              {rarityName(rarestItem.rarity)} &middot; {rarestItem.weapon}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
