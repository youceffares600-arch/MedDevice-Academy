import React, { useState } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import type { ChallengeId, Language } from '../types/academy.ts';
import { CHALLENGES, type EngineeringChallenge } from '../data/challenges.ts';
import { UI_TEXT, pickText } from '../data/i18n.ts';
import { useAuth } from '../context/AuthContext.tsx';

interface ChallengesViewProps {
  lang: Language;
  onRequireAuth: () => void;
}

export const ChallengesView: React.FC<ChallengesViewProps> = ({ lang, onRequireAuth }) => {
  const { isAuthenticated, progress, recordChallengeResult } = useAuth();
  const [activeId, setActiveId] = useState<ChallengeId | null>(null);
  const [selected, setSelected] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [lastPoints, setLastPoints] = useState<number | null>(null);

  const totalPointsEarned = progress.challengeResults.reduce((acc, r) => acc + r.pointsEarned, 0);
  const totalMaxPoints = CHALLENGES.reduce((acc, c) => acc + c.maxPoints, 0);

  const activeChallenge: EngineeringChallenge | undefined = CHALLENGES.find((c) => c.id === activeId);

  const openChallenge = (id: ChallengeId) => {
    setActiveId(id);
    setSelected({});
    setSubmitted(false);
    setLastPoints(null);
  };

  const handleSubmit = async () => {
    if (!activeChallenge) return;
    const points = activeChallenge.items.reduce(
      (sum, item) => sum + (selected[item.id] === item.correctIndex ? item.points : 0),
      0
    );
    setLastPoints(points);
    setSubmitted(true);

    if (isAuthenticated) {
      await recordChallengeResult(activeChallenge.id, points, activeChallenge.maxPoints);
    }
  };

  if (activeChallenge) {
    const allAnswered = activeChallenge.items.every((item) => selected[item.id] !== undefined);
    const bestExisting = progress.challengeResults.find((r) => r.challengeId === activeChallenge.id);

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <button
          type="button"
          onClick={() => setActiveId(null)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0A5C8A] hover:text-[#0B2545] cursor-pointer"
        >
          <ArrowLeft className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
          <span>{pickText(UI_TEXT.challenges.back, lang)}</span>
        </button>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 font-mono">
            <span>{activeChallenge.badgeCode} · {pickText(UI_TEXT.difficulty[activeChallenge.difficulty], lang)}</span>
            <span className="font-semibold text-[#0D9488] tabular-nums">{activeChallenge.maxPoints} {pickText(UI_TEXT.challenges.pointsLabel, lang)}</span>
          </div>
          <h1 className="text-2xl font-bold text-[#0B2545]">{pickText(activeChallenge.title, lang)}</h1>
          <p className="text-sm text-slate-600">{pickText(activeChallenge.summary, lang)}</p>
        </div>

        {/* Result summary card */}
        {submitted && lastPoints !== null && (
          <div className="rounded-2xl bg-[#0B2545] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#2DD4BF]">
                <Trophy className="w-4 h-4" />
                <span>{pickText({ fr: 'Défi évalué', ar: 'تم تقييم التحدي', en: 'Challenge graded' }, lang)}</span>
              </div>
              <div className="text-3xl font-bold tabular-nums">
                {lastPoints} / {activeChallenge.maxPoints} <span className="text-base font-medium text-slate-300">{pickText(UI_TEXT.challenges.pointsLabel, lang)}</span>
              </div>
              <p className="text-xs text-slate-300">
                {isAuthenticated
                  ? pickText(UI_TEXT.challenges.savedNote, lang)
                  : pickText(UI_TEXT.quiz.guestNotice, lang)}
                {bestExisting && isAuthenticated && (
                  <span className="ms-2 font-semibold text-[#2DD4BF]">
                    ({pickText(UI_TEXT.challenges.bestScore, lang)}: {bestExisting.pointsEarned}/{bestExisting.maxPoints})
                  </span>
                )}
              </p>
            </div>
            <div className="flex gap-2">
              {!isAuthenticated && (
                <button
                  type="button"
                  onClick={onRequireAuth}
                  className="px-4 py-2 rounded-xl bg-[#0D9488] text-white text-xs font-semibold hover:bg-[#0F766E] cursor-pointer"
                >
                  {pickText(UI_TEXT.nav.signIn, lang)}
                </button>
              )}
              <button
                type="button"
                onClick={() => openChallenge(activeChallenge.id)}
                className="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold cursor-pointer"
              >
                {pickText(UI_TEXT.challenges.retry, lang)}
              </button>
            </div>
          </div>
        )}

        {/* Questions */}
        <div className="space-y-4">
          {activeChallenge.items.map((item, idx) => {
            const chosen = selected[item.id];
            const isCorrect = submitted && chosen === item.correctIndex;
            return (
              <div key={item.id} className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-sm font-semibold text-[#0B2545] leading-relaxed">
                    <span className="font-mono text-[#0A5C8A] me-2">#{idx + 1}</span>
                    {pickText(item.prompt, lang)}
                  </h2>
                  <span className="text-xs font-mono text-slate-500 shrink-0 tabular-nums">{item.points} pts</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {item.options.map((opt, optIdx) => {
                    const isPicked = chosen === optIdx;
                    let cls = 'bg-[#F6F9FC] text-slate-700 border-slate-200 hover:border-[#0A5C8A]/50';
                    if (!submitted && isPicked) {
                      cls = 'bg-[#0A5C8A] text-white border-[#0A5C8A]';
                    } else if (submitted && optIdx === item.correctIndex) {
                      cls = 'bg-emerald-50 text-emerald-900 border-emerald-400 font-semibold';
                    } else if (submitted && isPicked && optIdx !== item.correctIndex) {
                      cls = 'bg-rose-50 text-rose-900 border-rose-400';
                    }
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={submitted}
                        onClick={() => setSelected((prev) => ({ ...prev, [item.id]: optIdx }))}
                        className={`text-start px-3.5 py-2.5 rounded-lg border text-xs transition ${cls} ${submitted ? 'cursor-default' : 'cursor-pointer'}`}
                      >
                        {pickText(opt, lang)}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div className={`flex items-start gap-2 rounded-lg p-3 text-xs ${isCorrect ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'}`}>
                    {isCorrect ? <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" /> : <XCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />}
                    <span>{pickText(item.explanation, lang)}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {!submitted && (
          <div className="flex justify-end">
            <button
              type="button"
              disabled={!allAnswered}
              onClick={handleSubmit}
              className={`px-6 py-3 rounded-xl text-sm font-semibold transition inline-flex items-center gap-2 ${
                allAnswered
                  ? 'bg-[#0D9488] hover:bg-[#0F766E] text-white cursor-pointer'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              <ClipboardCheck className="w-4 h-4" />
              <span>{pickText(UI_TEXT.challenges.submit, lang)}</span>
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
            {pickText({ fr: 'Pratique & ingénierie appliquée', ar: 'التطبيق العملي والهندسة', en: 'Applied engineering practice' }, lang)}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0B2545]">{pickText(UI_TEXT.challenges.title, lang)}</h1>
          <p className="text-sm text-slate-600 max-w-2xl">{pickText(UI_TEXT.challenges.subtitle, lang)}</p>
        </div>

        <div className="flex gap-3">
          <div className="bg-white border border-slate-200 rounded-xl px-4 py-2.5">
            <div className="text-[11px] text-slate-500">{pickText(UI_TEXT.challenges.totalPoints, lang)}</div>
            <div className="text-lg font-bold text-[#0B2545] tabular-nums">
              {totalPointsEarned} <span className="text-xs font-normal text-slate-400">/ {totalMaxPoints}</span>
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl px-4 py-2.5">
            <div className="text-[11px] text-slate-500">{pickText(UI_TEXT.challenges.completedCount, lang)}</div>
            <div className="text-lg font-bold text-[#0D9488] tabular-nums">
              {progress.challengeResults.length} <span className="text-xs font-normal text-slate-400">/ {CHALLENGES.length}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {CHALLENGES.map((ch) => {
          const result = progress.challengeResults.find((r) => r.challengeId === ch.id);
          const pct = result ? Math.round((result.pointsEarned / ch.maxPoints) * 100) : 0;
          return (
            <div
              key={ch.id}
              className="bg-white rounded-2xl border border-slate-200 hover:border-[#0A5C8A]/40 transition p-5 flex flex-col justify-between gap-4 shadow-sm"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-semibold text-[#0A5C8A]">
                    {ch.badgeCode} · {pickText(UI_TEXT.difficulty[ch.difficulty], lang)}
                  </span>
                  <span className="font-mono text-[#0D9488] font-semibold tabular-nums">
                    {ch.maxPoints} {pickText(UI_TEXT.challenges.pointsLabel, lang)}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-[#0B2545]">{pickText(ch.title, lang)}</h2>
                <p className="text-xs text-slate-600 leading-relaxed">{pickText(ch.summary, lang)}</p>
              </div>

              <div className="space-y-3 pt-3 border-t border-slate-100">
                {result ? (
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                        <Award className="w-3.5 h-3.5" />
                        {pickText(UI_TEXT.challenges.bestScore, lang)}
                      </span>
                      <span className="font-mono font-bold text-[#0B2545] tabular-nums">
                        {result.pointsEarned}/{ch.maxPoints} ({pct}%)
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-[#0D9488] rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <Sparkles className="w-3.5 h-3.5 text-[#0A5C8A]" />
                    <span>{ch.items.length} {pickText({ fr: 'exercices pratiques', ar: 'تمارين عملية', en: 'practical exercises' }, lang)}</span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => openChallenge(ch.id)}
                  className="w-full py-2.5 rounded-xl text-xs font-semibold bg-[#0B2545] hover:bg-[#0A5C8A] text-white transition cursor-pointer"
                >
                  {result ? pickText(UI_TEXT.challenges.retry, lang) : pickText(UI_TEXT.challenges.start, lang)}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
