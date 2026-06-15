'use client';

import React, { useState, useCallback } from 'react';
import { useGame } from '@/context/GameContext';
import { items } from '@/data/items';
import { cases } from '@/data/cases';
import { openCase } from '@/lib/gameLogic';
import { formatGold, rarityColor, rarityName } from '@/lib/utils';
import Button from '@/components/ui/Button';
import Banner from '@/components/ui/Banner';
import Roulette from './Roulette';
import WeaponIcon from '@/components/ui/WeaponIcon';

interface CaseOpeningProps {
  caseId: string;
}

export default function CaseOpening({ caseId }: CaseOpeningProps) {
  const { userData, dispatch, checkAndUnlockAchievements } = useGame();
  const [isOpening, setIsOpening] = useState(false);
  const [wonItem, setWonItem] = useState<string | null>(null);
  const [showRoulette, setShowRoulette] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const caseData = cases.find(c => c.id === caseId);
  const caseItems = items.filter(i => i.caseId === caseId);

  const handleOpen = useCallback(() => {
    if (!caseData || userData.gold < caseData.price) return;

    dispatch({ type: 'SPEND_GOLD', payload: { amount: caseData.price } });
    setIsOpening(true);
    setShowRoulette(true);
    setShowResult(false);

    const result = openCase(userData, caseId);
    setWonItem(result.wonItem.id);

    setTimeout(() => {
      dispatch({ type: 'OPEN_CASE', payload: { caseId } });
    }, 100);
  }, [caseData, userData, caseId, dispatch]);

  const handleRouletteComplete = useCallback(() => {
    setShowRoulette(false);
    setShowResult(true);
    setIsOpening(false);
    setTimeout(() => checkAndUnlockAchievements(), 500);
  }, [checkAndUnlockAchievements]);

  const wonItemData = wonItem ? items.find(i => i.id === wonItem) : null;

  if (!caseData) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl text-gray-400">Case not found</h2>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-gray-900 rounded-2xl border border-gray-800 p-6 md:p-8">
        <div className="flex flex-col md:flex-row items-center gap-6 mb-8">
          <div className="w-32 h-32 bg-gradient-to-b from-gray-800 to-gray-900 rounded-2xl flex items-center justify-center border border-gray-700">
            <svg viewBox="0 0 24 24" className="w-20 h-20 text-yellow-500/80" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d={caseData.image} />
              <circle cx="12" cy="12" r="3" fill="currentColor" opacity="0.2" />
            </svg>
          </div>

          <div className="text-center md:text-left">
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">{caseData.name}</h1>
            <p className="text-gray-400 text-sm mb-3">{caseData.items.length} items available</p>
            <div className="flex items-center gap-2 justify-center md:justify-start text-yellow-400 font-bold text-lg">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
              </svg>
              {formatGold(caseData.price)}
            </div>
          </div>

          <div className="md:ml-auto">
            <Button
              size="lg"
              onClick={handleOpen}
              disabled={isOpening || userData.gold < caseData.price}
              glowColor="rgba(251,191,36,0.5)"
            >
              {userData.gold < caseData.price ? 'Not enough Gold' : isOpening ? 'Opening...' : 'Open Case'}
            </Button>
          </div>
        </div>

        {showRoulette && wonItemData && (
          <div className="mb-6">
            <Roulette
              items={caseItems}
              winningItem={wonItemData}
              onComplete={handleRouletteComplete}
            />
          </div>
        )}

        {showResult && wonItemData && (
          <div className="text-center py-8">
            <div
              className="inline-flex flex-col items-center gap-4 p-8 rounded-2xl"
              style={{
                backgroundColor: `${rarityColor(wonItemData.rarity)}10`,
                border: `2px solid ${rarityColor(wonItemData.rarity)}40`,
                boxShadow: `0 0 40px ${rarityColor(wonItemData.rarity)}20`,
              }}
            >
              <WeaponIcon type={wonItemData.type} rarity={wonItemData.rarity} size={80} />
              <h2 className="text-2xl font-bold text-white">{wonItemData.name}</h2>
              <span
                className="text-lg font-bold"
                style={{ color: rarityColor(wonItemData.rarity), textShadow: `0 0 20px ${rarityColor(wonItemData.rarity)}60` }}
              >
                {rarityName(wonItemData.rarity)}
              </span>
              <span className="text-gray-400 text-sm">{wonItemData.weapon}</span>
              <div className="pt-4">
                <Button onClick={() => { setShowResult(false); setWonItem(null); }}>
                  Continue
                </Button>
              </div>
            </div>
          </div>
        )}

        {!showRoulette && !showResult && (
          <div className="mt-4">
            <Banner position="after-open" />
          </div>
        )}
      </div>
    </div>
  );
}
