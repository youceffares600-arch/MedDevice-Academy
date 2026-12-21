import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  ShieldAlert,
  Wrench,
  XCircle,
} from 'lucide-react';
import { FAULT_CATEGORY_LABELS } from '../data/faultScenarios.ts';
import { UI_TEXT, pickText } from '../data/i18n.ts';
import type {
  DifficultyLevel,
  FaultAttemptResult,
  FaultCategory,
  Language,
  PublicFaultScenario,
} from '../types/academy.ts';
import { useAuth } from '../context/AuthContext.tsx';

interface FaultSimulatorViewProps {
  lang: Language;
  onRequireAuth: () => void;
}

export function FaultSimulatorView({ lang, onRequireAuth }: FaultSimulatorViewProps) {
  const { isAuthenticated, progress, fetchFaultScenarios, submitFaultScenario } = useAuth();
  const [scenarios, setScenarios] = useState<PublicFaultScenario[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState<'all' | FaultCategory>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | DifficultyLevel>('all');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [showClue, setShowClue] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<FaultAttemptResult | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchFaultScenarios()
      .then((list) => {
        if (!active) return;
        setScenarios(list);
        if (list.length > 0) setActiveId(list[0].id);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [fetchFaultScenarios]);

  const filtered = useMemo(
    () =>
      scenarios.filter(
        (s) =>
          (categoryFilter === 'all' || s.category === categoryFilter) &&
          (difficultyFilter === 'all' || s.difficulty === difficultyFilter),
      ),
    [scenarios, categoryFilter, difficultyFilter],
  );

  const activeScenario = useMemo(
    () => filtered.find((s) => s.id === activeId) ?? filtered[0] ?? null,
    [filtered, activeId],
  );

  const solvedIds = useMemo(() => {
    const ids = new Set<string>();
    (progress.faultAttempts ?? []).forEach((a) => {
      if (a.isCorrect) ids.add(a.scenarioId);
    });
    return ids;
  }, [progress.faultAttempts]);

  const handleSelectScenario = (id: string) => {
    setActiveId(id);
    setSelectedIdx(null);
    setShowClue(false);
    setResult(null);
  };

  const handleSubmit = async () => {
    if (!activeScenario || selectedIdx === null) return;
    setSubmitting(true);
    try {
      const attempt = await submitFaultScenario(activeScenario.id, {
        selectedIndex: selectedIdx,
        optionOrder: activeScenario.optionOrder,
      });
      setResult(attempt);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
            <Wrench className="h-3.5 w-3.5" />
            {pickText(UI_TEXT.nav.faults, lang)}
          </span>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#0B2545] dark:text-[#F8FAFC] sm:text-3xl">
            {pickText(UI_TEXT.faults.title, lang)}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#475569] dark:text-[#94A3B8]">
            {pickText(UI_TEXT.faults.subtitle, lang)}
          </p>
        </div>
        <div className="rounded-xl border border-[#DDE7F0] bg-white px-4 py-2.5 text-xs font-semibold text-[#0B2545] dark:border-[#1E334D] dark:bg-[#0F1E31] dark:text-[#F1F5F9]">
          {pickText(UI_TEXT.faults.completedCount, lang)}:{' '}
          <span className="text-[#0D9488]">{solvedIds.size}</span> / {scenarios.length}
        </div>
      </div>

      {/* Explicit non-clinical educational safety banner */}
      <div className="mb-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/90 p-3.5 text-xs text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
        <p>{pickText(UI_TEXT.faults.disclaimer, lang)}</p>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-wrap gap-2">
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value as 'all' | FaultCategory)}
          className="rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-medium text-[#0B2545] dark:border-[#243B55] dark:bg-[#0F1E31] dark:text-[#E2E8F0]"
        >
          <option value="all">{pickText(UI_TEXT.categories.all, lang)}</option>
          {(Object.keys(FAULT_CATEGORY_LABELS) as FaultCategory[]).map((cat) => (
            <option key={cat} value={cat}>
              {pickText(FAULT_CATEGORY_LABELS[cat], lang)}
            </option>
          ))}
        </select>

        <select
          value={difficultyFilter}
          onChange={(e) => setDifficultyFilter(e.target.value as 'all' | DifficultyLevel)}
          className="rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-medium text-[#0B2545] dark:border-[#243B55] dark:bg-[#0F1E31] dark:text-[#E2E8F0]"
        >
          <option value="all">{pickText(UI_TEXT.difficulty.all, lang)}</option>
          <option value="easy">{pickText(UI_TEXT.difficulty.easy, lang)}</option>
          <option value="medium">{pickText(UI_TEXT.difficulty.medium, lang)}</option>
          <option value="hard">{pickText(UI_TEXT.difficulty.hard, lang)}</option>
        </select>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-[#DDE7F0] bg-white p-12 text-center text-sm text-[#64748B] dark:border-[#1E334D] dark:bg-[#0F1E31] dark:text-[#94A3B8]">
          Loading scenarios…
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Scenario list */}
          <div className="space-y-2.5 lg:col-span-4">
            {filtered.map((item) => {
              const selected = activeScenario?.id === item.id;
              const solved = solvedIds.has(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectScenario(item.id)}
                  className={`w-full rounded-xl border p-4 text-start transition ${
                    selected
                      ? 'border-[#0D9488] bg-[#F0FDFA] dark:border-[#0D9488] dark:bg-[#092429]'
                      : 'border-[#DDE7F0] bg-white hover:border-[#0D9488]/50 dark:border-[#1E334D] dark:bg-[#0F1E31]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                    <span className="text-[#0A5C8A] dark:text-[#38BDF8]">
                      {pickText(FAULT_CATEGORY_LABELS[item.category], lang)}
                    </span>
                    <span className="flex items-center gap-1 text-[#0D9488]">
                      {solved && <CheckCircle2 className="h-3.5 w-3.5" />}
                      +{item.points} pts
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#0B2545] dark:text-[#F1F5F9]">
                    {pickText(item.title, lang)}
                  </p>
                  <p className="mt-1 text-[11px] capitalize text-[#64748B] dark:text-[#94A3B8]">
                    {pickText(UI_TEXT.difficulty[item.difficulty], lang)}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Scenario runner */}
          <div className="lg:col-span-8">
            {activeScenario ? (
              <div className="rounded-2xl border border-[#DDE7F0] bg-white p-6 dark:border-[#1E334D] dark:bg-[#0F1E31]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF]">
                    {pickText(FAULT_CATEGORY_LABELS[activeScenario.category], lang)} ·{' '}
                    {pickText(UI_TEXT.difficulty[activeScenario.difficulty], lang)}
                  </span>
                  <span className="rounded-md bg-[#0B2545] px-2.5 py-1 text-xs font-semibold text-white">
                    {activeScenario.points} pts
                  </span>
                </div>

                <h2 className="mt-2 text-xl font-bold text-[#0B2545] dark:text-[#F8FAFC]">
                  {pickText(activeScenario.title, lang)}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                  {pickText(activeScenario.context, lang)}
                </p>

                <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#1E334D] dark:bg-[#0B1628]">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#0B2545] dark:text-[#E2E8F0]">
                    <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                    {pickText(UI_TEXT.faults.symptoms, lang)}
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs text-[#475569] dark:text-[#CBD5E1]">
                    {activeScenario.symptoms.map((sym, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D9488]" />
                        <span>{pickText(sym, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => setShowClue((p) => !p)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A5C8A] hover:underline dark:text-[#38BDF8]"
                  >
                    <HelpCircle className="h-3.5 w-3.5" />
                    {pickText(UI_TEXT.faults.clueLabel, lang)}
                  </button>
                  {showClue && (
                    <p className="mt-2 rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-xs text-sky-900 dark:border-sky-800/60 dark:bg-sky-950/40 dark:text-sky-200">
                      {pickText(activeScenario.clue, lang)}
                    </p>
                  )}
                </div>

                {/* Options */}
                <div className="mt-5 space-y-2.5">
                  {activeScenario.options.map((opt, idx) => {
                    const isPicked = selectedIdx === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={Boolean(result)}
                        onClick={() => setSelectedIdx(idx)}
                        className={`w-full rounded-xl border p-3.5 text-start text-sm transition ${
                          isPicked
                            ? 'border-[#0D9488] bg-[#F0FDFA] font-semibold text-[#0B2545] dark:bg-[#092429] dark:text-[#F8FAFC]'
                            : 'border-[#DDE7F0] bg-white text-[#334155] hover:border-[#0D9488]/60 dark:border-[#1E334D] dark:bg-[#0B1628] dark:text-[#CBD5E1]'
                        }`}
                      >
                        <span className="me-2 inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#E2E8F0] text-[11px] font-bold text-[#0B2545] dark:bg-[#1E334D] dark:text-[#E2E8F0]">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        {pickText(opt, lang)}
                      </button>
                    );
                  })}
                </div>

                {/* Actions */}
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  {!result ? (
                    <button
                      type="button"
                      disabled={selectedIdx === null || submitting}
                      onClick={() => void handleSubmit()}
                      className="rounded-lg bg-[#0D9488] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0F766E] disabled:opacity-50"
                    >
                      {submitting ? '…' : pickText(UI_TEXT.faults.submit, lang)}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setResult(null);
                        setSelectedIdx(null);
                      }}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] px-4 py-2 text-xs font-semibold text-[#0B2545] dark:border-[#243B55] dark:text-[#E2E8F0]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      {pickText(UI_TEXT.challenges.retry, lang)}
                    </button>
                  )}

                  {!isAuthenticated && (
                    <button
                      type="button"
                      onClick={onRequireAuth}
                      className="text-xs font-semibold text-[#0A5C8A] underline dark:text-[#38BDF8]"
                    >
                      {pickText(UI_TEXT.nav.signIn, lang)}
                    </button>
                  )}
                </div>

                {/* Feedback */}
                {result && (
                  <div
                    className={`mt-5 rounded-xl border p-4 ${
                      result.isCorrect
                        ? 'border-emerald-200 bg-emerald-50 dark:border-emerald-800/60 dark:bg-emerald-950/40'
                        : 'border-rose-200 bg-rose-50 dark:border-rose-800/60 dark:bg-rose-950/40'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-sm font-bold">
                      {result.isCorrect ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                          <span className="text-emerald-800 dark:text-emerald-200">
                            {pickText(UI_TEXT.faults.correct, lang)} (+{result.pointsEarned} pts)
                          </span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4 text-rose-600 dark:text-rose-400" />
                          <span className="text-rose-800 dark:text-rose-200">
                            {pickText(UI_TEXT.faults.incorrect, lang)}
                          </span>
                        </>
                      )}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                      {pickText(result.explanation, lang)}
                    </p>
                  </div>
                )}
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
