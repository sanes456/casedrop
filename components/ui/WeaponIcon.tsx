'use client';

import React from 'react';

interface WeaponIconProps {
  type: string;
  rarity: number;
  size?: number;
}

const RARITY_COLORS = ['#8f9bb3', '#3dc724', '#4b7bec', '#a55eea', '#f7b731', '#eb3b5a'];

const KNIFE_SVG = 'M16 2L8 14l-3 4 2 2 4-3 12-8-7-7zM5 18l-3 3';
const PISTOL_SVG = 'M7 19h10l1-8H6l1 8zM5 10h14l1-3H4l1 3zM8 6h8l-1-3H9L8 6zM9 15h6';
const REVOLVER_SVG = 'M6 19h12l2-9H4l2 9zM3 9h18l1-4H2l1 4zM7 5h10l-1-3H8L7 5zM8 14h8M7 16h10M5 19l-1 3h16l-1-3';
const SMG_SVG = 'M4 17h16l2-6H2l2 6zM3 10h18l1-3H2l1 3zM7 7h10l-1-3H8L7 7zM6 13h12M8 15h8';
const SHOTGUN_SVG = 'M3 18h18l1-5H2l1 5zM4 11h16l-1-4H5l-1 4zM8 7h8M6 14h12M7 16h10';
const RIFLE_SVG = 'M5 19h14l3-8H2l3 8zM4 10h16l2-5H2l2 5zM7 7h10l-1-3H8L7 7zM6 12h12M8 14h8';
const SNIPER_SVG = 'M4 19h16l4-10H0l4 10zM3 8h18l2-4H1l2 4zM7 6h10M5 10h14M6 12h12';
const HEAVY_SVG = 'M3 18h18l3-8H0l3 8zM2 9h20l2-5H0l2 5zM6 6h12l-1-3H7L6 6zM5 11h14M4 14h16M5 16h14';
const MELEE_SVG = 'M14 2L6 16l-2 3 3 2 3-2 14-8-10-11zM4 19l-2 3';
const GRENADE_SVG = 'M12 2C8.13 2 5 5.13 5 9v2c0 3.87 3.13 7 7 7s7-3.13 7-7V9c0-3.87-3.13-7-7-7zm0 4c1.1 0 2 .9 2 2v2h-4V8c0-1.1.9-2 2-2zm-1 12.93V20c0 1.1.9 2 2 2s2-.9 2-2v-1.07c3.07-.49 5.46-2.92 5.93-5.93H5.07c.47 3.01 2.86 5.44 5.93 5.93z';
const SPECIAL_SVG = 'M10 2L3 14l7 2 2 7 7-12-7-2-2-7z';

const TYPE_SVGS: Record<string, string> = {
  knife: KNIFE_SVG,
  pistol: PISTOL_SVG,
  revolver: REVOLVER_SVG,
  smg: SMG_SVG,
  shotgun: SHOTGUN_SVG,
  rifle: RIFLE_SVG,
  sniper: SNIPER_SVG,
  heavy: HEAVY_SVG,
  melee: MELEE_SVG,
  grenade: GRENADE_SVG,
  special: SPECIAL_SVG,
};

export default function WeaponIcon({ type, rarity, size = 48 }: WeaponIconProps) {
  const color = RARITY_COLORS[rarity] || RARITY_COLORS[0];
  const svgPath = TYPE_SVGS[type] || RIFLE_SVG;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{
        filter: `drop-shadow(0 0 6px ${color}80)`,
      }}
    >
      {svgPath.split('M').filter(Boolean).map((seg, i) => (
        <path key={i} d={`M${seg}`} />
      ))}
    </svg>
  );
}
