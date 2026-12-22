import { useEffect, useState, type FormEvent } from 'react';
import { X, Lock, MailCheck, AlertTriangle, Eye, EyeOff, KeyRound } from 'lucide-react';
import type { AcademicLevel, Language } from '../types/academy.ts';
import { ACADEMIC_LEVEL_OPTIONS } from '../data/masterCurriculum.ts';
import { UI_TEXT, pickText } from '../data/i18n.ts';
import { useAuth } from '../context/AuthContext.tsx';

interface AuthModalProps {
  isOpen: boolean;
  lang: Language;
  onClose: () => void;
  recoveryToken?: string | null;
  onRecoveryComplete?: () => void;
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

const FORGOT_LINK_TEXT = {
  fr: 'Mot de passe oublié ?',
  ar: 'نسيت كلمة المرور؟',
  en: 'Forgot password?',
};

const RESET_TITLE = {
  fr: 'Réinitialiser le mot de passe',
  ar: 'إعادة تعيين كلمة المرور',
  en: 'Reset password',
};

const RESET_DESC = {
  fr: 'Saisissez votre e-mail pour recevoir un lien sécurisé de réinitialisation via Supabase.',
  ar: 'أدخل بريدك الإلكتروني لاستلام رابط آمن لإعادة تعيين كلمة المرور عبر Supabase.',
  en: 'Enter your email address to receive a secure password reset link via Supabase.',
};

const RESET_SEND_BTN = {
  fr: 'Envoyer le lien de réinitialisation',
  ar: 'إرسال رابط إعادة التعيين',
  en: 'Send reset link',
};

const RESET_SENT_MSG = {
  fr: 'Si un compte existe pour cet e-mail dans Supabase, un lien de réinitialisation a été envoyé.',
  ar: 'إذا كان هناك حساب مرتبط بهذا البريد في Supabase، فقد تم إرسال رابط إعادة تعيين كلمة المرور.',
  en: 'If an account exists for this email in Supabase, a password reset link has been sent.',
};

const SET_NEW_PASSWORD_TITLE = {
  fr: 'Définir un nouveau mot de passe',
  ar: 'تعيين كلمة مرور جديدة',
  en: 'Set a new password',
};

const SET_NEW_PASSWORD_BTN = {
  fr: 'Mettre à jour le mot de passe',
  ar: 'تحديث كلمة المرور',
  en: 'Update password',
};

const PASSWORD_UPDATED_MSG = {
  fr: 'Mot de passe mis à jour avec succès. Vous pouvez maintenant vous connecter.',
  ar: 'تم تحديث كلمة المرور بنجاح. يمكنك الآن تسجيل الدخول.',
  en: 'Password updated successfully. You can now sign in.',
};

const RESEND_BTN = {
  fr: "Renvoyer l'e-mail de confirmation",
  ar: 'إعادة إرسال رسالة التأكيد',
  en: 'Resend confirmation email',
};

const RESEND_SENT_MSG = {
  fr: "Si ce compte attend une confirmation, un nouvel e-mail de vérification vient d'être envoyé.",
  ar: 'إذا كان هذا الحساب بانتظار التأكيد، فقد تم إرسال رسالة تحقق جديدة.',
  en: 'If this account is awaiting confirmation, a new verification email has been sent.',
};

const BACK_TO_SIGNIN = {
  fr: 'Retour à la connexion',
  ar: 'العودة لتسجيل الدخول',
  en: 'Back to sign in',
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
    case 'EMAIL_RATE_LIMITED':
      return pickText(
        {
          fr: "La limite temporaire d'envoi d'e-mails de confirmation est atteinte. Veuillez réessayer plus tard ou contacter l'administrateur.",
          ar: 'تم بلوغ الحد المؤقت لإرسال رسائل التأكيد عبر البريد الإلكتروني. يرجى المحاولة لاحقاً أو التواصل مع الإدارة.',
          en: 'The temporary limit for sending confirmation emails has been reached. Please try again later or contact the administrator.',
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

type ModalMode = 'signin' | 'register' | 'forgot' | 'recovery';

export function AuthModal({
  isOpen,
  lang,
  onClose,
  recoveryToken = null,
  onRecoveryComplete,
}: AuthModalProps) {
  const {
    login,
    register,
    requestPasswordReset,
    confirmPasswordReset,
    resendConfirmation,
    authConfigured,
  } = useAuth();
  const [mode, setMode] = useState<ModalMode>('signin');
  const [fullName, setFullName] = useState('');
  const [institution, setInstitution] = useState('');
  const [academicLevel, setAcademicLevel] = useState<AcademicLevel>('L1');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [confirmationEmail, setConfirmationEmail] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);

  useEffect(() => {
    if (isOpen && recoveryToken) {
      setMode('recovery');
      setError(null);
      setErrorCode(null);
      setInfoMessage(null);
    }
  }, [isOpen, recoveryToken]);

  if (!isOpen) return null;

  const resetFeedback = () => {
    setError(null);
    setErrorCode(null);
    setInfoMessage(null);
  };

  const handleResend = async (targetEmail: string) => {
    if (!targetEmail.trim()) return;
    setResending(true);
    setError(null);
    setErrorCode(null);
    try {
      const res = await resendConfirmation(targetEmail.trim());
      if (!res.ok) {
        setError(localizeAuthError(lang, res.code, res.error));
        setErrorCode(res.code ?? null);
        return;
      }
      setInfoMessage(pickText(RESEND_SENT_MSG, lang));
    } finally {
      setResending(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    resetFeedback();
    setConfirmationEmail(null);
    setSubmitting(true);
    try {
      const normalizedEmail = email.trim();

      if (mode === 'forgot') {
        const res = await requestPasswordReset(normalizedEmail);
        if (!res.ok) {
          setError(localizeAuthError(lang, res.code, res.error));
          setErrorCode(res.code ?? null);
          return;
        }
        setInfoMessage(pickText(RESET_SENT_MSG, lang));
        return;
      }

      if (mode === 'recovery') {
        if (!recoveryToken) {
          setError('Recovery link expired. Please request a new reset email.');
          return;
        }
        const res = await confirmPasswordReset(recoveryToken, password);
        if (!res.ok) {
          setError(localizeAuthError(lang, res.code, res.error));
          setErrorCode(res.code ?? null);
          return;
        }
        setPassword('');
        onRecoveryComplete?.();
        setMode('signin');
        setInfoMessage(pickText(PASSWORD_UPDATED_MSG, lang));
        return;
      }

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
        setErrorCode(result.code ?? null);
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
      <div className="w-full max-w-md max-h-[90dvh] overflow-y-auto rounded-2xl bg-white dark:bg-[#0F1E31] p-6 shadow-xl border border-[#DDE7F0] dark:border-[#1E334D] transition-colors duration-200">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#DDE7F0] dark:border-[#1E334D]">
          <div className="flex items-center rounded-lg bg-white px-2 py-1 dark:ring-1 dark:ring-white/10">
            <img
              src="/assets/aistudio/Logo_MedDevice_Academy_bleu_cyan_8b21aa01.png"
              alt={UI_TEXT.brand}
              className="h-10 w-auto object-contain"
            />
          </div>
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

        {/* Mode segmented control for signin / register */}
        {(mode === 'signin' || mode === 'register') && (
          <div className="mt-5 grid grid-cols-2 gap-1 rounded-lg bg-[#F1F5F9] dark:bg-[#14263D] p-1">
            <button
              type="button"
              onClick={() => {
                setMode('signin');
                resetFeedback();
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
                resetFeedback();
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
        )}

        {mode === 'forgot' && (
          <div className="mt-5 space-y-1">
            <h3 className="flex items-center gap-2 text-sm font-bold text-[#0B2545] dark:text-[#F1F5F9]">
              <KeyRound className="h-4 w-4 text-[#0D9488] dark:text-[#2DD4BF]" />
              <span>{pickText(RESET_TITLE, lang)}</span>
            </h3>
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
              {pickText(RESET_DESC, lang)}
            </p>
          </div>
        )}

        {mode === 'recovery' && (
          <div className="mt-5 space-y-1">
            <h3 className="flex items-center gap-2 text-sm font-bold text-[#0B2545] dark:text-[#F1F5F9]">
              <KeyRound className="h-4 w-4 text-[#0D9488] dark:text-[#2DD4BF]" />
              <span>{pickText(SET_NEW_PASSWORD_TITLE, lang)}</span>
            </h3>
          </div>
        )}

        {confirmationEmail && (
          <div className="mt-4 flex flex-col gap-2 rounded-lg border border-emerald-300 dark:border-emerald-500/40 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-2.5 text-xs text-emerald-900 dark:text-emerald-200">
            <div className="flex items-start gap-2.5">
              <MailCheck className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
              <div className="space-y-0.5">
                <p className="font-semibold">{pickText(CONFIRM_EMAIL_TITLE, lang)}</p>
                <p>{pickText(CONFIRM_EMAIL_BODY, lang)}</p>
                <p className="font-mono text-[11px] opacity-90">{confirmationEmail}</p>
              </div>
            </div>
            <button
              type="button"
              disabled={resending}
              onClick={() => void handleResend(confirmationEmail)}
              className="self-start text-[11px] font-semibold underline hover:opacity-80 disabled:opacity-50 cursor-pointer"
            >
              {resending ? '…' : pickText(RESEND_BTN, lang)}
            </button>
          </div>
        )}

        {infoMessage && (
          <div className="mt-4 rounded-lg border border-emerald-300 dark:border-emerald-500/40 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-2 text-xs font-medium text-emerald-900 dark:text-emerald-200">
            {infoMessage}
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

          {mode !== 'recovery' && (
            <div>
              <label className="block text-xs font-semibold text-[#334155] dark:text-[#CBD5E1] mb-1.5">
                {pickText(UI_TEXT.auth.email, lang)}
              </label>
              <input
                type="email"
                dir="ltr"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-[#CBD5E1] dark:border-[#29415E] bg-white dark:bg-[#081220] px-3.5 py-2.5 text-left text-sm text-[#0F1F33] dark:text-[#F1F5F9] focus:border-[#0A5C8A] dark:focus:border-[#2DD4BF]"
              />
            </div>
          )}

          {mode !== 'forgot' && (
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-[#334155] dark:text-[#CBD5E1]">
                  {pickText(UI_TEXT.auth.password, lang)}
                </label>
                {mode === 'signin' && (
                  <button
                    type="button"
                    onClick={() => {
                      setMode('forgot');
                      resetFeedback();
                    }}
                    className="text-[11px] font-semibold text-[#0A5C8A] dark:text-[#2DD4BF] hover:underline cursor-pointer"
                  >
                    {pickText(FORGOT_LINK_TEXT, lang)}
                  </button>
                )}
              </div>
              <div className="relative" dir="ltr">
                <input
                  type={showPassword ? 'text' : 'password'}
                  dir="ltr"
                  required
                  minLength={mode === 'register' || mode === 'recovery' ? 8 : 1}
                  autoComplete={
                    mode === 'register' || mode === 'recovery' ? 'new-password' : 'current-password'
                  }
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-lg border border-[#CBD5E1] dark:border-[#29415E] bg-white dark:bg-[#081220] px-3.5 py-2.5 pr-10 text-left text-sm text-[#0F1F33] dark:text-[#F1F5F9] focus:border-[#0A5C8A] dark:focus:border-[#2DD4BF]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute inset-y-0 right-0 flex items-center px-3 text-[#64748B] hover:text-[#0B2545] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {(mode === 'register' || mode === 'recovery') && (
                <p className="mt-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
                  {pickText(UI_TEXT.auth.passwordHint, lang)}
                </p>
              )}
            </div>
          )}

          {error && (
            <div className="space-y-1.5 rounded-lg border border-[#FCA5A5] dark:border-rose-500/40 bg-[#FEF2F2] dark:bg-rose-950/50 px-3 py-2 text-xs font-medium text-[#991B1B] dark:text-rose-200">
              <p>{error}</p>
              {errorCode === 'EMAIL_NOT_CONFIRMED' && email.trim() && (
                <button
                  type="button"
                  disabled={resending}
                  onClick={() => void handleResend(email.trim())}
                  className="text-[11px] font-semibold underline hover:opacity-80 disabled:opacity-50 cursor-pointer"
                >
                  {resending ? '…' : pickText(RESEND_BTN, lang)}
                </button>
              )}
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
              : mode === 'register'
              ? pickText(UI_TEXT.auth.submitRegister, lang)
              : mode === 'forgot'
              ? pickText(RESET_SEND_BTN, lang)
              : pickText(SET_NEW_PASSWORD_BTN, lang)}
          </button>

          {(mode === 'forgot' || mode === 'recovery') && (
            <button
              type="button"
              onClick={() => {
                setMode('signin');
                resetFeedback();
                onRecoveryComplete?.();
              }}
              className="w-full text-center text-xs font-semibold text-[#64748B] hover:text-[#0B2545] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9] cursor-pointer"
            >
              {pickText(BACK_TO_SIGNIN, lang)}
            </button>
          )}
        </form>

        <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
          <Lock className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#0D9488] dark:text-[#2DD4BF]" />
          <span>{pickText(UI_TEXT.auth.privacyNote, lang)}</span>
        </p>
      </div>
    </div>
  );
}
