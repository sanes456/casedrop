export const WEAPON_TYPES = [
  { id: 'knife', name: 'Knife', icon: '🗡' },
  { id: 'pistol', name: 'Pistol', icon: '🔫' },
  { id: 'smg', name: 'SMG', icon: '🔧' },
  { id: 'shotgun', name: 'Shotgun', icon: '🔧' },
  { id: 'rifle', name: 'Rifle', icon: '🔧' },
  { id: 'sniper', name: 'Sniper', icon: '🔧' },
] as const;

export const WEAPONS_BY_TYPE: Record<string, string[]> = {
  knife: ['Karambit', 'Butterfly', 'Flip', 'Stiletto', 'Huntsman', 'Bowie', 'M9 Bayonet', 'Falchion', 'Shadow Daggers', 'Gut'],
  pistol: ['Desert Eagle', 'Dual Berettas', 'Five-SeveN', 'Glock-18', 'P2000', 'P250', 'R8 Revolver', 'Tec-9', 'USP-S', 'CZ75'],
  smg: ['MAC-10', 'MP5-SD', 'MP7', 'MP9', 'P90', 'PP-Bizon', 'UMP-45'],
  shotgun: ['MAG-7', 'Nova', 'Sawed-Off', 'XM1014'],
  rifle: ['AK-47', 'AUG', 'FAMAS', 'Galil AR', 'M4A1-S', 'M4A4', 'SG 553'],
  sniper: ['AWP', 'G3SG1', 'SCAR-20', 'SSG 08'],
};

export const SKIN_PREFIXES = [
  'Crimson', 'Arctic', 'Glacier', 'Neon', 'Cyber', 'Shadow', 'Frost',
  'Dragon', 'Phoenix', 'Viper', 'Storm', 'Thunder', 'Blaze', 'Cobalt',
  'Emerald', 'Obsidian', 'Ruby', 'Sapphire', 'Tiger', 'Zebra',
  'Carbon', 'Marble', 'Scorched', 'Fade', 'Damascus',
];

export const SKIN_SUFFIXES = [
  'Web', 'Mesh', 'Grid', 'Splatter', 'Camo', 'Stripe', 'Hex',
  'Scale', 'Dot', 'Checker', 'Spark', 'Pulse', 'Shimmer',
  'Shattered', 'Fracture', 'Tornado', 'Twister',
];

export const SKIN_NOUNS = [
  'Blood', 'Ice', 'Fire', 'Storm', 'Night', 'Death', 'Venom',
  'Fang', 'Claw', 'Horn', 'Wing', 'Skull', 'Ghost', 'Shadow',
  'Flame', 'Frost', 'Thunder', 'Blade',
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
