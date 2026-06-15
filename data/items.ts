import { Item } from '@/types';

const WEAPONS: Record<string, string[]> = {
  knife: ['Karambit', 'Butterfly', 'Flip', 'Stiletto', 'Huntsman', 'Bowie', 'M9 Bayonet', 'Falchion', 'Shadow Daggers', 'Gut'],
  pistol: ['Desert Eagle', 'Dual Berettas', 'Five-SeveN', 'Glock-18', 'P2000', 'P250', 'Tec-9', 'USP-S', 'CZ75'],
  revolver: ['R8 Revolver', 'Cobra', 'Judge', 'Super Shorty', 'Marshal'],
  smg: ['MAC-10', 'MP5-SD', 'MP7', 'MP9', 'P90', 'PP-Bizon', 'UMP-45'],
  shotgun: ['MAG-7', 'Nova', 'Sawed-Off', 'XM1014'],
  rifle: ['AK-47', 'AUG', 'FAMAS', 'Galil AR', 'M4A1-S', 'M4A4', 'SG 553'],
  sniper: ['AWP', 'G3SG1', 'SCAR-20', 'SSG 08'],
  heavy: ['M249', 'Negev', 'MG5', 'M60', 'PKM'],
  melee: ['Axe', 'Hammer', 'Brass Knuckles', 'Katana', 'Bat'],
  grenade: ['Flashbang', 'Frag Grenade', 'Molotov', 'Smoke', 'Decoy'],
  special: ['Taser', 'Crossbow', 'Flare Gun', 'Bizon Custom', 'Saw'],
};

const PREFIXES = [
  'Crimson', 'Arctic', 'Glacier', 'Neon', 'Cyber', 'Shadow', 'Frost',
  'Dragon', 'Phoenix', 'Viper', 'Storm', 'Thunder', 'Blaze', 'Cobalt',
  'Emerald', 'Obsidian', 'Ruby', 'Sapphire', 'Tiger', 'Zebra',
  'Carbon', 'Marble', 'Scorched', 'Fade', 'Damascus', 'Amber', 'Aqua',
  'Blood', 'Bone', 'Brass', 'Bronze', 'Cherry', 'Chrome', 'Copper',
  'Coral', 'Cyan', 'Dark', 'Deep', 'Desert', 'Electric',
  'Frozen', 'Ghost', 'Gold', 'Granite', 'Gunmetal', 'Ice', 'Indigo',
  'Ivory', 'Jade', 'Jungle', 'Lava', 'Lime', 'Magma', 'Mint',
  'Misty', 'Moon', 'Moss', 'Mystic', 'Night', 'Ocean', 'Olive',
  'Onyx', 'Orange', 'Pale', 'Pearl', 'Plasma', 'Platinum', 'Poison',
  'Purple', 'Rainbow', 'Red', 'Rose', 'Royal', 'Rust', 'Sand',
  'Silver', 'Sky', 'Slate', 'Smoke', 'Snow', 'Solar', 'Space',
  'Steel', 'Sunset', 'Toxic', 'Turquoise', 'Ultra', 'Violet', 'Volt',
  'White', 'Wild', 'Wine', 'X-Ray', 'Yellow', 'Zenith',
];

const PATTERNS = [
  'Web', 'Mesh', 'Grid', 'Splat', 'Camo', 'Stripe', 'Hex',
  'Scale', 'Dots', 'Check', 'Spark', 'Pulse', 'Shimmer', 'Fade',
  'Fracture', 'Tornado', 'Wave', 'Swirl', 'Zigzag', 'Hive',
  'Chain', 'Cross', 'Star', 'Heart', 'Diamond', 'Speckle',
  'Brush', 'Streak', 'Bloom', 'Crack', 'Scorch',
];

