'use client';

import React, { useMemo, useState } from 'react';
import { useLocale } from '@/context/LocaleContext';
import { items } from '@/data/items';
import { RARITY_STYLES } from '@/components/ui/RarityColors';
import { rarityColor, rarityName } from '@/lib/utils';
import WeaponIcon from '@/components/ui/WeaponIcon';

interface CollectionGridProps {
  collectedIds: Set<string>;
}

export default function CollectionGrid({ collectedIds }: CollectionGridProps) {
  const { t } = useLocale();
  const [filterRarity, setFilterRarity] = useState<number | null>(null);
  const rarityLabels = [t('rarity.common'), t('rarity.uncommon'), t('rarity.rare'), t('rarity.epic'), t('rarity.legendary'), t('rarity.mythic')];

  const displayed = useMemo(() => {
    let result = items;
    if (filterRarity !== null) {
      result = result.filter(i => i.rarity === filterRarity);
    }
    return result;
  }, [filterRarity]);

  return (
    <div className="space-y-4">
      <div className="flex gap-1.5 flex-wrap">
        <button
          onClick={() => setFilterRarity(null)}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
            filterRarity === null ? 'bg-white/10 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
          }`}
        >
          {t('collection.all')}
        </button>
        {RARITY_STYLES.map((style, i) => (
          <button
            key={i}
            onClick={() => setFilterRarity(i)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all`}
            style={{
              backgroundColor: filterRarity === i ? `${style.color}20` : 'rgb(31,41,55)',
              color: style.color,
              border: `1px solid ${filterRarity === i ? style.color : 'transparent'}`,
            }}
          >
            {rarityLabels[i]}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {displayed.map(item => {
          const collected = collectedIds.has(item.id);
          return (
            <div
              key={item.id}
              className={`rounded-xl border p-3 flex flex-col items-center gap-2 transition-all ${
                collected
                  ? 'bg-gray-900 border-opacity-30'
                  : 'bg-gray-900/50 border-gray-800 opacity-40'
              }`}
              style={{
                borderColor: collected ? `${rarityColor(item.rarity)}30` : undefined,
              }}
            >
              {collected ? (
                <WeaponIcon type={item.type} rarity={item.rarity} size={40} />
              ) : (
                <div className="w-10 h-10 flex items-center justify-center">
                  <span className="text-2xl text-gray-700">?</span>
                </div>
              )}
              <span className={`text-xs text-center leading-tight line-clamp-2 min-h-[2em] ${
                collected ? 'text-gray-300' : 'text-gray-600'
              }`}>
                {collected ? item.name : '???'}
              </span>
              <span className={`text-[10px] font-bold ${collected ? '' : 'text-gray-700'}`}
                style={{ color: collected ? rarityColor(item.rarity) : undefined }}>
                {collected ? rarityLabels[item.rarity] : '???'}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
