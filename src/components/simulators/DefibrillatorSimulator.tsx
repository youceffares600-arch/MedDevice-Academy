import React, { useState } from 'react';
import { ShieldCheck, Zap, CheckCircle2, RotateCcw, Info } from 'lucide-react';
import type { Language } from '../../types/academy.ts';
import { pickText } from '../../data/i18n.ts';

interface DefibrillatorSimulatorProps {
  lang: Language;
}

type WorkflowStage = 'analyze' | 'select' | 'safety' | 'charge' | 'pulse';

const STAGES: { id: WorkflowStage; label: Record<Language, string> }[] = [
  { id: 'analyze', label: { fr: '1. Analyse', ar: '1. التحليل', en: '1. Analyze' } },
  { id: 'select', label: { fr: '2. Énergie', ar: '2. الطاقة', en: '2. Energy' } },
  { id: 'safety', label: { fr: '3. Sécurité', ar: '3. السلامة', en: '3. Safety' } },
  { id: 'charge', label: { fr: '4. Charge', ar: '4. الشحن', en: '4. Charge' } },
  { id: 'pulse', label: { fr: '5. Impulsion', ar: '5. النبضة', en: '5. Waveform' } },
];

export const DefibrillatorSimulator: React.FC<DefibrillatorSimulatorProps> = ({ lang }) => {
  const [stage, setStage] = useState<WorkflowStage>('analyze');
  const [energyJ, setEnergyJ] = useState(150);
  const [impedanceOhm, setImpedanceOhm] = useState(50);
  const [safetyChecks, setSafetyChecks] = useState([false, false, false]);
  const [charged, setCharged] = useState(false);

  const capacitanceUf = 100; // educational nominal capacitor (100 µF)
  const capVoltage = Math.round(Math.sqrt((2 * energyJ) / (capacitanceUf * 1e-6)));
  const pulseWidthMs = Math.min(18, Math.max(5, Math.round(6 + (impedanceOhm - 25) * 0.08)));
  const peakCurrentA = (capVoltage / (impedanceOhm + 10)).toFixed(1);
  const allSafe = safetyChecks.every(Boolean);

  const stageNotes: Record<WorkflowStage, Record<Language, string>> = {
    analyze: {
      fr: 'La carte d’acquisition ECG vérifie l’absence de parasites et identifie la signature électrique (test sur fantôme / banc de simulation).',
      ar: 'تفحص وحدة اكتساب ECG جودة الإشارة وتتعرف على النمط الكهربائي في بيئة اختبار تعليمية.',
      en: 'The acquisition board verifies signal integrity and classifies the simulated waveform on a test bench.',
    },
    select: {
      fr: 'L’ingénieur ou le système règle l’énergie stockée dans le condensateur haute tension : E = ½ · C · V² (typiquement 120–200 J en biphasique).',
      ar: 'تُضبط الطاقة المخزنة داخل المكثف عالي الجهد وفق المعادلة E = ½·C·V² (عادة 120–200 جول ثنائي الطور).',
      en: 'Energy stored in the high-voltage capacitor follows E = ½ · C · V² (typically 120–200 J biphasic).',
    },
    safety: {
      fr: 'Avant tout essai sur banc ou démonstration : vérifier la charge 50 Ω, éloigner l’oxygène libre et confirmer qu’aucun opérateur ne touche les électrodes.',
      ar: 'قبل أي اختبار مخبري: التحقق من حمل 50 أوم، إبعاد مصادر الأكسجين الحر، والتأكد من عدم لمس الأقطاب.',
      en: 'Before any test-bench discharge: verify the 50 Ω test load, clear oxygen sources, and ensure all personnel stand clear.',
    },
    charge: {
      fr: 'Le convertisseur DC/DC élève la tension batterie vers le condensateur en ~5 à 8 secondes. Un bouton de désarmement interne reste disponible.',
      ar: 'يرفع محول DC/DC جهد البطارية لشحن المكثف خلال 5–8 ثوانٍ مع إمكانية التفريغ الداخلي الآمن.',
      en: 'The DC/DC converter charges the capacitor in ~5–8 seconds, while an internal dump resistor enables safe disarming.',
    },
    pulse: {
      fr: 'Le pont en H inverse la polarité à mi-impulsion (onde biphasique exponentielle tronquée) pour compenser l’impédance thoracique simulée.',
      ar: 'يعكس جسر H القطبية منتصف النبضة لتوليد موجة ثنائية الطور تعوض مقاومة الصدر المحاكاة.',
      en: 'An H-bridge reverses polarity mid-pulse (biphasic truncated exponential) to compensate for simulated impedance.',
    },
  };

  const safetyItems: Record<Language, string>[] = [
    {
      fr: 'Charge de test 50 Ω correctement connectée (simulation banc)',
      ar: 'حمل الاختبار القياسي 50 أوم موصول بشكل صحيح',
      en: '50 Ω bench test load securely connected (simulation mode)',
    },
    {
      fr: 'Absence de source d’oxygène libre à proximité des palettes',
      ar: 'إبعاد أي مصدر أكسجين حر عن منطقة الاختبار',
      en: 'No free-flowing oxygen source near the test electrodes',
    },
    {
      fr: 'Zone dégagée confirmée (aucun contact avec la surface conductrice)',
      ar: 'خلو المنطقة تماماً من أي تلامس مع الأسطح الموصلة',
      en: 'Clearance verified (no physical contact with conductive surfaces)',
    },
  ];

  // Build educational biphasic SVG path scaled by impedance
  const midX = 140 + (pulseWidthMs - 6) * 4;
  const endX = Math.min(300, midX + 75 + (pulseWidthMs - 6) * 2);
  const posPeak = Math.max(24, Math.min(54, 62 - (impedanceOhm - 25) * 0.22));
  const negPeak = posPeak * 0.55;

  return (
    <div className="space-y-6">
      {/* Safe Educational Workflow Stepper */}
      <div className="bg-white dark:bg-[#0F1E31] rounded-xl border border-slate-200 dark:border-[#1E334D] p-4">
        <div className="text-xs font-semibold text-slate-500 dark:text-[#94A3B8] mb-3">
          {pickText({ fr: 'Séquence pédagogique (simulation non clinique)', ar: 'تسلسل تعليمي آمن (محاكاة غير سريرية)', en: 'Educational workflow (non-clinical simulation)' }, lang)}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {STAGES.map((st) => (
            <button
              key={st.id}
              type="button"
              onClick={() => {
                setStage(st.id);
                if (st.id === 'charge' && allSafe) setCharged(true);
              }}
              className={`px-3 py-2 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                stage === st.id
                  ? 'bg-[#0B2545] dark:bg-[#0C72A8] text-white border-[#0B2545] dark:border-[#0C72A8]'
                  : 'bg-[#F6F9FC] dark:bg-[#14263D] text-slate-700 dark:text-[#CBD5E1] border-slate-200 dark:border-[#29415E] hover:bg-slate-100 dark:hover:bg-[#1B314C]'
              }`}
            >
              {pickText(st.label, lang)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Oscilloscope waveform & capacitor formula */}
        <div className="lg:col-span-7 rounded-xl overflow-hidden border border-[#1E3A5F] dark:border-[#29415E] bg-[#061829] shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#0A2239] border-b border-white/10 text-xs text-slate-300 font-mono tabular-nums">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#FBBF24]" />
              <span>BIPHASIC TRUNCATED EXPONENTIAL · BENCH SIM</span>
            </div>
            <span className={charged ? 'text-[#2DD4BF]' : 'text-slate-400'}>
              {charged
                ? pickText({ fr: 'CONDENSATEUR CHARGÉ (SIMULÉ)', ar: 'المكثف مشحون (محاكاة)', en: 'CAPACITOR CHARGED (SIM)' }, lang)
                : pickText({ fr: 'VEILLE / DÉSARMÉ', ar: 'وضع الاستعداد / آمن', en: 'STANDBY / DISARMED' }, lang)}
            </span>
          </div>

          <svg viewBox="0 0 340 165" className="w-full h-[200px] block">
            {/* Axis & zero line */}
            <line x1="25" y1="90" x2="320" y2="90" stroke="rgba(148,163,184,0.35)" strokeDasharray="4 4" strokeWidth="1" />
            <line x1="45" y1="18" x2="45" y2="152" stroke="rgba(148,163,184,0.35)" strokeWidth="1" />
            {/* Biphasic pulse */}
            <path
              d={`M 45 90 L 60 90 L 60 ${90 - posPeak} Q ${60 + (midX - 60) * 0.5} ${90 - posPeak * 0.72} ${midX} ${90 - posPeak * 0.55} L ${midX} ${90 + negPeak} Q ${midX + (endX - midX) * 0.5} ${90 + negPeak * 0.65} ${endX} ${90 + negPeak * 0.4} L ${endX} 90 L 320 90`}
              fill="none"
              stroke="#2DD4BF"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <text x="85" y={82 - posPeak} fill="#2DD4BF" fontSize="9.5" fontFamily="monospace">
              +Phase ({peakCurrentA} A)
            </text>
            <text x={midX + 10} y={108 + negPeak} fill="#38BDF8" fontSize="9.5" fontFamily="monospace">
              −Phase
            </text>
            <text x="272" y="150" fill="#94A3B8" fontSize="9" fontFamily="monospace">
              t ≈ {pulseWidthMs} ms
            </text>
            <text x="12" y="26" fill="#94A3B8" fontSize="9" fontFamily="monospace">I(A)</text>
          </svg>

          <div className="px-4 py-3 bg-[#081A2C] border-t border-white/10 grid grid-cols-3 gap-3 text-xs font-mono tabular-nums text-slate-300">
            <div>
              <div className="text-slate-400 text-[10px]">E = ½·C·V² (C=100µF)</div>
              <div className="text-[#FBBF24] font-bold">{energyJ} J</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px]">{pickText({ fr: 'Tension condensateur', ar: 'جهد المكثف', en: 'Cap voltage (V)' }, lang)}</div>
              <div className="text-[#2DD4BF] font-bold">{capVoltage} V</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px]">{pickText({ fr: 'Durée adaptée', ar: 'زمن النبضة', en: 'Adapted width' }, lang)}</div>
              <div className="text-sky-300 font-bold">{pulseWidthMs} ms</div>
            </div>
          </div>
        </div>

        {/* Energy, impedance, safety controls */}
        <div className="lg:col-span-5 bg-white dark:bg-[#0F1E31] rounded-xl border border-slate-200 dark:border-[#1E334D] p-5 space-y-4">
          <div>
            <div className="flex justify-between text-xs text-slate-600 dark:text-[#94A3B8] mb-1">
              <span>{pickText({ fr: 'Énergie sélectionnée', ar: 'الطاقة المختارة', en: 'Selected energy' }, lang)}</span>
              <span className="font-mono font-bold text-[#0B2545] dark:text-[#F1F5F9] tabular-nums">{energyJ} J</span>
            </div>
            <input
              type="range"
              min={50}
              max={200}
              step={10}
              value={energyJ}
              onChange={(e) => setEnergyJ(Number(e.target.value))}
              className="w-full accent-[#0A5C8A] cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs text-slate-600 dark:text-[#94A3B8] mb-1">
              <span>{pickText({ fr: 'Impédance de charge simulée', ar: 'مقاومة الحمل المحاكاة', en: 'Simulated load impedance' }, lang)}</span>
              <span className="font-mono font-bold text-[#0B2545] dark:text-[#F1F5F9] tabular-nums">{impedanceOhm} Ω</span>
            </div>
            <input
              type="range"
              min={25}
              max={150}
              step={5}
              value={impedanceOhm}
              onChange={(e) => setImpedanceOhm(Number(e.target.value))}
              className="w-full accent-[#0D9488] cursor-pointer"
            />
            <p className="text-[11px] text-slate-500 dark:text-[#94A3B8] mt-1">
              {pickText(
                {
                  fr: 'Référence standard IEC 60601-2-4 : 50 Ω. Plus l’impédance augmente, plus le circuit ajuste la durée d’impulsion.',
                  ar: 'القيمة المرجعية وفق IEC 60601-2-4 هي 50 أوم؛ كلما زادت المعاوقة يطيل الجهاز مدة النبضة.',
                  en: 'IEC 60601-2-4 bench reference: 50 Ω. Higher impedance causes automatic pulse-width extension.',
                },
                lang
              )}
            </p>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-[#1E334D]">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0B2545] dark:text-[#F1F5F9]">
              <ShieldCheck className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF]" />
              <span>{pickText({ fr: 'Vérifications de sécurité (banc)', ar: 'فحوصات السلامة التعليمية', en: 'Bench safety checklist' }, lang)}</span>
            </div>
            {safetyItems.map((item, idx) => (
              <label key={idx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-[#CBD5E1] cursor-pointer">
                <input
                  type="checkbox"
                  checked={safetyChecks[idx]}
                  onChange={() => setSafetyChecks((prev) => prev.map((v, i) => (i === idx ? !v : v)))}
                  className="mt-0.5 accent-[#0D9488]"
                />
                <span>{pickText(item, lang)}</span>
              </label>
            ))}
          </div>

          <div className="flex gap-2 pt-1">
            <button
              type="button"
              disabled={!allSafe}
              onClick={() => {
                setCharged(true);
                setStage('pulse');
              }}
              className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition flex items-center justify-center gap-1.5 ${
                allSafe
                  ? 'bg-[#0D9488] hover:bg-[#0F766E] dark:bg-[#0D9488] dark:hover:bg-[#14B8A6] text-white cursor-pointer'
                  : 'bg-slate-100 dark:bg-[#14263D] text-slate-400 dark:text-[#64748B] cursor-not-allowed'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{pickText({ fr: 'Simuler l’onde', ar: 'محاكاة الموجة', en: 'Simulate waveform' }, lang)}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setCharged(false);
                setStage('analyze');
                setSafetyChecks([false, false, false]);
              }}
              className="py-2 px-3 rounded-lg text-xs font-medium bg-slate-100 dark:bg-[#14263D] hover:bg-slate-200 dark:hover:bg-[#1B314C] text-slate-700 dark:text-[#CBD5E1] cursor-pointer inline-flex items-center gap-1 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{pickText({ fr: 'Désarmer', ar: 'تفريغ آمن', en: 'Disarm' }, lang)}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stage explanation + main components */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[#F6F9FC] dark:bg-[#0F1E31] rounded-xl border border-slate-200 dark:border-[#1E334D] p-4 text-xs space-y-1.5">
          <div className="flex items-center gap-2 font-semibold text-[#0B2545] dark:text-[#F1F5F9]">
            <Info className="w-4 h-4 text-[#0A5C8A] dark:text-[#38BDF8]" />
            <span>{pickText(STAGES.find((s) => s.id === stage)!.label, lang)}</span>
          </div>
          <p className="text-slate-600 dark:text-[#CBD5E1] leading-relaxed">{pickText(stageNotes[stage], lang)}</p>
        </div>
        <div className="bg-[#F6F9FC] dark:bg-[#0F1E31] rounded-xl border border-slate-200 dark:border-[#1E334D] p-4 text-xs space-y-1.5">
          <div className="font-semibold text-[#0B2545] dark:text-[#F1F5F9]">
            {pickText({ fr: 'Architecture interne principale', ar: 'المكونات الداخلية الرئيسية', en: 'Key internal subsystems' }, lang)}
          </div>
          <p className="text-slate-600 dark:text-[#CBD5E1] leading-relaxed">
            {pickText(
              {
                fr: 'Batterie → Convertisseur HT DC/DC → Condensateur (stockage en J) → Pont en H (forme biphasique) → Résistance interne de désarmement → Circuit d’analyse ECG et détection d’impédance.',
                ar: 'بطارية ← محول رفع جهد ← مكثف (تخزين الطاقة) ← جسر H (موجة ثنائية الطور) ← مقاومة تفريغ داخلي آمن ← دارة تحليل الإشارة وقياس المعاوقة.',
                en: 'Battery → HV DC/DC converter → Storage capacitor (J) → H-bridge (biphasic switching) → Internal disarm dump resistor → ECG front-end & impedance sensing.',
              },
              lang
            )}
          </p>
        </div>
      </div>
    </div>
  );
};
