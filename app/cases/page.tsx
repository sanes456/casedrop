'use client';

import React from 'react';
import CaseGrid from '@/components/cases/CaseGrid';
import Banner from '@/components/ui/Banner';

export default function CasesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl md:text-3xl font-bold text-white">All Cases</h1>
        <span className="text-sm text-gray-500">20 cases available</span>
      </div>

      <Banner position="top" />

      <CaseGrid />
    </div>
  );
}
