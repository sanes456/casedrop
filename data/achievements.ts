import { UserStats } from '@/types';

interface RawAchievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  condition: string;
  reward: number;
}

const rawAchievements: RawAchievement[] = [
  { id: 'first-blood', name: 'First Blood', description: 'Open your first case', icon: '🎯', condition: 'casesOpened>=1', reward: 100 },
  { id: 'lucky-streak', name: 'Lucky Strike', description: 'Open 10 cases', icon: '🍀', condition: 'casesOpened>=10', reward: 250 },
  { id: 'high-roller', name: 'High Roller', description: 'Open 50 cases', icon: '🎰', condition: 'casesOpened>=50', reward: 500 },
  { id: 'case-addict', name: 'Case Addict', description: 'Open 100 cases', icon: '💎', condition: 'casesOpened>=100', reward: 1000 },
  { id: 'case-legend', name: 'Case Legend', description: 'Open 500 cases', icon: '👑', condition: 'casesOpened>=500', reward: 5000 },
  { id: 'collector', name: 'Collector', description: 'Collect 50 unique items', icon: '📦', condition: 'uniqueItems>=50', reward: 200 },
  { id: 'hoarder', name: 'Hoarder', description: 'Collect 200 unique items', icon: '🏦', condition: 'uniqueItems>=200', reward: 750 },
  { id: 'completionist', name: 'Completionist', description: 'Collect all 600 items', icon: '🌟', condition: 'uniqueItems>=600', reward: 10000 },
  { id: 'mythic-hunter', name: 'Mythic Hunter', description: 'Find your first Mythic item', icon: '🔴', condition: 'mythicFound>=1', reward: 1000 },
  { id: 'mythic-master', name: 'Mythic Master', description: 'Find 10 Mythic items', icon: '🔥', condition: 'mythicFound>=10', reward: 5000 },
  { id: 'legendary-finder', name: 'Legendary Finder', description: 'Find 5 Legendary items', icon: '⭐', condition: 'legendaryFound>=5', reward: 1000 },
  { id: 'epic-collector', name: 'Epic Collector', description: 'Find 20 Epic items', icon: '💜', condition: 'epicFound>=20', reward: 800 },
  { id: 'rainbow', name: 'Rainbow', description: 'Find items of every rarity', icon: '🌈', condition: 'commonFound>=1&&uncommonFound>=1&&rareFound>=1&&epicFound>=1&&legendaryFound>=1&&mythicFound>=1', reward: 2000 },
  { id: 'daily-grind', name: 'Daily Grind', description: 'Reach a 7-day login streak', icon: '📅', condition: 'bestStreak>=7', reward: 300 },
  { id: 'dedicated', name: 'Dedicated', description: 'Reach a 30-day login streak', icon: '🏆', condition: 'bestStreak>=30', reward: 2000 },
  { id: 'wheel-spinner', name: 'Wheel Spinner', description: 'Spin the wheel 10 times', icon: '🎡', condition: 'wheelSpins>=10', reward: 200 },
  { id: 'wheel-addict', name: 'Wheel Addict', description: 'Spin the wheel 50 times', icon: '🌀', condition: 'wheelSpins>=50', reward: 500 },
  { id: 'jackpot', name: 'Jackpot!', description: 'Win the jackpot on the wheel', icon: '💰', condition: 'wheelJackpots>=1', reward: 1000 },
  { id: 'big-spender', name: 'Big Spender', description: 'Spend 10,000 Gold on cases', icon: '💳', condition: 'totalSpent>=10000', reward: 500 },
  { id: 'whale', name: 'Whale', description: 'Spend 100,000 Gold on cases', icon: '🐋', condition: 'totalSpent>=100000', reward: 5000 },
  { id: 'wealthy', name: 'Wealthy', description: 'Earn 50,000 Gold total', icon: '💵', condition: 'totalEarned>=50000', reward: 2000 },
  { id: 'gold-empire', name: 'Gold Empire', description: 'Earn 200,000 Gold total', icon: '🏰', condition: 'totalEarned>=200000', reward: 10000 },
  { id: 'achievement-hunter', name: 'Achievement Hunter', description: 'Unlock 10 achievements', icon: '🎖', condition: 'achievementsUnlocked>=10', reward: 500 },
  { id: 'achievement-master', name: 'Achievement Master', description: 'Unlock 25 achievements', icon: '🏅', condition: 'achievementsUnlocked>=25', reward: 2000 },
  { id: 'common-no-more', name: 'Common No More', description: 'Open 100 Common items', icon: '📊', condition: 'commonFound>=100', reward: 300 },
  { id: 'rare-collector', name: 'Rare Collector', description: 'Collect 50 Rare items', icon: '🔵', condition: 'rareFound>=50', reward: 600 },
  { id: 'inventory-full', name: 'Inventory Full', description: 'Get 100 items in your inventory', icon: '🗃', condition: 'casesOpened>=100', reward: 400 },
  { id: 'wheel-wealth', name: 'Wheel Wealth', description: 'Earn 5,000 Gold from the wheel', icon: '💫', condition: 'goldEarnedFromWheel>=5000', reward: 500 },
  { id: 'bonus-hunter', name: 'Bonus Hunter', description: 'Earn 10,000 Gold from daily bonuses', icon: '🎁', condition: 'goldEarnedFromBonus>=10000', reward: 1000 },
  { id: 'true-veteran', name: 'True Veteran', description: 'Reach 1000 cases opened', icon: '💀', condition: 'casesOpened>=1000', reward: 15000 },
];

function evaluateCondition(condition: string, stats: UserStats): boolean {
  const parts = condition.split('&&');
  return parts.every(part => {
    const match = part.match(/^([a-zA-Z]+)([><=!]+)(\d+)$/);
    if (!match) return false;
    const [, key, op, val] = match;
    const numVal = parseInt(val, 10);
    const statVal = (stats as any)[key] as number;
    switch (op) {
      case '>=': return statVal >= numVal;
      case '>': return statVal > numVal;
      case '<=': return statVal <= numVal;
      case '<': return statVal < numVal;
      case '==': return statVal === numVal;
      case '!=': return statVal !== numVal;
      default: return false;
    }
  });
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  condition: (stats: UserStats) => boolean;
  reward: number;
}

export const achievements: Achievement[] = rawAchievements.map(a => ({
  ...a,
  condition: (stats: UserStats) => evaluateCondition(a.condition, stats),
}));
