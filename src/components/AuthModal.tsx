import { useState, type FormEvent } from 'react';
import { X, Lock, MailCheck, AlertTriangle } from 'lucide-react';
import type { AcademicLevel, Language } from '../types/academy.ts';
import { ACADEMIC_LEVEL_OPTIONS } from '../data/masterCurriculum.ts';
import { UI_TEXT, pickText } from '../data/i18n.ts';
import { useAuth } from '../context/AuthContext.tsx';

interface AuthModalProps {
  isOpen: boolean;
  lang: Language;
  onClose: () => void;
}

const NOT_CONFIGURED_TEXT = {
  fr: "L'authentification Supabase n'est pas encore configurée sur le serveur (SUPABASE_URL et SUPABASE_ANON_KEY / SUPABASE_PUBLISHABLE_KEY requis).",
  ar: 'لم يتم إعداد مصادقة Supabase على الخادم بعد (يلزم ضبط SUPABASE_URL و SUPABASE_ANON_KEY أو SUPABASE_PUBLISHABLE_KEY).',
  en: 'Supabase Authentication is not yet configured on the server (set SUPABASE_URL and SUPABASE_ANON_KEY or SUPABASE_PUBLISHABLE_KEY).',
};

const CONFIRM_EMAIL_TITLE = {
  fr: 'Vérifiez votre boîte e-mail',
  ar: 'تحقق من بريدك الإلكتروني',
  en: 'Check your email inbox',
};

const CONFIRM_EMAIL_BODY = {
  fr: 'Votre compte a été créé dans Supabase. Ouvrez le lien de confirmation reçu par e-mail avant de vous connecter.',
  ar: 'تم إنشاء حسابك في Supabase. افتح رابط التأكيد المرسل إلى بريدك الإلكتروني قبل تسجيل الدخول.',
  en: 'Your account has been created in Supabase. Please open the confirmation link sent to your email before signing in.',
};

function localizeAuthError(lang: Language, code?: string, fallback?: string): string {
  switch (code) {
    case 'EMAIL_NOT_CONFIRMED':
      return pickText(
        {
          fr: 'Veuillez confirmer votre adresse e-mail avant de vous connecter. Vérifiez votre boîte de réception (et vos spams).',
          ar: 'يرجى تأكيد بريدك الإلكتروني قبل تسجيل الدخول. تحقق من صندوق الوارد والرسائل غير المرغوب فيها.',
          en: 'Please confirm your email address before signing in. Check your inbox (and spam folder).',
        },
        lang,
      );
    case 'EMAIL_ALREADY_EXISTS':
      return pickText(
        {
          fr: 'Un compte existe déjà avec cette adresse e-mail. Connectez-vous.',
          ar: 'يوجد حساب بالفعل بهذا البريد الإلكتروني. يرجى تسجيل الدخول.',
          en: 'An account with this email already exists. Please sign in instead.',
        },
        lang,
      );
    case 'INVALID_CREDENTIALS':
      return pickText(
        {
          fr: 'E-mail ou mot de passe incorrect. Vérifiez que votre e-mail est confirmé et que le mot de passe est exact.',
          ar: 'البريد الإلكتروني أو كلمة المرور غير صحيحة. تأكد من تأكيد بريدك الإلكتروني وصحة كلمة المرور.',
          en: 'Invalid email or password. Make sure your email is confirmed and your password is correct.',
        },
        lang,
      );
    case 'RATE_LIMITED':
      return pickText(
        {
          fr: 'Trop de tentatives. Veuillez patienter quelques minutes avant de réessayer.',
          ar: 'محاولات كثيرة جداً. يرجى الانتظار بضع دقائق ثم المحاولة مجدداً.',
          en: 'Too many authentication attempts. Please wait a few minutes and try again.',
        },
        lang,
      );
    case 'SUPABASE_NOT_CONFIGURED':
      return pickText(NOT_CONFIGURED_TEXT, lang);
    default:
      return fallback || 'Authentication error.';
  }
}

export function AuthModal({ isOpen, lang, onClose }: AuthModalProps) {
  const { login, register, authConfigured } = useAuth();
  const [mode, setMode] = useState<'signin' | 'register'>('signin');
  const [fullName, setFullName] = useState('');
  const [institution, setInstitution] = useState('');
  const [academicLevel, setAcademicLevel] = useState<AcademicLevel>('L1');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confirmationEmail, setConfirmationEmail] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setConfirmationEmail(null);
    setSubmitting(true);
    try {
      const normalizedEmail = email.trim();
      const result =
        mode === 'signin'
          ? await login(normalizedEmail, password)
          : await register({
              fullName: fullName.trim(),
              institution: institution.trim(),
              academicLevel,
              email: normalizedEmail,
              password,
            });
      if (!result.ok) {
        setError(localizeAuthError(lang, result.code, result.error));
        return;
      }
      if ('requiresEmailConfirmation' in result && result.requiresEmailConfirmation) {
        setPassword('');
        setConfirmationEmail(normalizedEmail);
        setMode('signin');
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

        {authConfigured === false && (
          <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-amber-300 dark:border-amber-500/40 bg-amber-50 dark:bg-amber-950/40 px-3 py-2.5 text-xs text-amber-900 dark:text-amber-200">
            <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
            <span>{pickText(NOT_CONFIGURED_TEXT, lang)}</span>
          </div>
        )}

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
              setConfirmationEmail(null);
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

        {confirmationEmail && (
          <div className="mt-4 flex items-start gap-2.5 rounded-lg border border-emerald-300 dark:border-emerald-500/40 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-2.5 text-xs text-emerald-900 dark:text-emerald-200">
            <MailCheck className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
            <div className="space-y-0.5">
              <p className="font-semibold">{pickText(CONFIRM_EMAIL_TITLE, lang)}</p>
              <p>{pickText(CONFIRM_EMAIL_BODY, lang)}</p>
              <p className="font-mono text-[11px] opacity-90">{confirmationEmail}</p>
            </div>
          </div>
        )}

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
