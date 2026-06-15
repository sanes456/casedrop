export const WEAPON_TYPES = [
  { id: 'knife', name: 'Knife' },
  { id: 'pistol', name: 'Pistol' },
  { id: 'revolver', name: 'Revolver' },
  { id: 'smg', name: 'SMG' },
  { id: 'shotgun', name: 'Shotgun' },
  { id: 'rifle', name: 'Rifle' },
  { id: 'sniper', name: 'Sniper' },
  { id: 'heavy', name: 'Heavy' },
  { id: 'melee', name: 'Melee' },
  { id: 'grenade', name: 'Grenade' },
  { id: 'special', name: 'Special' },
] as const;

export const WEAPONS_BY_TYPE: Record<string, string[]> = {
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

export const SKIN_PREFIXES = [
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

export const PATTERNS = [
  'Web', 'Mesh', 'Grid', 'Splat', 'Camo', 'Stripe', 'Hex',
  'Scale', 'Dots', 'Check', 'Spark', 'Pulse', 'Shimmer', 'Fade',
  'Fracture', 'Tornado', 'Wave', 'Swirl', 'Zigzag', 'Hive',
  'Chain', 'Cross', 'Star', 'Heart', 'Diamond', 'Speckle',
  'Brush', 'Streak', 'Bloom', 'Crack', 'Scorch',
];

export const NOUNS = [
  'Blood', 'Ice', 'Fire', 'Storm', 'Night', 'Death', 'Venom',
  'Fang', 'Claw', 'Horn', 'Wing', 'Skull', 'Ghost', 'Shadow',
  'Flame', 'Frost', 'Thunder', 'Blade', 'Havoc', 'Chaos',
  'Fury', 'Rage', 'Doom', 'Haze', 'Mist', 'Void', 'Abyss',
  'Inferno', 'Glacier', 'Tempest', 'Hurricane', 'Typhoon',
];

export const RARITY_NAMES = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary', 'Mythic'];
export const RARITY_COLORS = ['#8f9bb3', '#3dc724', '#4b7bec', '#a55eea', '#f7b731', '#eb3b5a'];
export const RARITY_GLOW_COLORS = ['#8f9bb340', '#3dc72440', '#4b7bec40', '#a55eea40', '#f7b73140', '#eb3b5a40'];

export const CASE_NAMES = [
  'Classic Case', 'Glacier Case', 'Prime Case', 'Revolution Case',
  'Rage Case', 'Arctic Case', 'Crimson Case', 'Thunder Case',
  'Shadow Case', 'Neon Case', 'Cyber Case', 'Dragon Case',
  'Phoenix Case', 'Viper Case', 'Titan Case', 'Galaxy Case',
  'Frost Case', 'Inferno Case', 'Storm Case', 'Legend Case',
];

export const DEFAULT_GOLD = 10000;
export const WHEEL_SPIN_COST = 100;
export const MAX_INVENTORY_DISPLAY = 100;
