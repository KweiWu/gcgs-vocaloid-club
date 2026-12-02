
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowDownAZ,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ExternalLink,
  Search,
  SlidersHorizontal,
} from "lucide-react";

import {
  musicEngineOptions,
  musicLanguageOptions,
  musicSongs,
} from "../lib/music";

import type {
  MusicEngine,
  MusicLanguage,
} from "../lib/music";

import type { Locale } from "../lib/i18n";
import { SongArtwork } from "./song-artwork";

type MusicPageProps = {
  locale: Locale;
};

const copy = {
  "zh-CN": {
    eyebrow: "GCGS VOCALOID CLUB · MUSIC ARCHIVE",
    title: "音乐档案馆",
    subtitle: "探索不同声音、创作者与音乐合成技术所创造的作品。",
    back: "返回首页",
    search: "搜索歌曲、创作者、歌声或标签……",
    allEngines: "全部引擎",
    allLanguages: "全部语言",
    sortLatest: "最新发布",
    sortEarliest: "最早发布",
    sortTitle: "标题 A–Z",
    results: "首作品",
    noResults: "没有找到符合条件的作品",
    noResultsHint: "试试更换关键词或筛选条件。",
    creators: "创作者",
    vocals: "演唱声库",
    engine: "合成引擎",
    language: "歌曲语言",
    official: "官方投稿",
    reference: "资料来源",
    explore: "查看作品详情",
    sourceNote: "作品资料根据公开资料整理；投稿平台链接以原作者发布页面为准。",
    clear: "清除筛选",
  },
  en: {
    eyebrow: "GCGS VOCALOID CLUB · MUSIC ARCHIVE",
    title: "Music Archive",
    subtitle:
      "Explore music created through different voices, artists, and synthesis technologies.",
    back: "Back to Home",
    search: "Search songs, creators, voices, or tags...",
    allEngines: "All Engines",
    allLanguages: "All Languages",
    sortLatest: "Newest First",
    sortEarliest: "Oldest First",
    sortTitle: "Title A–Z",
    results: "songs",
    noResults: "No matching songs found",
    noResultsHint: "Try changing your search or filters.",
    creators: "Creators",
    vocals: "Vocal Voices",
    engine: "Synthesis Engine",
    language: "Language",
    official: "Official Upload",
    reference: "Reference",
    explore: "Explore Song",
    sourceNote:
      "Song information is compiled from public references. Upload links lead to the original creators' publications.",
    clear: "Clear Filters",
  },
  ja: {
    eyebrow: "GCGS VOCALOID CLUB · MUSIC ARCHIVE",
    title: "楽曲アーカイブ",
    subtitle:
      "さまざまな歌声、クリエイター、音声合成技術から生まれた作品を探しましょう。",
    back: "ホームに戻る",
    search: "楽曲・クリエイター・歌声・タグを検索...",
    allEngines: "すべてのエンジン",
    allLanguages: "すべての言語",
    sortLatest: "新しい順",
    sortEarliest: "古い順",
    sortTitle: "タイトル順 A–Z",
    results: "曲",
    noResults: "該当する楽曲が見つかりません",
    noResultsHint: "検索キーワードや絞り込み条件を変更してください。",
    creators: "クリエイター",
    vocals: "歌唱音源",
    engine: "合成エンジン",
    language: "言語",
    official: "公式投稿",
    reference: "参考資料",
    explore: "楽曲の詳細を見る",
    sourceNote:
      "楽曲情報は公開資料をもとに整理しています。投稿リンクは原作者による公開ページです。",
    clear: "フィルターを解除",
  },
} satisfies Record<Locale, Record<string, string>>;

const languageNames: Record<Locale, Record<MusicLanguage, string>> = {
  "zh-CN": {
    ja: "日语",
    zh: "中文",
    en: "英语",
    other: "其他",
  },
  en: {
    ja: "Japanese",
    zh: "Chinese",
    en: "English",
    other: "Other",
  },
  ja: {
    ja: "日本語",
    zh: "中国語",
    en: "英語",
    other: "その他",
  },
};

