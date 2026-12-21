import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import type { Language } from '../types/academy.ts';
import { GLOSSARY_ENTRIES } from '../data/glossary.ts';
import { UI_TEXT, pickText } from '../data/i18n.ts';

interface GlossaryViewProps {
  lang: Language;
}

export function GlossaryView({ lang }: GlossaryViewProps) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_ENTRIES.filter((entry) => {
      if (!q) return true;
      return (
        entry.term.fr.toLowerCase().includes(q) ||
        entry.term.ar.toLowerCase().includes(q) ||
        (entry.acronym && entry.acronym.toLowerCase().includes(q)) ||
        entry.definition.fr.toLowerCase().includes(q) ||
        entry.definition.ar.toLowerCase().includes(q)
      );
    }).sort((a, b) => pickText(a.term, lang).localeCompare(pickText(b.term, lang)));
  }, [lang, query]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="space-y-2 max-w-3xl">
        <h1 className="text-3xl font-bold text-[#0B2545]">
          {pickText(UI_TEXT.glossary.title, lang)}
        </h1>
        <p className="text-base text-[#475569]">
          {pickText(UI_TEXT.glossary.subtitle, lang)}
        </p>
      </div>

      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={pickText(UI_TEXT.glossary.searchPlaceholder, lang)}
          className="w-full rounded-lg border border-[#CBD5E1] bg-white py-2.5 ps-9 pe-3 text-sm text-[#0F1F33] focus:border-[#0A5C8A]"
        />
      </div>

      <div className="divide-y divide-[#DDE7F0] rounded-2xl border border-[#DDE7F0] bg-white">
        {filtered.map((entry) => (
          <div key={entry.id} className="p-6 space-y-1.5">
            <div className="flex flex-wrap items-baseline gap-2">
              <h2 className="text-base font-bold text-[#0B2545]">
                {pickText(entry.term, lang)}
              </h2>
              {entry.acronym && (
                <span className="font-mono text-xs font-semibold text-[#0A5C8A]">
                  ({entry.acronym})
                </span>
              )}
            </div>
            <p className="text-sm leading-relaxed text-[#475569]">
              {pickText(entry.definition, lang)}
            </p>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="p-10 text-center text-sm text-[#64748B]">
            {pickText(UI_TEXT.catalog.noResults, lang)}
          </div>
        )}
      </div>
    </div>
  );
}
