'use client';

import React from 'react';
import { useGame } from '@/context/GameContext';
import { useLocale } from '@/context/LocaleContext';
import InventoryGrid from '@/components/inventory/InventoryGrid';

export default function InventoryPage() {
  const { userData } = useGame();
  const { t } = useLocale();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-bold text-white">{t('inventory.title')}</h1>
        <span className="text-sm text-gray-500">{userData.inventory.length} {t('inventory.items')}</span>
      </div>

      <InventoryGrid />
    </div>
  );
}
