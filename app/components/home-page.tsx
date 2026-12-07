
"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Compass,
  Home,
  Mic2,
  Music2,
  SlidersHorizontal,
  Sparkles,
  Users,
} from "lucide-react";
import Link from "next/link";

import {
  localeLabels,
  messages,
  type Locale,
} from "../lib/i18n";

import { singers } from "../lib/singers";
import { getSingerTheme } from "../lib/singer-themes";
import { musicSongs } from "../lib/music";
import { SingerArtwork } from "./singer-artwork";
import { SongArtwork } from "./song-artwork";
import { SingerThemeSelector } from "./singer-theme-selector";
import { useSingerTheme } from "./theme-provider";

type HomePageProps = {
  locale: Locale;
};

export function HomePage({ locale }: HomePageProps) {
  const t = messages[locale];
  const { colorMode, setColorMode } = useSingerTheme();
  const [activeSection, setActiveSection] = useState("home");

  const accessibilityLabels = {
    skipToContent:
      locale === "zh-CN"
        ? "跳转到主要内容"
        : locale === "ja"
          ? "メインコンテンツへスキップ"
          : "Skip to main content",
    primaryNavigation:
      locale === "zh-CN"
        ? "主要导航"
        : locale === "ja"
          ? "メインナビゲーション"
          : "Primary navigation",
    languageSelector:
      locale === "zh-CN"
        ? "语言选择"
        : locale === "ja"
          ? "言語選択"
          : "Language selector",
    colorModeSelector:
      locale === "zh-CN"
        ? "颜色模式"
        : locale === "ja"
          ? "カラーモード"
          : "Color mode",
    home:
      locale === "zh-CN"
        ? "返回首页"
        : locale === "ja"
          ? "ホームへ戻る"
          : "Go to homepage",
  };

  const sectionLabels = {
    music:
      locale === "zh-CN"
        ? ["歌曲", "歌单", "音乐发现"]
        : locale === "ja"
          ? ["楽曲", "プレイリスト", "音楽発見"]
          : ["Songs", "Playlists", "Music discovery"],

    encyclopedia:
      locale === "zh-CN"
        ? ["初音未来", "洛天依", "镜音连"]
        : locale === "ja"
          ? ["初音ミク", "洛天依", "鏡音レン"]
          : ["Hatsune Miku", "Luo Tianyi", "Kagamine Len"],

    theory:
      locale === "zh-CN"
        ? ["作曲", "编曲", "调声", "音乐制作"]
        : locale === "ja"
          ? ["作曲", "編曲", "調声", "音楽制作"]
          : ["Composition", "Arrangement", "Vocal tuning", "Production"],

    community:
      locale === "zh-CN"
        ? ["社团动态", "活动与企划", "作品展示", "成员交流"]
        : locale === "ja"
          ? ["クラブニュース", "イベント・企画", "作品展示", "メンバー交流"]
          : [
              "Club updates",
              "Events & projects",
              "Creative showcase",
              "Member community",
            ],

    comingSoon:
      locale === "zh-CN"
        ? "内容正在规划中"
        : locale === "ja"
          ? "コンテンツを準備中"
          : "Content in development",
  };

  // Homepage featured singers: Miku, Luo Tianyi, Kagamine Len.
  // The complete singer encyclopedia remains unchanged.
  const featuredSingerIds = [
    "hatsune-miku",
    "luo-tianyi",
    "kagamine-len",
  ];

  const featuredSingers = featuredSingerIds
    .map((id) => singers.find((singer) => singer.id === id))
    .filter((singer) => singer !== undefined);

  // Automatically feature the three most recently released songs.
  const featuredSongs = [...musicSongs]
    .sort((a, b) => b.releaseDate.localeCompare(a.releaseDate))
    .slice(0, 3);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    const sectionIds = [
      "home",
      "discover",
      "encyclopedia",
      "music-theory",
      "my-favorite-singer",
      "community",
    ];

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(
        (element): element is HTMLElement =>
          element instanceof HTMLElement,
      );

    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => b.intersectionRatio - a.intersectionRatio,
          )[0];

        if (visible) setActiveSection(visible.target.id);
      },
      {
        rootMargin: "-18% 0px -62% 0px",
        threshold: [0, 0.15, 0.35, 0.6],
      },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const navigation = [
    { label: t.navigation.home, href: "#home", Icon: Home },
    { label: t.navigation.discover, href: "#discover", Icon: Compass },
    {
      label: t.navigation.encyclopedia,
      href: "#encyclopedia",
      Icon: Mic2,
    },
    {
      label: t.navigation.musicTheory,
      href: "#music-theory",
      Icon: BookOpen,
    },
    {
      label: t.navigation.favoriteSinger,
      href: "#my-favorite-singer",
      Icon: SlidersHorizontal,
    },
    {
      label: "Club",
      href: "#community",
      Icon: Users,
    },
  ];

  const themeModes = [
    { id: "light", label: t.common.light },
    { id: "dark", label: t.common.dark },
    { id: "system", label: t.common.system },
  ] as const;

  const exploreItems = [
    {
      Icon: Music2,
      title: t.discover.music,
      description: t.discover.musicDescription,
      id: "music",
      number: "01",
    },
    {
      Icon: Mic2,
      title: t.discover.encyclopedia,
      description: t.discover.encyclopediaDescription,
      id: "encyclopedia",
      number: "02",
    },
    {
      Icon: BookOpen,
      title: t.discover.theory,
      description: t.discover.theoryDescription,
      id: "music-theory",
      number: "03",
    },
    {
      Icon: Sparkles,
      title: t.discover.community,
      description: t.community.description,
      id: "community",
      number: "04",
    },
  ];

  const contentSections = [
    {
      id: "music",
      number: "01",
      Icon: Music2,
      title: t.discover.music,
      description: t.discover.musicDescription,
      labels: sectionLabels.music,
    },
    {
      id: "encyclopedia",
      number: "02",
      Icon: Mic2,
      title: t.discover.encyclopedia,
      description: t.discover.encyclopediaDescription,
      labels: sectionLabels.encyclopedia,
    },
    {
      id: "music-theory",
      number: "03",
      Icon: BookOpen,
      title: t.discover.theory,
      description: t.discover.theoryDescription,
      labels: sectionLabels.theory,
    },
    {
      id: "community",
      number: "04",
      Icon: Sparkles,
      title: t.community.title,
      description: t.community.description,
      labels: sectionLabels.community,
    },
  ];

  return (
    <>
      <a
        href="#main-content"
        className="sr-only z-[100] rounded-full bg-[var(--md-sys-color-primary)] px-5 py-3 font-semibold text-[var(--md-sys-color-on-primary)] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {accessibilityLabels.skipToContent}
      </a>

      {/* Material 3 top app bar */}
      <header className="sticky top-0 z-50 border-b border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface)]">
        <div className="flex min-h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <a
            href="#home"
            aria-label={accessibilityLabels.home}
            className="group flex min-w-0 items-center gap-3 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--md-sys-color-primary)]"
          >
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold tracking-tight sm:text-base">
                {locale === "zh-CN"
                  ? "广东碧桂园学校 Vocaloid 社团"
                  : "GCGS Vocaloid Club"}
              </span>
              <span className="hidden text-xs text-[var(--md-sys-color-on-surface-variant)] sm:block">
                {t.footer.slogan}
              </span>
            </span>
          </a>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <nav
              aria-label={accessibilityLabels.languageSelector}
              className="flex items-center gap-0.5 rounded-full bg-[var(--md-sys-color-surface-container)] p-1"
            >
              {(["zh-CN", "en", "ja"] as Locale[]).map((item) => (
                <a
                  key={item}
                  href={`/${item}`}
                  aria-label={localeLabels[item].nativeName}
                  aria-current={locale === item ? "page" : undefined}
                  className={`md3-state-layer rounded-full px-2.5 py-2 text-[11px] font-semibold sm:px-3 sm:text-xs ${
                    locale === item
                      ? "bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]"
                      : "text-[var(--md-sys-color-on-surface-variant)]"
                  }`}
                >
                  {item === "zh-CN"
                    ? "中文"
                    : item === "en"
                      ? "EN"
                      : "日本語"}
                </a>
              ))}
            </nav>

            <div
              role="group"
              aria-label={accessibilityLabels.colorModeSelector}
              className="flex items-center gap-0.5 rounded-full bg-[var(--md-sys-color-surface-container)] p-1"
            >
              {themeModes.map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setColorMode(mode.id)}
                  aria-pressed={colorMode === mode.id}
                  aria-label={mode.label}
                  title={mode.label}
                  className={`md3-state-layer md3-icon-button h-9 w-9 rounded-full text-xs font-semibold ${
                    colorMode === mode.id
                      ? "bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)]"
                      : "text-[var(--md-sys-color-on-surface-variant)]"
                  }`}
                >
                  {mode.id === "light"
                    ? "☀"
                    : mode.id === "dark"
                      ? "☾"
                      : "◐"}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Desktop navigation rail */}
      <aside className="fixed bottom-0 left-0 top-16 z-40 hidden w-20 border-r border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-low)] lg:flex lg:flex-col lg:items-center lg:py-5">
        <nav
          aria-label={accessibilityLabels.primaryNavigation}
          className="flex w-full flex-col items-center gap-2 px-2"
        >
          {navigation.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={
                activeSection === item.href.slice(1)
                  ? "location"
                  : undefined
              }
              title={item.label}
              className={`md3-state-layer flex w-full flex-col items-center justify-center gap-1 rounded-2xl px-1 py-3 text-center transition-colors ${
                activeSection === item.href.slice(1)
                  ? "bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]"
                  : "text-[var(--md-sys-color-on-surface-variant)]"
              }`}
            >
              <item.Icon
                size={21}
                strokeWidth={index === 0 ? 2.4 : 1.9}
                aria-hidden="true"
              />
              <span className="max-w-full text-[10px] font-medium leading-tight">
                {item.label}
              </span>
            </a>
          ))}
        </nav>
      </aside>

      <main
        id="main-content"
        className="min-h-screen pb-24 lg:pb-0 lg:pl-20"
      >
        {/* Hero */}
        <section
          id="home"
          aria-labelledby="home-heading"
          className="mx-auto max-w-7xl px-5 pb-20 pt-16 sm:pb-24 sm:pt-24 lg:px-8 lg:pb-28 lg:pt-28"
        >
          <div className="max-w-4xl">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-[var(--md-sys-color-secondary-container)] px-4 py-2 text-sm font-medium text-[var(--md-sys-color-on-secondary-container)]">
              <span aria-hidden="true">✦</span>
              {t.hero.badge}
            </div>

            <h1
              id="home-heading"
              className="md3-display max-w-4xl font-semibold tracking-tight"
            >
              {t.hero.title}
            </h1>

            <p className="md3-body mt-8 max-w-2xl text-lg leading-8 text-[var(--md-sys-color-on-surface-variant)] sm:text-xl sm:leading-9">
              {t.hero.description}
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#discover"
                className="md3-state-layer md3-button inline-flex items-center gap-2 rounded-full bg-[var(--md-sys-color-primary)] px-7 py-3.5 text-sm font-semibold text-[var(--md-sys-color-on-primary)] transition-transform"
              >
                {t.hero.exploreMusic}
                <ArrowRight size={17} aria-hidden="true" />
              </a>

              <a
                href="#encyclopedia"
                className="md3-state-layer md3-button rounded-full border border-[var(--md-sys-color-outline)] px-7 py-3.5 text-sm font-semibold transition-colors"
              >
                {t.hero.exploreEncyclopedia}
              </a>
            </div>
          </div>
        </section>

        {/* Discover (Open cardless list) */}
        <section
          id="discover"
          aria-labelledby="discover-heading"
          className="scroll-mt-24 border-y border-outline-variant py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mb-10 grid gap-5 lg:grid-cols-[1fr_0.7fr] lg:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-primary">
                  {t.discover.eyebrow}
                </p>

                <h2
                  id="discover-heading"
                  className="md3-headline mt-3 max-w-2xl font-semibold text-on-surface"
                >
                  {t.discover.title}
                </h2>
              </div>

              <p className="md3-body text-on-surface-variant lg:justify-self-end">
                {t.discover.description}
              </p>
            </div>

            <div className="divide-y divide-outline-variant border-t border-outline-variant">
              {exploreItems.map((item) => {
                const Icon = item.Icon;
                const href =
                  item.id === "community" ? `/${locale}/club` : `#${item.id}`;

                return (
                  <div
                    key={item.id}
                    className="group flex flex-col gap-5 py-7 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex min-w-0 flex-1 items-start gap-4 sm:items-center sm:gap-6">
                      <span className="md3-label shrink-0 rounded-full bg-surface-container-high px-3 py-1 tabular-nums text-on-surface-variant">
                        {item.number}
                      </span>

                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-secondary-container text-on-secondary-container">
                        <Icon size={20} aria-hidden="true" />
                      </span>

                      <div className="min-w-0 flex-1">
                        <h3 className="md3-title text-on-surface">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 max-w-2xl text-sm leading-6 text-on-surface-variant">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <Link
                      href={href}
                      className="md3-state-layer md3-button inline-flex min-h-10 shrink-0 items-center justify-center gap-2 bg-secondary-container px-5 text-sm font-semibold text-on-secondary-container"
                    >
                      {t.common.explore}
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Four main modules (Open cardless layout) */}
        {contentSections.map((section) => {
          const SectionIcon = section.Icon;

          return (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-heading`}
              className="scroll-mt-24 border-b border-outline-variant py-16 sm:py-20"
            >
              <div className="mx-auto max-w-7xl px-5 lg:px-8">
                <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="md3-label rounded-full bg-primary-container px-3 py-1 text-on-primary-container">
                        DISCOVER · {section.number}
                      </span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-tertiary-container text-on-tertiary-container">
                        <SectionIcon size={16} aria-hidden="true" />
                      </span>
                    </div>

                    <h2
                      id={`${section.id}-heading`}
                      className="md3-headline mt-6 font-semibold text-on-surface"
                    >
                      {section.title}
                    </h2>

                    <p className="md3-body mt-4 text-on-surface-variant">
                      {section.description}
                    </p>

                    <Link
                      href={
                        section.id === "encyclopedia"
                          ? `/${locale}/encyclopedia`
                          : section.id === "music-theory"
                            ? `/${locale}/music-theory`
                            : section.id === "community"
                              ? `/${locale}/club`
                              : `/${locale}/music`
                      }
                      className="md3-state-layer md3-button mt-7 inline-flex min-h-11 items-center gap-2 bg-secondary-container px-5 text-sm font-semibold text-on-secondary-container"
                    >
                      {t.common.learnMore}
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>

                  {section.id === "encyclopedia" ? (
                    <div className="divide-y divide-outline-variant border-y border-outline-variant">
                      {featuredSingers.map((singer, index) => {
                        const theme = getSingerTheme(singer.themeId);

                        return (
                          <Link
                            key={singer.id}
                            href={`/${locale}/encyclopedia/${singer.id}`}
                            className="md3-state-layer group flex items-center gap-4 px-2 py-5 sm:gap-5"
                          >
                            <div
                              className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-surface-container-low sm:h-24 sm:w-24"
                              style={{
                                backgroundImage: `radial-gradient(circle at 50% 45%, ${theme.seed}22 0%, transparent 70%)`,
                              }}
                            >
                              <SingerArtwork
                                singerId={singer.id}
                                alt={singer.names[locale]}
                                className="relative h-full w-full object-contain p-1.5 transition-transform duration-300 group-hover:scale-105"
                                sizes="96px"
                              />
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="md3-label rounded-full bg-surface-container-high px-2.5 py-0.5 tabular-nums text-on-surface-variant">
                                  {String(index + 1).padStart(2, "0")}
                                </span>
                                <span className="md3-label inline-flex items-center gap-1.5 rounded-full bg-secondary-container px-2.5 py-0.5 text-on-secondary-container">
                                  <span
                                    className="h-1.5 w-1.5 rounded-full"
                                    style={{ backgroundColor: theme.seed }}
                                    aria-hidden="true"
                                  />
                                  {singer.category[locale]}
                                </span>
                              </div>

                              <h3 className="md3-title mt-2 truncate text-on-surface">
                                {singer.names[locale]}
                              </h3>
                              <p className="truncate text-xs tracking-wider text-on-surface-variant">
                                {singer.romanizedName}
                              </p>
                            </div>

                            <ArrowRight
                              size={18}
                              aria-hidden="true"
                              className="shrink-0 text-on-surface-variant transition-transform group-hover:translate-x-1 group-hover:text-primary"
                            />
                          </Link>
                        );
                      })}
                    </div>
                  ) : section.id === "music" ? (
                    <div className="divide-y divide-outline-variant border-y border-outline-variant">
                      {featuredSongs.map((song, index) => (
                        <Link
                          key={song.id}
                          href={`/${locale}/music/${song.id}`}
                          className="md3-state-layer group flex flex-col gap-4 px-2 py-5 sm:flex-row sm:items-center"
                        >
                          <div className="relative w-full shrink-0 overflow-hidden rounded-2xl bg-surface-container sm:w-40">
                            <SongArtwork
                              src={song.cover}
                              alt={`${song.title} cover`}
                              className="aspect-video w-full transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="md3-label rounded-full bg-surface-container-high px-2.5 py-0.5 tabular-nums text-on-surface-variant">
                                {String(index + 1).padStart(2, "0")}
                              </span>
                              <span className="md3-label rounded-full bg-secondary-container px-2.5 py-0.5 text-on-secondary-container">
                                {song.engines.join(" / ")}
                              </span>
                              <span className="inline-flex items-center gap-1 text-xs text-on-surface-variant">
                                <CalendarDays size={12} aria-hidden="true" />
                                {song.releaseDate}
                              </span>
                            </div>

                            <h3 className="md3-title mt-2 truncate text-on-surface group-hover:text-primary">
                              {song.title}
                            </h3>

                            <p className="mt-1 truncate text-xs text-on-surface-variant">
                              {song.creators.join(" / ")}
                            </p>
                          </div>

                          <ArrowRight
                            size={18}
                            aria-hidden="true"
                            className="hidden shrink-0 text-on-surface-variant transition-transform group-hover:translate-x-1 group-hover:text-primary sm:block"
                          />
                        </Link>
                      ))}
                    </div>
                  ) : section.id === "music-theory" ||
                    section.id === "community" ? (
                    <div className="divide-y divide-outline-variant border-y border-outline-variant">
                      {section.labels.map((label, index) => (
                        <Link
                          key={label}
                          href={
                            section.id === "music-theory"
                              ? `/${locale}/music-theory`
                              : `/${locale}/club`
                          }
                          className="md3-state-layer group flex items-center justify-between gap-4 px-2 py-5"
                        >
                          <div className="flex items-center gap-4">
                            <span className="md3-label rounded-full bg-surface-container-high px-3 py-1 tabular-nums text-on-surface-variant">
                              0{index + 1}
                            </span>
                            <h3 className="md3-title text-on-surface group-hover:text-primary">
                              {label}
                            </h3>
                          </div>

                          <ArrowRight
                            size={18}
                            aria-hidden="true"
                            className="shrink-0 text-on-surface-variant transition-transform group-hover:translate-x-1 group-hover:text-primary"
                          />
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            </section>
          );
        })}

        {/* Favorite Singer / Theme */}
        <section
          id="my-favorite-singer"
          aria-labelledby="favorite-singer-heading"
          className="scroll-mt-24 py-20"
        >
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mb-10 max-w-2xl">
              <p className="text-sm font-semibold text-[var(--md-sys-color-primary)]">
                {t.hero.inspiredBy}
              </p>

              <h2
                id="favorite-singer-heading"
                className="md3-headline mt-2 font-semibold tracking-tight"
              >
                {t.navigation.favoriteSinger}
              </h2>

              <p className="md3-body mt-4 text-base leading-7 text-[var(--md-sys-color-on-surface-variant)]">
                {t.theme.description}
              </p>
            </div>

            <SingerThemeSelector locale={locale} />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--md-sys-color-outline-variant)] px-5 py-8 pb-28 lg:pb-8 lg:pl-20">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-sm text-[var(--md-sys-color-on-surface-variant)] sm:flex-row">
          <span>{t.footer.copyright}</span>
          <span>{t.footer.madeWith} ♡</span>
        </div>
      </footer>

      {/* Mobile Material 3 navigation bar */}
      <nav
        aria-label={accessibilityLabels.primaryNavigation}
        className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container)] px-1 pb-[env(safe-area-inset-bottom)] pt-2 lg:hidden"
      >
        <div className="mx-auto grid max-w-2xl grid-cols-6 gap-1">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={
                activeSection === item.href.slice(1)
                  ? "location"
                  : undefined
              }
              className={`md3-state-layer flex min-w-0 flex-col items-center justify-center gap-1 rounded-2xl px-0.5 py-1.5 text-center ${
                activeSection === item.href.slice(1)
                  ? "text-[var(--md-sys-color-on-surface)]"
                  : "text-[var(--md-sys-color-on-surface-variant)]"
              }`}
            >
              <span
                className={`flex h-8 min-w-14 items-center justify-center rounded-full ${
                  activeSection === item.href.slice(1)
                    ? "bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]"
                    : ""
                }`}
              >
                <item.Icon
                  size={19}
                  strokeWidth={
                    activeSection === item.href.slice(1) ? 2.4 : 1.9
                  }
                  aria-hidden="true"
                />
              </span>
              <span className="max-w-full truncate text-[9px] font-medium leading-tight">
                {item.label}
              </span>
            </a>
          ))}
        </div>
      </nav>
    </>
  );
}
