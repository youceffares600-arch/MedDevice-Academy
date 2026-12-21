import { useState } from 'react';
import { Menu, X, LogOut } from 'lucide-react';
import type { AppView, Language } from '../types/academy.ts';
import { UI_TEXT, pickText } from '../data/i18n.ts';
import { useAuth } from '../context/AuthContext.tsx';

interface HeaderProps {
  lang: Language;
  onLangChange: (lang: Language) => void;
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  onOpenAuth: () => void;
}

const LANG_OPTIONS: { id: Language; label: string; title: string }[] = [
  { id: 'fr', label: 'FR', title: 'Français' },
  { id: 'ar', label: 'AR', title: 'العربية' },
  { id: 'en', label: 'EN', title: 'English' },
];

export function Header({
  lang,
  onLangChange,
  activeView,
  onNavigate,
  onOpenAuth,
}: HeaderProps) {
  const { student, isAuthenticated, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: AppView; label: string }[] = [
    { id: 'catalog', label: pickText(UI_TEXT.nav.catalog, lang) },
    { id: 'simulator', label: pickText(UI_TEXT.nav.simulator, lang) },
    { id: 'challenges', label: pickText(UI_TEXT.nav.challenges, lang) },
    { id: 'quizzes', label: pickText(UI_TEXT.nav.quizzes, lang) },
    { id: 'flashcards', label: pickText(UI_TEXT.nav.flashcards, lang) },
    { id: 'dashboard', label: pickText(UI_TEXT.nav.dashboard, lang) },
  ];

  const isNavActive = (id: AppView) => {
    if (id === 'catalog' && activeView === 'lesson') return true;
    if (id === 'quizzes' && activeView === 'quiz') return true;
    if (id === 'dashboard' && activeView === 'certificate') return true;
    return activeView === id;
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#DDE7F0] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('catalog')}
          className="text-lg font-bold tracking-tight text-[#0B2545] whitespace-nowrap shrink-0 cursor-pointer"
        >
          {UI_TEXT.brand}
        </button>

        {/* Primary nav links */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#475569]"
        >
          {navItems.map((item) => {
            const active = isNavActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active ? 'text-[#0A5C8A] font-semibold' : 'hover:text-[#0B2545]'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-[21px] h-0.5 bg-[#0D9488]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Language selector + primary student action */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center rounded-lg bg-[#EBF1F6] p-0.5 text-[11px] font-bold"
          >
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                title={opt.title}
                onClick={() => onLangChange(opt.id)}
                className={`rounded-md px-2 py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  lang === opt.id
                    ? 'bg-white text-[#0A5C8A] shadow-xs'
                    : 'text-[#475569] hover:text-[#0B2545]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {isAuthenticated && student ? (
            <button
              type="button"
              onClick={() => logout()}
              title={pickText(UI_TEXT.nav.signOut, lang)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#DDE7F0] bg-[#F6F9FC] px-3.5 py-2 text-xs font-semibold text-[#0B2545] hover:border-[#0A5C8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="max-w-[120px] truncate">{student.fullName}</span>
              <LogOut className="h-3.5 w-3.5 text-[#475569]" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="rounded-lg bg-[#0A5C8A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#084A6F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {pickText(UI_TEXT.nav.signIn, lang)}
            </button>
          )}
        </div>

        {/* Mobile/Tablet controls */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center rounded-lg bg-[#EBF1F6] p-0.5 text-[11px] font-bold"
          >
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                title={opt.title}
                onClick={() => onLangChange(opt.id)}
                className={`rounded-md px-1.5 py-1 whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === opt.id ? 'bg-white text-[#0A5C8A] shadow-xs' : 'text-[#475569]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#0B2545] hover:bg-[#F1F5F9] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#DDE7F0] bg-white px-4 py-3 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onNavigate(item.id);
                setMobileOpen(false);
              }}
              className={`block w-full rounded-lg px-3 py-2.5 text-start text-sm font-medium cursor-pointer ${
                isNavActive(item.id)
                  ? 'bg-[#EBF5FB] text-[#0A5C8A] font-semibold'
                  : 'text-[#334155] hover:bg-[#F6F9FC]'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 border-t border-[#DDE7F0]">
            {isAuthenticated && student ? (
              <button
                type="button"
                onClick={() => {
                  logout();
                  setMobileOpen(false);
                }}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-[#0B2545] hover:bg-[#F6F9FC] cursor-pointer"
              >
                <span className="truncate">{student.fullName}</span>
                <span className="text-xs text-[#475569]">{pickText(UI_TEXT.nav.signOut, lang)}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth();
                }}
                className="w-full rounded-lg bg-[#0A5C8A] px-4 py-2.5 text-sm font-semibold text-white cursor-pointer"
              >
                {pickText(UI_TEXT.nav.signIn, lang)}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
