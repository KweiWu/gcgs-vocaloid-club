
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  ExternalLink,
  Languages,
  Mic2,
  Music2,
  UserRound,
} from "lucide-react";

import type { Locale } from "../lib/i18n";
import type { MusicSong } from "../lib/music";
import { SongArtwork } from "./song-artwork";

type MusicDetailPageProps = {
  locale: Locale;
  song: MusicSong;
};

const copy = {
  "zh-CN": {
    back: "返回音乐档案馆",
    eyebrow: "GCGS VOCALOID CLUB · SONG DETAILS",
    creators: "创作者",
    vocals: "演唱声库",
    engines: "合成引擎",
    language: "歌曲语言",
    releaseDate: "投稿日期",
    aliases: "别名",
    tags: "作品标签",
    official: "原作者投稿",
    bilibili: "Bilibili 投稿",
    reference: "萌娘百科资料",
    about: "作品资料",
    sourceNote:
      "本页面仅整理作品相关公开信息。歌曲及其音视频内容的版权归原作者及相应权利人所有。",
    notAvailable: "暂无资料",
  },
  en: {
    back: "Back to Music Archive",
    eyebrow: "GCGS VOCALOID CLUB · SONG DETAILS",
    creators: "Creators",
    vocals: "Vocal Voices",
    engines: "Synthesis Engines",
    language: "Language",
    releaseDate: "Posted",
    aliases: "Aliases",
    tags: "Tags",
    official: "Original Upload",
    bilibili: "Bilibili Upload",
    reference: "Moegirl Reference",
    about: "Song Information",
    sourceNote:
      "This page organizes publicly available information. Copyright of the song and its audiovisual content belongs to the original creators and respective rights holders.",
    notAvailable: "Not available",
  },
  ja: {
    back: "楽曲アーカイブに戻る",
    eyebrow: "GCGS VOCALOID CLUB · SONG DETAILS",
    creators: "クリエイター",
    vocals: "歌唱音源",
    engines: "合成エンジン",
    language: "楽曲の言語",
    releaseDate: "投稿日",
    aliases: "別名",
    tags: "タグ",
    official: "原作者の投稿",
    bilibili: "Bilibili 投稿",
    reference: "萌娘百科の資料",
    about: "楽曲情報",
    sourceNote:
      "このページは公開情報を整理したものです。楽曲および映像・音声コンテンツの著作権は原作者および各権利者に帰属します。",
    notAvailable: "情報なし",
  },
} satisfies Record<Locale, Record<string, string>>;

