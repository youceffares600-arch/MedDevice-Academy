import React, { useState } from 'react';
import {
  Activity,
  CheckCircle2,
  Droplets,
  Monitor,
  Radio,
  ShieldAlert,
  Zap,
} from 'lucide-react';
import type { Language, SimulatorId } from '../types/academy.ts';
import { UI_TEXT, pickText } from '../data/i18n.ts';
import { useAuth } from '../context/AuthContext.tsx';
import { EcgSimulator } from './simulators/EcgSimulator.tsx';
import { UltrasoundSimulator } from './simulators/UltrasoundSimulator.tsx';
import { MonitorSimulator } from './simulators/MonitorSimulator.tsx';
import { DefibrillatorSimulator } from './simulators/DefibrillatorSimulator.tsx';
import { InfusionSimulator } from './simulators/InfusionSimulator.tsx';

interface SimulatorViewProps {
  lang: Language;
  onRequireAuth: () => void;
}

const SIM_TABS: { id: SimulatorId; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'ecg', icon: Activity },
  { id: 'ultrasound', icon: Radio },
  { id: 'monitor', icon: Monitor },
  { id: 'defibrillator', icon: Zap },
  { id: 'infusion', icon: Droplets },
];

export const SimulatorView: React.FC<SimulatorViewProps> = ({ lang, onRequireAuth }) => {
  const { isAuthenticated, progress, toggleSimulatorCompleted } = useAuth();
  const [activeSim, setActiveSim] = useState<SimulatorId>('ecg');
  const [saving, setSaving] = useState(false);

  const isCompleted = progress.simulatorCompleted.includes(activeSim);

  const handleToggleCompleted = async () => {
    if (!isAuthenticated) {
      onRequireAuth();
      return;
    }
    setSaving(true);
    try {
      await toggleSimulatorCompleted(activeSim);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
            {pickText(
              {
                fr: `Laboratoire interactif · ${progress.simulatorCompleted.length}/5 ateliers validés`,
                ar: `المختبر التفاعلي · ${progress.simulatorCompleted.length}/5 تطبيقات مكتملة`,
                en: `Interactive lab · ${progress.simulatorCompleted.length}/5 labs completed`,
              },
              lang
            )}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0B2545]">
            {pickText(UI_TEXT.simulator.title, lang)}
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">
            {pickText(UI_TEXT.simulator.subtitle, lang)}
          </p>
        </div>

        <button
          type="button"
          onClick={handleToggleCompleted}
          disabled={saving}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer shrink-0 ${
            isCompleted
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
              : 'bg-[#0D9488] text-white hover:bg-[#0F766E]'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{pickText(isCompleted ? UI_TEXT.simulator.done : UI_TEXT.simulator.markDone, lang)}</span>
        </button>
      </div>

      {/* Mandatory Educational Disclaimer */}
      <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 flex items-start gap-3 text-xs text-amber-950">
        <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
        <p className="leading-relaxed font-medium">{pickText(UI_TEXT.simulator.disclaimer, lang)}</p>
      </div>

      {/* 5 Simulator Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {SIM_TABS.map(({ id, icon: Icon }) => {
          const active = activeSim === id;
          const done = progress.simulatorCompleted.includes(id);
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveSim(id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                active
                  ? 'bg-[#0B2545] text-white border-[#0B2545] shadow-sm'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-[#0A5C8A]/40 hover:bg-[#F6F9FC]'
              }`}
            >
              <Icon className={`w-4 h-4 ${active ? 'text-[#2DD4BF]' : 'text-[#0A5C8A]'}`} />
              <span>{pickText(UI_TEXT.simulator.tabs[id], lang)}</span>
              {done && <CheckCircle2 className={`w-3.5 h-3.5 ${active ? 'text-emerald-300' : 'text-emerald-600'}`} />}
            </button>
          );
        })}
      </div>

      {/* Active Simulator Panel */}
      <div>
        {activeSim === 'ecg' && <EcgSimulator lang={lang} />}
        {activeSim === 'ultrasound' && <UltrasoundSimulator lang={lang} />}
        {activeSim === 'monitor' && <MonitorSimulator lang={lang} />}
        {activeSim === 'defibrillator' && <DefibrillatorSimulator lang={lang} />}
        {activeSim === 'infusion' && <InfusionSimulator lang={lang} />}
      </div>
    </div>
  );
};
