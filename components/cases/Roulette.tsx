'use client';

import React, { useEffect, useState, useRef } from 'react';
import { Item } from '@/types';
import { rarityColor } from '@/lib/utils';

interface RouletteProps {
  items: Item[];
  winningItem: Item;
  onComplete: () => void;
}

export default function Roulette({ items, winningItem, onComplete }: RouletteProps) {
  const [position, setPosition] = useState(0);
  const [spinning, setSpinning] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  const ITEM_WIDTH = 120;
  const GAP = 8;

  useEffect(() => {
    const itemIndex = items.findIndex(i => i.id === winningItem.id);
    const totalItems = items.length;

    const extraSpins = 5;
    const centerOffset = containerRef.current
      ? (containerRef.current.offsetWidth - ITEM_WIDTH) / 2
      : 0;

    const targetPosition = extraSpins * totalItems * (ITEM_WIDTH + GAP) + itemIndex * (ITEM_WIDTH + GAP);
    const startPosition = extraSpins * totalItems * (ITEM_WIDTH + GAP);
    const startTime = performance.now();
    const duration = 4000;

    function animate(time: number) {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const eased = 1 - Math.pow(1 - progress, 4);
      const currentPos = startPosition + (targetPosition - startPosition) * eased;

      setPosition(currentPos);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setSpinning(false);
        setTimeout(onComplete, 800);
      }
    }

    requestAnimationFrame(animate);
  }, [items, winningItem, onComplete]);

  const displayItems = [
    ...items.slice(-3),
    ...items,
    ...items,
    ...items,
    ...items,
    ...items,
    ...items.slice(0, 10),
  ];

  return (
    <div className="relative w-full overflow-hidden" ref={containerRef}>
      <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-gray-950 to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-gray-950 to-transparent z-10" />
      <div className="absolute left-1/2 top-0 bottom-0 w-[120px] -translate-x-1/2 border-x-2 border-yellow-400 z-10" />

      <div
        className="flex transition-none py-4"
        style={{
          transform: `translateX(${-position}px)`,
        }}
      >
        {displayItems.map((item, idx) => (
          <div
            key={`${item.id}-${idx}`}
            className="flex-shrink-0 w-[120px] mx-[4px] bg-gray-800 rounded-lg border border-gray-700 p-3 flex flex-col items-center justify-center gap-1"
            style={{
              borderColor: spinning ? 'transparent' : `${rarityColor(item.rarity)}40`,
              boxShadow: spinning ? 'none' : `0 0 10px ${rarityColor(item.rarity)}20`,
            }}
          >
            <span className="text-lg">🎯</span>
            <span className="text-[10px] text-gray-300 text-center leading-tight line-clamp-2">{item.name}</span>
            <span className="text-[8px]" style={{ color: rarityColor(item.rarity) }}>
              {['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary', 'Mythic'][item.rarity]}
            </span>
          </div>
        ))}
      </div>

      {spinning && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-black/50 backdrop-blur-sm px-6 py-3 rounded-full">
            <span className="text-yellow-400 font-bold text-lg animate-pulse">SPINNING...</span>
          </div>
        </div>
      )}
    </div>
  );
}
