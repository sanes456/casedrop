'use client';

import React from 'react';
import { useGame } from '@/context/GameContext';
import InventoryGrid from '@/components/inventory/InventoryGrid';

export default function InventoryPage() {
  const { userData } = useGame();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-bold text-white">Inventory</h1>
        <span className="text-sm text-gray-500">{userData.inventory.length} items</span>
      </div>

      <InventoryGrid />
    </div>
  );
}
