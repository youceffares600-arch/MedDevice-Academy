import { useState, type FormEvent } from 'react';
import { X, Lock } from 'lucide-react';
import type { AcademicLevel, Language } from '../types/academy.ts';
import { ACADEMIC_LEVEL_OPTIONS } from '../data/masterCurriculum.ts';
import { UI_TEXT, pickText } from '../data/i18n.ts';
import { useAuth } from '../context/AuthContext.tsx';

interface AuthModalProps {
  isOpen: boolean;
  lang: Language;
  onClose: () => void;
}

export function AuthModal({ isOpen, lang, onClose }: AuthModalProps) {
  const { login, register } = useAuth();
  const [mode, setMode] = useState<'signin' | 'register'>('signin');
  const [fullName, setFullName] = useState('');
  const [institution, setInstitution] = useState('');
  const [academicLevel, setAcademicLevel] = useState<AcademicLevel>('L1');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const result =
        mode === 'signin'
          ? await login(email.trim(), password)
          : await register({
              fullName: fullName.trim(),
              institution: institution.trim(),
              academicLevel,
              email: email.trim(),
              password,
            });
      if (!result.ok) {
        setError(result.error ?? 'Error');
        return;
      }
      setPassword('');
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2545]/55 dark:bg-[#020617]/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#0F1E31] p-6 shadow-xl border border-[#DDE7F0] dark:border-[#1E334D] transition-colors duration-200">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#DDE7F0] dark:border-[#1E334D]">
          <h2 className="text-lg font-bold text-[#0B2545] dark:text-[#F1F5F9]">{UI_TEXT.brand}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-1.5 text-[#475569] hover:bg-[#F1F5F9] dark:text-[#94A3B8] dark:hover:bg-[#14263D] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Mode segmented control */}
        <div className="mt-5 grid grid-cols-2 gap-1 rounded-lg bg-[#F1F5F9] dark:bg-[#14263D] p-1">
          <button
            type="button"
            onClick={() => {
              setMode('signin');
              setError(null);
            }}
            className={`rounded-md py-2 text-xs font-semibold transition-colors cursor-pointer ${
              mode === 'signin'
                ? 'bg-white text-[#0B2545] shadow-xs dark:bg-[#0F1E31] dark:text-[#2DD4BF]'
                : 'text-[#475569] hover:text-[#0B2545] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
            }`}
          >
            {pickText(UI_TEXT.auth.signInTab, lang)}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError(null);
            }}
            className={`rounded-md py-2 text-xs font-semibold transition-colors cursor-pointer ${
              mode === 'register'
                ? 'bg-white text-[#0B2545] shadow-xs dark:bg-[#0F1E31] dark:text-[#2DD4BF]'
                : 'text-[#475569] hover:text-[#0B2545] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
            }`}
          >
            {pickText(UI_TEXT.auth.registerTab, lang)}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {mode === 'register' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-[#334155] dark:text-[#CBD5E1] mb-1.5">
                  {pickText(UI_TEXT.auth.fullName, lang)}
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-lg border border-[#CBD5E1] dark:border-[#29415E] bg-white dark:bg-[#081220] px-3.5 py-2.5 text-sm text-[#0F1F33] dark:text-[#F1F5F9] focus:border-[#0A5C8A] dark:focus:border-[#2DD4BF]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#334155] dark:text-[#CBD5E1] mb-1.5">
                  {pickText(UI_TEXT.auth.institution, lang)}
                </label>
                <input
                  type="text"
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  className="w-full rounded-lg border border-[#CBD5E1] dark:border-[#29415E] bg-white dark:bg-[#081220] px-3.5 py-2.5 text-sm text-[#0F1F33] dark:text-[#F1F5F9] focus:border-[#0A5C8A] dark:focus:border-[#2DD4BF]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#334155] dark:text-[#CBD5E1] mb-1.5">
                  {pickText(UI_TEXT.auth.academicLevel, lang)}
                </label>
                <select
                  value={academicLevel}
                  onChange={(e) => setAcademicLevel(e.target.value as AcademicLevel)}
                  className="w-full rounded-lg border border-[#CBD5E1] dark:border-[#29415E] bg-white dark:bg-[#081220] px-3.5 py-2.5 text-sm text-[#0F1F33] dark:text-[#F1F5F9] focus:border-[#0A5C8A] dark:focus:border-[#2DD4BF]"
                >
                  {ACADEMIC_LEVEL_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {pickText(opt.label, lang)}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#334155] dark:text-[#CBD5E1] mb-1.5">
              {pickText(UI_TEXT.auth.email, lang)}
            </label>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-[#CBD5E1] dark:border-[#29415E] bg-white dark:bg-[#081220] px-3.5 py-2.5 text-sm text-[#0F1F33] dark:text-[#F1F5F9] focus:border-[#0A5C8A] dark:focus:border-[#2DD4BF]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#334155] dark:text-[#CBD5E1] mb-1.5">
              {pickText(UI_TEXT.auth.password, lang)}
            </label>
            <input
              type="password"
              required
              minLength={mode === 'register' ? 8 : 1}
              autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-[#CBD5E1] dark:border-[#29415E] bg-white dark:bg-[#081220] px-3.5 py-2.5 text-sm text-[#0F1F33] dark:text-[#F1F5F9] focus:border-[#0A5C8A] dark:focus:border-[#2DD4BF]"
            />
            {mode === 'register' && (
              <p className="mt-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
                {pickText(UI_TEXT.auth.passwordHint, lang)}
              </p>
            )}
          </div>

          {error && (
            <div className="rounded-lg border border-[#FCA5A5] dark:border-rose-500/40 bg-[#FEF2F2] dark:bg-rose-950/50 px-3 py-2 text-xs font-medium text-[#991B1B] dark:text-rose-200">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-[#0A5C8A] hover:bg-[#084A6F] dark:bg-[#0C72A8] dark:hover:bg-[#0E83C2] px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60 transition-colors cursor-pointer"
          >
            {submitting
              ? '…'
              : mode === 'signin'
              ? pickText(UI_TEXT.auth.submitSignIn, lang)
              : pickText(UI_TEXT.auth.submitRegister, lang)}
          </button>
        </form>

        <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
          <Lock className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#0D9488] dark:text-[#2DD4BF]" />
          <span>{pickText(UI_TEXT.auth.privacyNote, lang)}</span>
        </p>
      </div>
    </div>
  );
}
