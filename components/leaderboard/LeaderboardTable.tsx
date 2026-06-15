'use client';

import React, { useMemo } from 'react';
import { useGame } from '@/context/GameContext';
import { useLocale } from '@/context/LocaleContext';
import { formatGold, rarityColor } from '@/lib/utils';
import { generateInventoryValue } from '@/lib/gameLogic';

interface LeaderboardEntry {
  name: string;
  casesOpened: number;
  value: number;
  mythics: number;
  legendaries: number;
  achievements: number;
}

export default function LeaderboardTable() {
  const { userData } = useGame();
  const { t } = useLocale();

  const entries = useMemo((): LeaderboardEntry[] => {
    const userEntry: LeaderboardEntry = {
      name: 'You',
      casesOpened: userData.stats.casesOpened,
      value: generateInventoryValue(userData.stats),
      mythics: userData.stats.mythicFound,
      legendaries: userData.stats.legendaryFound,
      achievements: userData.stats.achievementsUnlocked,
    };

    const botNames = [
      'ShadowStrike', 'NightHawk', 'CyberWolf', 'PhoenixRise', 'DragonsFury',
      'IceBreaker', 'StormChaser', 'NeonBlade', 'ThunderClaw', 'ArcticFox',
      'BlazeKing', 'CrimsonGhost', 'ViperX', 'TitanFall', 'GalaxyRider',
      'FrostByte', 'InfernoLord', 'SilverHawk', 'DarkMatter', 'GoldenEagle',
    ];

    const bots: LeaderboardEntry[] = botNames.map(name => {
      const variance = () => Math.floor(Math.random() * 300) + 50;
      return {
        name,
        casesOpened: variance() * 2,
        value: variance() * 500,
        mythics: Math.floor(Math.random() * 5),
        legendaries: Math.floor(Math.random() * 15),
        achievements: Math.floor(Math.random() * 30),
      };
    });

    const allEntries = [...bots, userEntry];
    allEntries.sort((a, b) => b.casesOpened - a.casesOpened);

    return allEntries;
  }, [userData]);

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-800">
            <th className="text-left py-3 px-2 text-gray-500 font-medium">#</th>
            <th className="text-left py-3 px-2 text-gray-500 font-medium">{t('leaderboard.player')}</th>
            <th className="text-right py-3 px-2 text-gray-500 font-medium">{t('leaderboard.cases')}</th>
            <th className="text-right py-3 px-2 text-gray-500 font-medium hidden sm:table-cell">{t('leaderboard.value')}</th>
            <th className="text-right py-3 px-2 text-gray-500 font-medium hidden md:table-cell">{t('leaderboard.mythics')}</th>
            <th className="text-right py-3 px-2 text-gray-500 font-medium hidden md:table-cell">{t('leaderboard.legendaries')}</th>
            <th className="text-right py-3 px-2 text-gray-500 font-medium hidden lg:table-cell">{t('leaderboard.achievements')}</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry, i) => {
            const isUser = entry.name === 'You';
            return (
              <tr
                key={entry.name}
                className={`border-b border-gray-800/50 transition-colors ${
                  isUser ? 'bg-yellow-500/5' : 'hover:bg-white/5'
                }`}
              >
                <td className={`py-3 px-2 font-bold ${isUser ? 'text-yellow-400' : 'text-gray-400'}`}>
                  {i + 1}
                </td>
                <td className={`py-3 px-2 font-medium ${isUser ? 'text-yellow-300' : 'text-white'}`}>
                  {entry.name}
                  {isUser && <span className="ml-2 text-[10px] text-yellow-500">{t('leaderboard.you')}</span>}
                </td>
                <td className="py-3 px-2 text-right text-gray-300">
                  {entry.casesOpened.toLocaleString()}
                </td>
                <td className="py-3 px-2 text-right text-gray-300 hidden sm:table-cell">
                  {formatGold(entry.value)}
                </td>
                <td className="py-3 px-2 text-right hidden md:table-cell">
                  <span style={{ color: rarityColor(5) }}>{entry.mythics}</span>
                </td>
                <td className="py-3 px-2 text-right hidden md:table-cell">
                  <span style={{ color: rarityColor(4) }}>{entry.legendaries}</span>
                </td>
                <td className="py-3 px-2 text-right text-gray-300 hidden lg:table-cell">
                  {entry.achievements}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
