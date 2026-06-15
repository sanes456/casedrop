'use client';

import React from 'react';
import { RARITY_STYLES } from './RarityColors';

interface RarityBadgeProps {
  rarity: number;
  size?: 'sm' | 'md' | 'lg';
}

export default function RarityBadge({ rarity, size = 'sm' }: RarityBadgeProps) {
  const style = RARITY_STYLES[rarity] || RARITY_STYLES[0];
  const sizes = { sm: 'text-[10px] px-1.5 py-0.5', md: 'text-xs px-2 py-0.5', lg: 'text-sm px-3 py-1' };

  return (
    <span
      className={`inline-block font-bold rounded ${sizes[size]}`}
      style={{
        color: style.color,
        backgroundColor: style.bg,
        border: `1px solid ${style.border}`,
        textShadow: `0 0 8px ${style.color}60`,
      }}
    >
      {style.name}
    </span>
  );
}
