import { useEffect, useRef, useState } from 'react';
import { Check, Monitor, Moon, Sun } from 'lucide-react';
import type { Language } from '../types/academy.ts';
import { UI_TEXT, pickText } from '../data/i18n.ts';
import { useTheme, type ThemePreference } from '../context/ThemeContext.tsx';

interface ThemeToggleProps {
  lang: Language;
  variant?: 'dropdown' | 'segmented';
}

const THEME_OPTIONS: {
  id: ThemePreference;
  icon: typeof Sun;
  labelKey: 'light' | 'dark' | 'system';
}[] = [
  { id: 'light', icon: Sun, labelKey: 'light' },
  { id: 'dark', icon: Moon, labelKey: 'dark' },
  { id: 'system', icon: Monitor, labelKey: 'system' },
];

export function ThemeToggle({ lang, variant = 'dropdown' }: ThemeToggleProps) {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open || variant !== 'dropdown') return;

    const handleOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open, variant]);

  if (variant === 'segmented') {
    return (
      <div className="space-y-1.5">
        <p className="text-[11px] font-semibold text-[#64748B] dark:text-[#94A3B8]">
          {pickText(UI_TEXT.theme.label, lang)}
        </p>
        <div
          role="group"
          aria-label={pickText(UI_TEXT.theme.label, lang)}
          className="grid grid-cols-3 gap-1 rounded-lg bg-[#EBF1F6] p-1 dark:bg-[#14263D]"
        >
          {THEME_OPTIONS.map(({ id, icon: Icon, labelKey }) => {
            const active = theme === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => setTheme(id)}
                className={`inline-flex items-center justify-center gap-1.5 rounded-md px-2 py-2 text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-white text-[#0A5C8A] shadow-xs dark:bg-[#0F1E31] dark:text-[#2DD4BF]'
                    : 'text-[#475569] hover:text-[#0B2545] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{pickText(UI_TEXT.theme[labelKey], lang)}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={pickText(UI_TEXT.theme.label, lang)}
        title={pickText(UI_TEXT.theme.label, lang)}
        className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DDE7F0] bg-[#F6F9FC] text-[#0B2545] transition-colors hover:border-[#0A5C8A] hover:text-[#0A5C8A] dark:border-[#29415E] dark:bg-[#14263D] dark:text-[#F1F5F9] dark:hover:border-[#2DD4BF] dark:hover:text-[#2DD4BF] cursor-pointer"
      >
        {/* Smooth animated Sun / Moon transition */}
        <Sun
          className={`h-4 w-4 transition-all duration-200 ${
            resolvedTheme === 'dark'
              ? 'scale-0 rotate-90 opacity-0 absolute'
              : 'scale-100 rotate-0 opacity-100'
          }`}
        />
        <Moon
          className={`h-4 w-4 transition-all duration-200 ${
            resolvedTheme === 'dark'
              ? 'scale-100 rotate-0 opacity-100'
              : 'scale-0 -rotate-90 opacity-0 absolute'
          }`}
        />
      </button>

      {open && (
        <div
          role="menu"
          aria-label={pickText(UI_TEXT.theme.label, lang)}
          className="absolute end-0 mt-2 w-48 rounded-xl border border-[#DDE7F0] bg-white p-1.5 shadow-lg dark:border-[#29415E] dark:bg-[#0F1E31] z-50"
        >
          {THEME_OPTIONS.map(({ id, icon: Icon, labelKey }) => {
            const active = theme === id;
            return (
              <button
                key={id}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => {
                  setTheme(id);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#EBF5FB] text-[#0A5C8A] font-semibold dark:bg-[#14263D] dark:text-[#2DD4BF]'
                    : 'text-[#334155] hover:bg-[#F6F9FC] dark:text-[#CBD5E1] dark:hover:bg-[#14263D]/70'
                }`}
              >
                <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{pickText(UI_TEXT.theme[labelKey], lang)}</span>
                </span>
                {active && <Check className="h-3.5 w-3.5 shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
