import React, { useEffect, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, Info, Monitor } from 'lucide-react';
import type { Language } from '../../types/academy.ts';
import { pickText } from '../../data/i18n.ts';

interface MonitorSimulatorProps {
  lang: Language;
}

function sampleEcg(phase: number): number {
  const g = (mu: number, s: number, a: number) => a * Math.exp(-0.5 * ((phase - mu) / s) ** 2);
  return g(0.16, 0.03, 0.14) + g(0.28, 0.011, -0.12) + g(0.3, 0.013, 1.05) + g(0.325, 0.012, -0.25) + g(0.56, 0.05, 0.28);
}

function samplePleth(phase: number): number {
  const systolic = Math.exp(-0.5 * ((phase - 0.34) / 0.08) ** 2);
  const dicrotic = 0.42 * Math.exp(-0.5 * ((phase - 0.56) / 0.11) ** 2);
  return (systolic + dicrotic) * 0.85;
}

export const MonitorSimulator: React.FC<MonitorSimulatorProps> = ({ lang }) => {
  const [hr, setHr] = useState(74);
  const [spo2, setSpo2] = useState(98);
  const [sys, setSys] = useState(118);
  const [dia, setDia] = useState(76);
  const [resp, setResp] = useState(16);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const phaseRef = useRef(0);
  const paramsRef = useRef({ hr, spo2 });
  paramsRef.current = { hr, spo2 };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTs = performance.now();

    const draw = (ts: number) => {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      phaseRef.current += (dt * paramsRef.current.hr) / 60;

      const dpr = window.devicePixelRatio || 1;
      const w = canvas.clientWidth || 520;
      const h = canvas.clientHeight || 190;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#05121F';
      ctx.fillRect(0, 0, w, h);

      // Divider
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.beginPath();
      ctx.moveTo(0, h * 0.5);
      ctx.lineTo(w, h * 0.5);
      ctx.stroke();

      // ECG trace (green)
      ctx.strokeStyle = '#34D399';
      ctx.lineWidth = 2;
      ctx.beginPath();
      const visSec = 3.2;
      for (let x = 0; x < w; x += 1.5) {
        const ph = (phaseRef.current + ((x / w) * visSec * paramsRef.current.hr) / 60) % 1;
        const y = h * 0.34 - sampleEcg(ph < 0 ? ph + 1 : ph) * 34;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // SpO2 pleth trace (cyan)
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      const plethScale = paramsRef.current.spo2 < 90 ? 22 : 34;
      for (let x = 0; x < w; x += 1.5) {
        const ph = (phaseRef.current - 0.12 + ((x / w) * visSec * paramsRef.current.hr) / 60) % 1;
        const y = h * 0.84 - samplePleth(ph < 0 ? ph + 1 : ph) * plethScale;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.fillStyle = '#34D399';
      ctx.font = 'bold 10px monospace';
      ctx.fillText('ECG II', 10, 16);
      ctx.fillStyle = '#38BDF8';
      ctx.fillText('PLETH SpO2', 10, h * 0.5 + 16);

      ctx.restore();
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const map = Math.round(dia + (sys - dia) / 3);

  interface AlarmItem {
    level: 'high' | 'medium';
    label: Record<Language, string>;
    detail: Record<Language, string>;
  }

  const alarms: AlarmItem[] = [];
  if (spo2 < 90) {
    alarms.push({
      level: 'high',
      label: { fr: 'ROUGE · SpO2 critique (< 90 %)', ar: 'أحمر · نقص أكسجة حرج (< 90%)', en: 'RED · Critical low SpO2 (< 90%)' },
      detail: {
        fr: 'Alarme IEC 60601-1-8 de haute priorité : avertit immédiatement d’une désaturation sévère simulée.',
        ar: 'إنذار عالي الأولوية وفق IEC 60601-1-8 ينبه إلى انخفاض حاد في تشبع الأكسجين.',
        en: 'IEC 60601-1-8 high-priority alarm signaling severe simulated oxygen desaturation.',
      },
    });
  } else if (spo2 < 94) {
    alarms.push({
      level: 'medium',
      label: { fr: 'JAUNE · SpO2 basse (90–93 %)', ar: 'أصفر · انخفاض متوسط SpO2', en: 'YELLOW · Low SpO2 (90–93%)' },
      detail: {
        fr: 'Alarme de priorité moyenne invitant à vérifier le capteur et l’oxygénation.',
        ar: 'إنذار متوسط الأولوية يدعو للتحقق من الحساس ومستوى الأكسجة.',
        en: 'Medium-priority alert prompting verification of sensor contact and oxygenation.',
      },
    });
  }
  if (hr < 50 || hr > 130) {
    alarms.push({
      level: 'high',
      label: { fr: 'ROUGE · Fréquence cardiaque extrême', ar: 'أحمر · معدل قلب خارج الحدود الآمنة', en: 'RED · Extreme heart rate' },
      detail: {
        fr: 'La fréquence cardiaque simulée franchit une limite haute priorité (<50 ou >130 bpm).',
        ar: 'تجاوز معدل القلب المحاكى حدود الأولوية القصوى.',
        en: 'Simulated heart rate crossed a high-priority alarm limit (<50 or >130 bpm).',
      },
    });
  } else if (hr < 60 || hr > 100) {
    alarms.push({
      level: 'medium',
      label: { fr: 'JAUNE · FC hors plage normale', ar: 'أصفر · نبض خارج النطاق الطبيعي', en: 'YELLOW · HR outside normal range' },
      detail: {
        fr: 'Alerte visuelle et sonore modérée signalant une bradycardie ou tachycardie simulée.',
        ar: 'تنبيه متوسط يشير إلى بطء أو تسارع محاكى في النبض.',
        en: 'Moderate warning highlighting simulated bradycardia or tachycardia.',
      },
    });
  }
  if (sys > 160 || sys < 85) {
    alarms.push({
      level: 'medium',
      label: { fr: 'JAUNE · Tension NIBP hors seuil', ar: 'أصفر · ضغط الدم خارج العتبة', en: 'YELLOW · NIBP outside threshold' },
      detail: {
        fr: 'Permet de comprendre comment les seuils individuels réduisent la fatigue d’alarme.',
        ar: 'يوضح أهمية ضبط العتبات الفردية لتفادي إرهاق الإنذارات.',
        en: 'Illustrates how patient-specific alarm limits prevent alarm fatigue.',
      },
    });
  }
  if (resp < 10 || resp > 28) {
    alarms.push({
      level: 'medium',
      label: { fr: 'JAUNE · Fréquence respiratoire anormale', ar: 'أصفر · معدل تنفس غير طبيعي', en: 'YELLOW · Abnormal respiration rate' },
      detail: {
        fr: 'Mesurée par variation d’impédance thoracique entre les électrodes ECG.',
        ar: 'يُقاس عبر تغير معاوقة الصدر بين أقطاب تخطيط القلب.',
        en: 'Tracked via thoracic impedance changes between ECG electrodes.',
      },
    });
  }

  const topAlarm = alarms.find((a) => a.level === 'high') || alarms[0] || null;

  return (
    <div className="space-y-6">
      {/* Dark bedside monitor mockup */}
      <div className="rounded-xl overflow-hidden border border-[#1E3A5F] dark:border-[#29415E] bg-[#05121F] shadow-lg">
        {/* IEC 60601-1-8 alarm bar */}
        <div
          className={`px-4 py-2 text-xs font-semibold flex items-center justify-between gap-2 ${
            !topAlarm
              ? 'bg-[#0A2942] text-emerald-300'
              : topAlarm.level === 'high'
                ? 'bg-rose-700 text-white'
                : 'bg-amber-400 text-[#0B2545]'
          }`}
        >
          <div className="flex items-center gap-2">
            {topAlarm ? <AlertTriangle className="w-4 h-4 shrink-0" /> : <CheckCircle2 className="w-4 h-4 shrink-0" />}
            <span>
              {topAlarm
                ? pickText(topAlarm.label, lang)
                : pickText({ fr: 'NOMINAL · Tous les paramètres dans la zone de référence', ar: 'طبيعي · جميع القيم ضمن النطاق المرجعي', en: 'NOMINAL · All simulated parameters within reference bounds' }, lang)}
            </span>
          </div>
          <span className="font-mono text-[11px] opacity-90">IEC 60601-1-8</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-7 border-b md:border-b-0 md:border-e border-white/10">
            <canvas ref={canvasRef} className="w-full h-[196px] block" />
          </div>
          <div className="md:col-span-5 grid grid-cols-2 divide-x divide-y divide-white/10 font-mono tabular-nums">
            <div className="p-3.5 flex flex-col justify-between">
              <span className="text-[11px] text-emerald-400">HR (bpm)</span>
              <span className="text-3xl font-bold text-emerald-300">{hr}</span>
            </div>
            <div className="p-3.5 flex flex-col justify-between">
              <span className="text-[11px] text-sky-400">SpO2 (%)</span>
              <span className="text-3xl font-bold text-sky-300">{spo2}</span>
            </div>
            <div className="p-3.5 flex flex-col justify-between">
              <span className="text-[11px] text-amber-400">NIBP (mmHg)</span>
              <div>
                <span className="text-xl font-bold text-amber-300">{sys}/{dia}</span>
                <div className="text-[11px] text-slate-400">MAP {map}</div>
              </div>
            </div>
            <div className="p-3.5 flex flex-col justify-between">
              <span className="text-[11px] text-purple-300">RESP (/min)</span>
              <span className="text-3xl font-bold text-purple-200">{resp}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Controls & explanations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-white dark:bg-[#0F1E31] rounded-xl border border-slate-200 dark:border-[#1E334D] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#0B2545] dark:text-[#F1F5F9]">
              <Monitor className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF]" />
              <span>{pickText({ fr: 'Modifier les constantes simulées', ar: 'تعديل القيم الحيوية المحاكاة', en: 'Adjust simulated vital parameters' }, lang)}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setHr(74);
                setSpo2(98);
                setSys(118);
                setDia(76);
                setResp(16);
              }}
              className="text-xs text-[#0A5C8A] dark:text-[#38BDF8] hover:underline cursor-pointer"
            >
              {pickText({ fr: 'Réinitialiser', ar: 'إعادة ضبط', en: 'Reset normal' }, lang)}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <label className="space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-[#94A3B8]">{pickText({ fr: 'Fréquence cardiaque', ar: 'النبض (HR)', en: 'Heart rate (HR)' }, lang)}</span>
                <span className="font-mono font-bold text-[#0B2545] dark:text-[#F1F5F9] tabular-nums">{hr} bpm</span>
              </div>
              <input type="range" min={35} max={165} value={hr} onChange={(e) => setHr(Number(e.target.value))} className="w-full accent-emerald-600 cursor-pointer" />
            </label>

            <label className="space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-[#94A3B8]">{pickText({ fr: 'Saturation SpO2', ar: 'تشبع الأكسجين SpO2', en: 'Oxygen saturation (SpO2)' }, lang)}</span>
                <span className="font-mono font-bold text-[#0B2545] dark:text-[#F1F5F9] tabular-nums">{spo2}%</span>
              </div>
              <input type="range" min={75} max={100} value={spo2} onChange={(e) => setSpo2(Number(e.target.value))} className="w-full accent-sky-600 cursor-pointer" />
            </label>

            <label className="space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-[#94A3B8]">{pickText({ fr: 'Pression systolique (PAS)', ar: 'الضغط الانقباضي', en: 'Systolic BP (SBP)' }, lang)}</span>
                <span className="font-mono font-bold text-[#0B2545] dark:text-[#F1F5F9] tabular-nums">{sys} mmHg</span>
              </div>
              <input type="range" min={70} max={200} value={sys} onChange={(e) => setSys(Math.max(dia + 15, Number(e.target.value)))} className="w-full accent-amber-500 cursor-pointer" />
            </label>

            <label className="space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-[#94A3B8]">{pickText({ fr: 'Pression diastolique (PAD)', ar: 'الضغط الانبساطي', en: 'Diastolic BP (DBP)' }, lang)}</span>
                <span className="font-mono font-bold text-[#0B2545] dark:text-[#F1F5F9] tabular-nums">{dia} mmHg</span>
              </div>
              <input type="range" min={40} max={120} value={dia} onChange={(e) => setDia(Math.min(sys - 15, Number(e.target.value)))} className="w-full accent-amber-500 cursor-pointer" />
            </label>

            <label className="space-y-1.5 sm:col-span-2">
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-[#94A3B8]">{pickText({ fr: 'Fréquence respiratoire', ar: 'معدل التنفس', en: 'Respiration rate' }, lang)}</span>
                <span className="font-mono font-bold text-[#0B2545] dark:text-[#F1F5F9] tabular-nums">{resp} /min</span>
              </div>
              <input type="range" min={6} max={40} value={resp} onChange={(e) => setResp(Number(e.target.value))} className="w-full accent-purple-600 cursor-pointer" />
            </label>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white dark:bg-[#0F1E31] rounded-xl border border-slate-200 dark:border-[#1E334D] p-5 space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#0B2545] dark:text-[#F1F5F9]">
            <Info className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF]" />
            <span>{pickText({ fr: 'Alarmes actives & explication', ar: 'الإنذارات النشطة والشرح', en: 'Simulated alarms & explanations' }, lang)}</span>
          </div>

          {alarms.length === 0 ? (
            <p className="text-xs text-slate-600 dark:text-[#CBD5E1] leading-relaxed bg-[#F6F9FC] dark:bg-[#14263D] rounded-lg p-3.5">
              {pickText(
                {
                  fr: 'Essayez de baisser la SpO2 sous 90 % ou de monter la FC au-delà de 130 bpm pour observer la hiérarchie d’alarmes IEC 60601-1-8 (Rouge = urgente, Jaune = moyenne).',
                  ar: 'جرّب خفض SpO2 دون 90% أو رفع النبض فوق 130 لمشاهدة نظام أولويات الإنذار وفق معيار IEC 60601-1-8.',
                  en: 'Try lowering SpO2 below 90% or raising HR above 130 bpm to observe IEC 60601-1-8 alarm hierarchy (Red = high, Yellow = medium).',
                },
                lang
              )}
            </p>
          ) : (
            <div className="space-y-2">
              {alarms.map((al, i) => (
                <div
                  key={i}
                  className={`rounded-lg p-3 border text-xs ${
                    al.level === 'high'
                      ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900/60 text-rose-900 dark:text-rose-200'
                      : 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-900/60 text-amber-950 dark:text-amber-200'
                  }`}
                >
                  <div className="font-semibold mb-1">{pickText(al.label, lang)}</div>
                  <div className="opacity-90 leading-relaxed">{pickText(al.detail, lang)}</div>
                </div>
              ))}
            </div>
          )}

          <p className="text-[11px] text-slate-500 dark:text-[#94A3B8] pt-2 border-t border-slate-100 dark:border-[#1E334D] leading-relaxed">
            {pickText(
              {
                fr: 'Signification : HR = fréquence cardiaque (ECG), SpO2 = oxygénation optique (660/940 nm), MAP = pression moyenne de perfusion ≈ PAD + (PAS−PAD)/3, RESP = variation d’impédance thoracique.',
                ar: 'معاني القياسات: HR النبض الكهربائي، SpO2 نسبة الأكسجة الضوئية، MAP الضغط المتوسط، RESP معدل التنفس عبر معاوقة الصدر.',
                en: 'Metric meanings: HR = ECG electrical pulse rate, SpO2 = dual-wavelength optical oxygenation, MAP = mean perfusion pressure ≈ DBP + (SBP−DBP)/3, RESP = thoracic impedance.',
              },
              lang
            )}
          </p>
        </div>
      </div>
    </div>
  );
};
