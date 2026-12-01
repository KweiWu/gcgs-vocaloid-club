
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
} from "lucide-react";

import type { Locale } from "../lib/i18n";
import { singers } from "../lib/singers";
import { getSingerTheme } from "../lib/singer-themes";
import { SingerArtwork } from "./singer-artwork";

type Props = {
  locale: Locale;
};

const copy = {
  "zh-CN": {
    back: "返回首页",
    eyebrow: "GCGS VOCALOID CLUB · DATABASE",
    title: "虚拟歌手百科",
    description: "认识那些让无数音乐创作成为可能的声音与角色。",
    count: "位歌手",
    release: "首次软件发布",
    explore: "查看档案",
    note: "本页面整理角色设定与歌声合成软件相关资料。",
    collection: "角色收藏",
    collectionDescription: "探索不同声音背后的个性与故事。",
  },
  en: {
    back: "Back to home",
    eyebrow: "GCGS VOCALOID CLUB · DATABASE",
    title: "Singer Encyclopedia",
    description:
      "Meet the voices and characters behind countless musical creations.",
    count: "singers",
    release: "First software release",
    explore: "View profile",
    note:
      "This encyclopedia collects character profiles and singing synthesis software information.",
    collection: "The collection",
    collectionDescription:
      "Explore the personalities and stories behind every voice.",
  },
  ja: {
    back: "ホームに戻る",
    eyebrow: "GCGS VOCALOID CLUB · DATABASE",
    title: "バーチャルシンガー図鑑",
    description:
      "数多くの音楽作品を生み出してきた歌声とキャラクターを紹介します。",
    count: "名",
    release: "ソフトウェア初回発売日",
    explore: "プロフィールを見る",
    note:
      "キャラクター設定と歌声合成ソフトウェアに関する情報を掲載しています。",
    collection: "コレクション",
    collectionDescription:
      "それぞれの歌声が持つ個性と物語を探してみましょう。",
  },
} as const;

