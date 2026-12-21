import React, { useEffect, useRef, useState } from 'react';
import { Activity, Pause, Play, SlidersHorizontal, Info } from 'lucide-react';
import type { Language } from '../../types/academy.ts';
import { pickText } from '../../data/i18n.ts';

interface EcgSimulatorProps {
  lang: Language;
}

type RhythmPreset = 'normal' | 'bradycardia' | 'tachycardia';
type WaveFocus = 'p' | 'qrs' | 't';

function gaussian(x: number, mu: number, sigma: number, amp: number): number {
  const z = (x - mu) / sigma;
  return amp * Math.exp(-0.5 * z * z);
}

/**
 * Generates a clean synthetic single-beat ECG potential (mV) for phase in [0, 1).
 */
function sampleEcgBeat(phase: number): number {
  const p = gaussian(phase, 0.16, 0.032, 0.16);
  const q = gaussian(phase, 0.275, 0.011, -0.14);
  const r = gaussian(phase, 0.3, 0.013, 1.15);
  const s = gaussian(phase, 0.326, 0.012, -0.28);
  const t = gaussian(phase, 0.56, 0.052, 0.34);
  return p + q + r + s + t;
}

export const EcgSimulator: React.FC<EcgSimulatorProps> = ({ lang }) => {
  const [heartRate, setHeartRate] = useState(72);
  const [preset, setPreset] = useState<RhythmPreset>('normal');
  const [sweepSpeed, setSweepSpeed] = useState<12.5 | 25 | 50>(25);
  const [gain, setGain] = useState<5 | 10 | 20>(10);
  const [paused, setPaused] = useState(false);
  const [waveFocus, setWaveFocus] = useState<WaveFocus>('qrs');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const phaseRef = useRef(0);
  const timeRef = useRef(0);
  const paramsRef = useRef({ heartRate, sweepSpeed, gain, paused });
  paramsRef.current = { heartRate, sweepSpeed, gain, paused };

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
      const p = paramsRef.current;

      if (!p.paused) {
        timeRef.current += dt;
        phaseRef.current += (dt * p.heartRate) / 60;
      }

      const dpr = window.devicePixelRatio || 1;
      const w = canvas.clientWidth || 680;
      const h = canvas.clientHeight || 220;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      // Dark clinical monitor background
      ctx.fillStyle = '#061829';
      ctx.fillRect(0, 0, w, h);

      // Calibrated ECG millimeter-style grid (minor + major)
      const pxPerSec = p.sweepSpeed * 5.2; // 25mm/s => ~130px/s
      const smallStep = pxPerSec * 0.04; // 40ms
      const largeStep = smallStep * 5; // 200ms

      ctx.strokeStyle = 'rgba(20, 184, 166, 0.09)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x < w; x += Math.max(8, smallStep)) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
      }
      for (let y = 0; y < h; y += 16) {
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
      }
      ctx.stroke();

      ctx.strokeStyle = 'rgba(20, 184, 166, 0.2)';
      ctx.beginPath();
      for (let x = 0; x < w; x += Math.max(40, largeStep)) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
      }
      for (let y = h * 0.5; y < h; y += 48) {
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
      }
      for (let y = h * 0.5; y > 0; y -= 48) {
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
      }
      ctx.stroke();

      // Baseline
      const baseY = h * 0.64;
      const pxPerMv = p.gain * 7.2;
      const visibleSeconds = w / pxPerSec;

      // Subtle calibration pulse on the far left (1 mV x 200 ms)
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.55)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(10, baseY);
      ctx.lineTo(18, baseY);
      ctx.lineTo(18, baseY - pxPerMv);
      ctx.lineTo(36, baseY - pxPerMv);
      ctx.lineTo(36, baseY);
      ctx.lineTo(44, baseY);
      ctx.stroke();

      // Main animated ECG trace
      ctx.strokeStyle = '#2DD4BF';
      ctx.lineWidth = 2.4;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.beginPath();

      const startX = 52;
      for (let x = startX; x < w; x += 1.5) {
        const tOffset = ((x - startX) / w) * visibleSeconds;
        const beatPhase = (phaseRef.current + (tOffset * p.heartRate) / 60) % 1;
        const normPhase = beatPhase < 0 ? beatPhase + 1 : beatPhase;
        const mv = sampleEcgBeat(normPhase);
        const y = baseY - mv * pxPerMv;
        if (x === startX) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Glow highlight under sweep edge
      const grad = ctx.createLinearGradient(w - 50, 0, w, 0);
      grad.addColorStop(0, 'rgba(6, 24, 41, 0)');
      grad.addColorStop(1, 'rgba(6, 24, 41, 0.9)');
      ctx.fillStyle = grad;
      ctx.fillRect(w - 50, 0, 50, h);

      ctx.restore();
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const applyPreset = (p: RhythmPreset) => {
    setPreset(p);
    if (p === 'bradycardia') setHeartRate(48);
    else if (p === 'tachycardia') setHeartRate(128);
    else setHeartRate(72);
  };

  const rrMs = Math.round(60000 / heartRate);
  const qtEstMs = Math.round(380 * Math.sqrt(rrMs / 1000));
  const rhythmStatus =
    heartRate < 60
      ? {
          fr: 'Rythme lent simulé (bradycardie)',
          ar: 'نبض بطيء محاكى (بطء قلب)',
          en: 'Simulated slow rate (bradycardia)',
        }
      : heartRate > 100
        ? {
            fr: 'Rythme rapide simulé (tachycardie)',
            ar: 'نبض سريع محاكى (تسرّع قلب)',
            en: 'Simulated fast rate (tachycardia)',
          }
        : {
            fr: 'Rythme sinusal normal simulé',
            ar: 'إيقاع جيبي طبيعي محاكى',
            en: 'Simulated normal sinus rate',
          };

  const waveDetails: Record<WaveFocus, { title: Record<Language, string>; body: Record<Language, string>; dur: string }> = {
    p: {
      dur: '80–110 ms',
      title: { fr: 'Onde P · Dépolarisation auriculaire', ar: 'موجة P · إزالة استقطاب الأذينين', en: 'P Wave · Atrial depolarization' },
      body: {
        fr: 'Déclenchée par le nœud sinusal, l’onde P traduit la contraction électrique des deux oreillettes avant l’impulsion ventriculaire.',
        ar: 'تنطلق من العقدة الجيبية وتعبر عن إزالة الاستقطاب الكهربائي للأذينين قبل انقباض البطينين.',
        en: 'Triggered by the sinoatrial (SA) node, the P wave reflects electrical excitation sweeping across both atria.',
      },
    },
    qrs: {
      dur: '70–100 ms',
      title: { fr: 'Complexe QRS · Dépolarisation ventriculaire', ar: 'مركب QRS · إزالة استقطاب البطينين', en: 'QRS Complex · Ventricular depolarization' },
      body: {
        fr: 'Déflexion rapide de forte amplitude générée par la masse musculaire des ventricules. C’est la référence de mesure de la fréquence cardiaque (intervalle R–R).',
        ar: 'موجة سريعة عالية السعة ناتجة عن تنشيط البطينين، وتُستخدم المسافة بين موجتي R لحساب معدل ضربات القلب.',
        en: 'High-amplitude sharp deflection from the thick ventricular myocardium. Consecutive R–R intervals determine heart rate.',
      },
    },
    t: {
      dur: '120–160 ms',
      title: { fr: 'Onde T · Repolarisation ventriculaire', ar: 'موجة T · إعادة استقطاب البطينين', en: 'T Wave · Ventricular repolarization' },
      body: {
        fr: 'Représente le retour des cellules ventriculaires à leur potentiel de repos. Le filtre passe-haut de l’ECG (0,05 Hz) évite de déformer le segment ST–T.',
        ar: 'تمثل عودة خلايا البطينين إلى حالة الراحة الكهربائية، ويحفظ المرشح المنخفض (0.05 هرتز) دقة شكلها.',
        en: 'Reflects ventricular recovery back to resting membrane potential. Diagnostic 0.05 Hz filtering preserves ST–T shape.',
      },
    },
  };

  const activeWave = waveDetails[waveFocus];

  return (
    <div className="space-y-6">
      {/* Live waveform monitor */}
      <div className="rounded-xl overflow-hidden border border-[#1E3A5F] dark:border-[#29415E] bg-[#061829] shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-[#0A2239] border-b border-white/10 text-xs text-slate-300">
          <div className="flex items-center gap-2 font-mono">
            <Activity className="w-4 h-4 text-[#2DD4BF]" />
            <span>LEAD II · {sweepSpeed} mm/s · {gain} mm/mV</span>
          </div>
          <div className="flex items-center gap-4 tabular-nums">
            <span className="text-[#2DD4BF] font-semibold">
              HR: <strong className="text-base">{heartRate}</strong> bpm
            </span>
            <span>R–R: <strong>{rrMs}</strong> ms</span>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
            >
              {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              <span>
                {paused
                  ? pickText({ fr: 'Reprendre', ar: 'استئناف', en: 'Resume' }, lang)
                  : pickText({ fr: 'Pause', ar: 'إيقاف مؤقت', en: 'Pause' }, lang)}
              </span>
            </button>
          </div>
        </div>
        <canvas ref={canvasRef} className="w-full h-[220px] block" />
      </div>

      {/* Controls + Wave explanation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-white dark:bg-[#0F1E31] rounded-xl border border-slate-200 dark:border-[#1E334D] p-5 space-y-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#0B2545] dark:text-[#F1F5F9]">
            <SlidersHorizontal className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF]" />
            <span>{pickText({ fr: 'Paramètres de simulation ECG', ar: 'إعدادات محاكاة تخطيط القلب', en: 'ECG simulation controls' }, lang)}</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {([
              { id: 'bradycardia', label: { fr: 'Bradycardie (48 bpm)', ar: 'بطء قلب (48)', en: 'Bradycardia (48 bpm)' } },
              { id: 'normal', label: { fr: 'Normal (72 bpm)', ar: 'طبيعي (72)', en: 'Normal (72 bpm)' } },
              { id: 'tachycardia', label: { fr: 'Tachycardie (128 bpm)', ar: 'تسرّع قلب (128)', en: 'Tachycardia (128 bpm)' } },
            ] as const).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => applyPreset(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer ${
                  preset === item.id
                    ? 'bg-[#0A5C8A] dark:bg-[#0C72A8] text-white border-[#0A5C8A] dark:border-[#0C72A8]'
                    : 'bg-slate-50 dark:bg-[#14263D] text-slate-700 dark:text-[#CBD5E1] border-slate-200 dark:border-[#29415E] hover:bg-slate-100 dark:hover:bg-[#1B314C]'
                }`}
              >
                {pickText(item.label, lang)}
              </button>
            ))}
          </div>

          <div>
            <div className="flex justify-between text-xs text-slate-600 dark:text-[#94A3B8] mb-1.5">
              <span>{pickText({ fr: 'Fréquence cardiaque', ar: 'معدل ضربات القلب', en: 'Heart rate' }, lang)}</span>
              <span className="font-mono font-semibold text-[#0B2545] dark:text-[#F1F5F9] tabular-nums">{heartRate} bpm</span>
            </div>
            <input
              type="range"
              min={35}
              max={160}
              value={heartRate}
              onChange={(e) => {
                const v = Number(e.target.value);
                setHeartRate(v);
                setPreset(v < 60 ? 'bradycardia' : v > 100 ? 'tachycardia' : 'normal');
              }}
              className="w-full accent-[#0D9488] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-400 dark:text-[#64748B] tabular-nums mt-0.5">
              <span>35 bpm</span>
              <span>100 bpm</span>
              <span>160 bpm</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="block text-xs text-slate-600 dark:text-[#94A3B8] mb-1.5">
                {pickText({ fr: 'Vitesse de balayage', ar: 'سرعة المسح', en: 'Sweep speed' }, lang)}
              </span>
              <div className="flex gap-1.5">
                {([12.5, 25, 50] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSweepSpeed(s)}
                    className={`flex-1 py-1.5 rounded text-xs font-mono border cursor-pointer transition ${
                      sweepSpeed === s
                        ? 'bg-[#0D9488] dark:bg-[#14B8A6] text-white border-[#0D9488] dark:border-[#14B8A6]'
                        : 'bg-slate-50 dark:bg-[#14263D] text-slate-700 dark:text-[#CBD5E1] border-slate-200 dark:border-[#29415E] hover:bg-slate-100 dark:hover:bg-[#1B314C]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span className="block text-xs text-slate-600 dark:text-[#94A3B8] mb-1.5">
                {pickText({ fr: 'Gain vertical (mm/mV)', ar: 'التكبير العمودي', en: 'Vertical gain (mm/mV)' }, lang)}
              </span>
              <div className="flex gap-1.5">
                {([5, 10, 20] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGain(g)}
                    className={`flex-1 py-1.5 rounded text-xs font-mono border cursor-pointer transition ${
                      gain === g
                        ? 'bg-[#0D9488] dark:bg-[#14B8A6] text-white border-[#0D9488] dark:border-[#14B8A6]'
                        : 'bg-slate-50 dark:bg-[#14263D] text-slate-700 dark:text-[#CBD5E1] border-slate-200 dark:border-[#29415E] hover:bg-slate-100 dark:hover:bg-[#1B314C]'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-2 border-t border-slate-100 dark:border-[#1E334D] text-xs">
            <div className="bg-[#F6F9FC] dark:bg-[#14263D] rounded-lg p-2.5">
              <div className="text-slate-500 dark:text-[#94A3B8]">{pickText({ fr: 'Intervalle R–R', ar: 'المسافة R–R', en: 'R–R interval' }, lang)}</div>
              <div className="font-mono font-bold text-[#0B2545] dark:text-[#F1F5F9] tabular-nums text-sm">{rrMs} ms</div>
            </div>
            <div className="bg-[#F6F9FC] dark:bg-[#14263D] rounded-lg p-2.5">
              <div className="text-slate-500 dark:text-[#94A3B8]">{pickText({ fr: 'QT estimé', ar: 'زمن QT التقريبي', en: 'Est. QT' }, lang)}</div>
              <div className="font-mono font-bold text-[#0B2545] dark:text-[#F1F5F9] tabular-nums text-sm">{qtEstMs} ms</div>
            </div>
            <div className="bg-[#F6F9FC] dark:bg-[#14263D] rounded-lg p-2.5">
              <div className="text-slate-500 dark:text-[#94A3B8]">{pickText({ fr: 'État éducatif', ar: 'الوصف', en: 'Status' }, lang)}</div>
              <div className="font-semibold text-[#0A5C8A] dark:text-[#38BDF8] leading-tight">{pickText(rhythmStatus, lang)}</div>
            </div>
          </div>
        </div>

        {/* Interactive Wave Breakdown */}
        <div className="lg:col-span-5 bg-white dark:bg-[#0F1E31] rounded-xl border border-slate-200 dark:border-[#1E334D] p-5 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#0B2545] dark:text-[#F1F5F9]">
              <Info className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF]" />
              <span>{pickText({ fr: 'Anatomie d’une onde ECG', ar: 'تحليل موجات ECG', en: 'ECG waveform anatomy' }, lang)}</span>
            </div>

            {/* Annotated mini SVG cycle */}
            <svg viewBox="0 0 320 110" className="w-full h-auto rounded-lg bg-[#061829] p-2">
              <path
                d="M 10 70 L 45 70 Q 60 50 75 70 L 112 70 L 122 80 L 136 18 L 150 92 L 160 70 L 195 70 Q 222 36 250 70 L 310 70"
                fill="none"
                stroke="#2DD4BF"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {waveFocus === 'p' && <circle cx="60" cy="60" r="16" fill="rgba(56,189,248,0.22)" stroke="#38BDF8" strokeWidth="1.5" />}
              {waveFocus === 'qrs' && <rect x="114" y="12" width="52" height="86" rx="8" fill="rgba(45,212,191,0.18)" stroke="#2DD4BF" strokeWidth="1.5" />}
              {waveFocus === 't' && <circle cx="222" cy="54" r="22" fill="rgba(251,191,36,0.2)" stroke="#FBBF24" strokeWidth="1.5" />}
              <text x="60" y="42" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontWeight="700">P</text>
              <text x="136" y="14" textAnchor="middle" fill="#2DD4BF" fontSize="11" fontWeight="700">QRS</text>
              <text x="222" y="34" textAnchor="middle" fill="#FBBF24" fontSize="11" fontWeight="700">T</text>
            </svg>

            <div className="flex gap-2">
              {(['p', 'qrs', 't'] as WaveFocus[]).map((wKey) => (
                <button
                  key={wKey}
                  type="button"
                  onClick={() => setWaveFocus(wKey)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                    waveFocus === wKey
                      ? 'bg-[#0B2545] dark:bg-[#0C72A8] text-white border-[#0B2545] dark:border-[#0C72A8]'
                      : 'bg-slate-50 dark:bg-[#14263D] text-slate-700 dark:text-[#CBD5E1] border-slate-200 dark:border-[#29415E] hover:bg-slate-100 dark:hover:bg-[#1B314C]'
                  }`}
                >
                  {wKey.toUpperCase()}
                </button>
              ))}
            </div>

            <div className="rounded-lg bg-[#F6F9FC] dark:bg-[#14263D] border border-slate-200/80 dark:border-[#29415E] p-3.5 text-xs space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[#0B2545] dark:text-[#F1F5F9]">{pickText(activeWave.title, lang)}</span>
                <span className="font-mono text-[#0D9488] dark:text-[#2DD4BF]">{activeWave.dur}</span>
              </div>
              <p className="text-slate-600 dark:text-[#CBD5E1] leading-relaxed">{pickText(activeWave.body, lang)}</p>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 dark:text-[#94A3B8] leading-relaxed border-t border-slate-100 dark:border-[#1E334D] pt-3">
            {pickText(
              {
                fr: 'Effet des paramètres : augmenter la fréquence raccourcit l’intervalle R–R ; augmenter la vitesse (50 mm/s) étire le tracé horizontalement ; augmenter le gain (20 mm/mV) amplifie verticalement les faibles ondes.',
                ar: 'تأثير الإعدادات: رفع المعدل يقلص المسافة R–R؛ زيادة السرعة (50 ملم/ث) توسع الموجة أفقياً؛ رفع التكبير (20 ملم/مف) يوضح الموجات الصغيرة.',
                en: 'Parameter effect: raising heart rate shortens the R–R interval; increasing sweep speed (50 mm/s) stretches waveforms horizontally; increasing gain (20 mm/mV) enlarges small deflections vertically.',
              },
              lang
            )}
          </p>
        </div>
      </div>
    </div>
  );
};
