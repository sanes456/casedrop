'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const messages = {
  ru: null as Record<string, any> | null,
  en: null as Record<string, any> | null,
};

function resolvePath(obj: Record<string, any>, path: string): string {
  const keys = path.split('.');
  let current = obj;
  for (const key of keys) {
    if (current && typeof current === 'object' && key in current) {
      current = current[key];
    } else {
      return path;
    }
  }
  return typeof current === 'string' ? current : path;
}

interface LocaleContextType {
  locale: string;
  setLocale: (locale: string) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
}

const LocaleContext = createContext<LocaleContextType>({
  locale: 'ru',
  setLocale: () => {},
  t: (key: string) => key,
});

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState('ru');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('casedrop-locale');
    if (saved === 'en' || saved === 'ru') {
      setLocaleState(saved);
    }
  }, []);

  useEffect(() => {
    const loadMessages = async () => {
      if (!messages.ru) {
        const ru = await import('@/messages/ru.json');
        messages.ru = ru.default || ru;
      }
      if (!messages.en) {
        const en = await import('@/messages/en.json');
        messages.en = en.default || en;
      }
      setLoaded(true);
    };
    loadMessages();
  }, []);

  const setLocale = useCallback((newLocale: string) => {
    setLocaleState(newLocale);
    localStorage.setItem('casedrop-locale', newLocale);
  }, []);

  const t = useCallback((key: string, params?: Record<string, string | number>): string => {
    const msg = locale === 'ru' ? messages.ru : messages.en;
    if (!msg) return key;
    let text = resolvePath(msg, key);
    if (params) {
      for (const [k, v] of Object.entries(params)) {
        text = text.replace(`{${k}}`, String(v));
      }
    }
    return text;
  }, [locale]);

  if (!loaded) {
    return <div className="bg-[#0a0a1a] min-h-screen" />;
  }

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}
