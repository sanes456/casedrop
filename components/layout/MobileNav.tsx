'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLocale } from '@/context/LocaleContext';

export default function MobileNav() {
  const pathname = usePathname();
  const { t } = useLocale();

  const links = [
    { href: '/', label: t('nav.home'), icon: '🏠' },
    { href: '/cases', label: t('nav.cases'), icon: '📦' },
    { href: '/inventory', label: t('nav.inventory'), icon: '🎒' },
    { href: '/wheel', label: t('nav.wheel'), icon: '🎡' },
    { href: '/achievements', label: t('nav.achievements'), icon: '🏆' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-gray-950/95 backdrop-blur-md border-t border-gray-800 md:hidden">
      <div className="flex items-center justify-around h-16 px-2">
        {links.map(link => {
          const active = pathname === link.href || pathname.startsWith(link.href + '/');
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg transition-all ${
                active
                  ? 'text-yellow-400 bg-yellow-500/10'
                  : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              <span className="text-lg">{link.icon}</span>
              <span className="text-[10px] font-medium">{link.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
