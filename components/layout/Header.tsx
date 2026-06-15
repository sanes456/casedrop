'use client';

import React from 'react';
import Link from 'next/link';
import { useGame } from '@/context/GameContext';
import { useLocale } from '@/context/LocaleContext';
import Banner from '@/components/ui/Banner';
import { formatGold } from '@/lib/utils';

export default function Header() {
  const { userData } = useGame();
  const { t, locale, setLocale } = useLocale();

  const navLinks = [
    { href: '/cases', label: t('nav.cases') },
    { href: '/inventory', label: t('nav.inventory') },
    { href: '/collection', label: t('nav.collection') },
    { href: '/wheel', label: t('nav.wheel') },
    { href: '/achievements', label: t('nav.achievements') },
    { href: '/stats', label: t('nav.stats') },
    { href: '/leaderboard', label: t('nav.leaderboard') },
  ];

  return (
    <header className="sticky top-0 z-40 bg-gray-950/90 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-14 md:h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center font-bold text-black text-sm shadow-[0_0_10px_rgba(251,191,36,0.3)]">
              CD
            </div>
            <span className="text-lg font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent hidden sm:inline">
              CaseDrop
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-all"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setLocale(locale === 'ru' ? 'en' : 'ru')}
              className="px-2.5 py-1.5 text-xs font-bold rounded-lg border transition-all"
              style={{
                color: locale === 'ru' ? '#facc15' : '#9ca3af',
                borderColor: locale === 'ru' ? 'rgba(250,204,21,0.3)' : 'rgba(75,85,99,0.5)',
                backgroundColor: locale === 'ru' ? 'rgba(250,204,21,0.1)' : 'transparent',
              }}
            >
              {locale === 'ru' ? 'RU' : 'EN'}
            </button>

            <div className="flex items-center gap-1.5 bg-yellow-500/10 border border-yellow-500/20 rounded-lg px-3 py-1.5">
              <svg className="w-4 h-4 text-yellow-400" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
              </svg>
              <span className="text-yellow-400 font-bold text-sm">{formatGold(userData.gold)}</span>
            </div>
          </div>
        </div>

        <div className="py-2 hidden md:block">
          <Banner position="top" />
        </div>
      </div>
    </header>
  );
}
