import { useState } from 'react';
import { Award, CheckCircle2, Lock, XCircle } from 'lucide-react';
import type { Language } from '../types/academy.ts';
import { ALL_DEVICES, getDeviceById } from '../data/devices/index.ts';
import { UI_TEXT, pickText } from '../data/i18n.ts';
import { useAuth } from '../context/AuthContext.tsx';

interface DashboardViewProps {
  lang: Language;
  onOpenAuth: () => void;
  onOpenLesson: (deviceId: string) => void;
  onStartQuiz: (deviceId: string) => void;
  onOpenCertificate: (deviceId: string) => void;
}

export function DashboardView({
  lang,
  onOpenAuth,
  onOpenLesson,
  onStartQuiz,
  onOpenCertificate,
}: DashboardViewProps) {
  const { student, isAuthenticated, progress } = useAuth();
  const [expandedAttemptId, setExpandedAttemptId] = useState<string | null>(null);

  const attempts = progress.attempts;
  const totalAttempts = attempts.length;
  const avgScore =
    totalAttempts > 0
      ? Math.round(
          (attempts.reduce((s, a) => s + a.scoreOutOf20, 0) / totalAttempts) * 100,
        ) / 100
      : null;
  const bestScore =
    totalAttempts > 0 ? Math.max(...attempts.map((a) => a.scoreOutOf20)) : null;
  const progressPct = Math.round(
    (progress.completedLessons.length / ALL_DEVICES.length) * 100,
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#0B2545]">
            {pickText(UI_TEXT.dashboard.title, lang)}
          </h1>
          <p className="mt-1 text-sm text-[#475569]">
            {isAuthenticated && student
              ? `${student.fullName}${student.institution ? ` · ${student.institution}` : ''}`
              : pickText(UI_TEXT.dashboard.subtitle, lang)}
          </p>
        </div>
      </div>

      {/* Guest Privacy Prompt */}
      {!isAuthenticated && (
        <div className="rounded-2xl border border-[#DDE7F0] bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-2xl">
            <h2 className="flex items-center gap-2 text-base font-bold text-[#0B2545]">
              <Lock className="h-4 w-4 text-[#0D9488]" />
              <span>{pickText(UI_TEXT.dashboard.guestTitle, lang)}</span>
            </h2>
            <p className="text-sm leading-relaxed text-[#475569]">
              {pickText(UI_TEXT.dashboard.guestText, lang)}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAuth}
            className="rounded-lg bg-[#0A5C8A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#084A6F] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {pickText(UI_TEXT.nav.signIn, lang)}
          </button>
        </div>
      )}

      {/* 4 Real KPI Cards (zero fake numbers!) */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-[#DDE7F0] bg-white p-5">
          <p className="text-xs text-[#64748B]">
            {pickText(UI_TEXT.dashboard.stats.attempts, lang)}
          </p>
          <p className="mt-2 text-3xl font-bold text-[#0B2545] tabular-nums">
            {totalAttempts}
          </p>
        </div>
        <div className="rounded-xl border border-[#DDE7F0] bg-white p-5">
          <p className="text-xs text-[#64748B]">
            {pickText(UI_TEXT.dashboard.stats.average, lang)}
          </p>
          <p className="mt-2 text-3xl font-bold text-[#0A5C8A] tabular-nums">
            {avgScore !== null ? `${avgScore}/20` : '—'}
          </p>
        </div>
        <div className="rounded-xl border border-[#DDE7F0] bg-white p-5">
          <p className="text-xs text-[#64748B]">
            {pickText(UI_TEXT.dashboard.stats.best, lang)}
          </p>
          <p className="mt-2 text-3xl font-bold text-[#0D9488] tabular-nums">
            {bestScore !== null ? `${bestScore}/20` : '—'}
          </p>
        </div>
        <div className="rounded-xl border border-[#DDE7F0] bg-white p-5">
          <p className="text-xs text-[#64748B]">
            {pickText(UI_TEXT.dashboard.stats.progress, lang)}
          </p>
          <p className="mt-2 text-3xl font-bold text-[#0B2545] tabular-nums">
            {progressPct}%
          </p>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#EBF1F6]">
            <div
              className="h-full bg-[#0D9488] transition-all"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Quiz History Table & Expandable Correction Review */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#0B2545]">
          {pickText(UI_TEXT.dashboard.historyTitle, lang)}
        </h2>

        {attempts.length === 0 ? (
          <div className="rounded-xl border border-[#DDE7F0] bg-white p-8 text-center text-sm text-[#475569]">
            {pickText(UI_TEXT.dashboard.emptyHistory, lang)}
          </div>
        ) : (
          <div className="space-y-3">
            {attempts.map((att) => {
              const device = getDeviceById(att.deviceId);
              const isExpanded = expandedAttemptId === att.id;
              return (
                <div
                  key={att.id}
                  className="rounded-xl border border-[#DDE7F0] bg-white overflow-hidden"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 p-5">
                    <div>
                      <p className="text-sm font-bold text-[#0B2545]">
                        {device ? pickText(device.title, lang) : att.deviceId}
                      </p>
                      <p className="mt-0.5 text-xs text-[#64748B] tabular-nums">
                        {new Date(att.submittedAt).toLocaleDateString(
                          lang === 'ar' ? 'ar' : 'fr-FR',
                        )}{' '}
                        · {att.correctCount}/{att.totalQuestions} · {att.percentage}%
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span
                        className={`font-mono text-base font-bold tabular-nums ${
                          att.passed ? 'text-[#059669]' : 'text-[#DC2626]'
                        }`}
                      >
                        {att.scoreOutOf20}/20
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedAttemptId(isExpanded ? null : att.id)
                        }
                        className="rounded-lg border border-[#CBD5E1] px-3 py-1.5 text-xs font-semibold text-[#0A5C8A] hover:border-[#0A5C8A] cursor-pointer"
                      >
                        {isExpanded
                          ? pickText(UI_TEXT.dashboard.closeReview, lang)
                          : pickText(UI_TEXT.dashboard.reviewAttempt, lang)}
                      </button>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="border-t border-[#EBF1F6] bg-[#F8FAFC] p-5 space-y-3">
                      {att.corrections.map((c, idx) => (
                        <div
                          key={c.questionId}
                          className="rounded-lg border border-[#DDE7F0] bg-white p-3.5 text-xs space-y-1.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-semibold text-[#0B2545]">
                              {idx + 1}. {pickText(c.question, lang)}
                            </p>
                            {c.isCorrect ? (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#059669]" />
                            ) : (
                              <XCircle className="h-4 w-4 shrink-0 text-[#DC2626]" />
                            )}
                          </div>
                          {!c.isCorrect && (
                            <p className="text-[#065F46]">
                              <strong>{pickText(UI_TEXT.quiz.correctAnswer, lang)}:</strong>{' '}
                              {pickText(c.options[c.correctIndex], lang)}
                            </p>
                          )}
                          <p className="text-[#475569]">{pickText(c.explanation, lang)}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Module Progress & Certificates Table */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#0B2545]">
          {pickText(UI_TEXT.dashboard.modulesTitle, lang)}
        </h2>
        <div className="overflow-x-auto rounded-xl border border-[#DDE7F0] bg-white">
          <table className="w-full text-start text-sm">
            <thead className="border-b border-[#DDE7F0] bg-[#F6F9FC] text-xs font-semibold text-[#475569]">
              <tr>
                <th className="px-4 py-3 text-start">Code</th>
                <th className="px-4 py-3 text-start">
                  {pickText(UI_TEXT.nav.catalog, lang)}
                </th>
                <th className="px-4 py-3 text-start">
                  {pickText(UI_TEXT.dashboard.stats.best, lang)}
                </th>
                <th className="px-4 py-3 text-end">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EBF1F6]">
              {ALL_DEVICES.map((device) => {
                const isDone = progress.completedLessons.includes(device.id);
                const list = attempts.filter((a) => a.deviceId === device.id);
                const best =
                  list.length > 0
                    ? Math.max(...list.map((a) => a.scoreOutOf20))
                    : null;
                return (
                  <tr key={device.id} className="hover:bg-[#F8FAFC]">
                    <td className="px-4 py-3 font-mono text-xs text-[#64748B] tabular-nums">
                      {device.code}
                    </td>
                    <td className="px-4 py-3 font-medium text-[#0B2545]">
                      <button
                        type="button"
                        onClick={() => onOpenLesson(device.id)}
                        className="hover:text-[#0A5C8A] text-start cursor-pointer"
                      >
                        {pickText(device.title, lang)}
                      </button>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs font-semibold tabular-nums text-[#0F766E]">
                      {best !== null ? `${best}/20` : '—'}
                    </td>
                    <td className="px-4 py-3 text-end">
                      <div className="inline-flex items-center gap-3">
                        {isDone && (
                          <button
                            type="button"
                            onClick={() => onOpenCertificate(device.id)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D9488] hover:underline cursor-pointer"
                          >
                            <Award className="h-3.5 w-3.5" />
                            <span>{pickText(UI_TEXT.dashboard.downloadCert, lang)}</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onStartQuiz(device.id)}
                          className="text-xs font-semibold text-[#0A5C8A] hover:underline cursor-pointer"
                        >
                          Quiz
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