export function MusicPage({ locale }: MusicPageProps) {
  const t = copy[locale];

  const [search, setSearch] = useState("");
  const [engine, setEngine] = useState<MusicEngine | "all">("all");
  const [language, setLanguage] = useState<MusicLanguage | "all">("all");
  const [sort, setSort] = useState<"latest" | "earliest" | "title">("latest");

  const filteredSongs = useMemo(() => {
    const keyword = search.trim().toLocaleLowerCase();

    const result = musicSongs.filter((song) => {
      const matchesSearch =
        !keyword ||
        [
          song.title,
          ...song.aliases,
          ...song.creators,
          ...song.vocals,
          ...song.tags,
          ...song.engines,
        ]
          .join(" ")
          .toLocaleLowerCase()
          .includes(keyword);

      const matchesEngine =
        engine === "all" || song.engines.includes(engine);

      const matchesLanguage =
        language === "all" || song.language === language;

      return matchesSearch && matchesEngine && matchesLanguage;
    });

    return [...result].sort((a, b) => {
      if (sort === "latest") {
        return b.releaseDate.localeCompare(a.releaseDate);
      }

      if (sort === "earliest") {
        return a.releaseDate.localeCompare(b.releaseDate);
      }

      return a.title.localeCompare(b.title);
    });
  }, [search, engine, language, sort]);

  const clearFilters = () => {
    setSearch("");
    setEngine("all");
    setLanguage("all");
    setSort("latest");
  };

  const hasActiveFilters =
    search.trim() !== "" ||
    engine !== "all" ||
    language !== "all" ||
    sort !== "latest";

  return (
    <main className="min-h-screen bg-[var(--md-sys-color-background)] text-[var(--md-sys-color-on-background)]">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-8 sm:px-8 lg:px-10">
        <Link
          href={`/${locale}`}
          className="mb-12 inline-flex items-center gap-2 rounded-full border border-[var(--md-sys-color-outline-variant)] px-4 py-2 text-sm text-[var(--md-sys-color-on-surface-variant)] transition hover:bg-[var(--md-sys-color-surface-container)]"
        >
          <ArrowLeft size={16} />
          {t.back}
        </Link>

        {/* Page heading */}
        <section className="mb-14 border-b border-[var(--md-sys-color-outline-variant)] pb-10 sm:pb-12">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[var(--md-sys-color-primary)]">
            {t.eyebrow}
          </div>

          <div className="mt-6 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
                {t.title}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--md-sys-color-on-surface-variant)] sm:text-lg">
                {t.subtitle}
              </p>
            </div>

            <div className="flex shrink-0 items-end gap-3 md:pb-1">
              <span className="text-5xl font-bold leading-none tracking-tight tabular-nums text-[var(--md-sys-color-primary)]">
                {musicSongs.length}
              </span>
              <span className="pb-1 text-sm text-[var(--md-sys-color-on-surface-variant)]">
                {t.results}
              </span>
            </div>
          </div>
        </section>

        {/* Search and filters */}
        <section className="mb-14">
          <div className="mb-6 flex items-center gap-2">
            <SlidersHorizontal
              size={17}
              className="text-[var(--md-sys-color-primary)]"
            />
            <h2 className="text-sm font-semibold">
              {locale === "zh-CN"
                ? "搜索与筛选"
                : locale === "ja"
                  ? "検索と絞り込み"
                  : "Search & Filters"}
            </h2>
          </div>

          <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="relative sm:col-span-2">
              <Search
                size={18}
                className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-[var(--md-sys-color-on-surface-variant)]"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={t.search}
                aria-label={t.search}
                className="h-12 w-full border-b border-[var(--md-sys-color-outline-variant)] bg-transparent pl-8 pr-3 text-sm outline-none transition placeholder:text-[var(--md-sys-color-on-surface-variant)] focus:border-b-2 focus:border-[var(--md-sys-color-primary)]"
              />
            </div>

            <div className="relative">
              <label
                htmlFor="music-engine-filter"
                className="mb-1 block text-xs text-[var(--md-sys-color-on-surface-variant)]"
              >
                {t.engine}
              </label>
              <select
                id="music-engine-filter"
                value={engine}
                onChange={(event) =>
                  setEngine(event.target.value as MusicEngine | "all")
                }
                className="h-10 w-full border-b border-[var(--md-sys-color-outline-variant)] bg-transparent text-sm outline-none transition focus:border-b-2 focus:border-[var(--md-sys-color-primary)]"
              >
                <option value="all">{t.allEngines}</option>
                {musicEngineOptions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative">
              <label
                htmlFor="music-language-filter"
                className="mb-1 block text-xs text-[var(--md-sys-color-on-surface-variant)]"
              >
                {t.language}
              </label>
              <select
                id="music-language-filter"
                value={language}
                onChange={(event) =>
                  setLanguage(event.target.value as MusicLanguage | "all")
                }
                className="h-10 w-full border-b border-[var(--md-sys-color-outline-variant)] bg-transparent text-sm outline-none transition focus:border-b-2 focus:border-[var(--md-sys-color-primary)]"
              >
                <option value="all">{t.allLanguages}</option>
                {musicLanguageOptions.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.labels[locale]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--md-sys-color-outline-variant)] pt-4">
            <div className="flex items-center gap-3 text-xs text-[var(--md-sys-color-on-surface-variant)]">
              <ArrowDownAZ size={15} />
              <label htmlFor="music-sort">
                {locale === "zh-CN"
                  ? "排序方式"
                  : locale === "ja"
                    ? "並び替え"
                    : "Sort by"}
              </label>
              <select
                id="music-sort"
                value={sort}
                onChange={(event) =>
                  setSort(event.target.value as typeof sort)
                }
                className="bg-transparent py-1 text-xs font-medium text-[var(--md-sys-color-on-surface)] outline-none"
              >
                <option value="latest">{t.sortLatest}</option>
                <option value="earliest">{t.sortEarliest}</option>
                <option value="title">{t.sortTitle}</option>
              </select>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs font-medium text-[var(--md-sys-color-primary)] transition hover:opacity-70"
              >
                {t.clear}
              </button>
            )}
          </div>
        </section>

        {/* Song collection */}
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[var(--md-sys-color-primary)]">
              MUSIC COLLECTION
            </p>
            <h2 className="mt-2 text-2xl font-bold">
              {locale === "zh-CN"
                ? "全部作品"
                : locale === "ja"
                  ? "すべての楽曲"
                  : "All Songs"}
            </h2>
          </div>

          <span className="text-sm tabular-nums text-[var(--md-sys-color-on-surface-variant)]">
            {filteredSongs.length} / {musicSongs.length}
          </span>
        </div>

        {filteredSongs.length > 0 ? (
          <div className="grid gap-x-5 gap-y-7 md:grid-cols-2 xl:grid-cols-3">
            {filteredSongs.map((song) => (
              <article
                key={song.id}
                className="group flex min-h-[30rem] flex-col overflow-hidden rounded-xl border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface)] transition-colors duration-200 hover:border-[var(--md-sys-color-primary)]"
              >
                {/* Artwork */}
                <Link
                  href={`/${locale}/music/${song.id}`}
                  className="block overflow-hidden"
                  aria-label={`${t.explore}: ${song.title}`}
                >
                  <SongArtwork
                    src={song.cover}
                    alt={`${song.title} cover`}
                    className="aspect-[16/9] w-full transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </Link>

                {/* Song information */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold tracking-[0.14em] text-[var(--md-sys-color-primary)]">
                      MUSIC ARCHIVE
                    </span>

                    <span className="text-right text-xs text-[var(--md-sys-color-on-surface-variant)]">
                      {song.engines.join(" / ")}
                    </span>
                  </div>

                  <Link
                    href={`/${locale}/music/${song.id}`}
                    className="group/title"
                  >
                    <h3 className="text-2xl font-bold leading-tight tracking-tight transition-colors group-hover/title:text-[var(--md-sys-color-primary)]">
                      {song.title}
                    </h3>
                  </Link>

                  <div className="mb-4 mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                    <span className="font-semibold text-[var(--md-sys-color-primary)]">
                      {languageNames[locale][song.language]}
                    </span>

                    {song.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="text-[var(--md-sys-color-on-surface-variant)]"
                      >
                        <span className="mr-2 text-[var(--md-sys-color-outline)]">
                          ·
                        </span>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="line-clamp-3 text-sm leading-6 text-[var(--md-sys-color-on-surface-variant)]">
                    {song.description[locale]}
                  </p>

                  <div className="mt-5 space-y-3 text-xs leading-5 text-[var(--md-sys-color-on-surface-variant)]">
                    <p>
                      <span className="font-semibold text-[var(--md-sys-color-on-surface)]">
                        {t.creators}
                      </span>
                      <span className="mx-2 text-[var(--md-sys-color-outline)]">
                        /
                      </span>
                      {song.creators.join(", ")}
                    </p>

                    <p>
                      <span className="font-semibold text-[var(--md-sys-color-on-surface)]">
                        {t.vocals}
                      </span>
                      <span className="mx-2 text-[var(--md-sys-color-outline)]">
                        /
                      </span>
                      {song.vocals.join(", ")}
                    </p>

                    <p className="flex items-center gap-2">
                      <CalendarDays
                        size={14}
                        className="shrink-0 text-[var(--md-sys-color-primary)]"
                      />
                      {song.releaseDate}
                    </p>
                  </div>

                  {/* Links and detail action */}
                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-[var(--md-sys-color-outline-variant)] pt-4">
                    <div className="flex flex-wrap gap-x-4 gap-y-2">
                      <a
                        href={song.official.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--md-sys-color-primary)] hover:underline"
                      >
                        {t.official}
                        <ExternalLink size={12} />
                      </a>

                      {song.moegirl && (
                        <a
                          href={song.moegirl.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-[var(--md-sys-color-on-surface-variant)] hover:underline"
                        >
                          {t.reference}
                          <ExternalLink size={12} />
                        </a>
                      )}
                    </div>

                    <Link
                      href={`/${locale}/music/${song.id}`}
                      aria-label={`${t.explore}: ${song.title}`}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] transition-transform group-hover:translate-x-1"
                    >
                      <ArrowRight size={17} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="border-y border-dashed border-[var(--md-sys-color-outline-variant)] px-6 py-20 text-center">
            <h3 className="text-xl font-bold">{t.noResults}</h3>
            <p className="mt-2 text-sm text-[var(--md-sys-color-on-surface-variant)]">
              {t.noResultsHint}
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 rounded-full bg-[var(--md-sys-color-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--md-sys-color-on-primary)] transition hover:opacity-85"
            >
              {t.clear}
            </button>
          </div>
        )}

        <p className="mt-12 border-t border-[var(--md-sys-color-outline-variant)] pt-6 text-center text-xs leading-6 text-[var(--md-sys-color-on-surface-variant)]">
          {t.sourceNote}
        </p>
      </div>
    </main>
  );
}
