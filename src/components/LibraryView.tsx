import { useMemo, useState } from 'react';
import {
  BookOpen,
  Bookmark,
  ExternalLink,
  Printer,
  Search,
  X,
} from 'lucide-react';
import { BUNDLED_LIBRARY_DOCS, LIBRARY_CATEGORY_LABELS } from '../data/library.ts';
import { UI_TEXT, pickText } from '../data/i18n.ts';
import type { Language, LibraryCategory, LibraryDocument } from '../types/academy.ts';
import { useAuth } from '../context/AuthContext.tsx';

interface LibraryViewProps {
  lang: Language;
  customDocuments: LibraryDocument[];
}

function isSafeUrl(url?: string): boolean {
  if (!url) return false;
  try {
    const u = new URL(url);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

export function LibraryView({ lang, customDocuments }: LibraryViewProps) {
  const { progress, toggleLibraryFavorite } = useAuth();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | LibraryCategory>('all');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [activeDoc, setActiveDoc] = useState<LibraryDocument | null>(null);

  const allDocs = useMemo(
    () => [...customDocuments, ...BUNDLED_LIBRARY_DOCS],
    [customDocuments],
  );
  const favSet = useMemo(
    () => new Set(progress.libraryFavorites ?? []),
    [progress.libraryFavorites],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allDocs.filter((doc) => {
      if (category !== 'all' && doc.category !== category) return false;
      if (favoritesOnly && !favSet.has(doc.id)) return false;
      if (!q) return true;
      const hay = `${doc.code} ${doc.title.fr} ${doc.title.ar} ${doc.title.en} ${doc.description.fr} ${doc.description.en} ${doc.tags.join(' ')}`.toLowerCase();
      return hay.includes(q);
    });
  }, [allDocs, category, favoritesOnly, favSet, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
          <BookOpen className="h-3.5 w-3.5" />
          {pickText(UI_TEXT.nav.library, lang)}
        </span>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#0B2545] dark:text-[#F8FAFC] sm:text-3xl">
          {pickText(UI_TEXT.library.title, lang)}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#475569] dark:text-[#94A3B8]">
          {pickText(UI_TEXT.library.subtitle, lang)}
        </p>
      </div>

      {/* Controls */}
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px] max-w-md">
          <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={pickText(UI_TEXT.library.searchPlaceholder, lang)}
            className="w-full rounded-xl border border-[#CBD5E1] bg-white py-2.5 ps-9 pe-3 text-sm text-[#0B2545] outline-none focus:border-[#0D9488] dark:border-[#243B55] dark:bg-[#0F1E31] dark:text-[#F1F5F9]"
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as 'all' | LibraryCategory)}
          className="rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0B2545] dark:border-[#243B55] dark:bg-[#0F1E31] dark:text-[#F1F5F9]"
        >
          <option value="all">{pickText(UI_TEXT.categories.all, lang)}</option>
          {(Object.keys(LIBRARY_CATEGORY_LABELS) as LibraryCategory[]).map((cat) => (
            <option key={cat} value={cat}>
              {pickText(LIBRARY_CATEGORY_LABELS[cat], lang)}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => setFavoritesOnly((p) => !p)}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition ${
            favoritesOnly
              ? 'border-[#0D9488] bg-[#0D9488] text-white'
              : 'border-[#CBD5E1] bg-white text-[#334155] dark:border-[#243B55] dark:bg-[#0F1E31] dark:text-[#CBD5E1]'
          }`}
        >
          <Bookmark className="h-3.5 w-3.5" />
          {pickText(UI_TEXT.library.favoritesOnly, lang)} ({favSet.size})
        </button>
      </div>

      {/* Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((doc) => {
          const isFav = favSet.has(doc.id);
          return (
            <div
              key={doc.id}
              className="flex flex-col justify-between rounded-2xl border border-[#DDE7F0] bg-white p-5 transition hover:border-[#0D9488]/60 hover:shadow-sm dark:border-[#1E334D] dark:bg-[#0F1E31]"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
                    {doc.code} · {pickText(LIBRARY_CATEGORY_LABELS[doc.category], lang)}
                  </span>
                  <button
                    type="button"
                    onClick={() => void toggleLibraryFavorite(doc.id)}
                    aria-label="Favorite document"
                    className={`rounded-md p-1 transition ${
                      isFav
                        ? 'text-amber-500'
                        : 'text-[#94A3B8] hover:text-[#0B2545] dark:hover:text-[#F1F5F9]'
                    }`}
                  >
                    <Bookmark className={`h-4 w-4 ${isFav ? 'fill-current' : ''}`} />
                  </button>
                </div>
                <h2 className="mt-2 text-base font-bold text-[#0B2545] dark:text-[#F8FAFC]">
                  {pickText(doc.title, lang)}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                  {pickText(doc.description, lang)}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-3 dark:border-[#1E334D]">
                <span className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                  {doc.level ?? 'All'} · {doc.updatedAt}
                </span>
                <div className="flex items-center gap-2">
                  {isSafeUrl(doc.externalUrl) && (
                    <a
                      href={doc.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-[#CBD5E1] px-2.5 py-1.5 text-xs font-semibold text-[#0A5C8A] dark:border-[#243B55] dark:text-[#38BDF8]"
                    >
                      <ExternalLink className="h-3 w-3" />
                      Link
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveDoc(doc)}
                    className="rounded-lg bg-[#0B2545] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#0D9488]"
                  >
                    {pickText(UI_TEXT.library.readSheet, lang)}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Printable Reader Modal */}
      {activeDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4">
          <div className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#DDE7F0] bg-white p-6 shadow-xl dark:border-[#1E334D] dark:bg-[#0F1E31]">
            <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4 dark:border-[#1E334D]">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0D9488]">
                  {activeDoc.code} · {pickText(LIBRARY_CATEGORY_LABELS[activeDoc.category], lang)}
                </p>
                <h2 className="mt-1 text-xl font-bold text-[#0B2545] dark:text-[#F8FAFC]">
                  {pickText(activeDoc.title, lang)}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#F1F5F9] dark:hover:bg-[#1E334D]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm text-[#334155] dark:text-[#CBD5E1]">
              {pickText(activeDoc.description, lang)}
            </p>

            <div className="mt-5 space-y-4">
              {(activeDoc.sections ?? []).map((sec, sIdx) => (
                <div
                  key={sIdx}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#1E334D] dark:bg-[#0B1628]"
                >
                  <h3 className="text-sm font-bold text-[#0B2545] dark:text-[#F8FAFC]">
                    {pickText(sec.heading, lang)}
                  </h3>
                  <ul className="mt-2 space-y-2 text-xs leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                    {sec.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D9488]" />
                        <span>{pickText(b, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="no-print mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[#E2E8F0] pt-4 dark:border-[#1E334D]">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F766E]"
              >
                <Printer className="h-3.5 w-3.5" />
                {pickText(UI_TEXT.library.printBtn, lang)}
              </button>
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                className="rounded-lg border border-[#CBD5E1] px-4 py-2 text-xs font-semibold text-[#0B2545] dark:border-[#243B55] dark:text-[#E2E8F0]"
              >
                {pickText(UI_TEXT.dashboard.closeReview, lang)}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