const languageNames: Record<Locale, Record<string, string>> = {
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

export function MusicDetailPage({
  locale,
  song,
}: MusicDetailPageProps) {
  const t = copy[locale];

  const facts = [
    {
      label: t.creators,
      value: song.creators.join(" / "),
      icon: UserRound,
    },
    {
      label: t.vocals,
      value: song.vocals.join(" / "),
      icon: Mic2,
    },
    {
      label: t.engines,
      value: song.engines.join(" / "),
      icon: Music2,
    },
    {
      label: t.language,
      value: languageNames[locale][song.language],
      icon: Languages,
    },
    {
      label: t.releaseDate,
      value: song.releaseDate,
      icon: CalendarDays,
    },
  ];

  return (
    <main className="min-h-screen bg-[var(--md-sys-color-background)] text-[var(--md-sys-color-on-background)]">
      <div className="mx-auto max-w-6xl px-5 pb-24 pt-8 sm:px-8">
        <Link
          href={`/${locale}/music`}
          className="mb-10 inline-flex items-center gap-2 rounded-full border border-[var(--md-sys-color-outline-variant)] px-4 py-2 text-sm text-[var(--md-sys-color-on-surface-variant)] transition hover:bg-[var(--md-sys-color-surface-container)]"
        >
          <ArrowLeft size={16} />
          {t.back}
        </Link>

        {/* Song heading and artwork */}
        <section className="grid items-center gap-8 border-b border-[var(--md-sys-color-outline-variant)] pb-10 sm:gap-12 sm:pb-12 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="mx-auto w-full max-w-md md:mx-0 md:max-w-none">
            <SongArtwork
              src={song.cover}
              alt={`${song.title} cover`}
              className="aspect-square w-full"
            />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[var(--md-sys-color-primary)]">
              <Music2 size={15} />
              {t.eyebrow}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
              {song.engines.map((engine, index) => (
                <span
                  key={engine}
                  className="inline-flex items-center gap-3 font-medium text-[var(--md-sys-color-primary)]"
                >
                  {index > 0 && (
                    <span className="text-[var(--md-sys-color-outline)]">
                      /
                    </span>
                  )}
                  {engine}
                </span>
              ))}
            </div>

            <h1 className="mt-5 break-words text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {song.title}
            </h1>

            {song.aliases.length > 0 && (
              <p className="mt-4 text-sm leading-6 text-[var(--md-sys-color-on-surface-variant)]">
                <span className="mr-2 font-medium text-[var(--md-sys-color-on-surface)]">
                  {t.aliases}
                </span>
                {song.aliases.join(" / ")}
              </p>
            )}

            <p className="mt-7 text-base leading-8 text-[var(--md-sys-color-on-surface-variant)] sm:text-lg">
              {song.description[locale]}
            </p>

            {/* External links */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              {song.official.url !== song.bilibili?.url && (
                <a
                  href={song.official.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--md-sys-color-primary)] px-5 py-3 text-sm font-semibold text-[var(--md-sys-color-on-primary)] transition hover:opacity-85"
                >
                  {t.official}
                  <ExternalLink size={15} />
                </a>
              )}

              {song.bilibili && (
                <a
                  href={song.bilibili.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[var(--md-sys-color-on-surface-variant)] transition hover:text-[var(--md-sys-color-primary)]"
                >
                  {t.bilibili}
                  <ExternalLink size={14} />
                </a>
              )}

              {song.moegirl && (
                <a
                  href={song.moegirl.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[var(--md-sys-color-on-surface-variant)] transition hover:text-[var(--md-sys-color-primary)]"
                >
                  {t.reference}
                  <ExternalLink size={14} />
                </a>
              )}
            </div>
          </div>
        </section>

        {/* Song information */}
        <section className="mt-12">
          <div className="mb-6 flex items-center justify-between gap-4">
            <h2 className="text-2xl font-bold">{t.about}</h2>
            <span className="text-xs font-semibold tracking-[0.16em] text-[var(--md-sys-color-primary)]">
              INFORMATION
            </span>
          </div>

          <div className="grid border-y border-[var(--md-sys-color-outline-variant)] sm:grid-cols-2">
            {facts.map((fact, index) => {
              const Icon = fact.icon;

              return (
                <div
                  key={fact.label}
                  className={`flex min-h-24 items-start gap-4 py-5 ${
                    index % 2 === 0
                      ? "sm:pr-8"
                      : "border-t border-[var(--md-sys-color-outline-variant)] sm:border-l sm:border-t-0 sm:pl-8"
                  } ${
                    index >= 2
                      ? "border-t border-[var(--md-sys-color-outline-variant)]"
                      : ""
                  }`}
                >
                  <Icon
                    size={19}
                    className="mt-1 shrink-0 text-[var(--md-sys-color-primary)]"
                  />

                  <div className="min-w-0">
                    <p className="text-xs text-[var(--md-sys-color-on-surface-variant)]">
                      {fact.label}
                    </p>
                    <p className="mt-2 break-words text-sm font-semibold leading-6">
                      {fact.value || t.notAvailable}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Tags */}
        {song.tags.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-5 text-lg font-bold">{t.tags}</h2>

            <div className="flex flex-wrap gap-x-5 gap-y-3">
              {song.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-2 text-sm text-[var(--md-sys-color-on-surface-variant)]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--md-sys-color-primary)]" />
                  {tag}
                </span>
              ))}
            </div>
          </section>
        )}

        <p className="mt-14 border-t border-[var(--md-sys-color-outline-variant)] pt-6 text-center text-xs leading-6 text-[var(--md-sys-color-on-surface-variant)]">
          {t.sourceNote}
        </p>
      </div>
    </main>
  );
}
