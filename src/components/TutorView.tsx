import { useEffect, useState } from 'react';
import { Bot, RotateCcw, Send, Sparkles, WifiOff } from 'lucide-react';
import { UI_TEXT, pickText } from '../data/i18n.ts';
import { useAuth } from '../context/AuthContext.tsx';
import type { AcademicLevel, Language, TutorMessage } from '../types/academy.ts';

interface TutorViewProps {
  lang: Language;
}

const OFFLINE_FAQ: { match: RegExp; reply: Record<Language, string> }[] = [
  {
    match: /cmrr|trmc|50\s?hz|noise|bruit|تداخل/i,
    reply: {
      fr: 'TRMC (CMRR) : rapport entre gain différentiel et gain de mode commun. Pour un ECG, un TRMC > 100 dB rejette le bruit 50/60 Hz présent identiquement sur les deux électrodes, aidé par le circuit RLD (Right-Leg Drive).',
      ar: 'معامل CMRR يقيس قدرة المضخم التفاضلي على رفض التشويش المشترك (مثل تردد الشبكة 50 هرتز). في أجهزة ECG يُشترط عادة > 100 ديسيبل مع دائرة الساق اليمنى RLD.',
      en: 'CMRR measures differential gain divided by common-mode gain. ECG front ends require >100 dB CMRR plus Right-Leg Drive (RLD) to reject 50/60 Hz mains hum.',
    },
  },
  {
    match: /larmor|mri|irm|رنين|tesla/i,
    reply: {
      fr: 'Fréquence de Larmor (IRM) : f₀ = (γ / 2π) × B₀ avec γ/2π ≈ 42,58 MHz/T pour ¹H. À 1,5 T → 63,87 MHz ; à 3,0 T → 127,74 MHz.',
      ar: 'تردد لارمور في الرنين المغناطيسي: f₀ = 42.58 × B₀ ميغاهرتز. عند 1.5 تسلا ≈ 63.87 ميغاهرتز، وعند 3 تسلا ≈ 127.74 ميغاهرتز.',
      en: 'MRI Larmor frequency: f₀ = (γ/2π) × B₀ with γ/2π ≈ 42.58 MHz/T for protons. That yields ~63.87 MHz at 1.5 T and ~127.74 MHz at 3.0 T.',
    },
  },
  {
    match: /spo2|oxim|660|940|أكسجين/i,
    reply: {
      fr: 'L’oxymétrie de pouls compare l’absorption pulsée (AC) et continue (DC) à 660 nm (rouge, désoxyhémoglobine) et 940 nm (infrarouge, oxyhémoglobine).',
      ar: 'يقارن مقياس الأكسجين امتصاص الضوء الأحمر (660 نانومتر) وتحت الأحمر (940 نانومتر) لحساب نسبة تشبع الهيموغلوبين بالأكسجين.',
      en: 'Pulse oximetry compares pulsatile AC/DC absorption at 660 nm (red, deoxygenated Hb) and 940 nm (IR, oxygenated Hb).',
    },
  },
  {
    match: /ultrasound|écho|doppler|tgc|إيكو|صوتية/i,
    reply: {
      fr: 'Échographie : d = (c × t) / 2 avec c ≈ 1540 m/s. L’atténuation augmente avec la fréquence (~0,5 dB/cm/MHz) ; le TGC compense la perte de signal en profondeur.',
      ar: 'التصوير فوق الصوتي: العمق d = (c × t) / 2 بسرعة 1540 م/ث. يزداد التوهين مع التردد، ويعوضه ضبط TGC حسب العمق.',
      en: 'Ultrasound depth uses d = (c × t) / 2 (c ≈ 1540 m/s). Attenuation grows with frequency (~0.5 dB/cm/MHz), compensated using TGC sliders.',
    },
  },
];

