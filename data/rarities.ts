import { Rarity } from '@/types';

export const rarities: Rarity[] = [
  { id: 0, name: 'Common', color: '#8f9bb3', glowColor: '#8f9bb340', weight: 50 },
  { id: 1, name: 'Uncommon', color: '#3dc724', glowColor: '#3dc72440', weight: 25 },
  { id: 2, name: 'Rare', color: '#4b7bec', glowColor: '#4b7bec40', weight: 15 },
  { id: 3, name: 'Epic', color: '#a55eea', glowColor: '#a55eea40', weight: 7 },
  { id: 4, name: 'Legendary', color: '#f7b731', glowColor: '#f7b73140', weight: 2.5 },
  { id: 5, name: 'Mythic', color: '#eb3b5a', glowColor: '#eb3b5a40', weight: 0.5 },
];
