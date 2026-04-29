'use client';

import { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import type { Language } from '../lib/i18n';

const LANGUAGES: { value: Language; label: string; flag: string }[] = [
  { value: 'en', label: 'English', flag: '🇬🇧' },
  { value: 'de', label: 'Deutsch', flag: '🇩🇪' },
];

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  const current = LANGUAGES.find((l) => l.value === language)!;
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 rounded-lg border border-slate-700/60 bg-slate-900/70 px-3 py-1.5 text-sm font-semibold text-slate-300 transition-all hover:border-cyan-400/50 hover:text-cyan-300"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span>{current.flag}</span>
        <span>{current.value.toUpperCase()}</span>
        <svg className={`h-3 w-3 opacity-60 transition-transform ${open ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
      </button>
      {open && (
        <ul
          role="listbox"
          className="absolute right-0 top-full z-50 mt-1 min-w-[130px] overflow-hidden rounded-lg border border-slate-700/60 bg-slate-900 shadow-xl"
        >
          {LANGUAGES.map((lang) => (
            <li key={lang.value}>
              <button
                role="option"
                aria-selected={language === lang.value}
                onClick={() => { setLanguage(lang.value); setOpen(false); }}
                className={`flex w-full items-center gap-2 px-4 py-2.5 text-sm transition-colors hover:bg-slate-800 ${
                  language === lang.value ? 'text-cyan-300 font-semibold' : 'text-slate-300'
                }`}
              >
                <span>{lang.flag}</span>
                <span>{lang.label}</span>
                {language === lang.value && <span className="ml-auto text-cyan-400">✓</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