function getOfflineFallback(query: string, lang: Language): string {
  const hit = OFFLINE_FAQ.find((f) => f.match.test(query));
  if (hit) return hit.reply[lang];
  if (lang === 'ar') {
    return 'لا يتوفر مفتاح Gemini حالياً لتوليد إجابة مخصصة بالذكاء الاصطناعي. يمكنك طرح سؤال حول: CMRR، تردد لارمور IRM، قياس SpO₂، أو معادلات الإيكو، أو مراجعة المكتبة التقنية.';
  }
  if (lang === 'en') {
    return 'Live AI tutoring is currently unavailable because GEMINI_API_KEY is not configured. Try asking about CMRR, MRI Larmor frequency, SpO₂ wavelengths, or ultrasound depth — or open the Technical Library for full study sheets.';
  }
  return 'Le tuteur IA en direct n’est pas actif car GEMINI_API_KEY n’est pas configurée côté serveur. Essayez une question rapide sur : TRMC (CMRR), Larmor IRM, SpO₂, ou échographie — ou consultez la Bibliothèque technique.';
}

const QUICK_PROMPTS: Record<Language, string[]> = {
  fr: [
    'Explique pourquoi le TRMC d’un ECG doit dépasser 100 dB',
    'Calcule la fréquence de Larmor à 1,5 T et 3 T',
    'Donne 3 questions de révision sur l’échographie Doppler',
    'Quelle est la différence entre Type BF et Type CF ?',
  ],
  ar: [
    'اشرح لماذا يجب أن يتجاوز معامل CMRR في ECG قيمة 100 ديسيبل',
    'احسب تردد لارمور عند 1.5 و 3 تسلا',
    'اقترح 3 أسئلة مراجعة عن الدوبلر فوق الصوتي',
    'ما الفرق بين الأجزاء المطبقة Type BF و Type CF؟',
  ],
  en: [
    'Explain why an ECG amplifier needs CMRR > 100 dB',
    'Calculate the MRI Larmor frequency at 1.5 T and 3 T',
    'Give me 3 revision questions on Ultrasound Doppler',
    'What is the difference between Type BF and Type CF?',
  ],
};

const MASTER_PROMPTS: Record<Language, string[]> = {
  fr: [
    'Explique l’architecture d’un AFE ECG 24 bits à 2×MOPP',
    'Compare Dice, IoU et Hausdorff en segmentation IRM 3D',
    'Comment prévenir le data leakage dans un modèle IA clinique ?',
    'Explique le rôle de l’IEC 62304 et ISO 14971 pour un SaMD',
  ],
  ar: [
    'اشرح بنية واجهة القياس ECG بدقة 24 بت ومعيار 2×MOPP',
    'قارن بين Dice و IoU في تجزئة أورام الرنين المغناطيسي',
    'كيف نمنع تسرب البيانات في نماذج الذكاء الاصطناعي الطبية؟',
    'اشرح دور معياري IEC 62304 و ISO 14971 للبرمجيات الطبية',
  ],
  en: [
    'Explain a 24-bit ΔΣ ECG front-end meeting 2×MOPP',
    'Compare Dice, IoU, and Hausdorff metrics for 3D MRI segmentation',
    'How do we avoid data leakage in multi-hospital clinical AI?',
    'Summarize IEC 62304 and ISO 14971 requirements for SaMD',
  ],
};

