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
    <main className="min-h-screen bg-surface text-on-surface">
      <div className="mx-auto max-w-6xl px-5 pb-24 pt-8 sm:px-8 lg:px-12">
        {/* 返回入口 */}
        <Link
          href={`/${locale}`}
          className="md3-state-layer md3-button inline-flex min-h-10 items-center gap-2 border border-outline-variant px-4 text-sm font-medium text-on-surface-variant"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          {t.back}
        </Link>

        {/* 开放式页面标题 */}
        <header className="max-w-4xl pb-14 pt-10 sm:pb-16">
          <p className="mb-6 text-xs font-semibold tracking-[0.22em] text-primary">
            {t.eyebrow}
          </p>

          <h1 className="md3-display max-w-4xl font-semibold text-on-surface">
            {t.title}
          </h1>

          <p className="md3-body mt-7 text-on-surface-variant sm:text-lg">
            {t.description}
          </p>

          <div className="mt-8 flex items-center gap-3 text-sm text-on-surface-variant">
            <BookOpen
              size={18}
              className="text-primary"
              aria-hidden="true"
            />
            <span className="text-2xl font-bold tabular-nums text-on-surface">
              {singers.length}
            </span>
            <span>{t.count}</span>
          </div>
        </header>

        {/* 歌手列表（开放式无卡片） */}
        <section className="pt-4" aria-label={t.title}>
          <div className="mb-4 flex flex-col gap-3 border-b border-outline-variant pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="md3-headline font-semibold text-on-surface">
                {t.collection}
              </h2>
              <p className="md3-body mt-2 text-on-surface-variant">
                {t.collectionDescription}
              </p>
            </div>
          </div>

          <div className="divide-y divide-outline-variant">
            {singers.map((singer, index) => {
              const theme = getSingerTheme(singer.themeId);

              return (
                <article
                  key={singer.id}
                  className="group flex flex-col gap-6 py-7 sm:flex-row sm:items-center"
                >
                  {/* 角色立绘缩略 */}
                  <Link
                    href={`/${locale}/encyclopedia/${singer.id}`}
                    className="relative flex h-44 w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-surface-container-low sm:h-40 sm:w-40"
                    style={{
                      backgroundImage: `radial-gradient(circle at 50% 45%, ${theme.seed}20 0%, transparent 70%)`,
                    }}
                    aria-label={`${t.explore}: ${singer.names[locale]}`}
                  >
                    <SingerArtwork
                      singerId={singer.id}
                      alt={singer.names[locale]}
                      className="relative h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, 160px"
                    />
                  </Link>

                  {/* 角色信息 */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="md3-label rounded-full bg-surface-container-high px-3 py-1 tabular-nums text-on-surface-variant">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="md3-label inline-flex items-center gap-1.5 rounded-full bg-secondary-container px-3 py-1 text-on-secondary-container">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: theme.seed }}
                          aria-hidden="true"
                        />
                        {singer.category[locale]}
                      </span>

                      <span className="inline-flex items-center gap-1.5 text-xs text-on-surface-variant">
                        <CalendarDays size={14} aria-hidden="true" />
                        {singer.releaseDate[locale]}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="md3-title text-on-surface">
                        {singer.names[locale]}
                      </h3>
                      <span className="text-xs font-medium tracking-[0.1em] text-on-surface-variant">
                        {singer.romanizedName}
                      </span>
                    </div>

                    <p className="mt-2 line-clamp-2 max-w-2xl text-sm leading-7 text-on-surface-variant">
                      {singer.introduction[locale]}
                    </p>
                  </div>

                  {/* 操作按钮 */}
                  <Link
                    href={`/${locale}/encyclopedia/${singer.id}`}
                    className="md3-state-layer md3-button inline-flex min-h-10 shrink-0 items-center justify-center gap-2 bg-secondary-container px-5 text-sm font-semibold text-on-secondary-container"
                  >
                    {t.explore}
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
        </section>

        {/* 页面说明 */}
        <footer className="mt-12 border-t border-outline-variant pt-5 sm:mt-16">
          <p className="text-xs leading-6 text-on-surface-variant">{t.note}</p>
        </footer>
      </div>
    </main>
  );
}
