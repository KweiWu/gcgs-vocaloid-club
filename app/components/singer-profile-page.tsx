
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Ruler,
  Scale,
  UserRound,
  Users,
} from "lucide-react";

import type { Locale } from "../lib/i18n";
import { getSingerById, singers, type SingerProfile } from "../lib/singers";
import { getSingerTheme } from "../lib/singer-themes";
import { SingerArtwork } from "./singer-artwork";

type Props = {
  locale: Locale;
  singer: SingerProfile;
};

const copy = {
  "zh-CN": {
    back: "返回歌手列表",
    database: "虚拟歌手档案",
    profile: "角色资料",
    age: "年龄",
    height: "身高",
    weight: "体重",
    voice: "音源提供者",
    voiceType: "身份",
    release: "首次软件发布",
    background: "角色与背景",
    software: "补充资料",
    color: "角色代表色",
    years: "岁",
    centimeters: "厘米",
    kilograms: "千克",
    navigation: "继续探索",
    previous: "上一位歌手",
    next: "下一位歌手",
    related: "关联角色",
    relatedDescription: "镜音系列的另一位成员",
    viewProfile: "查看角色资料",
    first: "已经是第一位歌手",
    last: "已经是最后一位歌手",
  },
  en: {
    back: "Back to encyclopedia",
    database: "VIRTUAL SINGER PROFILE",
    profile: "Character profile",
    age: "Age",
    height: "Height",
    weight: "Weight",
    voice: "Voice provider",
    voiceType: "Role",
    release: "First software release",
    background: "Character & background",
    software: "Additional information",
    color: "Character color",
    years: "years",
    centimeters: "cm",
    kilograms: "kg",
    navigation: "Continue exploring",
    previous: "Previous singer",
    next: "Next singer",
    related: "Related character",
    relatedDescription: "Another member of the Kagamine series",
    viewProfile: "View profile",
    first: "This is the first singer",
    last: "This is the last singer",
  },
  ja: {
    back: "図鑑に戻る",
    database: "バーチャルシンガー・プロフィール",
    profile: "キャラクター設定",
    age: "年齢",
    height: "身長",
    weight: "体重",
    voice: "音声提供者",
    voiceType: "職業",
    release: "ソフトウェア初回発売日",
    background: "キャラクター・紹介",
    software: "補足情報",
    color: "キャラクターカラー",
    years: "歳",
    centimeters: "cm",
    kilograms: "kg",
    navigation: "次のキャラクターを探す",
    previous: "前のシンガー",
    next: "次のシンガー",
    related: "関連キャラクター",
    relatedDescription: "鏡音シリーズのもう一人のメンバー",
    viewProfile: "プロフィールを見る",
    first: "最初のシンガーです",
    last: "最後のシンガーです",
  },
} as const;

const relatedSingerIds: Record<string, string> = {
  "kagamine-rin": "kagamine-len",
  "kagamine-len": "kagamine-rin",
};

