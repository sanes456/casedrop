import { Item, UserData, UserStats, InventoryItem, Achievement } from '@/types';
import { items } from '@/data/items';
import { rarities } from '@/data/rarities';
import { getTodayDateString, isYesterday, randomFloat } from './utils';

export function rollItem(caseItems: Item[]): Item {
  const totalWeight = caseItems.reduce((sum, item) => {
    const rarity = rarities.find(r => r.id === item.rarity);
    return sum + (rarity?.weight || 0);
  }, 0);

  let roll = randomFloat(0, totalWeight);
  for (const item of caseItems) {
    const rarity = rarities.find(r => r.id === item.rarity);
    roll -= rarity?.weight || 0;
    if (roll <= 0) return item;
  }

  return caseItems[caseItems.length - 1];
}

export function getDailyBonus(streak: number): number {
  const base = 50;
  const streakBonus = Math.min(streak, 30) * 15;
  return base + streakBonus;
}

export function claimDailyBonus(userData: UserData): UserData {
  const today = getTodayDateString();
  const lastLogin = userData.lastLoginDate;

  let newStreak = userData.streak;
  if (!lastLogin || !isYesterday(lastLogin)) {
    newStreak = 1;
  } else {
    newStreak += 1;
  }

  const reward = getDailyBonus(newStreak);

  return {
    ...userData,
    gold: userData.gold + reward,
    streak: newStreak,
    lastLoginDate: today,
    stats: {
      ...userData.stats,
      goldEarnedFromBonus: userData.stats.goldEarnedFromBonus + reward,
      totalEarned: userData.stats.totalEarned + reward,
      bestStreak: Math.max(userData.stats.bestStreak, newStreak),
    },
  };
}

export function canClaimDailyBonus(userData: UserData): boolean {
  if (!userData.lastLoginDate) return true;
  const today = getTodayDateString();
  return userData.lastLoginDate !== today;
}

export function openCase(userData: UserData, caseId: string): { userData: UserData; wonItem: Item } {
  const caseItems = items.filter(i => i.caseId === caseId);
  if (caseItems.length === 0) throw new Error('Case has no items');

  const wonItem = rollItem(caseItems);

  const newInventory: InventoryItem[] = [
    ...userData.inventory,
    { itemId: wonItem.id, timestamp: Date.now() },
  ];

  const newStats: UserStats = {
    ...userData.stats,
    casesOpened: userData.stats.casesOpened + 1,
    totalSpent: userData.stats.totalSpent,
    uniqueItems: new Set([...userData.inventory.map(i => i.itemId), wonItem.id]).size,
    commonFound: userData.stats.commonFound + (wonItem.rarity === 0 ? 1 : 0),
    uncommonFound: userData.stats.uncommonFound + (wonItem.rarity === 1 ? 1 : 0),
    rareFound: userData.stats.rareFound + (wonItem.rarity === 2 ? 1 : 0),
    epicFound: userData.stats.epicFound + (wonItem.rarity === 3 ? 1 : 0),
    legendaryFound: userData.stats.legendaryFound + (wonItem.rarity === 4 ? 1 : 0),
    mythicFound: userData.stats.mythicFound + (wonItem.rarity === 5 ? 1 : 0),
    rarestItem: wonItem.rarity > (items.find(i => i.id === userData.stats.rarestItem)?.rarity ?? -1)
      ? wonItem.id
      : userData.stats.rarestItem,
  };

  return {
    userData: {
      ...userData,
      gold: userData.gold,
      inventory: newInventory,
      stats: newStats,
    },
    wonItem,
  };
}

export function checkAchievements(
  userData: UserData,
  achievements: Achievement[]
): Achievement[] {
  return achievements.filter(
    a =>
      !userData.unlockedAchievements.includes(a.id) &&
      a.condition(userData.stats)
  );
}

export function generateInventoryValue(stats: UserStats): number {
  return stats.legendaryFound * 500 + stats.epicFound * 200 + stats.rareFound * 80 +
    stats.uncommonFound * 30 + stats.commonFound * 10 + stats.mythicFound * 2000;
}
