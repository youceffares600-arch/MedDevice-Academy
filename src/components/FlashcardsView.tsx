import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Shuffle } from 'lucide-react';
import type { Language } from '../types/academy.ts';
import { FLASHCARDS } from '../data/flashcards.ts';
import { getDeviceById } from '../data/devices/index.ts';
import { UI_TEXT, pickText } from '../data/i18n.ts';
import { useAuth } from '../context/AuthContext.tsx';

interface FlashcardsViewProps {
  lang: Language;
}

export function FlashcardsView({ lang }: FlashcardsViewProps) {
  const { progress, toggleFlashcardMastered } = useAuth();
  const [deck, setDeck] = useState(FLASHCARDS);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const card = deck[index];
  const device = getDeviceById(card.deviceId);
  const isMastered = progress.flashcardMastered.includes(card.id);

  const PrevArrow = lang === 'ar' ? ArrowRight : ArrowLeft;
  const NextArrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  const handleShuffle = () => {
    const shuffled = [...deck];
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = shuffled[i];
      shuffled[i] = shuffled[j];
      shuffled[j] = tmp;
    }
    setDeck(shuffled);
    setIndex(0);
    setFlipped(false);
  };

  const goPrev = () => {
    setFlipped(false);
    setIndex((i) => (i - 1 + deck.length) % deck.length);
  };

  const goNext = () => {
    setFlipped(false);
    setIndex((i) => (i + 1) % deck.length);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2 max-w-xl">
          <h1 className="text-3xl font-bold text-[#0B2545] dark:text-[#F1F5F9]">
            {pickText(UI_TEXT.flashcards.title, lang)}
          </h1>
          <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
            {pickText(UI_TEXT.flashcards.subtitle, lang)}
          </p>
        </div>

        <p className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] tabular-nums">
          {progress.flashcardMastered.length} / {FLASHCARDS.length}{' '}
          {pickText(UI_TEXT.flashcards.mastered, lang)}
        </p>
      </div>

      {/* Interactive 3D Flip Card */}
      <div className="flashcard-perspective">
        <button
          type="button"
          onClick={() => setFlipped((v) => !v)}
          className={`flashcard-inner relative block h-80 w-full cursor-pointer text-start ${
            flipped ? 'is-flipped' : ''
          }`}
        >
          {/* Front Face */}
          <div className="flashcard-face absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#DDE7F0] dark:border-[#1E334D] bg-white dark:bg-[#0F1E31] p-8 shadow-xs">
            <div className="flex items-center justify-between text-xs text-[#64748B] dark:text-[#94A3B8] tabular-nums">
              <span>{device ? pickText(device.title, lang) : card.deviceId}</span>
              <span>
                {index + 1} / {deck.length}
              </span>
            </div>
            <p className="text-xl sm:text-2xl font-bold leading-snug text-[#0B2545] dark:text-[#F1F5F9]">
              {pickText(card.front, lang)}
            </p>
            <p className="text-xs text-[#0A5C8A] dark:text-[#38BDF8] font-medium">
              {card.hint ? pickText(card.hint, lang) : pickText(UI_TEXT.flashcards.flipHint, lang)}
            </p>
          </div>

          {/* Back Face */}
          <div className="flashcard-face flashcard-back absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#1E334D] bg-[#0B2545] dark:bg-[#102945] p-8 text-white shadow-sm">
            <div className="flex items-center justify-between text-xs text-[#5EEAD4]">
              <span>{device ? pickText(device.title, lang) : card.deviceId}</span>
              <span className="tabular-nums">
                {index + 1} / {deck.length}
              </span>
            </div>
            <p className="text-lg sm:text-xl leading-relaxed text-[#F1F5F9]">
              {pickText(card.back, lang)}
            </p>
            <p className="text-xs text-[#94A3B8]">
              {pickText(UI_TEXT.flashcards.flipHint, lang)}
            </p>
          </div>
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrev}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] dark:border-[#29415E] bg-white dark:bg-[#0F1E31] px-4 py-2 text-sm font-medium text-[#334155] dark:text-[#CBD5E1] hover:border-[#0A5C8A] dark:hover:border-[#2DD4BF] cursor-pointer"
          >
            <PrevArrow className="h-4 w-4" />
            <span>{pickText(UI_TEXT.flashcards.prev, lang)}</span>
          </button>
          <button
            type="button"
            onClick={goNext}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A5C8A] dark:bg-[#0C72A8] px-4 py-2 text-sm font-semibold text-white hover:bg-[#084A6F] dark:hover:bg-[#0E83C2] cursor-pointer"
          >
            <span>{pickText(UI_TEXT.flashcards.next, lang)}</span>
            <NextArrow className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => toggleFlashcardMastered(card.id)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
              isMastered
                ? 'border-[#059669] bg-[#ECFDF5] text-[#065F46] dark:border-emerald-500/50 dark:bg-emerald-950/50 dark:text-emerald-300'
                : 'border-[#CBD5E1] bg-white text-[#334155] hover:border-[#059669] dark:border-[#29415E] dark:bg-[#0F1E31] dark:text-[#CBD5E1] dark:hover:border-emerald-400'
            }`}
          >
            <Check className="h-4 w-4" />
            <span>
              {isMastered
                ? pickText(UI_TEXT.flashcards.mastered, lang)
                : pickText(UI_TEXT.flashcards.markMastered, lang)}
            </span>
          </button>

          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] dark:border-[#29415E] bg-white dark:bg-[#0F1E31] px-3.5 py-2 text-sm font-medium text-[#334155] dark:text-[#CBD5E1] hover:border-[#0A5C8A] dark:hover:border-[#2DD4BF] cursor-pointer"
          >
            <Shuffle className="h-4 w-4" />
            <span>{pickText(UI_TEXT.flashcards.shuffle, lang)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
