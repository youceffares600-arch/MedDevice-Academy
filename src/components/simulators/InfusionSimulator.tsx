import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Droplets, HelpCircle, Play, Pause } from 'lucide-react';
import type { Language } from '../../types/academy.ts';
import { pickText } from '../../data/i18n.ts';

interface InfusionSimulatorProps {
  lang: Language;
}

const SCENARIOS = [
  {
    id: 'saline',
    rate: 100,
    vtbi: 500,
    label: { fr: 'Exemple A · Solution saline fictive (500 mL)', ar: 'مثال أ · محلول ملحي افتراضي (500 مل)', en: 'Sample A · Fictional saline bag (500 mL)' },
  },
  {
    id: 'slow',
    rate: 25,
    vtbi: 100,
    label: { fr: 'Exemple B · Perfusion lente fictive (100 mL)', ar: 'مثال ب · تسريب بطيء افتراضي (100 مل)', en: 'Sample B · Slow fictional fluid (100 mL)' },
  },
  {
    id: 'rapid',
    rate: 200,
    vtbi: 400,
    label: { fr: 'Exemple C · Débit rapide fictif (400 mL)', ar: 'مثال ج · تدفق سريع افتراضي (400 مل)', en: 'Sample C · Fast fictional volume (400 mL)' },
  },
];