export function TutorView({ lang }: TutorViewProps) {
  const { student } = useAuth();
  const [level, setLevel] = useState<AcademicLevel>(student?.academicLevel ?? 'L2');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [messages, setMessages] = useState<TutorMessage[]>([]);

  useEffect(() => {
    if (student?.academicLevel) setLevel(student.academicLevel);
  }, [student?.academicLevel]);

  useEffect(() => {
    fetch('/api/tutor/status')
      .then((r) => r.json())
      .then((d: { configured?: boolean }) => setConfigured(Boolean(d.configured)))
      .catch(() => setConfigured(false));
  }, []);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: TutorMessage = {
      id: `u_${Date.now()}`,
      role: 'user',
      content: trimmed,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/tutor/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed, level, lang }),
      });
      const data = (await res.json()) as {
        reply?: string;
        configured?: boolean;
        error?: string;
      };

      if (res.ok && data.reply) {
        setConfigured(true);
        setMessages((prev) => [
          ...prev,
          {
            id: `a_${Date.now()}`,
            role: 'assistant',
            content: data.reply!,
            source: 'ai',
            createdAt: new Date().toISOString(),
          },
        ]);
      } else {
        if (data.configured === false) setConfigured(false);
        setMessages((prev) => [
          ...prev,
          {
            id: `o_${Date.now()}`,
            role: 'assistant',
            content: getOfflineFallback(trimmed, lang),
            source: 'offline-faq',
            createdAt: new Date().toISOString(),
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e_${Date.now()}`,
          role: 'assistant',
          content: getOfflineFallback(trimmed, lang),
          source: 'offline-faq',
          createdAt: new Date().toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
            <Bot className="h-3.5 w-3.5" />
            {pickText(UI_TEXT.nav.tutor, lang)}
          </span>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#0B2545] dark:text-[#F8FAFC] sm:text-3xl">
            {pickText(UI_TEXT.tutor.title, lang)}
          </h1>
          <p className="mt-1.5 max-w-xl text-sm text-[#475569] dark:text-[#94A3B8]">
            {pickText(UI_TEXT.tutor.subtitle, lang)}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
            {pickText(UI_TEXT.tutor.levelLabel, lang)}
          </label>
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value as AcademicLevel)}
            className="rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0B2545] dark:border-[#243B55] dark:bg-[#0F1E31] dark:text-[#F1F5F9]"
          >
            <option value="L1">L1</option>
            <option value="L2">L2</option>
            <option value="L3">L3</option>
            <option value="M1">M1</option>
            <option value="M2">M2</option>
          </select>
          <button
            type="button"
            onClick={() => setMessages([])}
            className="inline-flex items-center gap-1 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs font-medium text-[#475569] hover:bg-[#F1F5F9] dark:border-[#243B55] dark:bg-[#0F1E31] dark:text-[#CBD5E1]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {pickText(UI_TEXT.tutor.clearChat, lang)}
          </button>
        </div>
      </div>

      {/* Honest status banner when GEMINI_API_KEY is not configured */}
      {configured === false && (
        <div className="mb-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200">
          <WifiOff className="mt-0.5 h-4 w-4 shrink-0" />
          <p>{pickText(UI_TEXT.tutor.offlineNotice, lang)}</p>
        </div>
      )}

      <div className="flex flex-col overflow-hidden rounded-2xl border border-[#DDE7F0] bg-white dark:border-[#1E334D] dark:bg-[#0F1E31]">
        {/* Conversation window */}
        <div className="min-h-[340px] max-h-[500px] space-y-4 overflow-y-auto p-5">
          {messages.length === 0 ? (
            <div className="py-6">
              <p className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#64748B] dark:text-[#94A3B8]">
                <Sparkles className="h-3.5 w-3.5 text-[#0D9488]" />
                Suggestions
              </p>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {(level === 'M1' || level === 'M2' ? MASTER_PROMPTS[lang] : QUICK_PROMPTS[lang]).map((prompt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    className="rounded-xl border border-[#DDE7F0] bg-[#F8FAFC] p-3 text-start text-xs font-medium text-[#0B2545] transition hover:border-[#0D9488] hover:bg-[#F0FDFA] dark:border-[#1E334D] dark:bg-[#0B1628] dark:text-[#E2E8F0] dark:hover:bg-[#092429]"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-[#0B2545] text-white dark:bg-[#0A5C8A]'
                      : 'border border-[#DDE7F0] bg-[#F8FAFC] text-[#1E293B] dark:border-[#1E334D] dark:bg-[#0B1628] dark:text-[#E2E8F0]'
                  }`}
                >
                  {msg.role === 'assistant' && msg.source === 'offline-faq' && (
                    <span className="mb-1.5 inline-block rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-amber-800 dark:bg-amber-900/50 dark:text-amber-200">
                      Offline Reference
                    </span>
                  )}
                  <p>{msg.content}</p>
                </div>
              </div>
            ))
          )}
          {loading && (
            <div className="text-xs font-medium text-[#0D9488]">
              {pickText(UI_TEXT.tutor.thinking, lang)}
            </div>
          )}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendMessage(input);
          }}
          className="flex items-center gap-2 border-t border-[#DDE7F0] bg-[#F8FAFC] p-3 dark:border-[#1E334D] dark:bg-[#0B1628]"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={pickText(UI_TEXT.tutor.placeholder, lang)}
            className="flex-1 rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm text-[#0B2545] outline-none focus:border-[#0D9488] dark:border-[#243B55] dark:bg-[#0F1E31] dark:text-[#F1F5F9]"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D9488] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0F766E] disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
            <span className="hidden sm:inline">{pickText(UI_TEXT.tutor.send, lang)}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
