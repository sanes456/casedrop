'use client';

import React from 'react';
import { Item } from '@/types';
import { useLocale } from '@/context/LocaleContext';
import { rarityColor } from '@/lib/utils';
import WeaponIcon from '@/components/ui/WeaponIcon';

interface InventoryItemProps {
  item: Item;
}

export default function InventoryItem({ item }: InventoryItemProps) {
  const { t } = useLocale();
  const rarityLabels = [t('rarity.common'), t('rarity.uncommon'), t('rarity.rare'), t('rarity.epic'), t('rarity.legendary'), t('rarity.mythic')];

  return (
    <div
      className="bg-gray-900 rounded-xl border p-3 flex flex-col items-center gap-2 transition-all duration-200 hover:scale-105 hover:z-10"
      style={{
        borderColor: `${rarityColor(item.rarity)}30`,
        boxShadow: `0 0 10px ${rarityColor(item.rarity)}10`,
      }}
    >
      <WeaponIcon type={item.type} rarity={item.rarity} size={48} />
      <span className="text-xs text-gray-300 text-center leading-tight line-clamp-2 min-h-[2em]">
        {item.name}
      </span>
      <span className="text-[10px] font-bold" style={{ color: rarityColor(item.rarity) }}>
        {rarityLabels[item.rarity]}
      </span>
    </div>
  );
}
