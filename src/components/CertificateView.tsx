import { ArrowLeft, ArrowRight, Award, Printer } from 'lucide-react';
import type { DeviceLesson, Language } from '../types/academy.ts';
import { UI_TEXT, pickText } from '../data/i18n.ts';
import { useAuth } from '../context/AuthContext.tsx';

interface CertificateViewProps {
  device: DeviceLesson;
  lang: Language;
  onBack: () => void;
}

export function CertificateView({ device, lang, onBack }: CertificateViewProps) {
  const { student, progress } = useAuth();
  const BackArrow = lang === 'ar' ? ArrowRight : ArrowLeft;

  const attempts = progress.attempts.filter((a) => a.deviceId === device.id);
  const bestScore =
    attempts.length > 0 ? Math.max(...attempts.map((a) => a.scoreOutOf20)) : null;

  const recipient =
    student?.fullName || pickText(UI_TEXT.certificate.studentPlaceholder, lang);
  const issueDate = new Date().toLocaleDateString(
    lang === 'ar' ? 'ar' : lang === 'en' ? 'en-US' : 'fr-FR',
    {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    },
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 space-y-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] hover:text-[#0B2545] cursor-pointer"
        >
          <BackArrow className="h-4 w-4" />
          <span>{pickText(UI_TEXT.certificate.backBtn, lang)}</span>
        </button>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-lg bg-[#0A5C8A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#084A6F] cursor-pointer"
        >
          <Printer className="h-4 w-4" />
          <span>{pickText(UI_TEXT.certificate.printBtn, lang)}</span>
        </button>
      </div>

      {/* Printable Certificate */}
      <div className="print-card rounded-2xl border-2 border-[#0A5C8A] bg-white p-8 sm:p-14 text-center shadow-sm">
        <div className="mx-auto max-w-2xl space-y-6 border border-[#DDE7F0] p-8 sm:p-10 rounded-xl">
          <div className="flex justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E6F7F6] text-[#0D9488]">
              <Award className="h-8 w-8" />
            </div>
          </div>

          <p className="text-sm font-bold tracking-wide text-[#0A5C8A]">
            {UI_TEXT.brand}
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold text-[#0B2545]">
            {pickText(UI_TEXT.certificate.title, lang)}
          </h1>

          <div className="space-y-2 pt-2">
            <p className="text-xs font-medium text-[#64748B]">
              {pickText(UI_TEXT.certificate.awardedTo, lang)}
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-[#0B2545] border-b border-[#CBD5E1] pb-3">
              {recipient}
            </p>
            {student?.institution && (
              <p className="text-sm text-[#475569]">{student.institution}</p>
            )}
          </div>

          <p className="text-sm leading-relaxed text-[#475569]">
            {pickText(UI_TEXT.certificate.forCompleting, lang)}
          </p>

          <div className="rounded-xl bg-[#F6F9FC] border border-[#DDE7F0] p-5 space-y-1">
            <p className="font-mono text-xs text-[#64748B]">
              {device.code} · {device.standardRef}
            </p>
            <p className="text-xl font-bold text-[#0A5C8A]">
              {pickText(device.title, lang)}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#EBF1F6] text-xs text-[#475569]">
            <div>
              <p className="text-[#64748B]">{pickText(UI_TEXT.certificate.issuedOn, lang)}</p>
              <p className="mt-1 font-semibold text-[#0B2545]">{issueDate}</p>
            </div>
            {bestScore !== null && (
              <div>
                <p className="text-[#64748B]">{pickText(UI_TEXT.certificate.bestScore, lang)}</p>
                <p className="mt-1 font-mono font-bold text-[#0D9488] tabular-nums">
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
