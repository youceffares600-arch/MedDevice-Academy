import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  GraduationCap,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { EXAM_LEVEL_META } from '../data/exams.ts';
import { UI_TEXT, pickText } from '../data/i18n.ts';
import type {
  AcademicLevel,
  ExamAttemptResult,
  Language,
  PublicExamQuestion,
} from '../types/academy.ts';
import { useAuth } from '../context/AuthContext.tsx';

interface ExamCenterViewProps {
  lang: Language;
  onRequireAuth: () => void;
}

const LEVELS: AcademicLevel[] = ['L1', 'L2', 'L3', 'M1', 'M2'];

export function ExamCenterView({ lang, onRequireAuth }: ExamCenterViewProps) {
  const { student, isAuthenticated, progress, fetchExamQuestions, submitExam } = useAuth();
  const [selectedLevel, setSelectedLevel] = useState<AcademicLevel>(student?.academicLevel ?? 'L1');
  const [phase, setPhase] = useState<'hub' | 'running' | 'result'>('hub');
  const [questions, setQuestions] = useState<PublicExamQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [startedAt, setStartedAt] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ExamAttemptResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const meta = EXAM_LEVEL_META[selectedLevel];
  const history = (progress.examAttempts ?? []).filter((e) => e.level === selectedLevel);
  const bestGrade =
    history.length > 0 ? Math.max(...history.map((h) => h.scoreOutOf20)) : null;

  useEffect(() => {
    if (student?.academicLevel) {
      setSelectedLevel(student.academicLevel);
    }
  }, [student?.academicLevel]);

  useEffect(() => {
    if (phase !== 'running' || timeLeft <= 0) return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, timeLeft]);

  const startExam = async (level: AcademicLevel) => {
    setError(null);
    setSelectedLevel(level);
    try {
      const qs = await fetchExamQuestions(level);
      setQuestions(qs);
      setAnswers({});
      setResult(null);
      setTimeLeft(EXAM_LEVEL_META[level].durationMinutes * 60);
      setStartedAt(Date.now());
      setPhase('running');
    } catch {
      setError('Unable to load exam questions.');
    }
  };

  const handleFinish = async () => {
    setSubmitting(true);
    setError(null);
    try {
      const payload = {
        durationSeconds: Math.round((Date.now() - startedAt) / 1000),
        answers: questions.map((q) => ({
          questionId: q.id,
          selectedIndex: answers[q.id] ?? -1,
          optionOrder: q.optionOrder,
        })),
      };
      const graded = await submitExam(selectedLevel, payload);
      setResult(graded);
      setPhase('result');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setError('Failed to submit exam.');
    } finally {
      setSubmitting(false);
    }
  };

  const fmtTime = (sec: number) =>
    `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
          <GraduationCap className="h-3.5 w-3.5" />
          {pickText(UI_TEXT.nav.exams, lang)}
        </span>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#0B2545] dark:text-[#F8FAFC] sm:text-3xl">
          {pickText(UI_TEXT.exams.title, lang)}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#475569] dark:text-[#94A3B8]">
          {pickText(UI_TEXT.exams.subtitle, lang)}
        </p>
      </div>

      {error && (
        <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-800 dark:border-rose-800/60 dark:bg-rose-950/40 dark:text-rose-200">
          {error}
        </div>
      )}

      {phase === 'hub' && (
        <>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {LEVELS.map((lvl) => {
              const info = EXAM_LEVEL_META[lvl];
              const isStudentLevel = student?.academicLevel === lvl;
              const lvlHist = (progress.examAttempts ?? []).filter((e) => e.level === lvl);
              const best =
                lvlHist.length > 0 ? Math.max(...lvlHist.map((h) => h.scoreOutOf20)) : null;
              return (
                <div
                  key={lvl}
                  className={`flex flex-col justify-between rounded-2xl border p-6 transition ${
                    selectedLevel === lvl || isStudentLevel
                      ? 'border-[#0D9488] bg-white shadow-sm dark:bg-[#0F1E31]'
                      : 'border-[#DDE7F0] bg-white dark:border-[#1E334D] dark:bg-[#0F1E31]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`rounded-md px-2.5 py-1 text-xs font-bold text-white ${
                            lvl === 'M1' || lvl === 'M2'
                              ? 'bg-[#0D9488] dark:bg-[#0F766E]'
                              : 'bg-[#0B2545] dark:bg-[#0A5C8A]'
                          }`}
                        >
                          {lvl}
                        </span>
                        {isStudentLevel && (
                          <span className="text-[11px] font-semibold text-[#0D9488] dark:text-[#2DD4BF]">
                            {pickText(UI_TEXT.exams.yourLevel, lang)}
                          </span>
                        )}
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
                        <Clock className="h-3.5 w-3.5" />
                        {info.durationMinutes} min
                      </span>
                    </div>
                    <h2 className="mt-4 text-lg font-bold text-[#0B2545] dark:text-[#F8FAFC]">
                      {pickText(info.title, lang)}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                      {pickText(info.subtitle, lang)}
                    </p>
                    <ul className="mt-4 space-y-1.5 text-xs text-[#334155] dark:text-[#CBD5E1]">
                      {info.topics.map((tp, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" />
                          {pickText(tp, lang)}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-[#E2E8F0] pt-4 dark:border-[#1E334D]">
                    {best !== null && (
                      <p className="mb-2 text-xs font-semibold text-[#0D9488]">
                        {pickText(UI_TEXT.exams.bestGrade, lang)}: {best.toFixed(1)} / 20
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={() => void startExam(lvl)}
                      className="w-full rounded-xl bg-[#0A5C8A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0B2545]"
                    >
                      {pickText(UI_TEXT.exams.startExam, lang)} ({lvl})
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Exam history */}
          {(progress.examAttempts?.length ?? 0) > 0 && (
            <div className="mt-8 rounded-2xl border border-[#DDE7F0] bg-white p-6 dark:border-[#1E334D] dark:bg-[#0F1E31]">
              <h3 className="text-sm font-bold text-[#0B2545] dark:text-[#F8FAFC]">
                {pickText(UI_TEXT.exams.historyTitle, lang)}
              </h3>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-[#E2E8F0] text-start text-[#64748B] dark:border-[#1E334D] dark:text-[#94A3B8]">
                      <th className="py-2 text-start">Level</th>
                      <th className="py-2 text-start">Score / 20</th>
                      <th className="py-2 text-start">Correct</th>
                      <th className="py-2 text-start">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(progress.examAttempts ?? []).slice(0, 8).map((att) => (
                      <tr
                        key={att.id}
                        className="border-b border-[#F1F5F9] dark:border-[#162942]"
                      >
                        <td className="py-2.5 font-bold text-[#0B2545] dark:text-[#F1F5F9]">
                          {att.level}
                        </td>
                        <td
                          className={`py-2.5 font-bold ${
                            att.passed ? 'text-[#0D9488]' : 'text-rose-600 dark:text-rose-400'
                          }`}
                        >
                          {att.scoreOutOf20.toFixed(2)} / 20
                        </td>
                        <td className="py-2.5 text-[#475569] dark:text-[#CBD5E1]">
                          {att.correctCount} / {att.totalQuestions}
                        </td>
                        <td className="py-2.5 text-[#64748B] dark:text-[#94A3B8]">
                          {new Date(att.submittedAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}

      {phase === 'running' && (
        <div className="space-y-5">
          <div className="sticky top-16 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DDE7F0] bg-white px-5 py-3 shadow-sm dark:border-[#1E334D] dark:bg-[#0F1E31]">
            <div>
              <p className="text-sm font-bold text-[#0B2545] dark:text-[#F8FAFC]">
                {pickText(meta.title, lang)}
              </p>
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                {Object.keys(answers).length} / {questions.length}{' '}
                {pickText(UI_TEXT.quiz.answered, lang)}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B2545] px-3 py-1.5 text-xs font-bold tabular-nums text-white dark:bg-[#0D9488]">
                <Clock className="h-3.5 w-3.5" />
                {fmtTime(timeLeft)}
              </span>
              <button
                type="button"
                disabled={submitting}
                onClick={() => void handleFinish()}
                className="rounded-lg bg-[#0D9488] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#0F766E] disabled:opacity-50"
              >
                {pickText(UI_TEXT.exams.submitExam, lang)}
              </button>
            </div>
          </div>

          {questions.map((q, qIdx) => (
            <div
              key={q.id}
              className="rounded-2xl border border-[#DDE7F0] bg-white p-5 dark:border-[#1E334D] dark:bg-[#0F1E31]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                <span className="text-[#0D9488] dark:text-[#2DD4BF]">
                  Q{qIdx + 1} · {pickText(q.subject, lang)}
                </span>
                <span className="rounded bg-[#F1F5F9] px-2 py-0.5 text-[#334155] dark:bg-[#1E334D] dark:text-[#CBD5E1]">
                  {q.kind === 'problem'
                    ? pickText(UI_TEXT.exams.problem, lang)
                    : q.kind === 'case-study'
                      ? pickText(UI_TEXT.exams.caseStudy, lang)
                      : q.kind === 'interpretation'
                        ? pickText(UI_TEXT.exams.interpretation, lang)
                        : q.kind === 'research'
                          ? pickText(UI_TEXT.exams.research, lang)
                          : q.kind === 'tf'
                            ? pickText(UI_TEXT.quiz.trueFalse, lang)
                            : pickText(UI_TEXT.quiz.mcq, lang)}{' '}
                  · {q.points} pts
                </span>
              </div>
              <p className="mt-2.5 text-sm font-semibold leading-relaxed text-[#0B2545] dark:text-[#F8FAFC]">
                {pickText(q.question, lang)}
              </p>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, optIdx) => {
                  const chosen = answers[q.id] === optIdx;
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                      className={`rounded-xl border p-3 text-start text-xs transition ${
                        chosen
                          ? 'border-[#0D9488] bg-[#F0FDFA] font-semibold text-[#0B2545] dark:bg-[#092429] dark:text-[#F8FAFC]'
                          : 'border-[#E2E8F0] text-[#334155] hover:border-[#0D9488]/60 dark:border-[#1E334D] dark:text-[#CBD5E1]'
                      }`}
                    >
                      {pickText(opt, lang)}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {phase === 'result' && result && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-[#DDE7F0] bg-white p-6 text-center dark:border-[#1E334D] dark:bg-[#0F1E31]">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
              {result.level} · {pickText(UI_TEXT.quiz.resultTitle, lang)}
            </p>
            <p className="mt-2 text-5xl font-extrabold text-[#0B2545] dark:text-[#F8FAFC]">
              {result.scoreOutOf20.toFixed(2)}{' '}
              <span className="text-xl text-[#64748B]">/ 20</span>
            </p>
            <p
              className={`mt-2 inline-flex items-center gap-1.5 text-sm font-semibold ${
                result.passed ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
              }`}
            >
              {result.passed ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
              {pickText(result.passed ? UI_TEXT.quiz.statusPassed : UI_TEXT.quiz.statusFailed, lang)}
            </p>
            {!isAuthenticated && (
              <p className="mt-3 text-xs text-amber-700 dark:text-amber-300">
                {pickText(UI_TEXT.quiz.guestNotice, lang)}{' '}
                <button type="button" onClick={onRequireAuth} className="font-bold underline">
                  {pickText(UI_TEXT.nav.signIn, lang)}
                </button>
              </p>
            )}
            <div className="mt-5 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => void startExam(result.level)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0F766E]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {pickText(UI_TEXT.quiz.retake, lang)}
              </button>
              <button
                type="button"
                onClick={() => setPhase('hub')}
                className="rounded-xl border border-[#CBD5E1] px-5 py-2.5 text-xs font-semibold text-[#0B2545] dark:border-[#243B55] dark:text-[#E2E8F0]"
              >
                {bestGrade !== null ? `${result.level} Hub` : 'Back'}
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {result.corrections.map((c, idx) => (
              <div
                key={c.questionId}
                className={`rounded-xl border p-4 ${
                  c.isCorrect
                    ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-800/50 dark:bg-emerald-950/30'
                    : 'border-rose-200 bg-rose-50/70 dark:border-rose-800/50 dark:bg-rose-950/30'
                }`}
              >
                <p className="text-xs font-bold text-[#0B2545] dark:text-[#F8FAFC]">
                  Q{idx + 1}. {pickText(c.question, lang)}
                </p>
                <p className="mt-1.5 text-xs text-[#334155] dark:text-[#CBD5E1]">
                  <strong>{pickText(UI_TEXT.quiz.correctAnswer, lang)}:</strong>{' '}
                  {pickText(c.options[c.correctIndex], lang)}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                  {pickText(c.explanation, lang)}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
