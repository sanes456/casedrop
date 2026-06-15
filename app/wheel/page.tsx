'use client';

import React from 'react';
import WheelOfFortune from '@/components/wheel/WheelOfFortune';

export default function WheelPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl md:text-3xl font-bold text-white text-center md:text-left">
        Wheel of Fortune
      </h1>

      <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6 md:p-8">
        <WheelOfFortune />
      </div>
    </div>
  );
}