export function SingerProfilePage({ locale, singer }: Props) {
  const t = copy[locale];
  const theme = getSingerTheme(singer.themeId);

  const currentIndex = singers.findIndex(
    (item) => item.id === singer.id,
  );

  const previousSinger =
    currentIndex > 0 ? singers[currentIndex - 1] : undefined;

  const nextSinger =
    currentIndex >= 0 && currentIndex < singers.length - 1
      ? singers[currentIndex + 1]
      : undefined;

  const relatedSingerId = relatedSingerIds[singer.id];
  const relatedSinger = relatedSingerId
    ? getSingerById(relatedSingerId)
    : undefined;

  const facts = [
    singer.age !== undefined && {
      label: t.age,
      value: `${singer.age} ${t.years}`,
      icon: UserRound,
    },
    singer.height !== undefined && {
      label: t.height,
      value: `${singer.height} ${t.centimeters}`,
      icon: Ruler,
    },
    singer.weight !== undefined && {
      label: t.weight,
      value: `${singer.weight} ${t.kilograms}`,
      icon: Scale,
    },
  ].filter((fact) => fact !== false);

  return (
    <main className="min-h-screen bg-[var(--md-sys-color-background)] text-[var(--md-sys-color-on-background)]">
      <div className="mx-auto max-w-6xl px-5 pb-24 pt-6 lg:px-8">
        {/* 返回入口 */}
        <Link
          href={`/${locale}/encyclopedia`}
          className="group inline-flex min-h-10 items-center gap-2 rounded-full px-3 pr-4 text-sm font-medium text-[var(--md-sys-color-on-surface-variant)] transition-colors hover:bg-[var(--md-sys-color-secondary-container)] hover:text-[var(--md-sys-color-on-secondary-container)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--md-sys-color-primary)]"
        >
          <ArrowLeft
            size={18}
            aria-hidden="true"
            className="transition-transform group-hover:-translate-x-0.5"
          />
          {t.back}
        </Link>

        {/* 开放式角色 Hero */}
        <header className="relative mt-10 grid min-h-[400px] items-center border-b border-[var(--md-sys-color-outline-variant)] py-10 sm:mt-14 sm:min-h-[470px] sm:grid-cols-[1.15fr_0.85fr] sm:py-12">
          {/* 右侧角色立绘 */}
          <SingerArtwork
            singerId={singer.id}
            alt={singer.names[locale]}
            priority
            className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden h-full w-[44%] sm:block"
            sizes="(max-width: 1024px) 42vw, 520px"
          />

          {/* 左侧文字 */}
          <div className="relative z-10 max-w-3xl">
            <div className="flex items-center gap-3 text-xs font-bold tracking-[0.18em] text-[var(--md-sys-color-primary)]">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: theme.seed }}
              />
              {t.database}
            </div>

            <p className="mt-10 text-xs font-semibold tracking-[0.2em] text-[var(--md-sys-color-on-surface-variant)]">
              {singer.romanizedName}
            </p>

            <h1 className="mt-3 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              {singer.names[locale]}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-[var(--md-sys-color-on-surface-variant)] sm:text-lg">
              {singer.introduction[locale]}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
              <span className="flex items-center gap-2 font-semibold">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: theme.seed }}
                />
                {singer.category[locale]}
              </span>

              <span className="flex items-center gap-2 text-[var(--md-sys-color-on-surface-variant)]">
                <CalendarDays size={16} aria-hidden="true" />
                {singer.releaseDate[locale]}
              </span>
            </div>
          </div>

          {singer.portrait && (
            <p className="absolute bottom-3 right-0 z-10 hidden text-[10px] tracking-wider text-[var(--md-sys-color-on-surface-variant)] opacity-70 sm:block">
              {singer.portrait.credit} © Crypton Future Media, INC.
            </p>
          )}
        </header>

        {/* 角色背景与基础资料 */}
        <div className="mt-12 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* 角色背景 */}
          <section>
            <p className="text-xs font-bold tracking-[0.18em] text-[var(--md-sys-color-primary)]">
              {t.profile}
            </p>

            <h2 className="mt-3 text-2xl font-bold">
              {t.background}
            </h2>

            <p className="mt-6 text-sm leading-8 text-[var(--md-sys-color-on-surface-variant)] sm:text-base">
              {singer.biography[locale]}
            </p>

            <div className="mt-8 border-l-2 pl-5" style={{ borderColor: theme.seed }}>
              <p className="text-xs font-bold tracking-wide text-[var(--md-sys-color-on-surface-variant)]">
                {t.software}
              </p>
              <p className="mt-3 text-sm leading-7 text-[var(--md-sys-color-on-surface-variant)]">
                {singer.softwareNote[locale]}
              </p>
            </div>
          </section>

          {/* 基础资料 */}
          <section>
            <p className="text-xs font-bold tracking-[0.18em] text-[var(--md-sys-color-primary)]">
              {t.profile}
            </p>

            <h2 className="mt-3 text-2xl font-bold">
              {t.voice}
            </h2>

            {/* 年龄、身高、体重 */}
            {facts.length > 0 && (
              <div className="mt-7 grid grid-cols-3 divide-x divide-[var(--md-sys-color-outline-variant)] border-y border-[var(--md-sys-color-outline-variant)] py-5">
                {facts.map((fact) => {
                  if (!fact) return null;

                  const Icon = fact.icon;

                  return (
                    <div key={fact.label} className="min-w-0 px-3 first:pl-0 last:pr-0 sm:px-5">
                      <Icon
                        size={18}
                        className="text-[var(--md-sys-color-primary)]"
                        aria-hidden="true"
                      />

                      <p className="mt-3 text-xs text-[var(--md-sys-color-on-surface-variant)]">
                        {fact.label}
                      </p>

                      <p className="mt-1 break-words text-base font-bold sm:text-lg">
                        {fact.value}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            {/* 音源提供者 */}
            <div className="mt-7">
              <p className="text-xs text-[var(--md-sys-color-on-surface-variant)]">
                {t.voice}
              </p>

              <p className="mt-2 text-xl font-bold">
                {singer.voiceSource}
              </p>

              <p className="mt-1 text-sm text-[var(--md-sys-color-on-surface-variant)]">
                {singer.voiceSourceRomanized}
              </p>

              <p className="mt-2 text-xs text-[var(--md-sys-color-on-surface-variant)]">
                {t.voiceType} · {singer.voiceSourceType[locale]}
              </p>
            </div>

            {/* 发布日期与代表色 */}
            <div className="mt-7 grid grid-cols-2 gap-6 border-t border-[var(--md-sys-color-outline-variant)] pt-6">
              <div>
                <div className="flex items-center gap-2">
                  <CalendarDays
                    size={16}
                    className="text-[var(--md-sys-color-primary)]"
                    aria-hidden="true"
                  />
                  <p className="text-xs text-[var(--md-sys-color-on-surface-variant)]">
                    {t.release}
                  </p>
                </div>

                <p className="mt-3 text-sm font-bold">
                  {singer.releaseDate[locale]}
                </p>
              </div>

              <div>
                <p className="text-xs text-[var(--md-sys-color-on-surface-variant)]">
                  {t.color}
                </p>

                <div className="mt-3 flex items-center gap-3">
                  <span
                    className="h-7 w-7 shrink-0 rounded-full border border-black/10"
                    style={{ backgroundColor: theme.seed }}
                  />
                  <p className="text-sm font-bold">
                    {theme.seed.toUpperCase()}
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs leading-6 text-[var(--md-sys-color-on-surface-variant)]">
              {theme.descriptions[locale]}
            </p>

            {/* 移动端角色立绘 */}
            <div className="relative mx-auto mt-8 h-72 w-full max-w-[220px] sm:hidden">
              <SingerArtwork
                singerId={singer.id}
                alt={singer.names[locale]}
                className="relative h-full w-full"
                sizes="220px"
              />
            </div>
          </section>
        </div>

        {/* 关联角色 */}
        {relatedSinger && (
          <section className="mt-16 border-t border-[var(--md-sys-color-outline-variant)] pt-8">
            <div className="mb-6 flex items-center gap-3">
              <Users
                size={20}
                className="text-[var(--md-sys-color-primary)]"
                aria-hidden="true"
              />

              <h2 className="text-xl font-bold">
                {t.related}
              </h2>
            </div>

            <Link
              href={`/${locale}/encyclopedia/${relatedSinger.id}`}
              className="group flex flex-col gap-5 border-b border-[var(--md-sys-color-outline-variant)] pb-6 transition-colors hover:border-[var(--md-sys-color-primary)] sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-5">
                <SingerArtwork
                  singerId={relatedSinger.id}
                  alt={relatedSinger.names[locale]}
                  className="h-24 w-20 shrink-0"
                  sizes="80px"
                />

                <div>
                  <p className="text-xs font-semibold tracking-wide text-[var(--md-sys-color-on-surface-variant)]">
                    {t.relatedDescription}
                  </p>

                  <h3 className="mt-2 text-2xl font-bold">
                    {relatedSinger.names[locale]}
                  </h3>

                  <p className="mt-1 text-sm text-[var(--md-sys-color-on-surface-variant)]">
                    {relatedSinger.romanizedName}
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-2 self-start text-sm font-semibold text-[var(--md-sys-color-primary)] transition-[gap] group-hover:gap-3 sm:self-center">
                {t.viewProfile}
                <ArrowRight size={18} aria-hidden="true" />
              </span>
            </Link>
          </section>
        )}

        {/* 上一位 / 下一位 */}
        <section className="mt-14">
          <div className="mb-6">
            <p className="text-xs font-bold tracking-[0.18em] text-[var(--md-sys-color-primary)]">
              {t.navigation}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {previousSinger ? (
              <Link
                href={`/${locale}/encyclopedia/${previousSinger.id}`}
                className="group flex min-h-24 items-center gap-4 border-t border-[var(--md-sys-color-outline-variant)] py-5 transition-colors hover:border-[var(--md-sys-color-primary)]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]">
                  <ArrowLeft size={20} aria-hidden="true" />
                </span>

                <div className="min-w-0">
                  <p className="text-xs text-[var(--md-sys-color-on-surface-variant)]">
                    {t.previous}
                  </p>

                  <p className="mt-1 truncate text-lg font-bold">
                    {previousSinger.names[locale]}
                  </p>
                </div>
              </Link>
            ) : (
              <div className="flex min-h-24 items-center border-t border-dashed border-[var(--md-sys-color-outline-variant)] py-5 text-sm text-[var(--md-sys-color-on-surface-variant)]">
                {t.first}
              </div>
            )}

            {nextSinger ? (
              <Link
                href={`/${locale}/encyclopedia/${nextSinger.id}`}
                className="group flex min-h-24 items-center justify-end gap-4 border-t border-[var(--md-sys-color-outline-variant)] py-5 text-right transition-colors hover:border-[var(--md-sys-color-primary)]"
              >
                <div className="min-w-0">
                  <p className="text-xs text-[var(--md-sys-color-on-surface-variant)]">
                    {t.next}
                  </p>

                  <p className="mt-1 truncate text-lg font-bold">
                    {nextSinger.names[locale]}
                  </p>
                </div>

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]">
                  <ArrowRight size={20} aria-hidden="true" />
                </span>
              </Link>
            ) : (
              <div className="flex min-h-24 items-center justify-end border-t border-dashed border-[var(--md-sys-color-outline-variant)] py-5 text-right text-sm text-[var(--md-sys-color-on-surface-variant)]">
                {t.last}
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
