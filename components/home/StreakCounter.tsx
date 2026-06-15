'use client';

import React from 'react';

interface StreakCounterProps {
  streak: number;
}

export default function StreakCounter({ streak }: StreakCounterProps) {
  const dots = 7;
  const fireEmoji = streak >= 7 ? '🔥' : streak >= 3 ? '✨' : '⭐';

  return (
    <div className="flex items-center gap-2">
      <span className="text-lg">{fireEmoji}</span>
      <div className="flex gap-1">
        {Array.from({ length: dots }).map((_, i) => (
          <div
            key={i}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              i < streak
                ? 'bg-yellow-400 shadow-[0_0_6px_rgba(251,191,36,0.6)]'
                : 'bg-gray-700'
            }`}
          />
        ))}
      </div>
      <span className="text-sm text-gray-400 font-medium ml-1">
        {streak} day{streak !== 1 ? 's' : ''}
      </span>
    </div>
  );
}