export function EncyclopediaPage({ locale }: Props) {
  const t = copy[locale];

  return (
    <main className="min-h-screen bg-[var(--md-sys-color-background)] text-[var(--md-sys-color-on-background)]">
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-5 sm:px-6 sm:pt-8 lg:px-10">
        {/* 返回入口 */}
        <Link
          href={`/${locale}`}
          className="group inline-flex min-h-10 items-center gap-2 rounded-full px-3 pr-4 text-sm font-medium text-[var(--md-sys-color-on-surface-variant)] transition-colors hover:bg-[var(--md-sys-color-secondary-container)] hover:text-[var(--md-sys-color-on-secondary-container)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--md-sys-color-primary)]"
        >
          <ArrowLeft
            size={18}
            aria-hidden="true"
            className="transition-transform group-hover:-translate-x-0.5"
          />
          {t.back}
        </Link>

        {/* 开放式页面标题 */}
        <header className="relative isolate mt-12 overflow-hidden py-8 sm:mt-16 sm:py-12 lg:py-16">

          <div className="max-w-3xl">
            <div className="flex items-center gap-3 text-xs font-bold tracking-[0.16em] text-[var(--md-sys-color-primary)]">
              <span className="h-px w-8 bg-[var(--md-sys-color-primary)]" />
              {t.eyebrow}
            </div>

            <h1 className="mt-7 text-4xl font-bold tracking-tight text-[var(--md-sys-color-on-background)] sm:text-5xl lg:text-6xl">
              {t.title}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--md-sys-color-on-surface-variant)] sm:text-lg">
              {t.description}
            </p>

            <div className="mt-8 flex items-center gap-3 text-sm text-[var(--md-sys-color-on-surface-variant)]">
              <BookOpen
                size={18}
                className="text-[var(--md-sys-color-primary)]"
                aria-hidden="true"
              />
              <span className="text-2xl font-bold tabular-nums text-[var(--md-sys-color-on-background)]">
                {singers.length}
              </span>
              <span>{t.count}</span>
            </div>
          </div>
        </header>

        {/* 歌手收藏区域 */}
        <section className="mt-10 sm:mt-14" aria-label={t.title}>
          <div className="mb-7 flex flex-col gap-3 border-b border-[var(--md-sys-color-outline-variant)] pb-5 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-[var(--md-sys-color-primary)]">
                {t.eyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                {t.collection}
              </h2>
            </div>

            <p className="text-sm text-[var(--md-sys-color-on-surface-variant)]">
              {t.collectionDescription}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
            {singers.map((singer, index) => {
              const theme = getSingerTheme(singer.themeId);

              return (
                <Link
                  key={singer.id}
                  href={`/${locale}/encyclopedia/${singer.id}`}
                  className="group relative isolate flex min-h-[510px] flex-col overflow-hidden rounded-[20px] bg-[var(--md-sys-color-surface-container-low)] p-5 transition-[background-color,transform] duration-300 hover:-translate-y-1 hover:bg-[var(--md-sys-color-surface-container)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--md-sys-color-primary)] sm:min-h-[540px] sm:p-6"
                  style={{
                    backgroundImage: `linear-gradient(155deg, ${theme.seed}16 0%, transparent 46%)`,
                  }}
                >
                  {/* 角色主题氛围 */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-35"
                    style={{ backgroundColor: theme.seed }}
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-24 -left-20 -z-10 h-56 w-56 rounded-full opacity-10 blur-3xl transition-opacity duration-500 group-hover:opacity-20"
                    style={{ backgroundColor: theme.seed }}
                  />

                  {/* 编号与代表色 */}
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="text-xs font-bold tabular-nums tracking-[0.18em] text-[var(--md-sys-color-outline)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span
                      className="h-3 w-3 rounded-full ring-4 ring-[var(--md-sys-color-surface-container)]"
                      style={{ backgroundColor: theme.seed }}
                      aria-label={theme.descriptions[locale]}
                      title={theme.descriptions[locale]}
                    />
                  </div>

                  {/* 官方角色立绘 */}
                  <div className="relative z-10 mt-3 flex h-64 w-full items-end justify-center sm:h-72">
                    <SingerArtwork
                      singerId={singer.id}
                      alt={singer.names[locale]}
                      className="relative h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                      sizes="(max-width: 640px) 85vw, (max-width: 1280px) 40vw, 28vw"
                    />
                  </div>

                  {/* 角色信息 */}
                  <div className="relative z-10 mt-5 flex flex-1 flex-col">
                    <p className="text-xs font-medium tracking-[0.12em] text-[var(--md-sys-color-on-surface-variant)]">
                      {singer.romanizedName}
                    </p>

                    <h3 className="mt-2 text-2xl font-bold tracking-tight text-[var(--md-sys-color-on-surface)] sm:text-3xl">
                      {singer.names[locale]}
                    </h3>

                    <p className="mt-2 flex items-center gap-2 text-xs font-semibold text-[var(--md-sys-color-on-surface-variant)]">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: theme.seed }}
                        aria-hidden="true"
                      />
                      {singer.category[locale]}
                    </p>

                    <p className="mt-4 line-clamp-3 min-h-[4.5rem] text-sm leading-7 text-[var(--md-sys-color-on-surface-variant)]">
                      {singer.introduction[locale]}
                    </p>
                  </div>

                  {/* 卡片底部 */}
                  <div className="relative z-10 mt-5 flex items-center justify-between gap-3 border-t border-[var(--md-sys-color-outline-variant)]/60 pt-4">
                    <span className="flex min-w-0 items-center gap-2 text-xs text-[var(--md-sys-color-on-surface-variant)]">
                      <CalendarDays
                        size={15}
                        className="shrink-0"
                        aria-hidden="true"
                      />
                      <span className="truncate">
                        {singer.releaseDate[locale]}
                      </span>
                    </span>

                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] transition-[background-color,color,transform] duration-300 group-hover:translate-x-0.5 group-hover:bg-[var(--md-sys-color-primary)] group-hover:text-[var(--md-sys-color-on-primary)]"
                      aria-hidden="true"
                    >
                      <ArrowRight size={19} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* 页面说明 */}
        <footer className="mt-12 border-t border-[var(--md-sys-color-outline-variant)] pt-5 sm:mt-16">
          <p className="text-xs leading-6 text-[var(--md-sys-color-on-surface-variant)]">
            {t.note}
          </p>
        </footer>
      </div>
    </main>
  );
}
