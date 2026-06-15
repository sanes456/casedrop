'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import CaseOpening from '@/components/cases/CaseOpening';

export default function CaseDetailPage() {
  const params = useParams();
  const caseId = params.id as string;

  return <CaseOpening caseId={caseId} />;
}