export const InfusionSimulator: React.FC<InfusionSimulatorProps> = ({ lang }) => {
  const [rateMlH, setRateMlH] = useState(100);
  const [vtbiMl, setVtbiMl] = useState(500);
  const [running, setRunning] = useState(true);
  const [occlusionFault, setOcclusionFault] = useState(false);
  const [airFault, setAirFault] = useState(false);
  const [exerciseAnswer, setExerciseAnswer] = useState<string>('');
  const [exerciseChecked, setExerciseChecked] = useState(false);

  const hasAlarm = occlusionFault || airFault;
  const isAnimating = running && !hasAlarm;

  const durationHours = vtbiMl / Math.max(0.5, rateMlH);
  const wholeHours = Math.floor(durationHours);
  const minutes = Math.round((durationHours - wholeHours) * 60);
  const dropsPerMin20 = ((rateMlH * 20) / 60).toFixed(1);

  const parsedAns = Number(exerciseAnswer.replace(',', '.'));
  const exerciseOk = Math.abs(parsedAns - 4) < 0.05;

  return (
    <div className="space-y-6">
      {/* Animated peristaltic schematic */}
      <div className="rounded-xl overflow-hidden border border-[#1E3A5F] dark:border-[#29415E] bg-[#061829] shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#0A2239] border-b border-white/10 text-xs text-slate-300 font-mono tabular-nums">
          <div className="flex items-center gap-2">
            <Droplets className="w-4 h-4 text-[#2DD4BF]" />
            <span>PERISTALTIC PUMP · EDUCATIONAL DEMO</span>
          </div>
          <span className={hasAlarm ? 'text-rose-400 font-semibold' : isAnimating ? 'text-[#2DD4BF]' : 'text-amber-300'}>
            {hasAlarm
              ? pickText({ fr: 'ARRÊT SÉCURITÉ · ALARME', ar: 'إيقاف أمان · إنذار', en: 'SAFETY HALT · ALARM' }, lang)
              : isAnimating
                ? pickText({ fr: 'EN COURS (SIMULÉ)', ar: 'يعمل (محاكاة)', en: 'RUNNING (SIMULATED)' }, lang)
                : pickText({ fr: 'EN PAUSE', ar: 'متوقف مؤقتاً', en: 'PAUSED' }, lang)}
          </span>
        </div>

        {/* Alarm banner inside screen */}
        {hasAlarm && (
          <div className="bg-rose-700 text-white px-4 py-2 text-xs font-semibold flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>
              {occlusionFault && airFault
                ? pickText({ fr: 'Occlusion en aval & bulle d’air détectées — moteur arrêté et anti-bolus activé.', ar: 'تم رصد انسداد وفقاعة هواء — توقف المحرك وتفعيل منع الجرعة المفاجئة.', en: 'Downstream occlusion & air bubble detected — motor halted with anti-bolus reversal.' }, lang)
                : occlusionFault
                  ? pickText({ fr: 'Alarme d’occlusion : surpression mesurée en aval. La pompe s’arrête et décomprime la tubulure.', ar: 'إنذار انسداد: ارتفاع ضغط في الأنبوب. تتوقف المضخة وتخفف الضغط تلقائياً.', en: 'Occlusion alarm: downstream pressure threshold exceeded. Motor stops and reverses slightly.' }, lang)
                  : pickText({ fr: 'Alarme air-in-line : le capteur ultrasonique détecte une interruption de liquide dans la tubulure.', ar: 'إنذار فقاعة هواء: الحساس فوق الصوتي رصد هواء داخل الأنبوب.', en: 'Air-in-line alarm: ultrasonic sensor detected an air pocket inside the tubing.' }, lang)}
            </span>
          </div>
        )}

        <div className="p-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-7">
            <svg viewBox="0 0 420 155" className="w-full h-auto">
              {/* Tubing horizontal path */}
              <rect x="20" y="64" width="380" height="22" rx="11" fill="#0E2A47" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="1.5" />

              {/* Animated fluid flow droplets */}
              {[0, 1, 2, 3, 4].map((i) => (
                <circle
                  key={i}
                  cx={45 + i * 78}
                  cy="75"
                  r="4.5"
                  fill={airFault && i === 2 ? '#F8FAFC' : '#2DD4BF'}
                  opacity={isAnimating ? 0.9 : 0.45}
                >
                  {isAnimating && (
                    <animate
                      attributeName="cx"
                      from={40}
                      to={380}
                      dur={`${Math.max(1.2, 7 - rateMlH / 40)}s`}
                      begin={`${i * 0.45}s`}
                      repeatCount="indefinite"
                    />
                  )}
                </circle>
              ))}

              {/* Peristaltic fingers above tubing */}
              {[130, 165, 200, 235, 270].map((fx, i) => (
                <rect key={fx} x={fx} y="34" width="22" height="26" rx="4" fill="#1E3A5F" stroke="#2DD4BF" strokeWidth="1.2">
                  {isAnimating && (
                    <animate
                      attributeName="y"
                      values="34;44;34"
                      dur={`${Math.max(0.6, 2.2 - rateMlH / 160)}s`}
                      begin={`${i * 0.14}s`}
                      repeatCount="indefinite"
                    />
                  )}
                </rect>
              ))}
              <text x="200" y="22" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="monospace">
                {pickText({ fr: 'MOTEUR PAS-À-PAS + DOIGTS PÉRISTALTIQUES', ar: 'محرك خطوي + أصابع تمعجية', en: 'STEPPER MOTOR + PERISTALTIC FINGERS' }, lang)}
              </text>

              {/* Ultrasonic air sensor */}
              <rect x="70" y="96" width="54" height="22" rx="4" fill={airFault ? '#BE123C' : '#0D9488'} />
              <text x="97" y="110" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="700" fontFamily="monospace">AIR US</text>

              {/* Occlusion pressure sensor */}
              <rect x="296" y="96" width="64" height="22" rx="4" fill={occlusionFault ? '#BE123C' : '#0A5C8A'} />
              <text x="328" y="110" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="700" fontFamily="monospace">PRESSURE</text>

              {/* Occlusion clamp visual */}
              {occlusionFault && <rect x="366" y="54" width="12" height="42" rx="3" fill="#F43F5E" />}
            </svg>
          </div>

          <div className="md:col-span-5 grid grid-cols-2 gap-3 font-mono tabular-nums">
            <div className="bg-[#0A2239] border border-white/10 rounded-lg p-3">
              <div className="text-[10px] text-slate-400">{pickText({ fr: 'Débit (Rate)', ar: 'التدفق', en: 'Flow rate' }, lang)}</div>
              <div className="text-xl font-bold text-[#2DD4BF]">{rateMlH} <span className="text-xs font-normal">mL/h</span></div>
            </div>
            <div className="bg-[#0A2239] border border-white/10 rounded-lg p-3">
              <div className="text-[10px] text-slate-400">VTBI</div>
              <div className="text-xl font-bold text-sky-300">{vtbiMl} <span className="text-xs font-normal">mL</span></div>
            </div>
            <div className="bg-[#0A2239] border border-white/10 rounded-lg p-3">
              <div className="text-[10px] text-slate-400">{pickText({ fr: 'Durée estimée', ar: 'المدة المقدرة', en: 'Est. duration' }, lang)}</div>
              <div className="text-lg font-bold text-white">{wholeHours}h {String(minutes).padStart(2, '0')}m</div>
            </div>
            <div className="bg-[#0A2239] border border-white/10 rounded-lg p-3">
              <div className="text-[10px] text-slate-400">20 gtt/mL</div>
              <div className="text-lg font-bold text-amber-300">{dropsPerMin20} <span className="text-[10px] font-normal">gtt/min</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls & scenario presets */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-white dark:bg-[#0F1E31] rounded-xl border border-slate-200 dark:border-[#1E334D] p-5 space-y-4">
          <div className="flex flex-wrap gap-2">
            {SCENARIOS.map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  setRateMlH(sc.rate);
                  setVtbiMl(sc.vtbi);
                }}
                className="px-2.5 py-1.5 rounded-lg text-[11px] font-medium bg-slate-50 dark:bg-[#14263D] hover:bg-slate-100 dark:hover:bg-[#1B314C] text-slate-700 dark:text-[#CBD5E1] border border-slate-200 dark:border-[#29415E] cursor-pointer transition"
              >
                {pickText(sc.label, lang)}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <label className="space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-[#94A3B8]">{pickText({ fr: 'Débit (mL/h)', ar: 'معدل التدفق', en: 'Flow rate (mL/h)' }, lang)}</span>
                <span className="font-mono font-bold text-[#0B2545] dark:text-[#F1F5F9] tabular-nums">{rateMlH} mL/h</span>
              </div>
              <input type="range" min={5} max={250} step={5} value={rateMlH} onChange={(e) => setRateMlH(Number(e.target.value))} className="w-full accent-[#0D9488] cursor-pointer" />
            </label>
            <label className="space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-[#94A3B8]">{pickText({ fr: 'Volume fictif VTBI (mL)', ar: 'الحجم الافتراضي (VTBI)', en: 'Fictional VTBI (mL)' }, lang)}</span>
                <span className="font-mono font-bold text-[#0B2545] dark:text-[#F1F5F9] tabular-nums">{vtbiMl} mL</span>
              </div>
              <input type="range" min={50} max={1000} step={25} value={vtbiMl} onChange={(e) => setVtbiMl(Number(e.target.value))} className="w-full accent-[#0A5C8A] cursor-pointer" />
            </label>
          </div>

          <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100 dark:border-[#1E334D]">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#0B2545] dark:bg-[#0C72A8] text-white cursor-pointer hover:bg-[#133863] dark:hover:bg-[#0E83C2] transition"
            >
              {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{running ? pickText({ fr: 'Pause', ar: 'إيقاف', en: 'Pause' }, lang) : pickText({ fr: 'Démarrer', ar: 'تشغيل', en: 'Start' }, lang)}</span>
            </button>
            <button
              type="button"
              onClick={() => setOcclusionFault((f) => !f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition ${
                occlusionFault
                  ? 'bg-rose-600 text-white border-rose-600'
                  : 'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200 border-rose-200 dark:border-rose-900/60 hover:bg-rose-100 dark:hover:bg-rose-950/70'
              }`}
            >
              {pickText({ fr: 'Simuler occlusion', ar: 'محاكاة انسداد', en: 'Toggle occlusion fault' }, lang)}
            </button>
            <button
              type="button"
              onClick={() => setAirFault((f) => !f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition ${
                airFault
                  ? 'bg-rose-600 text-white border-rose-600'
                  : 'bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 border-amber-200 dark:border-amber-900/60 hover:bg-amber-100 dark:hover:bg-amber-950/70'
              }`}
            >
              {pickText({ fr: 'Simuler bulle d’air', ar: 'محاكاة فقاعة هواء', en: 'Toggle air-in-line' }, lang)}
            </button>
          </div>
        </div>

        {/* Educational calculation exercise */}
        <div className="lg:col-span-5 bg-[#F0FDFA] dark:bg-[#0C2629] rounded-xl border border-[#99F6E4] dark:border-[#0D9488]/40 p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
            <HelpCircle className="w-4 h-4" />
            <span>{pickText({ fr: 'Exercice de calcul (fictif)', ar: 'تمرين حسابي افتراضي', en: 'Practice calculation (fictional)' }, lang)}</span>
          </div>
          <p className="text-xs text-[#0B2545] dark:text-[#F1F5F9] leading-relaxed">
            {pickText(
              {
                fr: 'Un exemple fictif prévoit VTBI = 400 mL à un débit constant de 100 mL/h. Combien d’heures dure la perfusion (t = V / D) ?',
                ar: 'في مثال افتراضي، الحجم 400 مل والتدفق 100 مل/ساعة. كم ساعة يستغرق التسريب؟',
                en: 'In a fictional example, VTBI = 400 mL at a constant rate of 100 mL/h. How many hours will it run (t = V / Rate)?',
              },
              lang
            )}
          </p>
          <div className="flex gap-2">
            <input
              type="text"
              inputMode="decimal"
              value={exerciseAnswer}
              onChange={(e) => {
                setExerciseAnswer(e.target.value);
                setExerciseChecked(false);
              }}
              placeholder={pickText({ fr: 'Réponse en heures…', ar: 'الإجابة بالساعات…', en: 'Hours…' }, lang)}
              className="flex-1 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-[#29415E] bg-white dark:bg-[#081220] text-[#0B2545] dark:text-[#F1F5F9] placeholder:text-slate-400 dark:placeholder:text-[#64748B] text-sm font-mono tabular-nums"
            />
            <button
              type="button"
              onClick={() => setExerciseChecked(true)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#0D9488] text-white hover:bg-[#0F766E] dark:hover:bg-[#14B8A6] transition cursor-pointer"
            >
              {pickText({ fr: 'Vérifier', ar: 'تحقق', en: 'Check' }, lang)}
            </button>
          </div>
          {exerciseChecked && (
            <div className="flex items-start gap-2 text-xs">
              <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${exerciseOk ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`} />
              <span className={exerciseOk ? 'text-emerald-900 dark:text-emerald-300' : 'text-rose-800 dark:text-rose-300'}>
                {exerciseOk
                  ? pickText({ fr: 'Exact ! 400 mL ÷ 100 mL/h = 4 heures.', ar: 'صحيح! 400 ÷ 100 = 4 ساعات.', en: 'Correct! 400 mL ÷ 100 mL/h = 4 hours.' }, lang)
                  : pickText({ fr: 'Essayez encore : divisez le volume (400 mL) par le débit (100 mL/h).', ar: 'حاول مرة أخرى: اقسم الحجم (400) على معدل التدفق (100).', en: 'Try again: divide volume (400 mL) by flow rate (100 mL/h).' }, lang)}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
