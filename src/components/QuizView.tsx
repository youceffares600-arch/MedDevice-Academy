import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  RotateCcw,
  TrendingDown,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import type {
  DeviceLesson,
  DifficultyLevel,
  Language,
  PublicQuizQuestion,
  QuizAttemptResult,
} from '../types/academy.ts';
import { ALL_DEVICES, getDeviceById } from '../data/devices/index.ts';
import { UI_TEXT, pickText } from '../data/i18n.ts';
import { useAuth } from '../context/AuthContext.tsx';

interface QuizViewProps {
  lang: Language;
  selectedDeviceId: string | null;
  onSelectDevice: (deviceId: string) => void;
  onBackToLesson: (deviceId: string) => void;
  onOpenAuth: () => void;
}

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function QuizView({
  lang,
  selectedDeviceId,
  onSelectDevice,
  onBackToLesson,
  onOpenAuth,
}: QuizViewProps) {
  const { fetchQuizQuestions, submitQuiz, progress, isAuthenticated } = useAuth();

  const [difficulty, setDifficulty] = useState<'all' | DifficultyLevel>('all');
  const [shuffle, setShuffle] = useState(true);
  const [timerMinutes, setTimerMinutes] = useState<number>(10); // 0 = off
  const [questionCount, setQuestionCount] = useState<number>(12);

  const [phase, setPhase] = useState<'hub' | 'config' | 'running' | 'result'>(
    selectedDeviceId ? 'config' : 'hub',
  );
  const [questions, setQuestions] = useState<PublicQuizQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<QuizAttemptResult | null>(null);

  const activeDevice: DeviceLesson | undefined = selectedDeviceId
    ? getDeviceById(selectedDeviceId)
    : undefined;

  useEffect(() => {
    if (selectedDeviceId) {
      setPhase('config');
      setResult(null);
      setError(null);
    } else {
      setPhase('hub');
    }
  }, [selectedDeviceId]);

  const handleSubmitQuiz = useCallback(async () => {
    if (!activeDevice || questions.length === 0 || submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      const payload = questions.map((q) => ({
        questionId: q.id,
        selectedIndex: answers[q.id] ?? -1,
        optionOrder: q.optionOrder,
      }));
      const attempt = await submitQuiz(activeDevice.id, {
        answers: payload,
        durationSeconds: elapsedSeconds,
        difficultyFilter: difficulty,
      });
      setResult(attempt);
      setPhase('result');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Submission failed.');
    } finally {
      setSubmitting(false);
    }
  }, [activeDevice, answers, difficulty, elapsedSeconds, questions, submitQuiz, submitting]);

  // Quiz timer tick
  useEffect(() => {
    if (phase !== 'running') return;
    const id = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        const next = prev + 1;
        if (timerMinutes > 0 && next >= timerMinutes * 60) {
          window.clearInterval(id);
          void handleSubmitQuiz();
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [handleSubmitQuiz, phase, timerMinutes]);

  const startQuiz = async () => {
    if (!activeDevice) return;
    setLoading(true);
    setError(null);
    try {
      const qs = await fetchQuizQuestions(activeDevice.id, {
        difficulty,
        shuffle,
        count: questionCount,
      });
      setQuestions(qs);
      setAnswers({});
      setCurrentIndex(0);
      setElapsedSeconds(0);
      setResult(null);
      setPhase('running');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to start quiz.');
    } finally {
      setLoading(false);
    }
  };

  const BackArrow = lang === 'ar' ? ArrowRight : ArrowLeft;
  const NextArrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  // ==================== HUB (All 14 Device Quizzes) ====================
  if (phase === 'hub' || !activeDevice) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2 max-w-3xl">
          <h1 className="text-3xl font-bold text-[#0B2545] dark:text-[#F1F5F9]">
            {pickText(UI_TEXT.quiz.hubTitle, lang)}
          </h1>
          <p className="text-base text-[#475569] dark:text-[#94A3B8]">
            {pickText(UI_TEXT.quiz.hubSubtitle, lang)}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ALL_DEVICES.map((device) => {
            const deviceAttempts = progress.attempts.filter(
              (a) => a.deviceId === device.id,
            );
            const best =
              deviceAttempts.length > 0
                ? Math.max(...deviceAttempts.map((a) => a.scoreOutOf20))
                : null;
            return (
              <div
                key={device.id}
                className="flex flex-col justify-between rounded-xl border border-[#DDE7F0] dark:border-[#1E334D] bg-white dark:bg-[#0F1E31] p-5 hover:border-[#0A5C8A] dark:hover:border-[#2DD4BF] transition-colors"
              >
                <div>
                  <p className="text-xs text-[#64748B] dark:text-[#94A3B8] tabular-nums">
                    {device.code} · {pickText(UI_TEXT.categories[device.category], lang)} · 12 Q
                  </p>
                  <h2 className="mt-1.5 text-base font-bold text-[#0B2545] dark:text-[#F1F5F9]">
                    {pickText(device.title, lang)}
                  </h2>
                  {best !== null && (
                    <p className="mt-2 text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] tabular-nums">
                      {pickText(UI_TEXT.dashboard.stats.best, lang)}: {best}/20 · {deviceAttempts.length} {pickText(UI_TEXT.quiz.attemptsLabel, lang)}
                    </p>
                  )}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#EBF1F6] dark:border-[#1E334D] pt-3">
                  <button
                    type="button"
                    onClick={() => onBackToLesson(device.id)}
                    className="text-xs font-medium text-[#475569] hover:text-[#0B2545] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9] cursor-pointer"
                  >
                    {pickText(UI_TEXT.quiz.backToLesson, lang)}
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectDevice(device.id)}
                    className="rounded-lg bg-[#0A5C8A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#084A6F] dark:bg-[#0C72A8] dark:hover:bg-[#0E83C2] cursor-pointer"
                  >
                    {pickText(UI_TEXT.quiz.startQuiz, lang)}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // ==================== CONFIGURATOR ====================
  if (phase === 'config') {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 space-y-6">
        <button
          type="button"
          onClick={() => onBackToLesson(activeDevice.id)}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] hover:text-[#0B2545] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9] cursor-pointer"
        >
          <BackArrow className="h-4 w-4" />
          <span>{pickText(UI_TEXT.quiz.backToLesson, lang)}</span>
        </button>

        <div className="rounded-2xl border border-[#DDE7F0] dark:border-[#1E334D] bg-white dark:bg-[#0F1E31] p-6 sm:p-8 space-y-6">
          <div>
            <p className="text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] tabular-nums">
              {activeDevice.code} · {pickText(UI_TEXT.quiz.configureTitle, lang)}
            </p>
            <h1 className="mt-1 text-2xl font-bold text-[#0B2545] dark:text-[#F1F5F9]">
              {pickText(activeDevice.title, lang)}
            </h1>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#334155] dark:text-[#CBD5E1] mb-2">
                {pickText(UI_TEXT.quiz.difficultyLabel, lang)}
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as 'all' | DifficultyLevel)}
                className="w-full rounded-lg border border-[#CBD5E1] dark:border-[#29415E] bg-white dark:bg-[#081220] px-3 py-2.5 text-sm text-[#0B2545] dark:text-[#F1F5F9]"
              >
                <option value="all">{pickText(UI_TEXT.difficulty.all, lang)}</option>
                <option value="easy">{pickText(UI_TEXT.difficulty.easy, lang)}</option>
                <option value="medium">{pickText(UI_TEXT.difficulty.medium, lang)}</option>
                <option value="hard">{pickText(UI_TEXT.difficulty.hard, lang)}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#334155] dark:text-[#CBD5E1] mb-2">
                {pickText(UI_TEXT.quiz.timerLabel, lang)}
              </label>
              <select
                value={timerMinutes}
                onChange={(e) => setTimerMinutes(Number(e.target.value))}
                className="w-full rounded-lg border border-[#CBD5E1] dark:border-[#29415E] bg-white dark:bg-[#081220] px-3 py-2.5 text-sm text-[#0B2545] dark:text-[#F1F5F9]"
              >
                <option value={0}>{pickText(UI_TEXT.quiz.timerOff, lang)}</option>
                <option value={5}>5 min</option>
                <option value={10}>10 min</option>
                <option value={15}>15 min</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#334155] dark:text-[#CBD5E1] mb-2">
                {pickText(UI_TEXT.quiz.questionCountLabel, lang)}
              </label>
              <select
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="w-full rounded-lg border border-[#CBD5E1] dark:border-[#29415E] bg-white dark:bg-[#081220] px-3 py-2.5 text-sm text-[#0B2545] dark:text-[#F1F5F9]"
              >
                <option value={12}>12</option>
                <option value={6}>6</option>
              </select>
            </div>

            <div className="flex items-end pb-1">
              <label className="flex items-center gap-2.5 text-sm text-[#334155] dark:text-[#CBD5E1] cursor-pointer">
                <input
                  type="checkbox"
                  checked={shuffle}
                  onChange={(e) => setShuffle(e.target.checked)}
                  className="h-4 w-4 rounded border-[#CBD5E1] dark:border-[#29415E] accent-[#0A5C8A] dark:accent-[#2DD4BF]"
                />
                <span>{pickText(UI_TEXT.quiz.shuffleLabel, lang)}</span>
              </label>
            </div>
          </div>

          {!isAuthenticated && (
            <div className="rounded-lg border border-[#BAE6FD] dark:border-sky-500/35 bg-[#F0F9FF] dark:bg-sky-950/35 p-3.5 text-xs text-[#0C4A6E] dark:text-sky-200 flex flex-wrap items-center justify-between gap-2">
              <span>{pickText(UI_TEXT.quiz.guestNotice, lang)}</span>
              <button
                type="button"
                onClick={onOpenAuth}
                className="font-semibold underline hover:text-[#0A5C8A] dark:hover:text-white cursor-pointer"
              >
                {pickText(UI_TEXT.nav.signIn, lang)}
              </button>
            </div>
          )}

          {error && (
            <div className="rounded-lg border border-[#FCA5A5] dark:border-rose-500/40 bg-[#FEF2F2] dark:bg-rose-950/45 px-3 py-2 text-xs text-[#991B1B] dark:text-rose-200">
              {error}
            </div>
          )}

          <button
            type="button"
            disabled={loading}
            onClick={startQuiz}
            className="w-full rounded-lg bg-[#0A5C8A] hover:bg-[#084A6F] dark:bg-[#0C72A8] dark:hover:bg-[#0E83C2] px-5 py-3 text-sm font-semibold text-white disabled:opacity-60 cursor-pointer"
          >
            {loading ? '…' : pickText(UI_TEXT.quiz.startQuiz, lang)}
          </button>
        </div>
      </div>
    );
  }

  // ==================== RUNNING QUIZ ====================
  if (phase === 'running' && questions.length > 0) {
    const q = questions[currentIndex];
    const answeredCount = Object.keys(answers).length;
    const allAnswered = answeredCount === questions.length;
    const remainingSeconds = timerMinutes > 0 ? Math.max(0, timerMinutes * 60 - elapsedSeconds) : null;

    return (
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 space-y-6">
        {/* Progress & Timer Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DDE7F0] dark:border-[#1E334D] bg-white dark:bg-[#0F1E31] px-5 py-3.5">
          <div>
            <p className="text-sm font-bold text-[#0B2545] dark:text-[#F1F5F9]">
              {pickText(activeDevice.title, lang)}
            </p>
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8] tabular-nums">
              {answeredCount}/{questions.length} {pickText(UI_TEXT.quiz.answered, lang)}
            </p>
          </div>
          <div className="flex items-center gap-2 font-mono text-sm font-semibold text-[#0A5C8A] dark:text-[#38BDF8] tabular-nums">
            <Clock className="h-4 w-4 text-[#0D9488] dark:text-[#2DD4BF]" />
            <span>
              {remainingSeconds !== null
                ? formatDuration(remainingSeconds)
                : formatDuration(elapsedSeconds)}
            </span>
          </div>
        </div>

        {/* Question Navigator Dots */}
        <div className="flex flex-wrap gap-1.5">
          {questions.map((item, idx) => {
            const isCurr = idx === currentIndex;
            const isAns = answers[item.id] !== undefined;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`h-8 w-8 rounded-md text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                  isCurr
                    ? 'bg-[#0A5C8A] dark:bg-[#0C72A8] text-white'
                    : isAns
                    ? 'bg-[#E6F7F6] dark:bg-[#0C2E32] text-[#0F766E] dark:text-[#5EEAD4] border border-[#0D9488]/40 dark:border-[#2DD4BF]/40'
                    : 'bg-white dark:bg-[#0F1E31] text-[#475569] dark:text-[#94A3B8] border border-[#DDE7F0] dark:border-[#1E334D]'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        {/* Question Card */}
        <div className="rounded-2xl border border-[#DDE7F0] dark:border-[#1E334D] bg-white dark:bg-[#0F1E31] p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8] tabular-nums">
            <span>
              Q{currentIndex + 1}/{questions.length}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {q.kind === 'tf'
                ? pickText(UI_TEXT.quiz.trueFalse, lang)
                : pickText(UI_TEXT.quiz.mcq, lang)}
            </span>
            <span aria-hidden="true">·</span>
            <span>{pickText(UI_TEXT.difficulty[q.difficulty], lang)}</span>
          </div>

          <h2 className="text-lg sm:text-xl font-bold leading-snug text-[#0B2545] dark:text-[#F1F5F9]">
            {pickText(q.question, lang)}
          </h2>

          <div className="space-y-3">
            {q.options.map((opt, idx) => {
              const selected = answers[q.id] === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() =>
                    setAnswers((prev) => ({
                      ...prev,
                      [q.id]: idx,
                    }))
                  }
                  className={`flex w-full items-center gap-3 rounded-xl border p-4 text-start text-sm transition-colors cursor-pointer ${
                    selected
                      ? 'border-[#0A5C8A] dark:border-[#2DD4BF] bg-[#EBF5FB] dark:bg-[#14263D] text-[#0B2545] dark:text-[#F1F5F9] font-semibold'
                      : 'border-[#DDE7F0] dark:border-[#1E334D] bg-white dark:bg-[#0B1728] text-[#334155] dark:text-[#CBD5E1] hover:border-[#94A3B8] dark:hover:border-[#29415E]'
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold tabular-nums ${
                      selected
                        ? 'border-[#0A5C8A] bg-[#0A5C8A] dark:border-[#2DD4BF] dark:bg-[#0D9488] text-white'
                        : 'border-[#CBD5E1] dark:border-[#29415E] text-[#64748B] dark:text-[#94A3B8]'
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{pickText(opt, lang)}</span>
                </button>
              );
            })}
          </div>

          {error && (
            <div className="rounded-lg border border-[#FCA5A5] dark:border-rose-500/40 bg-[#FEF2F2] dark:bg-rose-950/45 px-3 py-2 text-xs text-[#991B1B] dark:text-rose-200">
              {error}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EBF1F6] dark:border-[#1E334D] pt-5">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] dark:border-[#29415E] px-4 py-2 text-sm font-medium text-[#334155] dark:text-[#CBD5E1] disabled:opacity-40 cursor-pointer"
            >
              <BackArrow className="h-4 w-4" />
              <span>{pickText(UI_TEXT.quiz.prevQuestion, lang)}</span>
            </button>

            {currentIndex < questions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A5C8A] dark:bg-[#0C72A8] px-5 py-2 text-sm font-semibold text-white hover:bg-[#084A6F] dark:hover:bg-[#0E83C2] cursor-pointer"
              >
                <span>{pickText(UI_TEXT.quiz.nextQuestion, lang)}</span>
                <NextArrow className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                disabled={submitting}
                onClick={() => {
                  if (!allAnswered) {
                    setError(pickText(UI_TEXT.quiz.unansweredWarning, lang));
                    return;
                  }
                  void handleSubmitQuiz();
                }}
                className="rounded-lg bg-[#0D9488] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0F766E] disabled:opacity-60 cursor-pointer"
              >
                {submitting
                  ? pickText(UI_TEXT.quiz.submitting, lang)
                  : pickText(UI_TEXT.quiz.submitQuiz, lang)}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ==================== RESULT & AUTOMATIC CORRECTION ====================
  if (phase === 'result' && result) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 space-y-8">
        <div className="rounded-2xl border border-[#DDE7F0] dark:border-[#1E334D] bg-white dark:bg-[#0F1E31] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF]">
                {pickText(UI_TEXT.quiz.resultTitle, lang)}
              </p>
              <h1 className="mt-1 text-2xl font-bold text-[#0B2545] dark:text-[#F1F5F9]">
                {pickText(activeDevice.title, lang)}
              </h1>
            </div>
            <div
              className={`rounded-lg px-3.5 py-1.5 text-xs font-bold ${
                result.passed
                  ? 'bg-[#ECFDF5] dark:bg-emerald-950/50 text-[#065F46] dark:text-emerald-300 border border-[#A7F3D0] dark:border-emerald-500/40'
                  : 'bg-[#FEF2F2] dark:bg-rose-950/50 text-[#991B1B] dark:text-rose-300 border border-[#FECACA] dark:border-rose-500/40'
              }`}
            >
              {result.passed
                ? pickText(UI_TEXT.quiz.statusPassed, lang)
                : pickText(UI_TEXT.quiz.statusFailed, lang)}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5 border-y border-[#EBF1F6] dark:border-[#1E334D] py-5">
            <div>
              <p className="text-2xl font-bold text-[#0A5C8A] dark:text-[#38BDF8] tabular-nums">
                {result.scoreOutOf20}/20
              </p>
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                {pickText(UI_TEXT.quiz.scoreLabel, lang)}
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#0B2545] dark:text-[#F1F5F9] tabular-nums">
                {result.percentage}%
              </p>
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                {pickText(UI_TEXT.quiz.percentageLabel, lang)}
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#059669] dark:text-emerald-400 tabular-nums">
                {result.correctCount}
              </p>
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                {pickText(UI_TEXT.quiz.correctLabel, lang)}
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#DC2626] dark:text-rose-400 tabular-nums">
                {result.incorrectCount}
              </p>
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                {pickText(UI_TEXT.quiz.incorrectLabel, lang)}
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#0B2545] dark:text-[#F1F5F9] font-mono tabular-nums">
                {formatDuration(result.durationSeconds)}
              </p>
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                {pickText(UI_TEXT.quiz.timeSpentLabel, lang)}
              </p>
            </div>
          </div>

          {typeof result.improvementDelta === 'number' && (
            <div
              className={`rounded-xl border px-4 py-3 text-xs font-semibold flex items-center gap-2 tabular-nums ${
                result.improvementDelta > 0
                  ? 'border-emerald-200 dark:border-emerald-500/40 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200'
                  : result.improvementDelta < 0
                    ? 'border-rose-200 dark:border-rose-500/40 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200'
                    : 'border-slate-200 dark:border-[#29415E] bg-slate-50 dark:bg-[#14263D] text-slate-700 dark:text-[#CBD5E1]'
              }`}
            >
              {result.improvementDelta > 0 ? (
                <TrendingUp className="h-4 w-4 shrink-0" />
              ) : result.improvementDelta < 0 ? (
                <TrendingDown className="h-4 w-4 shrink-0" />
              ) : null}
              <span>
                {result.improvementDelta > 0
                  ? `${pickText(UI_TEXT.quiz.improvementUp, lang)}: +${result.improvementDelta}/20`
                  : result.improvementDelta < 0
                    ? `${pickText(UI_TEXT.quiz.improvementDown, lang)}: ${result.improvementDelta}/20`
                    : pickText(UI_TEXT.quiz.improvementSame, lang)}
                {typeof result.previousAttemptScore === 'number'
                  ? ` (${result.previousAttemptScore}/20 → ${result.scoreOutOf20}/20)`
                  : ''}
              </span>
            </div>
          )}

          <p
            className={`text-xs font-medium ${
              result.saved ? 'text-[#0F766E] dark:text-[#2DD4BF]' : 'text-[#475569] dark:text-[#94A3B8]'
            }`}
          >
            {result.saved
              ? pickText(UI_TEXT.quiz.savedNotice, lang)
              : pickText(UI_TEXT.quiz.guestNotice, lang)}
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setPhase('config')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0A5C8A] dark:bg-[#0C72A8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#084A6F] dark:hover:bg-[#0E83C2] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>{pickText(UI_TEXT.quiz.retake, lang)}</span>
            </button>
            <button
              type="button"
              onClick={() => onBackToLesson(activeDevice.id)}
              className="rounded-lg border border-[#CBD5E1] dark:border-[#29415E] px-5 py-2.5 text-sm font-semibold text-[#0B2545] dark:text-[#F1F5F9] hover:border-[#0A5C8A] dark:hover:border-[#2DD4BF] cursor-pointer"
            >
              {pickText(UI_TEXT.quiz.backToLesson, lang)}
            </button>
          </div>
        </div>

        {/* Full Question-by-Question Review & Explanations */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[#0B2545] dark:text-[#F1F5F9]">
            {pickText(UI_TEXT.quiz.correctionTitle, lang)}
          </h2>
          {result.corrections.map((c, idx) => (
            <div
              key={c.questionId}
              className={`rounded-xl border p-5 space-y-3 bg-white dark:bg-[#0F1E31] ${
                c.isCorrect ? 'border-[#A7F3D0] dark:border-emerald-500/40' : 'border-[#FECACA] dark:border-rose-500/40'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-bold text-[#0B2545] dark:text-[#F1F5F9]">
                  {idx + 1}. {pickText(c.question, lang)}
                </p>
                {c.isCorrect ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#059669] dark:text-emerald-400" />
                ) : (
                  <XCircle className="h-5 w-5 shrink-0 text-[#DC2626] dark:text-rose-400" />
                )}
              </div>

              <div className="space-y-1 text-xs">
                <p className={c.isCorrect ? 'text-[#065F46] dark:text-emerald-300' : 'text-[#991B1B] dark:text-rose-300'}>
                  <strong>{pickText(UI_TEXT.quiz.yourAnswer, lang)}:</strong>{' '}
                  {c.selectedIndex >= 0 && c.options[c.selectedIndex]
                    ? pickText(c.options[c.selectedIndex], lang)
                    : '—'}
                </p>
                {!c.isCorrect && (
                  <p className="text-[#065F46] dark:text-emerald-300">
                    <strong>{pickText(UI_TEXT.quiz.correctAnswer, lang)}:</strong>{' '}
                    {pickText(c.options[c.correctIndex], lang)}
                  </p>
                )}
              </div>

              <div className="rounded-lg bg-[#F6F9FC] dark:bg-[#14263D] p-3 text-xs leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                <strong>{pickText(UI_TEXT.quiz.explanation, lang)}:</strong>{' '}
                {pickText(c.explanation, lang)}
              </div>
            </div>
          ))}
        </section>
      </div>
    );
  }

  return null;
}
