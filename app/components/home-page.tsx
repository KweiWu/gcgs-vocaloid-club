
"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Compass,
  Home,
  Mic2,
  SlidersHorizontal,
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
      icon: "🎵",
      title: t.discover.music,
      description: t.discover.musicDescription,
      color: "var(--gcgs-accent-pink)",
      id: "music",
      number: "01",
    },
    {
      icon: "🎤",
      title: t.discover.encyclopedia,
      description: t.discover.encyclopediaDescription,
      color: "var(--gcgs-accent-blue)",
      id: "encyclopedia",
      number: "02",
    },
    {
      icon: "🎼",
      title: t.discover.theory,
      description: t.discover.theoryDescription,
      color: "var(--gcgs-accent-purple)",
      id: "music-theory",
      number: "03",
    },
    {
      icon: "🌸",
      title: t.discover.community,
      description: t.community.description,
      color: "var(--gcgs-accent-yellow)",
      id: "community",
      number: "04",
    },
  ];

  const contentSections = [
    {
      id: "music",
      number: "01",
      icon: "🎵",
      title: t.discover.music,
      description: t.discover.musicDescription,
      color: "var(--gcgs-accent-pink)",
      labels: sectionLabels.music,
    },
    {
      id: "encyclopedia",
      number: "02",
      icon: "🎤",
      title: t.discover.encyclopedia,
      description: t.discover.encyclopediaDescription,
      color: "var(--gcgs-accent-blue)",
      labels: sectionLabels.encyclopedia,
    },
    {
      id: "music-theory",
      number: "03",
      icon: "🎼",
      title: t.discover.theory,
      description: t.discover.theoryDescription,
      color: "var(--gcgs-accent-purple)",
      labels: sectionLabels.theory,
    },
    {
      id: "community",
      number: "04",
      icon: "🌸",
      title: t.community.title,
      description: t.community.description,
      color: "var(--gcgs-accent-yellow)",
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

        {/* Discover */}
        <section
          id="discover"
          aria-labelledby="discover-heading"
          className="scroll-mt-24 bg-[var(--md-sys-color-surface-container-low)] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mb-12 grid gap-5 lg:grid-cols-[1fr_0.7fr] lg:items-end">
              <div>
                <p className="text-sm font-semibold tracking-wide text-[var(--md-sys-color-primary)]">
                  {t.discover.eyebrow}
                </p>

                <h2
                  id="discover-heading"
                  className="md3-headline mt-3 max-w-2xl font-semibold tracking-tight"
                >
                  {t.discover.title}
                </h2>
              </div>

              <p className="md3-body max-w-xl text-base leading-7 text-[var(--md-sys-color-on-surface-variant)] lg:justify-self-end">
                {t.discover.description}
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {exploreItems.map((item) => (
                <a
                  key={item.id}
                  href={
                    item.id === "community"
                      ? `/${locale}/club`
                      : `#${item.id}`
                  }
                  className="md3-state-layer group relative isolate flex min-h-[260px] flex-col overflow-hidden rounded-2xl border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-lowest)] p-7 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--md-sys-color-primary)] sm:min-h-[300px] sm:p-9"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-8 -right-2 select-none text-[10rem] leading-none opacity-[0.055] transition-all duration-500 group-hover:rotate-6 group-hover:scale-[1.03] group-hover:opacity-[0.12] sm:text-[12rem]"
                  >
                    {item.icon}
                  </div>

                  <div className="relative flex items-start justify-between">
                    <div
                      className="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-xl border border-white/30 text-4xl transition-transform duration-300 group-hover:scale-[1.03]"
                      style={{
                        backgroundColor:
                          "var(--md-sys-color-secondary-container)",
                        color:
                          "var(--md-sys-color-on-secondary-container)",
                      }}
                    >
                      {item.icon}
                    </div>

                    <span
                      className="rounded-full border px-3 py-1.5 text-xs font-bold tracking-[0.18em]"
                      style={{
                        borderColor:
                          "var(--md-sys-color-outline-variant)",
                        color:
                          "var(--md-sys-color-on-surface-variant)",
                      }}
                    >
                      {item.number}
                    </span>
                  </div>

                  <div className="relative mt-8">
                    <p
                      className="mb-2 text-[10px] font-bold tracking-[0.24em] sm:text-xs"
                      style={{ color: item.color }}
                    >
                      GCGS · EXPLORE
                    </p>

                    <h3 className="md3-title text-2xl transition-colors duration-200 group-hover:text-[var(--md-sys-color-primary)] sm:text-3xl">
                      {item.title}
                    </h3>

                    <p className="mt-3 max-w-md text-sm leading-7 text-[var(--md-sys-color-on-surface-variant)] sm:text-base">
                      {item.description}
                    </p>
                  </div>

                  <div className="relative mt-auto flex items-center justify-between pt-8">
                    <span className="inline-flex items-center gap-2 text-sm font-bold text-[var(--md-sys-color-primary)]">
                      {t.common.explore}
                      <span
                        aria-hidden="true"
                        className="h-px w-6 origin-left transition-transform duration-300 group-hover:scale-x-150"
                        style={{ backgroundColor: item.color }}
                      />
                    </span>

                    <span
                      className="flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300 group-hover:translate-x-1"
                      style={{
                        backgroundColor:
                          "var(--md-sys-color-secondary-container)",
                        color: "var(--md-sys-color-on-surface)",
                      }}
                    >
                      <ArrowRight size={19} aria-hidden="true" />
                    </span>
                  </div>

                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                    style={{ backgroundColor: item.color }}
                  />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Four main modules */}
        {contentSections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            aria-labelledby={`${section.id}-heading`}
            className="scroll-mt-24 border-b border-[var(--md-sys-color-outline-variant)] py-16 sm:py-20"
          >
            <div className="mx-auto max-w-7xl px-5 lg:px-8">
              <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
                <div>
                  <p className="text-sm font-bold tracking-widest text-[var(--md-sys-color-primary)]">
                    DISCOVER · {section.number}
                  </p>

                  <div
                    aria-hidden="true"
                    className="mt-6 flex h-16 w-16 items-center justify-center rounded-2xl text-4xl"
                    style={{
                      backgroundColor:
                        "var(--md-sys-color-tertiary-container)",
                      color:
                        "var(--md-sys-color-on-tertiary-container)",
                    }}
                  >
                    {section.icon}
                  </div>

                  <h2
                    id={`${section.id}-heading`}
                    className="md3-headline mt-7 font-semibold tracking-tight"
                  >
                    {section.title}
                  </h2>

                  <p className="md3-body mt-5 max-w-xl text-base leading-8 text-[var(--md-sys-color-on-surface-variant)]">
                    {section.description}
                  </p>

                  {section.id === "encyclopedia" ||
                  section.id === "music-theory" ||
                  section.id === "community" ? (
                    <Link
                      href={
                        section.id === "encyclopedia"
                          ? `/${locale}/encyclopedia`
                          : section.id === "music-theory"
                            ? `/${locale}/music-theory`
                            : `/${locale}/club`
                      }
                      className="mt-7 md3-state-layer inline-flex items-center gap-3 rounded-full bg-[var(--md-sys-color-secondary-container)] px-5 py-3 text-sm font-semibold text-[var(--md-sys-color-on-secondary-container)] transition-all hover:gap-4"
                    >
                      {t.common.learnMore}
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  ) : (
                    <Link
                      href={`/${locale}/music`}
                      className="mt-7 md3-state-layer inline-flex items-center gap-3 rounded-full bg-[var(--md-sys-color-secondary-container)] px-5 py-3 text-sm font-semibold text-[var(--md-sys-color-on-secondary-container)] transition-all hover:gap-4"
                    >
                      {t.common.learnMore}
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  )}
                </div>

                {section.id === "encyclopedia" ? (
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
                    {featuredSingers.map((singer, index) => {
                      const theme = getSingerTheme(singer.themeId);

                      return (
                        <Link
                          key={singer.id}
                          href={`/${locale}/encyclopedia/${singer.id}`}
                          className="md3-state-layer group relative flex min-h-[260px] flex-col overflow-hidden rounded-2xl border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-lowest)] p-4 transition-colors duration-200 sm:min-h-[290px] sm:p-5"
                          style={{
                            backgroundColor:
                              "var(--md-sys-color-surface-container-low)",
                          }}
                        >
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-25 blur-3xl transition-opacity group-hover:opacity-50"
                            style={{ backgroundColor: theme.seed }}
                          />

                          <div className="relative z-10 flex items-center justify-between">
                            <span className="text-xs font-bold tracking-widest text-[var(--md-sys-color-outline)]">
                              {String(index + 1).padStart(2, "0")}
                            </span>

                            <span
                              className="h-2.5 w-2.5 rounded-full"
                              style={{ backgroundColor: theme.seed }}
                            />
                          </div>

                          <div className="relative z-10 mt-2 flex h-40 items-end justify-center sm:h-48">
                            <SingerArtwork
                              singerId={singer.id}
                              alt={singer.names[locale]}
                              className="relative h-full w-full transition-transform duration-500 group-hover:scale-105"
                              sizes="(max-width: 640px) 42vw, (max-width: 1024px) 25vw, 220px"
                            />
                          </div>

                          <div className="relative z-10 mt-3">
                            <p className="truncate text-[10px] font-bold tracking-wider text-[var(--md-sys-color-on-surface-variant)] sm:text-xs">
                              {singer.romanizedName}
                            </p>

                            <h3 className="mt-1 truncate text-lg font-semibold tracking-tight sm:text-xl">
                              {singer.names[locale]}
                            </h3>

                            <p
                              className="mt-1 text-xs font-semibold"
                              style={{ color: theme.seed }}
                            >
                              {singer.category[locale]}
                            </p>
                          </div>

                          <div className="relative z-10 mt-auto flex items-center justify-end pt-3">
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] transition-transform group-hover:translate-x-1">
                              <ArrowRight
                                size={16}
                                aria-hidden="true"
                              />
                            </span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                ) : section.id === "music" ? (
                  <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {featuredSongs.map((song, index) => (
                      <Link
                        key={song.id}
                        href={`/${locale}/music/${song.id}`}
                        className="md3-state-layer group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-lowest)] transition-colors duration-200 hover:border-[var(--md-sys-color-primary)]"
                      >
                        <div className="relative overflow-hidden">
                          <SongArtwork
                            src={song.cover}
                            alt={`${song.title} cover`}
                            className="aspect-[16/9] w-full transition-transform duration-300 group-hover:scale-[1.02]"
                          />

                          <span className="absolute left-3 top-3 rounded-full bg-[var(--md-sys-color-surface)]/90 px-3 py-1.5 text-[10px] font-bold tracking-widest text-[var(--md-sys-color-on-surface)] backdrop-blur-sm">
                            MUSIC · {String(index + 1).padStart(2, "0")}
                          </span>
                        </div>

                        <div className="flex flex-1 flex-col p-5">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[var(--md-sys-color-primary)]">
                            {song.engines.join(" / ")}
                            <span className="text-[var(--md-sys-color-outline)]">
                              ·
                            </span>
                            {song.language === "ja"
                              ? locale === "zh-CN"
                                ? "日语"
                                : locale === "ja"
                                  ? "日本語"
                                  : "Japanese"
                              : song.language === "zh"
                                ? locale === "zh-CN"
                                  ? "中文"
                                  : locale === "ja"
                                    ? "中国語"
                                    : "Chinese"
                                : song.language === "en"
                                  ? locale === "zh-CN"
                                    ? "英语"
                                    : locale === "ja"
                                      ? "英語"
                                      : "English"
                                  : locale === "zh-CN"
                                    ? "其他"
                                    : locale === "ja"
                                      ? "その他"
                                      : "Other"}
                          </div>

                          <h3 className="mt-3 text-xl font-bold leading-snug tracking-tight transition-colors group-hover:text-[var(--md-sys-color-primary)]">
                            {song.title}
                          </h3>

                          <p className="mt-2 line-clamp-2 text-sm leading-6 text-[var(--md-sys-color-on-surface-variant)]">
                            {song.description[locale]}
                          </p>

                          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[var(--md-sys-color-outline-variant)] pt-4 mt-5">
                            <span className="min-w-0 truncate text-xs text-[var(--md-sys-color-on-surface-variant)]">
                              {song.creators.join(" / ")}
                            </span>

                            <span className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold text-[var(--md-sys-color-primary)]">
                              <CalendarDays
                                size={13}
                                aria-hidden="true"
                              />
                              {song.releaseDate}
                            </span>
                          </div>

                          <div className="mt-4 flex items-center justify-end">
                            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] transition-transform group-hover:translate-x-1">
                              <ArrowRight
                                size={17}
                                aria-hidden="true"
                              />
                            </span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : section.id === "music-theory" ? (
                  <div className="grid grid-cols-2 gap-4 sm:gap-5">
                    {section.labels.map((label, index) => (
                      <Link
                        key={label}
                        href={`/${locale}/music-theory`}
                        className="md3-state-layer group relative flex min-h-44 flex-col justify-between overflow-hidden rounded-2xl border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-lowest)] p-5 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--md-sys-color-primary)] sm:min-h-52 sm:p-7"
                      >
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -right-3 -top-8 select-none font-serif text-8xl opacity-[0.07] transition-transform duration-300 group-hover:rotate-12 group-hover:scale-[1.03]"
                          style={{ color: section.color }}
                        >
                          {["𝄞", "♫", "♬", "♩"][index]}
                        </div>

                        <div className="relative flex items-center justify-between">
                          <span
                            className="text-3xl font-semibold tracking-tight"
                            style={{ color: section.color }}
                          >
                            0{index + 1}
                          </span>
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: section.color }}
                          />
                        </div>

                        <div className="relative mt-8">
                          <h3 className="text-base font-bold leading-snug sm:text-xl">
                            {label}
                          </h3>
                          <div
                            className="mt-4 h-1 w-9 rounded-full transition-all duration-300 group-hover:w-16"
                            style={{ backgroundColor: section.color }}
                          />
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : section.id === "community" ? (
                  <div className="grid grid-cols-2 gap-4 sm:gap-5">
                    {section.labels.map((label, index) => (
                      <Link
                        key={label}
                        href={`/${locale}/club`}
                        className="md3-state-layer group relative flex min-h-44 flex-col justify-between overflow-hidden rounded-2xl border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-lowest)] p-5 transition-colors duration-200 sm:min-h-52 sm:p-7"
                      >
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -right-5 -top-7 h-28 w-28 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-40"
                          style={{ backgroundColor: section.color }}
                        />

                        <div className="relative flex items-center justify-between">
                          <span
                            className="text-3xl font-bold"
                            style={{ color: section.color }}
                          >
                            0{index + 1}
                          </span>
                          <span className="text-2xl opacity-70">
                            {["✦", "◈", "♫", "✿"][index]}
                          </span>
                        </div>

                        <div className="relative mt-8">
                          <h3 className="text-base font-bold leading-snug sm:text-xl">
                            {label}
                          </h3>

                          <div className="mt-4 flex items-center justify-between">
                            <span className="text-[10px] font-bold tracking-widest text-[var(--md-sys-color-on-surface-variant)]">
                              GCGS CLUB
                            </span>
                            <ArrowRight
                              size={17}
                              className="transition-transform duration-300 group-hover:translate-x-1"
                              aria-hidden="true"
                            />
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </section>
        ))}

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
