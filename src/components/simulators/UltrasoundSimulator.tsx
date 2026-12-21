import React, { useState } from 'react';
import { Radio, CheckCircle2, HelpCircle, SlidersHorizontal } from 'lucide-react';
import type { Language } from '../../types/academy.ts';
import { pickText } from '../../data/i18n.ts';

interface UltrasoundSimulatorProps {
  lang: Language;
}

type ProbeType = 'linear' | 'convex';

const INTERFACES = [
  {
    id: 'fat-muscle',
    z1: 1.38,
    z2: 1.7,
    label: { fr: 'Graisse → Muscle', ar: 'دهون → عضلة', en: 'Fat → Muscle' },
    note: {
      fr: 'Faible écart d’impédance : ~1 % réfléchi, la majorité du faisceau traverse.',
      ar: 'فرق معاوقة بسيط: ينعكس نحو 1% وتستمر معظم الموجة في الاختراق.',
      en: 'Low mismatch: ~1% reflected, allowing ultrasound to continue imaging deeper structures.',
    },
  },
  {
    id: 'tissue-bone',
    z1: 1.63,
    z2: 7.8,
    label: { fr: 'Tissu mou → Os', ar: 'نسيج رخو → عظم', en: 'Soft tissue → Bone' },
    note: {
      fr: 'Fort écart : ~43 % réfléchi, générant une interface hyperéchogène et une ombre postérieure.',
      ar: 'فرق كبير: ينعكس ~43% مسبباً خطاً ساطعاً وظلاً صوتياً خلفياً.',
      en: 'Large mismatch: ~43% reflected, producing a bright boundary and posterior acoustic shadowing.',
    },
  },
  {
    id: 'tissue-air',
    z1: 1.63,
    z2: 0.0004,
    label: { fr: 'Tissu mou → Air (sans gel)', ar: 'نسيج رخو → هواء (بدون جل)', en: 'Soft tissue → Air (no gel)' },
    note: {
      fr: 'Réflexion quasi totale (>99,9 %) : c’est pourquoi le gel acoustique est indispensable.',
      ar: 'انعكاس شبه كامل (>99.9%): لهذا السبب يُعد الجل الصوتي ضرورياً.',
      en: 'Near-total reflection (>99.9%): explaining why acoustic coupling gel is mandatory.',
    },
  },
];

