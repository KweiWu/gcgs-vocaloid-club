
"use client";

import { Suspense, useEffect } from "react";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Home,
  Mic2,
  Monitor,
  Moon,
  Sun,
  SlidersHorizontal,
  Users,
  Compass,
} from "lucide-react";

import {
  isLocale,
  localeLabels,
  type Locale,
} from "../lib/i18n";
import { useSingerTheme } from "./theme-provider";

type NavigationItem = {
  id:
    | "home"
    | "discover"
    | "encyclopedia"
    | "musicTheory"
    | "favoriteSinger"
    | "club";
  href: string;
  icon: typeof Home;
};

const translations = {
  "zh-CN": {
    siteName: "GCGS Vocaloid 社团",
    siteDescription: "音乐没有边界。",
    navigation: {
      home: "首页",
      discover: "发现",
      encyclopedia: "虚拟歌手百科",
      musicTheory: "音乐理论",
      favoriteSinger: "我的主题",
      club: "Club",
    },
    primaryNavigation: "主要导航",
    languageSelector: "语言选择",
    colorModeSelector: "颜色模式",
    skipToContent: "跳转到主要内容",
    modes: {
      light: "浅色模式",
      dark: "深色模式",
      system: "跟随系统",
    },
  },
  en: {
    siteName: "GCGS Vocaloid Club",
    siteDescription: "Music has no limits.",
    navigation: {
      home: "Home",
      discover: "Discover",
      encyclopedia: "Encyclopedia",
      musicTheory: "Music Theory",
      favoriteSinger: "My Theme",
      club: "Club",
    },
    primaryNavigation: "Primary navigation",
    languageSelector: "Language selector",
    colorModeSelector: "Color mode",
    skipToContent: "Skip to main content",
    modes: {
      light: "Light mode",
      dark: "Dark mode",
      system: "Follow system",
    },
  },
  ja: {
    siteName: "GCGS Vocaloid Club",
    siteDescription: "音楽に限界はない。",
    navigation: {
      home: "ホーム",
      discover: "見つける",
      encyclopedia: "バーチャルシンガー図鑑",
      musicTheory: "音楽理論",
      favoriteSinger: "マイテーマ",
      club: "クラブ",
    },
    primaryNavigation: "メインナビゲーション",
    languageSelector: "言語選択",
    colorModeSelector: "カラーモード",
    skipToContent: "メインコンテンツへスキップ",
    modes: {
      light: "ライトモード",
      dark: "ダークモード",
      system: "システム設定に従う",
    },
  },
} satisfies Record<
  Locale,
  {
    siteName: string;
    siteDescription: string;
    navigation: Record<
      NavigationItem["id"],
      string
    >;
    primaryNavigation: string;
    languageSelector: string;
    colorModeSelector: string;
    skipToContent: string;
    modes: Record<"light" | "dark" | "system", string>;
  }
>;

function SiteNavigationContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const firstSegment = normalizedPath.split("/")[1];

  const locale: Locale = isLocale(firstSegment)
    ? firstSegment
    : "zh-CN";

  const t = translations[locale];
  const { colorMode, setColorMode } = useSingerTheme();

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // 首页保留原有的单页导航，不重复渲染全局导航。
  if (isLocale(firstSegment) && normalizedPath === `/${firstSegment}`) {
    return <>{children}</>;
  }

  const localizedPath = (targetLocale: Locale) => {
    const segments = normalizedPath.split("/");

    if (isLocale(segments[1])) {
      segments[1] = targetLocale;
    } else {
      segments.splice(1, 0, targetLocale);
    }

    return segments.join("/") || `/${targetLocale}`;
  };

  const navigation: NavigationItem[] = [
    {
      id: "home",
      href: `/${locale}`,
      icon: Home,
    },
    {
      id: "discover",
      href: `/${locale}#discover`,
      icon: Compass,
    },
    {
      id: "encyclopedia",
      href: `/${locale}/encyclopedia`,
      icon: Mic2,
    },
    {
      id: "musicTheory",
      href: `/${locale}/music-theory`,
      icon: BookOpen,
    },
    {
      id: "favoriteSinger",
      href: `/${locale}#my-favorite-singer`,
      icon: SlidersHorizontal,
    },
    {
      id: "club",
      href: `/${locale}/club`,
      icon: Users,
    },
  ];

  const themeModes = [
    {
      id: "light",
      icon: Sun,
    },
    {
      id: "dark",
      icon: Moon,
    },
    {
      id: "system",
      icon: Monitor,
    },
  ] as const;

  const isActive = (item: NavigationItem) => {
    // 首页及首页内部锚点不应在子页面被标记为当前栏目。
    if (
      item.id === "home" ||
      item.id === "discover" ||
      item.id === "favoriteSinger"
    ) {
      return false;
    }

    return (
      normalizedPath === item.href ||
      normalizedPath.startsWith(`${item.href}/`)
    );
  };

  return (
    <div className="min-h-screen">
      <a
        href="#site-main-content"
        className="sr-only z-[100] rounded-full bg-[var(--md-sys-color-primary)] px-5 py-3 font-semibold text-[var(--md-sys-color-on-primary)] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t.skipToContent}
      </a>

      {/* Material 3 顶部应用栏 */}
      <header className="sticky top-0 z-50 border-b border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface)]">
        <div className="flex min-h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link
            href={`/${locale}`}
            className="group flex min-w-0 items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--md-sys-color-primary)]"
            aria-label={t.navigation.home}
          >
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold tracking-tight sm:text-base">
                {t.siteName}
              </span>
              <span className="hidden text-xs text-[var(--md-sys-color-on-surface-variant)] sm:block">
                {t.siteDescription}
              </span>
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {/* 语言切换 */}
            <nav
              aria-label={t.languageSelector}
              className="flex items-center gap-0.5 rounded-full bg-[var(--md-sys-color-surface-container)] p-1"
            >
              {(["zh-CN", "en", "ja"] as Locale[]).map((item) => (
                <Link
                  key={item}
                  href={localizedPath(item)}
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
                </Link>
              ))}
            </nav>

            {/* 浅色 / 深色 / 系统 */}
            <div
              role="group"
              aria-label={t.colorModeSelector}
              className="flex items-center gap-0.5 rounded-full bg-[var(--md-sys-color-surface-container)] p-1"
            >
              {themeModes.map((mode) => {
                const Icon = mode.icon;

                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setColorMode(mode.id)}
                    aria-pressed={colorMode === mode.id}
                    aria-label={t.modes[mode.id]}
                    title={t.modes[mode.id]}
                    className={`md3-state-layer flex h-9 w-9 items-center justify-center rounded-full transition-colors ${
                      colorMode === mode.id
                        ? "bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)]"
                        : "text-[var(--md-sys-color-on-surface-variant)]"
                    }`}
                  >
                    <Icon size={17} aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* 桌面端 Navigation Rail */}
      <aside className="fixed bottom-0 left-0 top-16 z-40 hidden w-20 border-r border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-low)] lg:flex lg:flex-col lg:items-center lg:py-5">
        <nav
          aria-label={t.primaryNavigation}
          className="flex w-full flex-col items-center gap-2 px-2"
        >
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = isActive(item);

            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={active ? "page" : undefined}
                title={t.navigation[item.id]}
                className={`md3-state-layer flex w-full flex-col items-center justify-center gap-1 rounded-2xl px-1 py-3 text-center transition-colors ${
                  active
                    ? "bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]"
                    : "text-[var(--md-sys-color-on-surface-variant)]"
                }`}
              >
                <Icon size={21} aria-hidden="true" />
                <span className="max-w-full text-[10px] font-medium leading-tight">
                  {t.navigation[item.id]}
                </span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* 页面内容区域 */}
      <div
        id="site-main-content"
        className="min-h-[calc(100vh-4rem)] pb-24 lg:pb-0 lg:pl-20"
      >
        {children}
      </div>

      {/* 移动端 Navigation Bar */}
      <nav
        aria-label={t.primaryNavigation}
        className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container)] px-1 pb-[env(safe-area-inset-bottom)] pt-2 lg:hidden"
      >
        <div className="mx-auto grid max-w-2xl grid-cols-6 gap-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = isActive(item);

            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`md3-state-layer flex min-w-0 flex-col items-center justify-center gap-1 rounded-2xl px-0.5 py-1.5 text-center ${
                  active
                    ? "text-[var(--md-sys-color-on-surface)]"
                    : "text-[var(--md-sys-color-on-surface-variant)]"
                }`}
              >
                <span
                  className={`flex h-8 min-w-14 items-center justify-center rounded-full ${
                    active
                      ? "bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)]"
                      : ""
                  }`}
                >
                  <Icon size={19} aria-hidden="true" />
                </span>
                <span className="max-w-full truncate text-[9px] font-medium leading-tight">
                  {t.navigation[item.id]}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export function SiteNavigationShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen">
          {children}
        </div>
      }
    >
      <SiteNavigationContent>{children}</SiteNavigationContent>
    </Suspense>
  );
}
