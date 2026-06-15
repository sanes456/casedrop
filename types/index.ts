export interface Rarity {
  id: number;
  name: string;
  color: string;
  glowColor: string;
  weight: number;
}

export interface Item {
  id: string;
  name: string;
  rarity: number;
  caseId: string;
  type: string;
  weapon: string;
}

export interface Case {
  id: string;
  name: string;
  price: number;
  image: string;
  items: string[];
}

export interface InventoryItem {
  itemId: string;
  timestamp: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  condition: (stats: UserStats) => boolean;
  reward: number;
}

export interface UserStats {
  casesOpened: number;
  totalSpent: number;
  totalEarned: number;
  mythicFound: number;
  legendaryFound: number;
  epicFound: number;
  rareFound: number;
  uncommonFound: number;
  commonFound: number;
  rarestItem: string | null;
  uniqueItems: number;
  wheelSpins: number;
  wheelJackpots: number;
  bestStreak: number;
  achievementsUnlocked: number;
  goldEarnedFromWheel: number;
  goldEarnedFromBonus: number;
  goldEarnedFromAchievements: number;
}

export interface UserData {
  gold: number;
  inventory: InventoryItem[];
  streak: number;
  lastLoginDate: string;
  wheelLastSpinDate: string;
  unlockedAchievements: string[];
  stats: UserStats;
}

export interface DailyBonusData {
  canClaim: boolean;
  streak: number;
  reward: number;
}

export interface WheelSegment {
  label: string;
  reward: number;
  color: string;
  probability: number;
}
