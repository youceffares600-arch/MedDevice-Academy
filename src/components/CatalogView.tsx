import { useMemo, useState } from 'react';
import { Bookmark, Check, Clock, Search, ArrowRight, ArrowLeft, FlaskConical, Trophy } from 'lucide-react';
import type {
  DeviceCategory,
  DeviceLesson,
  DeviceType,
  Language,
} from '../types/academy.ts';
import { ALL_DEVICES, RECOMMENDED_DEVICE_IDS } from '../data/devices/index.ts';
import { UI_TEXT, pickText } from '../data/i18n.ts';
import { useAuth } from '../context/AuthContext.tsx';
import { DeviceDiagram } from './DeviceDiagram.tsx';

interface CatalogViewProps {
  lang: Language;
  onOpenLesson: (deviceId: string) => void;
  onOpenQuiz: (deviceId: string) => void;
  onGoToSimulator: () => void;
  onGoToChallenges: () => void;
}

const HERO_IMAGE = '/src/assets/images/hero_biomedical_lab_1797856613305.jpg';

const CATEGORIES: ('all' | DeviceCategory)[] = [
  'all',
  'cardiology',
  'imaging',
  'life-support',
  'diagnostics',
  'laboratory-surgery',
];

export function CatalogView({
  lang,
  onOpenLesson,
  onOpenQuiz,
  onGoToSimulator,
  onGoToChallenges,
}: CatalogViewProps) {
  const { progress, toggleFavorite } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState<'all' | DeviceCategory>('all');
  const [deviceType, setDeviceType] = useState<'all' | DeviceType>('all');
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const filteredDevices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_DEVICES.filter((d) => {
      if (category !== 'all' && d.category !== category) return false;
      if (deviceType !== 'all' && d.deviceType !== deviceType) return false;
      if (favoritesOnly && !progress.favorites.includes(d.id)) return false;
      if (!q) return true;
      return (
        d.title.fr.toLowerCase().includes(q) ||
        d.title.ar.toLowerCase().includes(q) ||
        d.title.en.toLowerCase().includes(q) ||
        d.code.toLowerCase().includes(q) ||
        d.shortTagline.fr.toLowerCase().includes(q) ||
        d.shortTagline.ar.toLowerCase().includes(q) ||
        d.shortTagline.en.toLowerCase().includes(q) ||
        d.standardRef.toLowerCase().includes(q)
      );
    });
  }, [category, deviceType, favoritesOnly, progress.favorites, searchQuery]);

  const recentDevices = useMemo(
    () =>
      progress.recentlyViewed
        .map((id) => ALL_DEVICES.find((d) => d.id === id))
        .filter((d): d is DeviceLesson => Boolean(d)),
    [progress.recentlyViewed],
  );

  const recommendedDevices = useMemo(
    () =>
      RECOMMENDED_DEVICE_IDS.map((id) => ALL_DEVICES.find((d) => d.id === id))
        .filter((d): d is DeviceLesson => d !== undefined)
        .filter((d) => !progress.completedLessons.includes(d.id))
        .slice(0, 3),
    [progress.completedLessons],
  );

  const hasFilters =
    searchQuery.trim() !== '' ||
    category !== 'all' ||
    deviceType !== 'all' ||
    favoritesOnly;

  return (
    <div className="space-y-12 pb-16">
      {/* Hero section — 2-column stretch split */}
      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6 py-4">
            <p className="text-xs font-semibold text-[#0D9488]">
              {pickText(UI_TEXT.hero.kicker, lang)}
            </p>
            <h1 className="headline-balance text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.15] tracking-tight text-[#0B2545]">
              {pickText(UI_TEXT.hero.title, lang)}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[#475569]">
              {pickText(UI_TEXT.hero.subtitle, lang)}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#catalog-grid"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0A5C8A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#084A6F] transition-colors whitespace-nowrap"
              >
                {pickText(UI_TEXT.hero.primaryCta, lang)}
                <ArrowIcon className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={onGoToSimulator}
                className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-5 py-3 text-sm font-semibold text-[#0B2545] hover:border-[#0D9488] transition-colors whitespace-nowrap cursor-pointer"
              >
                <FlaskConical className="h-4 w-4 text-[#0D9488]" />
                <span>{pickText(UI_TEXT.hero.secondaryCta, lang)}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-2xl border border-[#DDE7F0] bg-[#EBF5FB]">
              <img
                src={HERO_IMAGE}
                alt={pickText(UI_TEXT.hero.title, lang)}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column key figures strip below hero split */}
        <div className="mt-8 grid grid-cols-2 gap-6 border-y border-[#DDE7F0] py-6 sm:grid-cols-4">
          <div>
            <p className="text-2xl font-bold text-[#0B2545] tabular-nums">14</p>
            <p className="mt-1 text-xs text-[#64748B]">
              {pickText(UI_TEXT.hero.stats.modules, lang)}
            </p>
          </div>
          <div>
            <p className="text-2xl font-bold text-[#0A5C8A] tabular-nums">168</p>
            <p className="mt-1 text-xs text-[#64748B]">
              {pickText(UI_TEXT.hero.stats.questions, lang)}
            </p>
          </div>
          <div>
            <p className="text-2xl font-bold text-[#0D9488] tabular-nums">5</p>
            <p className="mt-1 text-xs text-[#64748B]">
              {pickText(UI_TEXT.hero.stats.simulators, lang)}
            </p>
          </div>
          <div>
            <p className="text-2xl font-bold text-[#0B2545]">FR · AR · EN</p>
            <p className="mt-1 text-xs text-[#64748B]">
              {pickText(UI_TEXT.hero.stats.languages, lang)}
            </p>
          </div>
        </div>

        {/* Interactive Lab & Challenges Entry Cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          <button
            type="button"
            onClick={onGoToSimulator}
            className="group text-start rounded-2xl border border-[#DDE7F0] bg-[#0B2545] p-6 text-white hover:bg-[#10325A] transition-colors cursor-pointer flex items-start justify-between gap-4"
          >
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#5EEAD4]">
                <FlaskConical className="h-4 w-4" />
                <span>{pickText(UI_TEXT.nav.simulator, lang)}</span>
              </div>
              <h2 className="text-lg font-bold leading-snug">
                {pickText(UI_TEXT.catalog.labBannerTitle, lang)}
              </h2>
              <p className="text-xs leading-relaxed text-slate-300">
                {pickText(UI_TEXT.catalog.labBannerText, lang)}
              </p>
              <span className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-[#2DD4BF]">
                {pickText(UI_TEXT.catalog.exploreNow, lang)}
                <ArrowIcon className="h-3.5 w-3.5" />
              </span>
            </div>
          </button>

          <button
            type="button"
            onClick={onGoToChallenges}
            className="group text-start rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] p-6 text-[#0B2545] hover:bg-[#E6FAF5] transition-colors cursor-pointer flex items-start justify-between gap-4"
          >
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D9488]">
                <Trophy className="h-4 w-4" />
                <span>{pickText(UI_TEXT.nav.challenges, lang)}</span>
              </div>
              <h2 className="text-lg font-bold leading-snug">
                {pickText(UI_TEXT.catalog.challengesBannerTitle, lang)}
              </h2>
              <p className="text-xs leading-relaxed text-[#334155]">
                {pickText(UI_TEXT.catalog.challengesBannerText, lang)}
              </p>
              <span className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-[#0A5C8A]">
                {pickText(UI_TEXT.catalog.exploreNow, lang)}
                <ArrowIcon className="h-3.5 w-3.5" />
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* Recently Viewed + Recommended Track */}
      {(recentDevices.length > 0 || recommendedDevices.length > 0) && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          {recentDevices.length > 0 && (
            <div>
              <h2 className="text-base font-bold text-[#0B2545] mb-3">
                {pickText(UI_TEXT.catalog.recentlyViewed, lang)}
              </h2>
              <div className="flex flex-wrap gap-3">
                {recentDevices.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => onOpenLesson(d.id)}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#DDE7F0] bg-white px-4 py-2 text-sm font-medium text-[#0B2545] hover:border-[#0A5C8A] transition-colors cursor-pointer"
                  >
                    <Clock className="h-3.5 w-3.5 text-[#0D9488]" />
                    <span>{pickText(d.title, lang)}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {recommendedDevices.length > 0 && (
            <div>
              <h2 className="text-base font-bold text-[#0B2545] mb-3">
                {pickText(UI_TEXT.catalog.recommended, lang)}
              </h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {recommendedDevices.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => onOpenLesson(d.id)}
                    className="text-start rounded-xl border border-[#DDE7F0] bg-white p-4 hover:border-[#0D9488] transition-colors cursor-pointer"
                  >
                    <p className="text-xs text-[#64748B] tabular-nums">
                      {d.code} · {d.durationMinutes} {pickText(UI_TEXT.catalog.minutes, lang)}
                    </p>
                    <p className="mt-1 font-semibold text-[#0B2545]">
                      {pickText(d.title, lang)}
                    </p>
                    <p className="mt-1 text-xs text-[#475569] line-clamp-2">
                      {pickText(d.shortTagline, lang)}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Search & Filters + 14-Device Grid */}
      <section id="catalog-grid" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-[#0B2545]">
              {pickText(UI_TEXT.catalog.allDevices, lang)}
            </h2>
            <p className="mt-1 text-sm text-[#64748B] tabular-nums">
              {filteredDevices.length} / {ALL_DEVICES.length}
            </p>
          </div>

          {/* Search input + Device Type + Favorites */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:w-80">
              <Search className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={pickText(UI_TEXT.catalog.searchPlaceholder, lang)}
                className="w-full rounded-lg border border-[#CBD5E1] bg-white py-2.5 ps-9 pe-3 text-sm text-[#0F1F33] focus:border-[#0A5C8A]"
              />
            </div>

            <select
              value={deviceType}
              onChange={(e) => setDeviceType(e.target.value as 'all' | DeviceType)}
              aria-label={pickText(UI_TEXT.deviceTypes.all, lang)}
              className="rounded-lg border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm font-medium text-[#0B2545] focus:border-[#0A5C8A]"
            >
              {(['all', 'diagnostic', 'monitoring', 'therapeutic', 'support'] as const).map(
                (t) => (
                  <option key={t} value={t}>
                    {pickText(UI_TEXT.deviceTypes[t], lang)}
                  </option>
                ),
              )}
            </select>

            <button
              type="button"
              onClick={() => setFavoritesOnly((v) => !v)}
              className={`inline-flex items-center justify-center gap-2 rounded-lg border px-3.5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                favoritesOnly
                  ? 'border-[#0D9488] bg-[#E6F7F6] text-[#0F766E]'
                  : 'border-[#CBD5E1] bg-white text-[#334155] hover:border-[#0A5C8A]'
              }`}
            >
              <Bookmark className="h-4 w-4" fill={favoritesOnly ? 'currentColor' : 'none'} />
              <span>{pickText(UI_TEXT.catalog.favoritesOnly, lang)}</span>
            </button>
          </div>
        </div>

        {/* Category filter tabs */}
        <div className="flex items-center gap-1 overflow-x-auto rounded-lg bg-[#EBF1F6] p-1">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-[#0A5C8A] shadow-xs'
                    : 'text-[#475569] hover:text-[#0B2545]'
                }`}
              >
                {pickText(UI_TEXT.categories[cat], lang)}
              </button>
            );
          })}
        </div>

        {/* Device Cards Grid */}
        {filteredDevices.length === 0 ? (
          <div className="rounded-xl border border-[#DDE7F0] bg-white p-12 text-center space-y-3">
            <p className="text-sm text-[#475569]">
              {pickText(UI_TEXT.catalog.noResults, lang)}
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setCategory('all');
                  setDeviceType('all');
                  setFavoritesOnly(false);
                }}
                className="rounded-lg border border-[#CBD5E1] px-4 py-2 text-xs font-semibold text-[#0A5C8A] hover:bg-[#F6F9FC] cursor-pointer"
              >
                {pickText(UI_TEXT.catalog.clearFilters, lang)}
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredDevices.map((device) => {
              const isFav = progress.favorites.includes(device.id);
              const isDone = progress.completedLessons.includes(device.id);
              const deviceAttempts = progress.attempts.filter(
                (a) => a.deviceId === device.id,
              );
              const bestScore =
                deviceAttempts.length > 0
                  ? Math.max(...deviceAttempts.map((a) => a.scoreOutOf20))
                  : null;

              return (
                <article
                  key={device.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#DDE7F0] bg-white transition-shadow hover:shadow-md"
                >
                  {/* Visual header */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EBF5FB]">
                    {device.imageUrl ? (
                      <img
                        src={device.imageUrl}
                        alt={pickText(device.title, lang)}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="h-full w-full p-2">
                        <DeviceDiagram device={device} lang={lang} compact />
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => toggleFavorite(device.id)}
                      aria-label={
                        isFav
                          ? pickText(UI_TEXT.catalog.favoriteRemove, lang)
                          : pickText(UI_TEXT.catalog.favoriteAdd, lang)
                      }
                      className={`absolute top-3 end-3 flex h-9 w-9 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                        isFav
                          ? 'border-[#0D9488] bg-[#0D9488] text-white'
                          : 'border-white/80 bg-white/90 text-[#334155] hover:text-[#0A5C8A]'
                      }`}
                    >
                      <Bookmark className="h-4 w-4" fill={isFav ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  {/* Body with clean unboxed metadata (zero pill sandwiches!) */}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#64748B] tabular-nums">
                      <span>{device.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{pickText(UI_TEXT.categories[device.category], lang)}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {device.durationMinutes} {pickText(UI_TEXT.catalog.minutes, lang)}
                      </span>
                    </div>

                    <h3 className="mt-2 text-lg font-bold leading-snug text-[#0B2545]">
                      {pickText(device.title, lang)}
                    </h3>

                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#475569]">
                      {pickText(device.shortTagline, lang)}
                    </p>

                    {(isDone || bestScore !== null) && (
                      <div className="mt-3 flex items-center gap-3 text-xs font-medium text-[#0F766E] tabular-nums">
                        {isDone && (
                          <span className="inline-flex items-center gap-1">
                            <Check className="h-3.5 w-3.5" />
                            {pickText(UI_TEXT.catalog.completed, lang)}
                          </span>
                        )}
                        {bestScore !== null && (
                          <span>
                            {pickText(UI_TEXT.dashboard.stats.best, lang)}: {bestScore}/20
                          </span>
                        )}
                      </div>
                    )}

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#EBF1F6] pt-4">
                      <button
                        type="button"
                        onClick={() => onOpenLesson(device.id)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A5C8A] hover:text-[#084A6F] cursor-pointer"
                      >
                        <span>{pickText(UI_TEXT.catalog.openLesson, lang)}</span>
                        <ArrowIcon className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenQuiz(device.id)}
                        className="rounded-md px-3 py-1.5 text-xs font-semibold text-[#0D9488] hover:bg-[#E6F7F6] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Quiz · 12 Q
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
