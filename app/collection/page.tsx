'use client';

import React, { useMemo } from 'react';
import { useGame } from '@/context/GameContext';
import { useLocale } from '@/context/LocaleContext';
import { items } from '@/data/items';
import CollectionProgress from '@/components/collection/CollectionProgress';
import CollectionGrid from '@/components/collection/CollectionGrid';

export default function CollectionPage() {
  const { userData } = useGame();
  const { t } = useLocale();

  const collectedIds = useMemo(() => {
    return new Set(userData.inventory.map(i => i.itemId));
  }, [userData.inventory]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-bold text-white">{t('collection.title')}</h1>
        <span className="text-sm text-gray-500">{collectedIds.size} / {items.length}</span>
      </div>

      <CollectionProgress collectedIds={collectedIds} />
      <CollectionGrid collectedIds={collectedIds} />
    </div>
  );
}