const NOUNS = [
  'Blood', 'Ice', 'Fire', 'Storm', 'Night', 'Death', 'Venom',
  'Fang', 'Claw', 'Horn', 'Wing', 'Skull', 'Ghost', 'Shadow',
  'Flame', 'Frost', 'Thunder', 'Blade', 'Havoc', 'Chaos',
  'Fury', 'Rage', 'Doom', 'Haze', 'Mist', 'Void', 'Abyss',
  'Inferno', 'Glacier', 'Tempest', 'Hurricane', 'Typhoon',
];

let itemIdCounter = 0;

function generateCaseItems(caseIndex: number, hasMythic: boolean): { items: Item[]; itemIds: string[] } {
  const items: Item[] = [];
  const itemIds: string[] = [];
  const caseId = `case-${caseIndex}`;

  const distribution: { rarity: number; count: number }[] = [
    { rarity: 0, count: 15 },
    { rarity: 1, count: 7 },
    { rarity: 2, count: 5 },
    { rarity: 3, count: 2 },
    { rarity: 4, count: 1 },
  ];

  if (hasMythic) {
    distribution[0].count = 14;
    distribution.push({ rarity: 5, count: 1 });
  }

  const weaponEntries: { type: string; count: number }[] = [
    { type: 'knife', count: 2 },
    { type: 'pistol', count: 3 },
    { type: 'revolver', count: 2 },
    { type: 'smg', count: 3 },
    { type: 'shotgun', count: 2 },
    { type: 'rifle', count: 5 },
    { type: 'sniper', count: 3 },
    { type: 'heavy', count: 3 },
    { type: 'melee', count: 2 },
    { type: 'grenade', count: 2 },
    { type: 'special', count: 3 },
  ];

  let weaponIdx = 0;
  let weaponInTypeIdx = 0;

  for (const dist of distribution) {
    for (let i = 0; i < dist.count; i++) {
      const wt = weaponEntries[weaponIdx % weaponEntries.length];
      const weaponName = WEAPONS[wt.type][weaponInTypeIdx % WEAPONS[wt.type].length];
      weaponIdx++;
      weaponInTypeIdx++;

      const nameStyle = Math.floor(Math.random() * 3);
      let itemName: string;
      if (nameStyle === 0) {
        const p = PREFIXES[Math.floor(Math.random() * PREFIXES.length)];
        itemName = `${p} ${weaponName}`;
      } else if (nameStyle === 1) {
        const p = PREFIXES[Math.floor(Math.random() * PREFIXES.length)];
        const pat = PATTERNS[Math.floor(Math.random() * PATTERNS.length)];
        itemName = `${weaponName} | ${p} ${pat}`;
      } else {
        const n = NOUNS[Math.floor(Math.random() * NOUNS.length)];
        const p = PREFIXES[Math.floor(Math.random() * PREFIXES.length)];
        itemName = `${p} ${n} ${weaponName}`;
      }

      let attempts = 0;
      while (items.some(it => it.name === itemName) && attempts < 50) {
        const p = PREFIXES[Math.floor(Math.random() * PREFIXES.length)];
        const pat = PATTERNS[Math.floor(Math.random() * PATTERNS.length)];
        itemName = `${weaponName} | ${p} ${pat}`;
        attempts++;
      }

      const id = `item-${itemIdCounter++}`;
      items.push({
        id,
        name: itemName,
        rarity: dist.rarity,
        caseId,
        type: wt.type,
        weapon: weaponName,
      });
      itemIds.push(id);
    }
  }

  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }

  return { items, itemIds: items.map(it => it.id) };
}

const allItems: Item[] = [];
const allCaseItemIds: string[][] = [];

const hasMythicCases = [0, 2, 5, 7, 9, 11, 13, 15, 17, 19];

for (let i = 0; i < 20; i++) {
  const result = generateCaseItems(i, hasMythicCases.includes(i));
  allItems.push(...result.items);
  allCaseItemIds.push(result.itemIds);
}

export const items: Item[] = allItems;
export const caseItemIds: string[][] = allCaseItemIds;
