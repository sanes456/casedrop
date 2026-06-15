'use client';

import React from 'react';
import FeaturedCases from '@/components/home/FeaturedCases';
import DailyBonus from '@/components/home/DailyBonus';

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="text-center py-8 md:py-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-3">
          <span className="bg-gradient-to-r from-yellow-400 via-orange-400 to-red-500 bg-clip-text text-transparent">
            CaseDrop
          </span>
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          Open cases, collect Standoff 2 skins, spin the wheel, and complete achievements.
          No real money. Just fun.
        </p>
      </section>

      <DailyBonus />

      <FeaturedCases />

      <section className="text-center text-sm text-gray-600 py-8 border-t border-gray-800">
        <p>This is a free simulator. No real money gambling involved.</p>
        <p>All items are virtual and have no real-world value.</p>
      </section>
    </div>
  );
}
