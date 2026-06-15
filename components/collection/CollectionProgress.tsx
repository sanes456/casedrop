'use client';

import React from 'react';
import { useLocale } from '@/context/LocaleContext';
import { RARITY_STYLES } from '@/components/ui/RarityColors';
import { items } from '@/data/items';

interface CollectionProgressProps {
  collectedIds: Set<string>;
}

export default function CollectionProgress({ collectedIds }: CollectionProgressProps) {
  const { t } = useLocale();
  const rarityLabels = [t('rarity.common'), t('rarity.uncommon'), t('rarity.rare'), t('rarity.epic'), t('rarity.legendary'), t('rarity.mythic')];
  const total = items.length;
  const collected = collectedIds.size;
  const percent = total > 0 ? (collected / total) * 100 : 0;

  const rarityBreakdown = RARITY_STYLES.map((style, i) => {
    const rarityItems = items.filter(it => it.rarity === i);
    const collectedRarity = rarityItems.filter(it => collectedIds.has(it.id)).length;
    return { ...style, label: rarityLabels[i], total: rarityItems.length, collected: collectedRarity, percent: rarityItems.length > 0 ? (collectedRarity / rarityItems.length) * 100 : 0 };
  });

  return (
    <div className="space-y-6">
      <div className="bg-gray-900 rounded-xl border border-gray-800 p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-white font-bold">{t('collection.progress')}</h3>
          <span className="text-yellow-400 font-bold">{collected} / {total}</span>
        </div>
        <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 transition-all duration-500"
            style={{ width: `${percent}%` }}
          />
        </div>
        <p className="text-gray-500 text-sm mt-2 text-center">{percent.toFixed(1)}% {t('collection.complete')}</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {rarityBreakdown.map((rb, i) => (
          <div key={i} className="bg-gray-900 rounded-xl border border-gray-800 p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-bold" style={{ color: rb.color }}>{rb.label}</span>
              <span className="text-xs text-gray-400">{rb.collected}/{rb.total}</span>
            </div>
            <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${rb.percent}%`, backgroundColor: rb.color }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
