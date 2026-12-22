import { useEffect, useState, type ReactNode } from 'react';
import { ShieldAlert } from 'lucide-react';
import type { Language } from '../types/academy.ts';
import { useAuth } from '../context/AuthContext.tsx';

interface AdminRouteProps {
  lang: Language;
  children: ReactNode;
  onRedirectLogin: () => void;
  onRedirectStudent: () => void;
}

const VERIFYING_TEXT: Record<Language, string> = {
  fr: 'Vérification des autorisations administrateur…',
  ar: 'جارٍ التحقق من صلاحيات المسؤول…',
  en: 'Verifying administrator permissions…',
};

const DENIED_TEXT: Record<Language, string> = {
  fr: 'Accès refusé. Redirection en cours…',
  ar: 'تم رفض الوصول. جارٍ إعادة التوجيه…',
  en: 'Access denied. Redirecting…',
};

/**
 * Server-verified authorization guard for the Admin Dashboard.
 * Never renders protected children before backend session + role verification succeeds.
 */
export function AdminRoute({
  lang,
  children,
  onRedirectLogin,
  onRedirectStudent,
}: AdminRouteProps) {
  const { isAuthenticated, sessionLoading, verifyAdminAccess } = useAuth();
  const [state, setState] = useState<'verifying' | 'authorized' | 'unauthenticated' | 'forbidden'>(
    'verifying',
  );

  useEffect(() => {
    if (sessionLoading) {
      setState('verifying');
      return;
    }

    let cancelled = false;
    setState('verifying');

    void verifyAdminAccess().then(({ authenticated, authorized }) => {
      if (cancelled) return;
      if (!authenticated) {
        setState('unauthenticated');
        onRedirectLogin();
        return;
      }
      if (!authorized) {
        setState('forbidden');
        onRedirectStudent();
        return;
      }
      setState('authorized');
    });

    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, onRedirectLogin, onRedirectStudent, sessionLoading, verifyAdminAccess]);

  if (state === 'verifying') {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center justify-center px-4 py-24 text-center">
        <div className="h-9 w-9 animate-spin rounded-full border-3 border-[#0D9488]/25 border-t-[#0D9488]" />
        <p className="mt-4 text-sm font-medium text-[#475569] dark:text-[#94A3B8]">
          {VERIFYING_TEXT[lang]}
        </p>
      </div>
    );
  }

  if (state !== 'authorized') {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center justify-center px-4 py-24 text-center">
        <ShieldAlert className="h-10 w-10 text-rose-600 dark:text-rose-400" />
        <p className="mt-3 text-sm font-semibold text-[#0B2545] dark:text-[#F1F5F9]">
          {DENIED_TEXT[lang]}
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
