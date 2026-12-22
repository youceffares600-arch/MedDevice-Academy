import { useMemo, useState } from 'react';
import {
  Activity,
  Award,
  CheckCircle2,
  FlaskConical,
  Lock,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
  Trophy,
  XCircle,
} from 'lucide-react';
import type { AcademicLevel, AppView, DeviceCategory, Language } from '../types/academy.ts';
import { ALL_DEVICES, getDeviceById } from '../data/devices/index.ts';
import { ACADEMIC_LEVEL_OPTIONS } from '../data/masterCurriculum.ts';
import { CHALLENGES } from '../data/challenges.ts';
import { UI_TEXT, pickText } from '../data/i18n.ts';
import { useAuth } from '../context/AuthContext.tsx';
import { useTheme } from '../context/ThemeContext.tsx';

interface DashboardViewProps {
  lang: Language;
  onOpenAuth: () => void;
  onOpenLesson: (deviceId: string) => void;
  onStartQuiz: (deviceId: string) => void;
  onOpenCertificate: (deviceId: string) => void;
  onGoToSimulator: () => void;
  onGoToChallenges: () => void;
  onNavigate?: (view: AppView) => void;
}

const CATEGORY_ORDER: DeviceCategory[] = [
  'cardiology',
  'imaging',
  'life-support',
  'diagnostics',
  'laboratory-surgery',
];

function getLocale(lang: Language): string {
  if (lang === 'ar') return 'ar';
  if (lang === 'en') return 'en-US';
  return 'fr-FR';
}

