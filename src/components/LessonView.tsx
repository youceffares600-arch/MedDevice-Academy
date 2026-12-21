import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  Check,
  Printer,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import type { DeviceLesson, Language } from '../types/academy.ts';
import { ALL_DEVICES } from '../data/devices/index.ts';
import { UI_TEXT, pickText } from '../data/i18n.ts';
import { useAuth } from '../context/AuthContext.tsx';
import { DeviceDiagram } from './DeviceDiagram.tsx';

interface LessonViewProps {
  device: DeviceLesson;
  lang: Language;
  onBack: () => void;
  onOpenLesson: (deviceId: string) => void;
  onStartQuiz: (deviceId: string) => void;
  onOpenCertificate: (deviceId: string) => void;
}

export function LessonView({
  device,
  lang,
  onBack,
  onOpenLesson,
  onStartQuiz,
  onOpenCertificate,
}: LessonViewProps) {
  const { progress, toggleFavorite, toggleComplete, recordRecent } = useAuth();
  const [selectedCompId, setSelectedCompId] = useState<string>(
    device.components[0]?.id ?? '',
  );

  useEffect(() => {
    setSelectedCompId(device.components[0]?.id ?? '');
    recordRecent(device.id);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [device.id, device.components, recordRecent]);

  const isFav = progress.favorites.includes(device.id);
  const isCompleted = progress.completedLessons.includes(device.id);
  const selectedComp =
    device.components.find((c) => c.id === selectedCompId) ?? device.components[0];

  const currentIndex = ALL_DEVICES.findIndex((d) => d.id === device.id);
  const prevDevice = currentIndex > 0 ? ALL_DEVICES[currentIndex - 1] : null;
  const nextDevice =
    currentIndex < ALL_DEVICES.length - 1 ? ALL_DEVICES[currentIndex + 1] : null;

  const BackArrow = lang === 'ar' ? ArrowRight : ArrowLeft;
  const NextArrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <article className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      {/* Top Action Bar (hidden when printing PDF) */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-[#DDE7F0] pb-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] hover:text-[#0B2545] cursor-pointer"
        >
          <BackArrow className="h-4 w-4" />
          <span>{pickText(UI_TEXT.lesson.backToCatalog, lang)}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => toggleFavorite(device.id)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              isFav
                ? 'border-[#0D9488] bg-[#E6F7F6] text-[#0F766E]'
                : 'border-[#CBD5E1] bg-white text-[#334155] hover:border-[#0A5C8A]'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" fill={isFav ? 'currentColor' : 'none'} />
            <span>{pickText(UI_TEXT.catalog.favoritesOnly, lang)}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-semibold text-[#0B2545] hover:border-[#0A5C8A] transition-colors cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>{pickText(UI_TEXT.lesson.downloadPdf, lang)}</span>
          </button>

          <button
            type="button"
            onClick={() => toggleComplete(device.id)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              isCompleted
                ? 'border-[#059669] bg-[#ECFDF5] text-[#065F46]'
                : 'border-[#CBD5E1] bg-white text-[#334155] hover:border-[#059669]'
            }`}
          >
            <Check className="h-3.5 w-3.5" />
            <span>
              {isCompleted
                ? pickText(UI_TEXT.lesson.markedComplete, lang)
                : pickText(UI_TEXT.lesson.markComplete, lang)}
            </span>
          </button>

          {isCompleted && (
            <button
              type="button"
              onClick={() => onOpenCertificate(device.id)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#0D9488] bg-[#E6F7F6] px-3 py-2 text-xs font-semibold text-[#0F766E] hover:bg-[#CCFBF1] cursor-pointer"
            >
              <Award className="h-3.5 w-3.5" />
              <span>{pickText(UI_TEXT.lesson.viewCertificate, lang)}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onStartQuiz(device.id)}
            className="rounded-lg bg-[#0A5C8A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#084A6F] transition-colors cursor-pointer"
          >
            {pickText(UI_TEXT.lesson.takeQuiz, lang)}
          </button>
        </div>
      </div>

      {/* Print-only letterhead */}
      <div className="print-only border-b-2 border-[#0A5C8A] pb-3 mb-4">
        <p className="text-sm font-bold text-[#0A5C8A]">MedDevice Academy</p>
        <p className="text-xs text-[#475569]">
          {device.code} · {device.standardRef} · {pickText(UI_TEXT.categories[device.category], lang)}
        </p>
      </div>

      {/* Header & Optional Photography */}
      <header className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
        <div
          className={`${device.imageUrl ? 'lg:col-span-7' : 'lg:col-span-12'} flex flex-col justify-center space-y-4`}
        >
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#64748B] tabular-nums">
            <span>{device.code}</span>
            <span aria-hidden="true">·</span>
            <span>{pickText(UI_TEXT.categories[device.category], lang)}</span>
            <span aria-hidden="true">·</span>
            <span>{pickText(UI_TEXT.deviceTypes[device.deviceType], lang)}</span>
            <span aria-hidden="true">·</span>
            <span>{device.standardRef}</span>
            <span aria-hidden="true">·</span>
            <span>
              {device.durationMinutes} {pickText(UI_TEXT.catalog.minutes, lang)}
            </span>
          </div>
          <h1 className="headline-balance text-3xl sm:text-4xl font-bold tracking-tight text-[#0B2545]">
            {pickText(device.title, lang)}
          </h1>
          <p className="text-base leading-relaxed text-[#475569]">
            {pickText(device.shortTagline, lang)}
          </p>
        </div>

        {device.imageUrl && (
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-[#DDE7F0] bg-[#EBF5FB] h-full min-h-[200px]">
              <img
                src={device.imageUrl}
                alt={pickText(device.title, lang)}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        )}
      </header>

      {/* 1. Definition */}
      <section className="print-break-avoid space-y-3 border-t border-[#DDE7F0] pt-8">
        <h2 className="text-xl font-bold text-[#0B2545]">
          {pickText(UI_TEXT.lesson.sections.definition, lang)}
        </h2>
        <p className="max-w-[75ch] text-base leading-relaxed text-[#1E293B]">
          {pickText(device.definition, lang)}
        </p>
      </section>

      {/* 2. Operating Principle + Formula */}
      <section className="print-break-avoid space-y-4 border-t border-[#DDE7F0] pt-8">
        <h2 className="text-xl font-bold text-[#0B2545]">
          {pickText(UI_TEXT.lesson.sections.principle, lang)}
        </h2>
        <p className="max-w-[75ch] text-base leading-relaxed text-[#1E293B]">
          {pickText(device.operatingPrinciple, lang)}
        </p>
        {device.formula && (
          <div className="rounded-xl border border-[#DDE7F0] bg-[#F1F7FC] p-5">
            <p
              dir="ltr"
              className="font-mono text-base sm:text-lg font-semibold text-[#0A5C8A] tabular-nums"
            >
              {device.formula.expression}
            </p>
            <p className="mt-2 text-xs text-[#475569]">
              {pickText(device.formula.caption, lang)}
            </p>
          </div>
        )}
      </section>

      {/* 3. Interactive Diagram & Main Components */}
      <section className="print-break-avoid space-y-4 border-t border-[#DDE7F0] pt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-xl font-bold text-[#0B2545]">
            {pickText(UI_TEXT.lesson.sections.diagram, lang)}
          </h2>
          <p className="no-print text-xs text-[#64748B]">
            {pickText(UI_TEXT.lesson.clickComponent, lang)}
          </p>
        </div>

        <DeviceDiagram
          device={device}
          lang={lang}
          interactive
          selectedComponentId={selectedCompId}
          onSelectComponent={setSelectedCompId}
        />

        {/* Selected Component Detail (interactive) */}
        {selectedComp && (
          <div className="no-print rounded-xl border border-[#0D9488]/30 bg-[#F0FDFA] p-4">
            <p className="text-sm font-bold text-[#0F766E]">
              {device.components.findIndex((c) => c.id === selectedComp.id) + 1}.{' '}
              {pickText(selectedComp.name, lang)}
            </p>
            <p className="mt-1 text-sm text-[#1E293B]">
              {pickText(selectedComp.role, lang)}
            </p>
            {selectedComp.spec && (
              <p className="mt-1.5 font-mono text-xs text-[#0F766E]">
                {pickText(selectedComp.spec, lang)}
              </p>
            )}
          </div>
        )}

        {/* Complete structured components list */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {device.components.map((comp, idx) => {
            const active = comp.id === selectedCompId;
            return (
              <button
                key={comp.id}
                type="button"
                onClick={() => setSelectedCompId(comp.id)}
                className={`text-start rounded-xl border p-4 transition-colors cursor-pointer ${
                  active
                    ? 'border-[#0A5C8A] bg-[#EBF5FB]'
                    : 'border-[#DDE7F0] bg-white hover:border-[#94A3B8]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold tabular-nums ${
                      active ? 'bg-[#0A5C8A] text-white' : 'bg-[#E2E8F0] text-[#334155]'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-[#0B2545]">
                      {pickText(comp.name, lang)}
                    </p>
                    <p className="text-xs leading-relaxed text-[#475569]">
                      {pickText(comp.role, lang)}
                    </p>
                    {comp.spec && (
                      <p className="font-mono text-[11px] text-[#0A5C8A]">
                        {pickText(comp.spec, lang)}
                      </p>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. Step-by-Step Operating Workflow */}
      <section className="print-break-avoid space-y-4 border-t border-[#DDE7F0] pt-8">
        <h2 className="text-xl font-bold text-[#0B2545]">
          {pickText(UI_TEXT.lesson.sections.steps, lang)}
        </h2>
        <ol className="divide-y divide-[#EBF1F6] rounded-xl border border-[#DDE7F0] bg-white">
          {device.steps.map((s) => (
            <li key={s.step} className="flex items-start gap-4 p-5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EBF5FB] font-mono text-sm font-bold text-[#0A5C8A] tabular-nums">
                {s.step}
              </span>
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-[#0B2545]">
                  {pickText(s.title, lang)}
                </h3>
                <p className="text-sm leading-relaxed text-[#475569]">
                  {pickText(s.description, lang)}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 5. Medical Applications */}
      <section className="print-break-avoid space-y-4 border-t border-[#DDE7F0] pt-8">
        <h2 className="text-xl font-bold text-[#0B2545]">
          {pickText(UI_TEXT.lesson.sections.applications, lang)}
        </h2>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {device.applications.map((app, i) => (
            <li
              key={i}
              className="rounded-xl border border-[#DDE7F0] bg-white p-4 text-sm leading-relaxed text-[#1E293B]"
            >
              {pickText(app, lang)}
            </li>
          ))}
        </ul>
      </section>

      {/* 6. Advantages & Limitations */}
      <section className="print-break-avoid space-y-4 border-t border-[#DDE7F0] pt-8">
        <h2 className="text-xl font-bold text-[#0B2545]">
          {pickText(UI_TEXT.lesson.sections.prosCons, lang)}
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] p-5 space-y-2.5">
            <h3 className="text-sm font-bold text-[#166534]">
              {pickText(UI_TEXT.lesson.advantages, lang)}
            </h3>
            <ul className="space-y-2 text-sm text-[#14532D] list-disc list-inside">
              {device.advantages.map((item, i) => (
                <li key={i}>{pickText(item, lang)}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-[#FED7AA] bg-[#FFF7ED] p-5 space-y-2.5">
            <h3 className="text-sm font-bold text-[#9A3412]">
              {pickText(UI_TEXT.lesson.limitations, lang)}
            </h3>
            <ul className="space-y-2 text-sm text-[#7C2D12] list-disc list-inside">
              {device.limitations.map((item, i) => (
                <li key={i}>{pickText(item, lang)}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7. Safety Precautions */}
      <section className="print-break-avoid space-y-4 border-t border-[#DDE7F0] pt-8">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-5 w-5 text-[#DC2626]" />
          <h2 className="text-xl font-bold text-[#0B2545]">
            {pickText(UI_TEXT.lesson.sections.safety, lang)}
          </h2>
        </div>
        <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-5">
          <ul className="space-y-2 text-sm leading-relaxed text-[#7F1D1D] list-disc list-inside">
            {device.safetyPrecautions.map((item, i) => (
              <li key={i}>{pickText(item, lang)}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. Preventive & Corrective Maintenance */}
      <section className="print-break-avoid space-y-4 border-t border-[#DDE7F0] pt-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Wrench className="h-5 w-5 text-[#0A5C8A]" />
            <h2 className="text-xl font-bold text-[#0B2545]">
              {pickText(UI_TEXT.lesson.sections.maintenance, lang)}
            </h2>
          </div>
          <p className="text-xs font-medium text-[#475569]">
            {pickText(UI_TEXT.lesson.interval, lang)}: {pickText(device.maintenance.interval, lang)}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-[#DDE7F0] bg-white p-5 space-y-2.5">
            <h3 className="text-sm font-bold text-[#0A5C8A]">
              {pickText(UI_TEXT.lesson.preventive, lang)}
            </h3>
            <ul className="space-y-2 text-sm leading-relaxed text-[#334155] list-disc list-inside">
              {device.maintenance.preventive.map((item, i) => (
                <li key={i}>{pickText(item, lang)}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#DDE7F0] bg-white p-5 space-y-2.5">
            <h3 className="text-sm font-bold text-[#0D9488]">
              {pickText(UI_TEXT.lesson.corrective, lang)}
            </h3>
            <ul className="space-y-2 text-sm leading-relaxed text-[#334155] list-disc list-inside">
              {device.maintenance.corrective.map((item, i) => (
                <li key={i}>{pickText(item, lang)}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 9. Summary */}
      <section className="print-break-avoid space-y-3 rounded-2xl bg-[#0B2545] p-6 sm:p-8 text-white">
        <h2 className="text-lg font-bold text-[#5EEAD4]">
          {pickText(UI_TEXT.lesson.sections.summary, lang)}
        </h2>
        <p className="max-w-[75ch] text-base leading-relaxed text-[#E2E8F0]">
          {pickText(device.summary, lang)}
        </p>
        <div className="no-print pt-3 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onStartQuiz(device.id)}
            className="rounded-lg bg-[#14B8A6] px-5 py-2.5 text-sm font-semibold text-[#0B2545] hover:bg-[#2DD4BF] transition-colors cursor-pointer"
          >
            {pickText(UI_TEXT.lesson.takeQuiz, lang)}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-lg border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {pickText(UI_TEXT.lesson.downloadPdf, lang)}
          </button>
        </div>
      </section>

      {/* Prev / Next Module Navigation */}
      <nav className="no-print flex items-center justify-between gap-4 border-t border-[#DDE7F0] pt-6">
        {prevDevice ? (
          <button
            type="button"
            onClick={() => onOpenLesson(prevDevice.id)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A5C8A] hover:text-[#084A6F] cursor-pointer"
          >
            <BackArrow className="h-4 w-4" />
            <span>{pickText(prevDevice.title, lang)}</span>
          </button>
        ) : (
          <span />
        )}

        {nextDevice ? (
          <button
            type="button"
            onClick={() => onOpenLesson(nextDevice.id)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A5C8A] hover:text-[#084A6F] cursor-pointer"
          >
            <span>{pickText(nextDevice.title, lang)}</span>
            <NextArrow className="h-4 w-4" />
          </button>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
