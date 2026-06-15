'use client';

import React, { useMemo, useState } from 'react';
import { useGame } from '@/context/GameContext';
import { useLocale } from '@/context/LocaleContext';
import { items } from '@/data/items';
import { RARITY_STYLES } from '@/components/ui/RarityColors';
import InventoryItem from './InventoryItem';

export default function InventoryGrid() {
  const { userData } = useGame();
  const { t } = useLocale();
  const [filterRarity, setFilterRarity] = useState<number | null>(null);
  const [search, setSearch] = useState('');

  const userItems = useMemo(() => {
    const itemMap = new Map<string, number>();
    for (const inv of userData.inventory) {
      itemMap.set(inv.itemId, (itemMap.get(inv.itemId) || 0) + 1);
    }

    let result = Array.from(itemMap.entries()).map(([id, count]) => ({
      item: items.find(i => i.id === id)!,
      count,
    })).filter(e => e.item);

    if (filterRarity !== null) {
      result = result.filter(e => e.item.rarity === filterRarity);
    }

    if (search) {
      const s = search.toLowerCase();
      result = result.filter(e => e.item.name.toLowerCase().includes(s));
    }

    result.sort((a, b) => b.item.rarity - a.item.rarity);
    return result;
  }, [userData.inventory, filterRarity, search]);

  const rarityLabels = [t('rarity.common'), t('rarity.uncommon'), t('rarity.rare'), t('rarity.epic'), t('rarity.legendary'), t('rarity.mythic')];

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder={t('inventory.search')}
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500/50"
        />
        <div className="flex gap-1.5 flex-wrap">
          <button
            onClick={() => setFilterRarity(null)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              filterRarity === null
                ? 'bg-white/10 text-white'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            {t('inventory.all')}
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
      </div>

      {userItems.length === 0 ? (
        <div className="text-center py-16 text-gray-500">
          <div className="text-4xl mb-3">📭</div>
          <p className="text-lg">{t('inventory.noItems')}</p>
          <p className="text-sm mt-1">{t('inventory.noItemsHint')}</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
          {userItems.map(e => (
            <div key={e.item.id} className="relative">
              <InventoryItem item={e.item} />
              {e.count > 1 && (
                <span className="absolute top-1 right-1 bg-gray-900/90 text-xs text-gray-300 px-1.5 py-0.5 rounded border border-gray-700">
                  x{e.count}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