export function DashboardView({
  lang,
  onOpenAuth,
  onOpenLesson,
  onStartQuiz,
  onOpenCertificate,
  onGoToSimulator,
  onGoToChallenges,
  onNavigate,
}: DashboardViewProps) {
  const { student, isAuthenticated, isAdmin, progress, updateProfile } = useAuth();
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';
  const [expandedAttemptId, setExpandedAttemptId] = useState<string | null>(null);
  const [levelSaving, setLevelSaving] = useState(false);
  const [levelSavedMsg, setLevelSavedMsg] = useState(false);
  const activeLevel: AcademicLevel = student?.academicLevel ?? 'L1';

  const attempts = progress.attempts;
  const totalAttempts = attempts.length;
  const avgScore =
    totalAttempts > 0
      ? Math.round((attempts.reduce((s, a) => s + a.scoreOutOf20, 0) / totalAttempts) * 100) / 100
      : null;
  const bestScore = totalAttempts > 0 ? Math.max(...attempts.map((a) => a.scoreOutOf20)) : null;
  const completedLessonsCount = progress.completedLessons.length;
  const progressPct = Math.round((completedLessonsCount / ALL_DEVICES.length) * 100);
  const simCount = progress.simulatorCompleted.length;
  const challengePoints = progress.challengeResults.reduce((s, c) => s + c.pointsEarned, 0);
  const maxChallengePoints = CHALLENGES.reduce((s, c) => s + c.maxPoints, 0);
  const locale = getLocale(lang);

  // Chronological attempts for score evolution SVG chart (latest 12)
  const trendAttempts = useMemo(() => [...attempts].reverse().slice(-12), [attempts]);

  // Category completion stats
  const categoryStats = useMemo(
    () =>
      CATEGORY_ORDER.map((cat) => {
        const list = ALL_DEVICES.filter((d) => d.category === cat);
        const done = list.filter((d) => progress.completedLessons.includes(d.id)).length;
        const pct = list.length > 0 ? Math.round((done / list.length) * 100) : 0;
        return { cat, total: list.length, done, pct };
      }),
    [progress.completedLessons],
  );

  // Unified recent activity feed
  const recentActivity = useMemo(() => {
    type Item = { id: string; kind: 'quiz' | 'challenge' | 'simulator' | 'lesson'; label: string; meta: string; date?: string };
    const items: Item[] = [];

    for (const att of attempts.slice(0, 4)) {
      const dev = getDeviceById(att.deviceId);
      items.push({
        id: `q-${att.id}`,
        kind: 'quiz',
        label: dev ? pickText(dev.title, lang) : att.deviceId,
        meta: `${att.scoreOutOf20}/20 · ${att.percentage}%`,
        date: att.submittedAt,
      });
    }

    for (const cr of progress.challengeResults.slice(0, 3)) {
      const ch = CHALLENGES.find((c) => c.id === cr.challengeId);
      items.push({
        id: `c-${cr.challengeId}`,
        kind: 'challenge',
        label: ch ? pickText(ch.title, lang) : cr.challengeId,
        meta: `${cr.pointsEarned}/${cr.maxPoints} ${pickText(UI_TEXT.challenges.pointsLabel, lang)}`,
        date: cr.completedAt,
      });
    }

    for (const simId of progress.simulatorCompleted.slice(0, 2)) {
      items.push({
        id: `s-${simId}`,
        kind: 'simulator',
        label: pickText(UI_TEXT.simulator.tabs[simId], lang),
        meta: pickText(UI_TEXT.simulator.done, lang),
      });
    }

    for (const devId of progress.completedLessons.slice(-2)) {
      const dev = getDeviceById(devId);
      if (dev) {
        items.push({
          id: `l-${devId}`,
          kind: 'lesson',
          label: pickText(dev.title, lang),
          meta: pickText(UI_TEXT.catalog.completed, lang),
        });
      }
    }

    return items.slice(0, 6);
  }, [attempts, lang, progress.challengeResults, progress.completedLessons, progress.simulatorCompleted]);

  // SVG line chart math
  const chartW = 540;
  const chartH = 175;
  const padL = 34;
  const padR = 16;
  const padT = 16;
  const padB = 26;
  const innerW = chartW - padL - padR;
  const innerH = chartH - padT - padB;
  const chartPoints = trendAttempts.map((att, idx) => {
    const x =
      trendAttempts.length === 1
        ? padL + innerW / 2
        : padL + (idx / (trendAttempts.length - 1)) * innerW;
    const y = padT + (1 - att.scoreOutOf20 / 20) * innerH;
    return { x, y, att };
  });
  const linePath = chartPoints
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');
  const areaPath =
    chartPoints.length > 1
      ? `${linePath} L ${chartPoints[chartPoints.length - 1].x.toFixed(1)} ${(padT + innerH).toFixed(1)} L ${chartPoints[0].x.toFixed(1)} ${(padT + innerH).toFixed(1)} Z`
      : '';

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#0B2545] dark:text-[#F1F5F9]">
            {pickText(UI_TEXT.dashboard.title, lang)}
          </h1>
          <p className="mt-1 text-sm text-[#475569] dark:text-[#CBD5E1]">
            {isAuthenticated && student
              ? `${student.fullName} · ${student.email}${student.institution ? ` · ${student.institution}` : ''}`
              : pickText(UI_TEXT.dashboard.subtitle, lang)}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {isAuthenticated && (
            <div className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] dark:border-[#29415E] bg-white dark:bg-[#0F1E31] px-3 py-1.5">
              <label className="text-[11px] font-semibold text-[#64748B] dark:text-[#94A3B8]">
                {pickText(UI_TEXT.auth.academicLevel, lang)}:
              </label>
              <select
                disabled={levelSaving}
                value={activeLevel}
                onChange={async (e) => {
                  setLevelSaving(true);
                  const res = await updateProfile({ academicLevel: e.target.value as AcademicLevel });
                  setLevelSaving(false);
                  if (res.ok) {
                    setLevelSavedMsg(true);
                    window.setTimeout(() => setLevelSavedMsg(false), 2000);
                  }
                }}
                className="bg-transparent text-xs font-bold text-[#0A5C8A] dark:text-[#2DD4BF] outline-none cursor-pointer"
              >
                {ACADEMIC_LEVEL_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id} className="bg-white dark:bg-[#0F1E31] text-[#0B2545] dark:text-[#F1F5F9]">
                    {opt.id}
                  </option>
                ))}
              </select>
              {levelSavedMsg && (
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              )}
            </div>
          )}
          <button
            type="button"
            onClick={onGoToSimulator}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] dark:border-[#29415E] bg-white dark:bg-[#0F1E31] px-3.5 py-2 text-xs font-semibold text-[#0B2545] dark:text-[#F1F5F9] hover:border-[#0D9488] dark:hover:border-[#2DD4BF] transition-colors cursor-pointer"
          >
            <FlaskConical className="h-3.5 w-3.5 text-[#0D9488] dark:text-[#2DD4BF]" />
            <span>{pickText(UI_TEXT.nav.simulator, lang)}</span>
          </button>
          <button
            type="button"
            onClick={onGoToChallenges}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] dark:border-[#29415E] bg-white dark:bg-[#0F1E31] px-3.5 py-2 text-xs font-semibold text-[#0B2545] dark:text-[#F1F5F9] hover:border-[#0A5C8A] dark:hover:border-[#38BDF8] transition-colors cursor-pointer"
          >
            <Trophy className="h-3.5 w-3.5 text-[#0A5C8A] dark:text-[#38BDF8]" />
            <span>{pickText(UI_TEXT.nav.challenges, lang)}</span>
          </button>
          {isAdmin && onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#0D9488] bg-[#F0FDFA] dark:bg-[#092429] px-3.5 py-2 text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] hover:bg-[#CCFBF1] dark:hover:bg-[#0E363D] transition-colors cursor-pointer"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{pickText(UI_TEXT.nav.admin, lang)}</span>
            </button>
          )}
        </div>
      </div>

      {/* Guest Privacy Prompt */}
      {!isAuthenticated && (
        <div className="rounded-2xl border border-[#DDE7F0] dark:border-[#1E334D] bg-white dark:bg-[#0F1E31] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-2xl">
            <h2 className="flex items-center gap-2 text-base font-bold text-[#0B2545] dark:text-[#F1F5F9]">
              <Lock className="h-4 w-4 text-[#0D9488] dark:text-[#2DD4BF]" />
              <span>{pickText(UI_TEXT.dashboard.guestTitle, lang)}</span>
            </h2>
            <p className="text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
              {pickText(UI_TEXT.dashboard.guestText, lang)}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAuth}
            className="rounded-lg bg-[#0A5C8A] dark:bg-[#0C72A8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#084A6F] dark:hover:bg-[#0E83C2] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            {pickText(UI_TEXT.nav.signIn, lang)}
          </button>
        </div>
      )}

      {/* 8 Real KPI Cards */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-[#DDE7F0] dark:border-[#1E334D] bg-white dark:bg-[#0F1E31] p-4">
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">{pickText(UI_TEXT.dashboard.stats.lessons, lang)}</p>
          <p className="mt-1.5 text-2xl font-bold text-[#0B2545] dark:text-[#F1F5F9] tabular-nums">
            {completedLessonsCount}
            <span className="text-sm font-normal text-[#94A3B8] dark:text-[#64748B]"> / {ALL_DEVICES.length}</span>
          </p>
        </div>
        <div className="rounded-xl border border-[#DDE7F0] dark:border-[#1E334D] bg-white dark:bg-[#0F1E31] p-4">
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">{pickText(UI_TEXT.dashboard.stats.attempts, lang)}</p>
          <p className="mt-1.5 text-2xl font-bold text-[#0B2545] dark:text-[#F1F5F9] tabular-nums">{totalAttempts}</p>
        </div>
        <div className="rounded-xl border border-[#DDE7F0] dark:border-[#1E334D] bg-white dark:bg-[#0F1E31] p-4">
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">{pickText(UI_TEXT.dashboard.stats.average, lang)}</p>
          <p className="mt-1.5 text-2xl font-bold text-[#0A5C8A] dark:text-[#38BDF8] tabular-nums">
            {avgScore !== null ? `${avgScore}/20` : '—'}
          </p>
        </div>
        <div className="rounded-xl border border-[#DDE7F0] dark:border-[#1E334D] bg-white dark:bg-[#0F1E31] p-4">
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">{pickText(UI_TEXT.dashboard.stats.best, lang)}</p>
          <p className="mt-1.5 text-2xl font-bold text-[#0D9488] dark:text-[#2DD4BF] tabular-nums">
            {bestScore !== null ? `${bestScore}/20` : '—'}
          </p>
        </div>
        <div className="rounded-xl border border-[#DDE7F0] dark:border-[#1E334D] bg-white dark:bg-[#0F1E31] p-4">
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">{pickText(UI_TEXT.dashboard.stats.progress, lang)}</p>
          <p className="mt-1.5 text-2xl font-bold text-[#0B2545] dark:text-[#F1F5F9] tabular-nums">{progressPct}%</p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#EBF1F6] dark:bg-[#14263D]">
            <div className="h-full bg-[#0D9488] dark:bg-[#2DD4BF] transition-all" style={{ width: `${progressPct}%` }} />
          </div>
        </div>
        <div className="rounded-xl border border-[#DDE7F0] dark:border-[#1E334D] bg-white dark:bg-[#0F1E31] p-4">
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">{pickText(UI_TEXT.dashboard.stats.certificates, lang)}</p>
          <p className="mt-1.5 text-2xl font-bold text-[#0A5C8A] dark:text-[#38BDF8] tabular-nums">{completedLessonsCount}</p>
        </div>
        <div className="rounded-xl border border-[#DDE7F0] dark:border-[#1E334D] bg-white dark:bg-[#0F1E31] p-4">
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">{pickText(UI_TEXT.dashboard.stats.simulators, lang)}</p>
          <p className="mt-1.5 text-2xl font-bold text-[#0D9488] dark:text-[#2DD4BF] tabular-nums">
            {simCount}
            <span className="text-sm font-normal text-[#94A3B8] dark:text-[#64748B]"> / 5</span>
          </p>
        </div>
        <div className="rounded-xl border border-[#DDE7F0] dark:border-[#1E334D] bg-white dark:bg-[#0F1E31] p-4">
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">{pickText(UI_TEXT.dashboard.stats.challengePts, lang)}</p>
          <p className="mt-1.5 text-2xl font-bold text-[#0B2545] dark:text-[#F1F5F9] tabular-nums">
            {challengePoints}
            <span className="text-sm font-normal text-[#94A3B8] dark:text-[#64748B]"> / {maxChallengePoints}</span>
          </p>
        </div>
      </div>

      {/* Progress Charts Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Quiz Score Evolution Line/Area Chart */}
        <section className="lg:col-span-7 rounded-2xl border border-[#DDE7F0] dark:border-[#1E334D] bg-white dark:bg-[#0F1E31] p-5 space-y-4">
          <h2 className="text-base font-bold text-[#0B2545] dark:text-[#F1F5F9]">
            {pickText(UI_TEXT.dashboard.charts.scoreTrend, lang)}
          </h2>
          {trendAttempts.length === 0 ? (
            <div className="flex h-[175px] items-center justify-center rounded-xl bg-[#F6F9FC] dark:bg-[#14263D] px-6 text-center text-xs text-[#64748B] dark:text-[#94A3B8]">
              {pickText(UI_TEXT.dashboard.charts.noChartData, lang)}
            </div>
          ) : (
            <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full h-auto" role="img" aria-label={pickText(UI_TEXT.dashboard.charts.scoreTrend, lang)}>
              <defs>
                <linearGradient id="scoreArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={isDark ? '#2DD4BF' : '#0D9488'} stopOpacity={isDark ? '0.32' : '0.28'} />
                  <stop offset="100%" stopColor={isDark ? '#2DD4BF' : '#0D9488'} stopOpacity="0.02" />
                </linearGradient>
              </defs>
              {[0, 5, 10, 15, 20].map((val) => {
                const y = padT + (1 - val / 20) * innerH;
                return (
                  <g key={val}>
                    <line
                      x1={padL}
                      y1={y}
                      x2={chartW - padR}
                      y2={y}
                      stroke={val === 10 ? (isDark ? '#38BDF8' : '#0A5C8A') : (isDark ? '#1E334D' : '#E2E8F0')}
                      strokeDasharray={val === 10 ? '4 4' : undefined}
                      strokeWidth="1"
                    />
                    <text x={padL - 8} y={y + 3.5} textAnchor="end" fontSize="10" fill={isDark ? '#94A3B8' : '#64748B'}>
                      {val}
                    </text>
                  </g>
                );
              })}
              {areaPath && <path d={areaPath} fill="url(#scoreArea)" />}
              {linePath && (
                <path
                  d={linePath}
                  fill="none"
                  stroke={isDark ? '#2DD4BF' : '#0D9488'}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
              {chartPoints.map((pt, i) => (
                <g key={pt.att.id}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="4.5"
                    fill={pt.att.passed ? (isDark ? '#2DD4BF' : '#0D9488') : (isDark ? '#F87171' : '#DC2626')}
                    stroke={isDark ? '#0F1E31' : '#FFFFFF'}
                    strokeWidth="2"
                  />
                  <text x={pt.x} y={chartH - 8} textAnchor="middle" fontSize="9.5" fill={isDark ? '#94A3B8' : '#64748B'}>
                    #{i + 1}
                  </text>
                </g>
              ))}
            </svg>
          )}
        </section>

        {/* Category Mastery Bars */}
        <section className="lg:col-span-5 rounded-2xl border border-[#DDE7F0] dark:border-[#1E334D] bg-white dark:bg-[#0F1E31] p-5 space-y-4">
          <h2 className="text-base font-bold text-[#0B2545] dark:text-[#F1F5F9]">
            {pickText(UI_TEXT.dashboard.charts.categoryMastery, lang)}
          </h2>
          <div className="space-y-3.5 pt-1">
            {categoryStats.map((cs) => (
              <div key={cs.cat} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#334155] dark:text-[#CBD5E1]">
                    {pickText(UI_TEXT.categories[cs.cat], lang)}
                  </span>
                  <span className="font-mono font-semibold text-[#0A5C8A] dark:text-[#38BDF8] tabular-nums">
                    {cs.done}/{cs.total} ({cs.pct}%)
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#EBF1F6] dark:bg-[#14263D]">
                  <div
                    className="h-full rounded-full bg-[#0A5C8A] dark:bg-[#38BDF8] transition-all"
                    style={{ width: `${cs.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Personalized Learning Insights & Extended Activity Summary */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <button
          type="button"
          onClick={() => onNavigate?.('lab3d')}
          className="rounded-xl border border-[#DDE7F0] bg-white p-4 text-start transition hover:border-[#0D9488] dark:border-[#1E334D] dark:bg-[#0F1E31] cursor-pointer"
        >
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
            {pickText(UI_TEXT.nav.lab3d, lang)}
          </p>
          <p className="mt-1 text-2xl font-bold text-[#0D9488] tabular-nums">
            {progress.explored3DDevices?.length ?? 0}
            <span className="text-sm font-normal text-[#94A3B8]"> / 8</span>
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate?.('faults')}
          className="rounded-xl border border-[#DDE7F0] bg-white p-4 text-start transition hover:border-[#0D9488] dark:border-[#1E334D] dark:bg-[#0F1E31] cursor-pointer"
        >
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
            {pickText(UI_TEXT.nav.faults, lang)}
          </p>
          <p className="mt-1 text-2xl font-bold text-amber-600 dark:text-amber-400 tabular-nums">
            {(progress.faultAttempts ?? []).filter((f) => f.isCorrect).length}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate?.('exams')}
          className="rounded-xl border border-[#DDE7F0] bg-white p-4 text-start transition hover:border-[#0D9488] dark:border-[#1E334D] dark:bg-[#0F1E31] cursor-pointer"
        >
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
            {pickText(UI_TEXT.nav.exams, lang)}
          </p>
          <p className="mt-1 text-2xl font-bold text-[#0A5C8A] dark:text-[#38BDF8] tabular-nums">
            {(progress.examAttempts?.length ?? 0) > 0
              ? `${Math.max(...(progress.examAttempts ?? []).map((e) => e.scoreOutOf20)).toFixed(1)}/20`
              : '—'}
          </p>
        </button>

        <div className="rounded-xl border border-[#DDE7F0] bg-white p-4 dark:border-[#1E334D] dark:bg-[#0F1E31]">
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
            {lang === 'ar' ? `توصية (${activeLevel})` : lang === 'en' ? `Next step (${activeLevel})` : `Recommandation (${activeLevel})`}
          </p>
          <p className="mt-1 text-xs font-semibold leading-snug text-[#0B2545] dark:text-[#F1F5F9]">
            {(() => {
              if (activeLevel === 'M1') {
                return lang === 'ar'
                  ? 'راجع محاور M1 العشرة وجرّب امتحان الماستر 1.'
                  : lang === 'en'
                    ? 'Explore the 10 M1 engineering modules and take the M1 Exam.'
                    : 'Explorez les 10 modules M1 et tentez l’examen Master 1.';
              }
              if (activeLevel === 'M2') {
                return lang === 'ar'
                  ? 'تابع مشاريع البحث والروبوتات وجرّب امتحان الماستر 2.'
                  : lang === 'en'
                    ? 'Focus on M2 research case studies, robotics, and the M2 Exam.'
                    : 'Travaillez les études de cas M2 et tentez l’examen Master 2.';
              }
              const weakest = [...categoryStats].sort((a, b) => a.pct - b.pct)[0];
              if (!weakest || weakest.pct === 100) {
                return lang === 'ar'
                  ? `أحسنت! جرّب الامتحان الجامعي ${activeLevel}.`
                  : lang === 'en'
                    ? `Great progress! Attempt the ${activeLevel} University Exam.`
                    : `Bravo ! Tentez l’examen universitaire ${activeLevel}.`;
              }
              return `${pickText(UI_TEXT.categories[weakest.cat], lang)} (${weakest.pct}%)`;
            })()}
          </p>
        </div>
      </div>

      {/* Recent Activity + Quiz History */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Recent Activity Feed */}
        <section className="lg:col-span-4 space-y-4">
          <h2 className="text-xl font-bold text-[#0B2545] dark:text-[#F1F5F9]">
            {pickText(UI_TEXT.dashboard.recentActivity, lang)}
          </h2>
          {recentActivity.length === 0 ? (
            <div className="rounded-xl border border-[#DDE7F0] dark:border-[#1E334D] bg-white dark:bg-[#0F1E31] p-6 text-center text-xs text-[#64748B] dark:text-[#94A3B8]">
              {pickText(UI_TEXT.dashboard.emptyActivity, lang)}
            </div>
          ) : (
            <ul className="divide-y divide-[#EBF1F6] dark:divide-[#1E334D] rounded-xl border border-[#DDE7F0] dark:border-[#1E334D] bg-white dark:bg-[#0F1E31] overflow-hidden">
              {recentActivity.map((item) => (
                <li key={item.id} className="flex items-start gap-3 p-4 text-xs">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F0FDFA] dark:bg-[#0C2E32] text-[#0D9488] dark:text-[#2DD4BF]">
                    {item.kind === 'quiz' && <Activity className="h-3.5 w-3.5" />}
                    {item.kind === 'challenge' && <Trophy className="h-3.5 w-3.5 text-[#0A5C8A] dark:text-[#38BDF8]" />}
                    {item.kind === 'simulator' && <FlaskConical className="h-3.5 w-3.5" />}
                    {item.kind === 'lesson' && <CheckCircle2 className="h-3.5 w-3.5 text-[#059669] dark:text-emerald-400" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-[#0B2545] dark:text-[#F1F5F9] truncate">{item.label}</p>
                    <p className="mt-0.5 text-[#64748B] dark:text-[#94A3B8] tabular-nums">
                      {item.meta}
                      {item.date ? ` · ${new Date(item.date).toLocaleDateString(locale)}` : ''}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Quiz History & Expandable Correction Review */}
        <section className="lg:col-span-8 space-y-4">
          <h2 className="text-xl font-bold text-[#0B2545] dark:text-[#F1F5F9]">
            {pickText(UI_TEXT.dashboard.historyTitle, lang)}
          </h2>

          {attempts.length === 0 ? (
            <div className="rounded-xl border border-[#DDE7F0] dark:border-[#1E334D] bg-white dark:bg-[#0F1E31] p-8 text-center text-sm text-[#475569] dark:text-[#CBD5E1]">
              {pickText(UI_TEXT.dashboard.emptyHistory, lang)}
            </div>
          ) : (
            <div className="space-y-3">
              {attempts.map((att) => {
                const device = getDeviceById(att.deviceId);
                const isExpanded = expandedAttemptId === att.id;
                const delta = att.improvementDelta;
                return (
                  <div
                    key={att.id}
                    className="rounded-xl border border-[#DDE7F0] dark:border-[#1E334D] bg-white dark:bg-[#0F1E31] overflow-hidden"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
                      <div>
                        <p className="text-sm font-bold text-[#0B2545] dark:text-[#F1F5F9]">
                          {device ? pickText(device.title, lang) : att.deviceId}
                        </p>
                        <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#94A3B8] tabular-nums">
                          {new Date(att.submittedAt).toLocaleDateString(locale)} ·{' '}
                          {att.correctCount}/{att.totalQuestions} · {att.percentage}%
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        {typeof delta === 'number' && delta !== 0 && (
                          <span
                            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold tabular-nums ${
                              delta > 0
                                ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
                                : 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300'
                            }`}
                          >
                            {delta > 0 ? (
                              <TrendingUp className="h-3 w-3" />
                            ) : (
                              <TrendingDown className="h-3 w-3" />
                            )}
                            {delta > 0 ? `+${delta}` : delta}
                          </span>
                        )}
                        <span
                          className={`font-mono text-base font-bold tabular-nums ${
                            att.passed ? 'text-[#059669] dark:text-emerald-400' : 'text-[#DC2626] dark:text-rose-400'
                          }`}
                        >
                          {att.scoreOutOf20}/20
                        </span>
                        <button
                          type="button"
                          onClick={() => setExpandedAttemptId(isExpanded ? null : att.id)}
                          className="rounded-lg border border-[#CBD5E1] dark:border-[#29415E] px-3 py-1.5 text-xs font-semibold text-[#0A5C8A] dark:text-[#38BDF8] hover:border-[#0A5C8A] dark:hover:border-[#38BDF8] transition-colors cursor-pointer"
                        >
                          {isExpanded
                            ? pickText(UI_TEXT.dashboard.closeReview, lang)
                            : pickText(UI_TEXT.dashboard.reviewAttempt, lang)}
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="border-t border-[#EBF1F6] dark:border-[#1E334D] bg-[#F8FAFC] dark:bg-[#0B1728] p-5 space-y-3">
                        {att.corrections.map((c, idx) => (
                          <div
                            key={c.questionId}
                            className="rounded-lg border border-[#DDE7F0] dark:border-[#1E334D] bg-white dark:bg-[#0F1E31] p-3.5 text-xs space-y-1.5"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <p className="font-semibold text-[#0B2545] dark:text-[#F1F5F9]">
                                {idx + 1}. {pickText(c.question, lang)}
                              </p>
                              {c.isCorrect ? (
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#059669] dark:text-emerald-400" />
                              ) : (
                                <XCircle className="h-4 w-4 shrink-0 text-[#DC2626] dark:text-rose-400" />
                              )}
                            </div>
                            {!c.isCorrect && (
                              <p className="text-[#065F46] dark:text-emerald-300">
                                <strong>{pickText(UI_TEXT.quiz.correctAnswer, lang)}:</strong>{' '}
                                {pickText(c.options[c.correctIndex], lang)}
                              </p>
                            )}
                            <p className="text-[#475569] dark:text-[#CBD5E1]">{pickText(c.explanation, lang)}</p>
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
      </div>

      {/* Module Progress & Certificates Table */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#0B2545] dark:text-[#F1F5F9]">
          {pickText(UI_TEXT.dashboard.modulesTitle, lang)}
        </h2>
        <div className="overflow-x-auto rounded-xl border border-[#DDE7F0] dark:border-[#1E334D] bg-white dark:bg-[#0F1E31]">
          <table className="w-full text-start text-sm">
            <thead className="border-b border-[#DDE7F0] dark:border-[#1E334D] bg-[#F6F9FC] dark:bg-[#14263D] text-xs font-semibold text-[#475569] dark:text-[#CBD5E1]">
              <tr>
                <th className="px-4 py-3 text-start">Code</th>
                <th className="px-4 py-3 text-start">{pickText(UI_TEXT.nav.catalog, lang)}</th>
                <th className="px-4 py-3 text-start">{pickText(UI_TEXT.dashboard.stats.best, lang)}</th>
                <th className="px-4 py-3 text-end">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EBF1F6] dark:divide-[#1E334D]">
              {ALL_DEVICES.map((device) => {
                const isDone = progress.completedLessons.includes(device.id);
                const list = attempts.filter((a) => a.deviceId === device.id);
                const best = list.length > 0 ? Math.max(...list.map((a) => a.scoreOutOf20)) : null;
                return (
                  <tr key={device.id} className="hover:bg-[#F8FAFC] dark:hover:bg-[#14263D]/70 transition-colors">
                    <td className="px-4 py-3 font-mono text-xs text-[#64748B] dark:text-[#94A3B8] tabular-nums">
                      {device.code}
                    </td>
                    <td className="px-4 py-3 font-medium text-[#0B2545] dark:text-[#F1F5F9]">
                      <button
                        type="button"
                        onClick={() => onOpenLesson(device.id)}
                        className="hover:text-[#0A5C8A] dark:hover:text-[#38BDF8] text-start cursor-pointer"
                      >
                        {pickText(device.title, lang)}
                      </button>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs font-semibold tabular-nums text-[#0F766E] dark:text-[#2DD4BF]">
                      {best !== null ? `${best}/20` : '—'}
                    </td>
                    <td className="px-4 py-3 text-end">
                      <div className="inline-flex items-center gap-3">
                        {isDone && (
                          <button
                            type="button"
                            onClick={() => onOpenCertificate(device.id)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] hover:underline cursor-pointer"
                          >
                            <Award className="h-3.5 w-3.5" />
                            <span>{pickText(UI_TEXT.dashboard.downloadCert, lang)}</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onStartQuiz(device.id)}
                          className="text-xs font-semibold text-[#0A5C8A] dark:text-[#38BDF8] hover:underline cursor-pointer"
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
