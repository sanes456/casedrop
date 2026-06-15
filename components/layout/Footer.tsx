'use client';

import React from 'react';
import Link from 'next/link';
import Banner from '@/components/ui/Banner';
import { useLocale } from '@/context/LocaleContext';

export default function Footer() {
  const { t } = useLocale();

  return (
    <footer className="bg-gray-950 border-t border-gray-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="pb-4">
          <Banner position="bottom" />
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gradient-to-br from-yellow-400 to-orange-500 rounded flex items-center justify-center font-bold text-black text-xs">
              CD
            </div>
            <span className="font-semibold text-gray-400">CaseDrop</span>
            <span>&copy; {new Date().getFullYear()}</span>
          </div>

          <nav className="flex items-center gap-4">
            <Link href="/cases" className="hover:text-gray-300 transition-colors">{t('nav.cases')}</Link>
            <Link href="/inventory" className="hover:text-gray-300 transition-colors">{t('nav.inventory')}</Link>
            <Link href="/achievements" className="hover:text-gray-300 transition-colors">{t('nav.achievements')}</Link>
            <Link href="/stats" className="hover:text-gray-300 transition-colors">{t('nav.stats')}</Link>
          </nav>

          <div className="text-xs text-gray-600">
            {t('footer.disclaimer')}
          </div>
        </div>
      </div>
    </footer>
  );
}