export const UltrasoundSimulator: React.FC<UltrasoundSimulatorProps> = ({ lang }) => {
  const [probe, setProbe] = useState<ProbeType>('convex');
  const [freqMhz, setFreqMhz] = useState(3.5);
  const [depthCm, setDepthCm] = useState(14);
  const [tgcGain, setTgcGain] = useState(60);
  const [interfaceIdx, setInterfaceIdx] = useState(0);
  const [activityChoice, setActivityChoice] = useState<number | null>(null);

  const handleProbeChange = (next: ProbeType) => {
    setProbe(next);
    if (next === 'linear') {
      setFreqMhz(10);
      setDepthCm(6);
    } else {
      setFreqMhz(3.5);
      setDepthCm(14);
    }
  };

  const c = 1540; // m/s soft tissue
  const wavelengthMm = ((c / (freqMhz * 1e6)) * 1000).toFixed(2);
  const roundTripUs = (((2 * (depthCm / 100)) / c) * 1e6).toFixed(0);
  const axialResMm = (Number(wavelengthMm) * 1.5).toFixed(2);

  const activeIface = INTERFACES[interfaceIdx];
  const reflectionPct = Math.pow((activeIface.z2 - activeIface.z1) / (activeIface.z2 + activeIface.z1), 2) * 100;
  const attenuationOpacity = Math.max(0.22, Math.min(1, 1.15 - (freqMhz * depthCm) / 140 + (tgcGain - 50) / 110));

  const activityCorrect = activityChoice === 1;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Simulated B-Mode screen */}
        <div className="lg:col-span-7 rounded-xl overflow-hidden border border-[#1E3A5F] dark:border-[#29415E] bg-[#040F1C] shadow-lg flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#0A2239] border-b border-white/10 text-xs text-slate-300 font-mono tabular-nums">
            <div className="flex items-center gap-2">
              <Radio className="w-4 h-4 text-[#2DD4BF]" />
              <span>B-MODE · {probe === 'linear' ? 'LINEAR' : 'CONVEX'} · {freqMhz} MHz</span>
            </div>
            <div className="flex items-center gap-3">
              <span>D: {depthCm} cm</span>
              <span>TGC: {tgcGain}%</span>
              <span className="text-[#2DD4BF]">c = 1540 m/s</span>
            </div>
          </div>

          <svg viewBox="0 0 460 280" className="w-full h-[270px] block">
            <defs>
              <linearGradient id="usField" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#94A3B8" stopOpacity={Math.min(0.45, 0.28 + tgcGain * 0.002)} />
                <stop offset="55%" stopColor="#475569" stopOpacity={Math.max(0.15, attenuationOpacity * 0.42)} />
                <stop offset="100%" stopColor="#0F172A" stopOpacity={Math.max(0.08, attenuationOpacity * 0.25)} />
              </linearGradient>
              <clipPath id="linearClip">
                <rect x="95" y="24" width="270" height="236" rx="4" />
              </clipPath>
              <clipPath id="convexClip">
                <path d="M 165 28 Q 230 14 295 28 L 410 256 Q 230 280 50 256 Z" />
              </clipPath>
            </defs>

            {/* Acoustic sector or rectangular window */}
            <g clipPath={probe === 'linear' ? 'url(#linearClip)' : 'url(#convexClip)'}>
              <rect x="0" y="0" width="460" height="280" fill="url(#usField)" />
              {/* Simulated tissue strata */}
              <path d="M 20 55 Q 230 62 440 55" stroke="#CBD5E1" strokeWidth="4" strokeOpacity={0.6} fill="none" />
              <path d="M 20 96 Q 170 86 230 98 T 440 94" stroke="#94A3B8" strokeWidth="2.5" strokeOpacity={attenuationOpacity * 0.7} fill="none" />
              {/* Simulated target organ / cyst */}
              <ellipse
                cx="215"
                cy={138 - (depthCm - 12) * 3}
                rx={probe === 'linear' ? 52 : 40}
                ry={probe === 'linear' ? 28 : 24}
                fill="#07111C"
                stroke="#CBD5E1"
                strokeOpacity={attenuationOpacity * 0.8}
                strokeWidth="2.2"
              />
              {/* Simulated vessel/echo marker */}
              <circle
                cx="290"
                cy={168 - (depthCm - 12) * 2.5}
                r="14"
                fill="#0B1928"
                stroke="#38BDF8"
                strokeOpacity={attenuationOpacity * 0.7}
                strokeWidth="1.8"
              />
              {/* Subtle speckle dots representing acoustic scatter */}
              {Array.from({ length: 45 }).map((_, i) => (
                <circle
                  key={i}
                  cx={65 + ((i * 73) % 330)}
                  cy={36 + ((i * 41) % 210)}
                  r={freqMhz > 7 ? 1 : 1.7}
                  fill="#E2E8F0"
                  fillOpacity={0.14 * attenuationOpacity}
                />
              ))}
              {/* Acoustic shadow if tissue-air or tissue-bone selected */}
              {interfaceIdx > 0 && (
                <g>
                  <line x1="160" y1="125" x2="300" y2="125" stroke="#F8FAFC" strokeWidth="4" strokeOpacity={0.95} />
                  <rect
                    x="160"
                    y="127"
                    width="140"
                    height="140"
                    fill="#020617"
                    fillOpacity={interfaceIdx === 2 ? 0.94 : 0.75}
                  />
                </g>
              )}
            </g>

            {/* Transducer outline at top */}
            {probe === 'linear' ? (
              <rect x="95" y="8" width="270" height="16" rx="4" fill="#0D9488" />
            ) : (
              <path d="M 162 12 Q 230 0 298 12 L 295 28 Q 230 14 165 28 Z" fill="#0D9488" />
            )}
            <text x="230" y="21" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700" fontFamily="monospace">
              PZT TRANSDUCER ({freqMhz} MHz)
            </text>

            {/* Depth ruler on side */}
            <g fill="#94A3B8" fontSize="9" fontFamily="monospace">
              {[0, 0.25, 0.5, 0.75, 1].map((frac, idx) => (
                <g key={idx}>
                  <line x1="422" y1={28 + frac * 226} x2="430" y2={28 + frac * 226} stroke="#475569" strokeWidth="1" />
                  <text x="434" y={31 + frac * 226}>{(depthCm * frac).toFixed(0)}cm</text>
                </g>
              ))}
            </g>
          </svg>

          <div className="px-4 py-3 bg-[#081A2C] border-t border-white/10 grid grid-cols-3 gap-3 text-xs font-mono tabular-nums text-slate-300">
            <div>
              <div className="text-slate-400 text-[10px]">λ ({pickText({ fr: 'longueur d’onde', ar: 'الطول الموجي', en: 'wavelength' }, lang)})</div>
              <div className="text-[#2DD4BF] font-bold">{wavelengthMm} mm</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px]">{pickText({ fr: 'Résolution axiale', ar: 'الدقة المحورية', en: 'Axial resolution' }, lang)}</div>
              <div className="text-[#2DD4BF] font-bold">~{axialResMm} mm</div>
            </div>
            <div>
              <div className="text-slate-400 text-[10px]">t = 2d / c</div>
              <div className="text-[#2DD4BF] font-bold">{roundTripUs} µs</div>
            </div>
          </div>
        </div>

        {/* Controls panel */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white dark:bg-[#0F1E31] rounded-xl border border-slate-200 dark:border-[#1E334D] p-5 space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#0B2545] dark:text-[#F1F5F9]">
              <SlidersHorizontal className="w-4 h-4 text-[#0D9488] dark:text-[#2DD4BF]" />
              <span>{pickText({ fr: 'Choix de la sonde & réglages', ar: 'اختيار المسبار والإعدادات', en: 'Transducer & scan controls' }, lang)}</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleProbeChange('linear')}
                className={`py-2 px-3 rounded-lg text-xs font-semibold border cursor-pointer transition ${
                  probe === 'linear'
                    ? 'bg-[#0A5C8A] dark:bg-[#0C72A8] text-white border-[#0A5C8A] dark:border-[#0C72A8]'
                    : 'bg-slate-50 dark:bg-[#14263D] text-slate-700 dark:text-[#CBD5E1] border-slate-200 dark:border-[#29415E] hover:bg-slate-100 dark:hover:bg-[#1B314C]'
                }`}
              >
                {pickText({ fr: 'Linéaire (7–15 MHz)', ar: 'خطي (7–15 MHz)', en: 'Linear (7–15 MHz)' }, lang)}
              </button>
              <button
                type="button"
                onClick={() => handleProbeChange('convex')}
                className={`py-2 px-3 rounded-lg text-xs font-semibold border cursor-pointer transition ${
                  probe === 'convex'
                    ? 'bg-[#0A5C8A] dark:bg-[#0C72A8] text-white border-[#0A5C8A] dark:border-[#0C72A8]'
                    : 'bg-slate-50 dark:bg-[#14263D] text-slate-700 dark:text-[#CBD5E1] border-slate-200 dark:border-[#29415E] hover:bg-slate-100 dark:hover:bg-[#1B314C]'
                }`}
              >
                {pickText({ fr: 'Convexe (2–5 MHz)', ar: 'محدب (2–5 MHz)', en: 'Convex (2–5 MHz)' }, lang)}
              </button>
            </div>

            <div>
              <div className="flex justify-between text-xs text-slate-600 dark:text-[#94A3B8] mb-1">
                <span>{pickText({ fr: 'Fréquence d’émission', ar: 'تردد الموجات', en: 'Transmit frequency' }, lang)}</span>
                <span className="font-mono font-semibold text-[#0B2545] dark:text-[#F1F5F9] tabular-nums">{freqMhz} MHz</span>
              </div>
              <input
                type="range"
                min={2}
                max={15}
                step={0.5}
                value={freqMhz}
                onChange={(e) => setFreqMhz(Number(e.target.value))}
                className="w-full accent-[#0D9488] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs text-slate-600 dark:text-[#94A3B8] mb-1">
                <span>{pickText({ fr: 'Profondeur explorée', ar: 'عمق الفحص', en: 'Scan depth' }, lang)}</span>
                <span className="font-mono font-semibold text-[#0B2545] dark:text-[#F1F5F9] tabular-nums">{depthCm} cm</span>
              </div>
              <input
                type="range"
                min={4}
                max={20}
                value={depthCm}
                onChange={(e) => setDepthCm(Number(e.target.value))}
                className="w-full accent-[#0D9488] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs text-slate-600 dark:text-[#94A3B8] mb-1">
                <span>{pickText({ fr: 'Compensation TGC', ar: 'تعويض الكسب بالعمق TGC', en: 'TGC gain compensation' }, lang)}</span>
                <span className="font-mono font-semibold text-[#0B2545] dark:text-[#F1F5F9] tabular-nums">{tgcGain}%</span>
              </div>
              <input
                type="range"
                min={20}
                max={100}
                value={tgcGain}
                onChange={(e) => setTgcGain(Number(e.target.value))}
                className="w-full accent-[#0D9488] cursor-pointer"
              />
            </div>

            <p className="text-[11px] text-slate-500 dark:text-[#94A3B8] leading-relaxed pt-2 border-t border-slate-100 dark:border-[#1E334D]">
              {pickText(
                {
                  fr: 'Rôle du transducteur : les cristaux piézoélectriques (PZT) transforment les impulsions électriques en ondes acoustiques, puis convertissent les échos réfléchis en signaux numériques pour former l’image B-Mode.',
                  ar: 'دور المسبار: تحول بلورات PZT الكهروضغطية النبضات الكهربائية إلى موجات صوتية، ثم تعيد تحويل الأصداء إلى إشارات رقمية لتكوين الصورة.',
                  en: 'Role of the transducer: piezoelectric (PZT) crystals convert electrical pulses into ultrasound waves, then convert returning echoes back into voltage to build the B-Mode image.',
                },
                lang
              )}
            </p>
          </div>

          {/* Acoustic reflection interface demo */}
          <div className="bg-white dark:bg-[#0F1E31] rounded-xl border border-slate-200 dark:border-[#1E334D] p-4 space-y-3">
            <div className="text-xs font-semibold text-[#0B2545] dark:text-[#F1F5F9]">
              {pickText({ fr: 'Réflexion aux interfaces · R = ((Z₂−Z₁)/(Z₂+Z₁))²', ar: 'الانعكاس عند الحدود الفاصلة', en: 'Interface reflection · R = ((Z₂−Z₁)/(Z₂+Z₁))²' }, lang)}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {INTERFACES.map((it, idx) => (
                <button
                  key={it.id}
                  type="button"
                  onClick={() => setInterfaceIdx(idx)}
                  className={`px-2.5 py-1 rounded text-[11px] font-medium border cursor-pointer transition ${
                    interfaceIdx === idx
                      ? 'bg-[#0B2545] dark:bg-[#0C72A8] text-white border-[#0B2545] dark:border-[#0C72A8]'
                      : 'bg-slate-50 dark:bg-[#14263D] text-slate-700 dark:text-[#CBD5E1] border-slate-200 dark:border-[#29415E] hover:bg-slate-100 dark:hover:bg-[#1B314C]'
                  }`}
                >
                  {pickText(it.label, lang)}
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between text-xs bg-[#F6F9FC] dark:bg-[#14263D] rounded-lg px-3 py-2 font-mono tabular-nums">
              <span className="text-slate-600 dark:text-[#CBD5E1]">Z₁={activeIface.z1} · Z₂={activeIface.z2} MRayl</span>
              <span className="font-bold text-[#0A5C8A] dark:text-[#38BDF8]">R = {reflectionPct.toFixed(reflectionPct < 2 ? 2 : 1)}%</span>
            </div>
            <p className="text-[11px] text-slate-600 dark:text-[#94A3B8] leading-relaxed">{pickText(activeIface.note, lang)}</p>
          </div>
        </div>
      </div>

      {/* Interactive learning activity */}
      <div className="bg-[#F0FDFA] dark:bg-[#0C2629] rounded-xl border border-[#99F6E4] dark:border-[#0D9488]/40 p-4 space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
          <HelpCircle className="w-4 h-4" />
          <span>{pickText({ fr: 'Activité interactive rapide', ar: 'نشاط تفاعلي سريع', en: 'Quick interactive activity' }, lang)}</span>
        </div>
        <p className="text-sm text-[#0B2545] dark:text-[#F1F5F9] font-medium">
          {pickText(
            {
              fr: 'Vous devez observer une artère carotide superficielle (2 à 4 cm de profondeur) avec la meilleure résolution axiale possible. Quelle sonde choisir ?',
              ar: 'تحتاج لفحص شريان سطحي بعمق 2–4 سم بأعلى دقة ممكنة. أي مسبار تختار؟',
              en: 'You need to examine a superficial carotid artery (2–4 cm depth) with the sharpest axial resolution. Which probe should you choose?',
            },
            lang
          )}
        </p>
        <div className="flex flex-wrap gap-2">
          {[
            { fr: 'Convexe basse fréquence (3 MHz)', ar: 'مسبار محدب منخفض التردد (3 MHz)', en: 'Low-frequency convex (3 MHz)' },
            { fr: 'Linéaire haute fréquence (10–12 MHz)', ar: 'مسبار خطي عالي التردد (10–12 MHz)', en: 'High-frequency linear (10–12 MHz)' },
            { fr: 'Aucune sonde, sans gel', ar: 'بدون جل صوتي', en: 'Any probe without gel' },
          ].map((opt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActivityChoice(idx)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition ${
                activityChoice === idx
                  ? idx === 1
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-rose-600 text-white border-rose-600'
                  : 'bg-white dark:bg-[#0F1E31] text-slate-700 dark:text-[#CBD5E1] border-slate-200 dark:border-[#29415E] hover:bg-slate-50 dark:hover:bg-[#14263D]'
              }`}
            >
              {pickText(opt, lang)}
            </button>
          ))}
        </div>
        {activityChoice !== null && (
          <div className="flex items-start gap-2 text-xs text-slate-700 dark:text-[#CBD5E1] pt-1">
            {activityCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />}
            <span>
              {activityCorrect
                ? pickText(
                    {
                      fr: 'Exact ! Une sonde linéaire haute fréquence offre une longueur d’onde courte et une excellente résolution pour les structures superficielles.',
                      ar: 'صحيح! المسبار الخطي عالي التردد يعطي طولاً موجياً أقصر ودقة عالية جداً للأوعية السطحية.',
                      en: 'Correct! A high-frequency linear probe yields a shorter wavelength and superior axial resolution for shallow vessels.',
                    },
                    lang
                  )
                : pickText(
                    {
                      fr: 'Pas tout à fait : les basses fréquences pénètrent plus profond mais perdent en résolution fine ; et sans gel l’air bloque >99,9 % des ultrasons.',
                      ar: 'حاول مجدداً: التردد المنخفض مخصص للأعضاء العميقة بدقة أقل، وبدون الجل يعكس الهواء الموجات بالكامل.',
                      en: 'Not quite: low frequencies penetrate deeply with coarser resolution, and omitting gel blocks >99.9% of ultrasound energy.',
                    },
                    lang
                  )}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
