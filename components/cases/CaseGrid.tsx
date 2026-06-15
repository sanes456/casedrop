'use client';

import React from 'react';
import { cases } from '@/data/cases';
import CaseCard from './CaseCard';

export default function CaseGrid() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {cases.map(c => (
        <CaseCard key={c.id} caseData={c} />
      ))}
    </div>
  );
}
