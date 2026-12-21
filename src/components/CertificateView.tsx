import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Printer,
  ShieldAlert,
} from 'lucide-react';
import type { DeviceLesson, IssuedCertificate, Language } from '../types/academy.ts';
import { UI_TEXT, pickText } from '../data/i18n.ts';
import { useAuth } from '../context/AuthContext.tsx';

interface CertificateViewProps {
  device: DeviceLesson;
  lang: Language;
  onBack: () => void;
}

export function CertificateView({ device, lang, onBack }: CertificateViewProps) {
  const { student, isAuthenticated, progress, issueCertificate } = useAuth();
  const BackArrow = lang === 'ar' ? ArrowRight : ArrowLeft;
  const [issued, setIssued] = useState<IssuedCertificate | null>(
    () => (progress.issuedCertificates ?? []).find((c) => c.deviceId === device.id) ?? null,
  );
  const [statusError, setStatusError] = useState<string | null>(null);
  const [verifying, setVerifying] = useState(false);

  const attempts = progress.attempts.filter((a) => a.deviceId === device.id);
  const bestScore =
    issued?.scoreOutOf20 ??
    (attempts.length > 0 ? Math.max(...attempts.map((a) => a.scoreOutOf20)) : null);

  useEffect(() => {
    if (!isAuthenticated) {
      setStatusError(
        lang === 'ar'
          ? 'يرجى تسجيل الدخول لإصدار شهادة رقمية موثقة من الخادم.'
          : lang === 'en'
            ? 'Sign in to issue a server-verified certificate with unique reference code.'
            : 'Connectez-vous pour générer un certificat vérifié par le serveur avec référence unique.',
      );
      return;
    }
    let active = true;
    setVerifying(true);
    setStatusError(null);
    issueCertificate(device.id)
      .then((res) => {
        if (!active) return;
        if (res.ok && res.certificate) {
          setIssued(res.certificate);
        } else {
          setStatusError(
            res.error ||
              'Complete this lesson or pass its quiz (≥ 10/20) to unlock your verified certificate.',
          );
        }
      })
      .finally(() => {
        if (active) setVerifying(false);
      });
    return () => {
      active = false;
    };
  }, [device.id, isAuthenticated, issueCertificate, lang]);

  const recipient =
    issued?.studentName || student?.fullName || pickText(UI_TEXT.certificate.studentPlaceholder, lang);
  const issueDate = new Date(issued?.issuedAt ?? Date.now()).toLocaleDateString(
    lang === 'ar' ? 'ar' : lang === 'en' ? 'en-US' : 'fr-FR',
    { year: 'numeric', month: 'long', day: 'numeric' },
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 space-y-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] hover:text-[#0B2545] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9] cursor-pointer"
        >
          <BackArrow className="h-4 w-4" />
          <span>{pickText(UI_TEXT.certificate.backBtn, lang)}</span>
        </button>

        <button
          type="button"
          disabled={!issued}
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-lg bg-[#0A5C8A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#084A6F] disabled:opacity-50 cursor-pointer"
        >
          <Printer className="h-4 w-4" />
          <span>{pickText(UI_TEXT.certificate.printBtn, lang)}</span>
        </button>
      </div>

      {statusError && !issued && (
        <div className="no-print flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
          <p>{statusError}</p>
        </div>
      )}

      {verifying && !issued && (
        <div className="rounded-xl border border-[#DDE7F0] bg-white p-6 text-center text-xs text-[#64748B] dark:border-[#1E334D] dark:bg-[#0F1E31]">
          Verifying completion record…
        </div>
      )}

      {/* Printable Certificate */}
      <div className="print-card rounded-2xl border-2 border-[#0A5C8A] dark:border-[#2DD4BF]/70 bg-white dark:bg-[#0F1E31] print:bg-white p-8 sm:p-14 text-center shadow-sm transition-colors duration-200">
        <div className="mx-auto max-w-2xl space-y-6 border border-[#DDE7F0] dark:border-[#1E334D] print:border-[#DDE7F0] p-8 sm:p-10 rounded-xl">
          <div className="flex justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E6F7F6] dark:bg-[#0C2E32] print:bg-[#E6F7F6] text-[#0D9488] dark:text-[#2DD4BF] print:text-[#0D9488]">
              <Award className="h-8 w-8" />
            </div>
          </div>

          <p className="text-sm font-bold tracking-wide text-[#0A5C8A] dark:text-[#38BDF8] print:text-[#0A5C8A]">
            {UI_TEXT.brand}
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold text-[#0B2545] dark:text-[#F1F5F9] print:text-[#0B2545]">
            {pickText(UI_TEXT.certificate.title, lang)}
          </h1>

          {issued && (
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300 print:bg-emerald-50 print:text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Verified · {issued.reference}</span>
            </div>
          )}

          <div className="space-y-2 pt-2">
            <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8] print:text-[#64748B]">
              {pickText(UI_TEXT.certificate.awardedTo, lang)}
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-[#0B2545] dark:text-[#F1F5F9] print:text-[#0B2545] border-b border-[#CBD5E1] dark:border-[#29415E] print:border-[#CBD5E1] pb-3">
              {recipient}
            </p>
            {student?.institution && (
              <p className="text-sm text-[#475569] dark:text-[#CBD5E1] print:text-[#475569]">
                {student.institution}
              </p>
            )}
          </div>

          <p className="text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1] print:text-[#475569]">
            {pickText(UI_TEXT.certificate.forCompleting, lang)}
          </p>

          <div className="rounded-xl bg-[#F6F9FC] dark:bg-[#14263D] print:bg-[#F6F9FC] border border-[#DDE7F0] dark:border-[#29415E] print:border-[#DDE7F0] p-5 space-y-1">
            <p className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8] print:text-[#64748B]">
              {device.code} · {device.standardRef}
            </p>
            <p className="text-xl font-bold text-[#0A5C8A] dark:text-[#38BDF8] print:text-[#0A5C8A]">
              {pickText(device.title, lang)}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#EBF1F6] dark:border-[#1E334D] print:border-[#EBF1F6] text-xs text-[#475569] dark:text-[#CBD5E1] print:text-[#475569]">
            <div>
              <p className="text-[#64748B] dark:text-[#94A3B8] print:text-[#64748B]">
                {pickText(UI_TEXT.certificate.issuedOn, lang)}
              </p>
              <p className="mt-1 font-semibold text-[#0B2545] dark:text-[#F1F5F9] print:text-[#0B2545]">
                {issueDate}
              </p>
            </div>
            {bestScore !== null && (
              <div>
                <p className="text-[#64748B] dark:text-[#94A3B8] print:text-[#64748B]">
                  {pickText(UI_TEXT.certificate.bestScore, lang)}
                </p>
                <p className="mt-1 font-mono font-bold text-[#0D9488] dark:text-[#2DD4BF] print:text-[#0D9488] tabular-nums">
                  {bestScore}/20
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
