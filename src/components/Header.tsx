import { useEffect, useRef, useState } from 'react';
import { ChevronDown, LogOut, Menu, Shield, X } from 'lucide-react';
import type { AppView, Language } from '../types/academy.ts';
import { UI_TEXT, pickText } from '../data/i18n.ts';
import { useAuth } from '../context/AuthContext.tsx';
import { ThemeToggle } from './ThemeToggle.tsx';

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
  const { student, isAuthenticated, isAdmin, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'labs' | 'assessments' | null>(null);
  const navRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const labsItems: { id: AppView; label: string }[] = [
    { id: 'lab3d', label: pickText(UI_TEXT.nav.lab3d, lang) },
    { id: 'simulator', label: pickText(UI_TEXT.nav.simulator, lang) },
    { id: 'faults', label: pickText(UI_TEXT.nav.faults, lang) },
    { id: 'tutor', label: pickText(UI_TEXT.nav.tutor, lang) },
  ];

  const assessmentItems: { id: AppView; label: string }[] = [
    { id: 'exams', label: pickText(UI_TEXT.nav.exams, lang) },
    { id: 'quizzes', label: pickText(UI_TEXT.nav.quizzes, lang) },
    { id: 'challenges', label: pickText(UI_TEXT.nav.challenges, lang) },
    { id: 'flashcards', label: pickText(UI_TEXT.nav.flashcards, lang) },
  ];

  const go = (view: AppView) => {
    onNavigate(view);
    setOpenMenu(null);
    setMobileOpen(false);
  };

  const labsActive = ['lab3d', 'simulator', 'faults', 'tutor'].includes(activeView);
  const assessmentsActive = ['exams', 'quizzes', 'quiz', 'challenges', 'flashcards'].includes(
    activeView,
  );

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#DDE7F0] bg-white/95 backdrop-blur dark:border-[#1E334D] dark:bg-[#0B1728]/95 transition-colors duration-200">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => go('catalog')}
          aria-label={UI_TEXT.brand}
          className="flex items-center shrink-0 rounded-lg bg-white px-1.5 py-0.5 dark:ring-1 dark:ring-white/10 transition hover:opacity-95 cursor-pointer"
        >
          <img
            src="/assets/aistudio/Logo_MedDevice_Academy_bleu_cyan_8b21aa01.png"
            alt={UI_TEXT.brand}
            className="h-10 w-auto object-contain"
          />
        </button>

        {/* Clean single-row desktop nav */}
        <nav
          ref={navRef}
          aria-label="Primary"
          className="hidden lg:flex items-center gap-5 text-sm font-medium text-[#475569] dark:text-[#94A3B8]"
        >
          <button
            type="button"
            onClick={() => go('catalog')}
            className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeView === 'catalog' || activeView === 'lesson'
                ? 'text-[#0A5C8A] dark:text-[#2DD4BF] font-semibold'
                : 'hover:text-[#0B2545] dark:hover:text-[#F1F5F9]'
            }`}
          >
            {pickText(UI_TEXT.nav.catalog, lang)}
          </button>

          {/* Labs Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu((m) => (m === 'labs' ? null : 'labs'))}
              className={`inline-flex items-center gap-1 py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                labsActive
                  ? 'text-[#0A5C8A] dark:text-[#2DD4BF] font-semibold'
                  : 'hover:text-[#0B2545] dark:hover:text-[#F1F5F9]'
              }`}
            >
              {pickText(UI_TEXT.nav.labsMenu, lang)}
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {openMenu === 'labs' && (
              <div className="absolute start-0 top-full mt-2 w-52 rounded-xl border border-[#DDE7F0] bg-white p-1.5 shadow-lg dark:border-[#1E334D] dark:bg-[#0F1E31]">
                {labsItems.map((it) => (
                  <button
                    key={it.id}
                    type="button"
                    onClick={() => go(it.id)}
                    className={`block w-full rounded-lg px-3 py-2 text-start text-xs font-semibold transition cursor-pointer ${
                      activeView === it.id
                        ? 'bg-[#EBF5FB] text-[#0A5C8A] dark:bg-[#14263D] dark:text-[#2DD4BF]'
                        : 'text-[#334155] hover:bg-[#F6F9FC] dark:text-[#CBD5E1] dark:hover:bg-[#14263D]/70'
                    }`}
                  >
                    {it.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Assessments Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu((m) => (m === 'assessments' ? null : 'assessments'))}
              className={`inline-flex items-center gap-1 py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                assessmentsActive
                  ? 'text-[#0A5C8A] dark:text-[#2DD4BF] font-semibold'
                  : 'hover:text-[#0B2545] dark:hover:text-[#F1F5F9]'
              }`}
            >
              {pickText(UI_TEXT.nav.academicsMenu, lang)}
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {openMenu === 'assessments' && (
              <div className="absolute start-0 top-full mt-2 w-52 rounded-xl border border-[#DDE7F0] bg-white p-1.5 shadow-lg dark:border-[#1E334D] dark:bg-[#0F1E31]">
                {assessmentItems.map((it) => (
                  <button
                    key={it.id}
                    type="button"
                    onClick={() => go(it.id)}
                    className={`block w-full rounded-lg px-3 py-2 text-start text-xs font-semibold transition cursor-pointer ${
                      activeView === it.id || (it.id === 'quizzes' && activeView === 'quiz')
                        ? 'bg-[#EBF5FB] text-[#0A5C8A] dark:bg-[#14263D] dark:text-[#2DD4BF]'
                        : 'text-[#334155] hover:bg-[#F6F9FC] dark:text-[#CBD5E1] dark:hover:bg-[#14263D]/70'
                    }`}
                  >
                    {it.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => go('library')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeView === 'library'
                ? 'text-[#0A5C8A] dark:text-[#2DD4BF] font-semibold'
                : 'hover:text-[#0B2545] dark:hover:text-[#F1F5F9]'
            }`}
          >
            {pickText(UI_TEXT.nav.library, lang)}
          </button>

          <button
            type="button"
            onClick={() => go('dashboard')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeView === 'dashboard' || activeView === 'certificate'
                ? 'text-[#0A5C8A] dark:text-[#2DD4BF] font-semibold'
                : 'hover:text-[#0B2545] dark:hover:text-[#F1F5F9]'
            }`}
          >
            {pickText(UI_TEXT.nav.dashboard, lang)}
          </button>
        </nav>

        {/* Right Controls */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center rounded-lg bg-[#EBF1F6] p-0.5 text-[11px] font-bold dark:bg-[#14263D]"
          >
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                title={opt.title}
                onClick={() => onLangChange(opt.id)}
                className={`rounded-md px-2 py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  lang === opt.id
                    ? 'bg-white text-[#0A5C8A] shadow-xs dark:bg-[#0F1E31] dark:text-[#2DD4BF]'
                    : 'text-[#475569] hover:text-[#0B2545] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <ThemeToggle lang={lang} variant="dropdown" />

          {isAdmin && (
            <button
              type="button"
              onClick={() => go('admin')}
              title={pickText(UI_TEXT.nav.admin, lang)}
              aria-label={pickText(UI_TEXT.nav.admin, lang)}
              className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === 'admin'
                  ? 'border-[#0D9488] bg-[#F0FDFA] text-[#0D9488] dark:bg-[#092429] dark:text-[#2DD4BF]'
                  : 'border-[#0D9488]/40 bg-[#F0FDFA]/70 text-[#0D9488] hover:border-[#0D9488] dark:border-[#2DD4BF]/40 dark:bg-[#092429]/70 dark:text-[#2DD4BF] dark:hover:border-[#2DD4BF]'
              }`}
            >
              <Shield className="h-3.5 w-3.5" />
              <span>{pickText(UI_TEXT.nav.admin, lang)}</span>
            </button>
          )}

          {isAuthenticated && student ? (
            <button
              type="button"
              onClick={() => logout()}
              title={pickText(UI_TEXT.nav.signOut, lang)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#DDE7F0] bg-[#F6F9FC] px-3 py-2 text-xs font-semibold text-[#0B2545] hover:border-[#0A5C8A] dark:border-[#29415E] dark:bg-[#14263D] dark:text-[#F1F5F9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="rounded bg-[#0D9488]/15 px-1.5 py-0.5 text-[10px] font-bold text-[#0D9488] dark:text-[#2DD4BF]">
                {student.academicLevel ?? 'L1'}
              </span>
              <span className="max-w-[110px] truncate">{student.fullName}</span>
              <LogOut className="h-3.5 w-3.5 text-[#475569] dark:text-[#94A3B8]" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="rounded-lg bg-[#0A5C8A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#084A6F] dark:bg-[#0C72A8] dark:hover:bg-[#0E83C2] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
            className="inline-flex items-center rounded-lg bg-[#EBF1F6] p-0.5 text-[11px] font-bold dark:bg-[#14263D]"
          >
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                title={opt.title}
                onClick={() => onLangChange(opt.id)}
                className={`rounded-md px-1.5 py-1 whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === opt.id
                    ? 'bg-white text-[#0A5C8A] shadow-xs dark:bg-[#0F1E31] dark:text-[#2DD4BF]'
                    : 'text-[#475569] dark:text-[#94A3B8]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <ThemeToggle lang={lang} variant="dropdown" />
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#0B2545] hover:bg-[#F1F5F9] dark:text-[#F1F5F9] dark:hover:bg-[#14263D] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#DDE7F0] bg-white px-4 py-3 space-y-1 max-h-[82vh] overflow-y-auto dark:border-[#1E334D] dark:bg-[#0B1728]">
          {[
            { id: 'catalog' as AppView, label: pickText(UI_TEXT.nav.catalog, lang) },
            ...labsItems,
            ...assessmentItems,
            { id: 'library' as AppView, label: pickText(UI_TEXT.nav.library, lang) },
            { id: 'dashboard' as AppView, label: pickText(UI_TEXT.nav.dashboard, lang) },
            ...(isAdmin ? [{ id: 'admin' as AppView, label: pickText(UI_TEXT.nav.admin, lang) }] : []),
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => go(item.id)}
              className={`block w-full rounded-lg px-3 py-2 text-start text-sm font-medium cursor-pointer ${
                activeView === item.id
                  ? 'bg-[#EBF5FB] text-[#0A5C8A] font-semibold dark:bg-[#14263D] dark:text-[#2DD4BF]'
                  : 'text-[#334155] hover:bg-[#F6F9FC] dark:text-[#CBD5E1] dark:hover:bg-[#14263D]/60'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-3 pb-2 border-t border-[#DDE7F0] dark:border-[#1E334D]">
            <ThemeToggle lang={lang} variant="segmented" />
          </div>
          <div className="pt-2 border-t border-[#DDE7F0] dark:border-[#1E334D]">
            {isAuthenticated && student ? (
              <button
                type="button"
                onClick={() => {
                  logout();
                  setMobileOpen(false);
                }}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-[#0B2545] hover:bg-[#F6F9FC] dark:text-[#F1F5F9] cursor-pointer"
              >
                <span className="truncate">{student.fullName}</span>
                <span className="text-xs text-[#475569] dark:text-[#94A3B8]">
                  {pickText(UI_TEXT.nav.signOut, lang)}
                </span>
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
