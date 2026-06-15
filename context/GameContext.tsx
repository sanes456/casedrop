'use client';

import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { UserData, UserStats, Item } from '@/types';
import { DEFAULT_GOLD } from '@/lib/constants';
import { claimDailyBonus, canClaimDailyBonus, openCase, checkAchievements } from '@/lib/gameLogic';
import { achievements } from '@/data/achievements';
import { items } from '@/data/items';

const defaultStats: UserStats = {
  casesOpened: 0,
  totalSpent: 0,
  totalEarned: 0,
  mythicFound: 0,
  legendaryFound: 0,
  epicFound: 0,
  rareFound: 0,
  uncommonFound: 0,
  commonFound: 0,
  rarestItem: null,
  uniqueItems: 0,
  wheelSpins: 0,
  wheelJackpots: 0,
  bestStreak: 0,
  achievementsUnlocked: 0,
  goldEarnedFromWheel: 0,
  goldEarnedFromBonus: 0,
  goldEarnedFromAchievements: 0,
};

const defaultUserData: UserData = {
  gold: DEFAULT_GOLD,
  inventory: [],
  streak: 0,
  lastLoginDate: '',
  wheelLastSpinDate: '',
  unlockedAchievements: [],
  stats: defaultStats,
};

type Action =
  | { type: 'SET_USER_DATA'; payload: UserData }
  | { type: 'OPEN_CASE'; payload: { caseId: string } }
  | { type: 'CLAIM_DAILY_BONUS' }
  | { type: 'SPIN_WHEEL'; payload: { reward: number; isJackpot: boolean; date: string } }
  | { type: 'UNLOCK_ACHIEVEMENT'; payload: { id: string; reward: number } }
  | { type: 'RESET_GAME' }
  | { type: 'SPEND_GOLD'; payload: { amount: number } };

function userReducer(state: UserData, action: Action): UserData {
  switch (action.type) {
    case 'SET_USER_DATA':
      return action.payload;
    case 'OPEN_CASE': {
      const result = openCase(state, action.payload.caseId);
      return {
        ...result.userData,
        gold: state.gold,
        stats: {
          ...result.userData.stats,
          totalSpent: result.userData.stats.totalSpent,
        },
      };
    }
    case 'CLAIM_DAILY_BONUS':
      return claimDailyBonus(state);
    case 'SPIN_WHEEL':
      return {
        ...state,
        gold: state.gold + action.payload.reward,
        wheelLastSpinDate: action.payload.date,
        stats: {
          ...state.stats,
          wheelSpins: state.stats.wheelSpins + 1,
          wheelJackpots: state.stats.wheelJackpots + (action.payload.isJackpot ? 1 : 0),
          goldEarnedFromWheel: state.stats.goldEarnedFromWheel + action.payload.reward,
          totalEarned: state.stats.totalEarned + action.payload.reward,
        },
      };
    case 'UNLOCK_ACHIEVEMENT':
      return {
        ...state,
        gold: state.gold + action.payload.reward,
        unlockedAchievements: [...state.unlockedAchievements, action.payload.id],
        stats: {
          ...state.stats,
          achievementsUnlocked: state.stats.achievementsUnlocked + 1,
          goldEarnedFromAchievements: state.stats.goldEarnedFromAchievements + action.payload.reward,
          totalEarned: state.stats.totalEarned + action.payload.reward,
        },
      };
    case 'RESET_GAME':
      return defaultUserData;
    case 'SPEND_GOLD':
      return {
        ...state,
        gold: state.gold - action.payload.amount,
        stats: {
          ...state.stats,
          totalSpent: state.stats.totalSpent + action.payload.amount,
        },
      };
    default:
      return state;
  }
}

interface GameContextType {
  userData: UserData;
  dispatch: React.Dispatch<Action>;
  getItem: (id: string) => Item | undefined;
  checkAndUnlockAchievements: () => void;
  canClaimBonus: boolean;
}

const GameContext = createContext<GameContextType | null>(null);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [userData, dispatch] = useReducer(userReducer, defaultUserData, (initial) => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('casedrop-userdata');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch { /* ignore */ }
      }
    }
    return initial;
  });

  useEffect(() => {
    localStorage.setItem('casedrop-userdata', JSON.stringify(userData));
  }, [userData]);

  const getItem = useCallback((id: string): Item | undefined => {
    return items.find(i => i.id === id);
  }, []);

  const checkAndUnlockAchievements = useCallback(() => {
    const newAchievements = checkAchievements(userData, achievements);
    for (const ach of newAchievements) {
      dispatch({ type: 'UNLOCK_ACHIEVEMENT', payload: { id: ach.id, reward: ach.reward } });
    }
  }, [userData]);

  const canClaimBonus = canClaimDailyBonus(userData);

  return (
    <GameContext.Provider value={{ userData, dispatch, getItem, checkAndUnlockAchievements, canClaimBonus }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}
