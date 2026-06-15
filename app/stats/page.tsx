'use client';

import React from 'react';
import StatsPanel from '@/components/stats/StatsPanel';

export default function StatsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl md:text-3xl font-bold text-white">Statistics</h1>
      <StatsPanel />
    </div>
  );
}
