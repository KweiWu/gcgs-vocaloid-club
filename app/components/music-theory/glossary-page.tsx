"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Library,
  Search,
  X,
} from "lucide-react";

import type { Locale } from "../../lib/i18n";
import {
  glossaryTerms,
  type GlossaryCategory,
} from "../../lib/music-theory/glossary";

type GlossaryPageProps = {
  locale: Locale;
};

type CategoryFilter = "all" | GlossaryCategory;

const categoryOrder: GlossaryCategory[] = [
  "fundamentals",
  "harmony",
  "arrangement",
  "vocal",
  "production",
];

const copy = {
  "zh-CN": {
    back: "返回音乐理论",
    breadcrumbTheory: "Music Theory",
    eyebrow: "音乐理论参考",
    title: "音乐术语词典",
    description:
      "速查乐理基础、和声、编曲、歌声合成与音乐制作中的常见术语，支持按分类筛选与关键词搜索。",
    totalTerms: "收录术语",
    showingPrefix: "当前显示",
    showingSuffix: "条术语",
    searchPlaceholder: "搜索中文、英文、日文术语或释义（如 BPM、和弦、混响）...",
    clearSearch: "清除搜索",
    allCategories: "全部",
    categories: {
      fundamentals: "乐理基础",
      harmony: "和声与旋律",
      arrangement: "编曲与音色",
      vocal: "歌声合成与调声",
      production: "制作与混音",
    },
    emptyTitle: "没有找到匹配的术语",
    emptyDescription: "试试更换关键词，或切换回全部分类查看所有术语。",
    resetFilters: "重置筛选",
    footer: "循序渐进地学习，认真聆听，大胆创作。",
  },
  en: {
    back: "Back to Music Theory",
    breadcrumbTheory: "Music Theory",
    eyebrow: "Music Theory Reference",
    title: "Music Glossary",
    description:
      "Quick reference for common terms across music fundamentals, harmony, arrangement, vocal synthesis, and music production.",
    totalTerms: "Terms",
    showingPrefix: "Showing",
    showingSuffix: "terms",
    searchPlaceholder: "Search terms or definitions (e.g. BPM, Chord, Reverb)...",
    clearSearch: "Clear search",
    allCategories: "All",
    categories: {
      fundamentals: "Fundamentals",
      harmony: "Harmony & Melody",
      arrangement: "Arrangement",
      vocal: "Vocal Synthesis",
      production: "Production & Mixing",
    },
    emptyTitle: "No matching terms found",
    emptyDescription:
      "Try a different keyword or switch back to all categories.",
    resetFilters: "Reset filters",
    footer: "Learn step by step. Listen closely. Create boldly.",
  },
  ja: {
    back: "音楽理論に戻る",
    breadcrumbTheory: "Music Theory",
    eyebrow: "音楽理論リファレンス",
    title: "音楽用語辞典",
    description:
      "音楽の基礎、和声、編曲、歌声合成、音楽制作でよく使われる用語をカテゴリ別・キーワード検索で素早く確認できます。",
    totalTerms: "収録用語",
    showingPrefix: "表示中：",
    showingSuffix: "件",
    searchPlaceholder: "用語や解説を検索（例：BPM、コード、リバーブ）...",
    clearSearch: "検索をクリア",
    allCategories: "すべて",
    categories: {
      fundamentals: "音楽の基礎",
      harmony: "和声・旋律",
      arrangement: "編曲・音色",
      vocal: "歌声合成・調声",
      production: "制作・ミックス",
    },
    emptyTitle: "一致する用語が見つかりませんでした",
    emptyDescription:
      "別のキーワードを試すか、カテゴリを「すべて」に戻してください。",
    resetFilters: "フィルターをリセット",
    footer: "一歩ずつ学び、よく聴き、大胆に創作しましょう。",
  },
} satisfies Record<
  Locale,
  {
    back: string;
    breadcrumbTheory: string;
    eyebrow: string;
    title: string;
    description: string;
    totalTerms: string;
    showingPrefix: string;
    showingSuffix: string;
    searchPlaceholder: string;
    clearSearch: string;
    allCategories: string;
    categories: Record<GlossaryCategory, string>;
    emptyTitle: string;
    emptyDescription: string;
    resetFilters: string;
    footer: string;
  }
>;

export function GlossaryPage({ locale }: GlossaryPageProps) {
  const t = copy[locale];
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all");

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryFilter, number> = {
      all: glossaryTerms.length,
      fundamentals: 0,
      harmony: 0,
      arrangement: 0,
      vocal: 0,
      production: 0,
    };

    for (const item of glossaryTerms) {
      counts[item.category] += 1;
    }

    return counts;
  }, []);

  const filteredTerms = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return glossaryTerms.filter((item) => {
      if (activeCategory !== "all" && item.category !== activeCategory) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      const searchTargets = [
        item.id,
        item.term["zh-CN"],
        item.term.en,
        item.term.ja,
        item.definition[locale],
      ];

      return searchTargets.some((text) =>
        text.toLowerCase().includes(normalizedQuery),
      );
    });
  }, [activeCategory, locale, query]);

  const handleReset = () => {
    setQuery("");
    setActiveCategory("all");
  };

  return (
    <main
      className="min-h-screen"
      style={{
        background: "var(--md-sys-color-background)",
        color: "var(--md-sys-color-on-background)",
      }}
    >
      <div className="mx-auto w-full max-w-7xl px-5 pb-20 pt-8 sm:px-8 lg:px-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 text-sm"
          style={{ color: "var(--md-sys-color-on-surface-variant)" }}
        >
          <Link
            href={`/${locale}`}
            className="transition-colors hover:underline"
          >
            GCGS Vocaloid Club
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href={`/${locale}/music-theory`}
            className="transition-colors hover:underline"
          >
            {t.breadcrumbTheory}
          </Link>
          <span aria-hidden="true">/</span>
          <span style={{ color: "var(--md-sys-color-on-surface)" }}>
            {t.title}
          </span>
        </nav>

        {/* Back button */}
        <Link
          href={`/${locale}/music-theory`}
          className="md3-state-layer md3-button inline-flex min-h-10 items-center gap-2 border border-outline-variant px-4 text-sm font-medium text-on-surface-variant"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          {t.back}
        </Link>

        {/* Hero */}
        <section className="mt-8 border-b border-[var(--md-sys-color-outline-variant)] pb-10 sm:pb-12">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[var(--md-sys-color-primary)]">
            <Library size={15} aria-hidden="true" />
            {t.eyebrow}
          </div>

          <div className="mt-6 max-w-4xl">
            <h1 className="md3-display font-semibold text-on-surface">
              {t.title}
            </h1>

            <p className="md3-body mt-5 text-on-surface-variant sm:text-base">
              {t.description}
            </p>

            <div className="mt-6 flex items-center gap-3 text-sm text-[var(--md-sys-color-on-surface-variant)]">
              <BookOpen
                size={18}
                className="text-[var(--md-sys-color-primary)]"
                aria-hidden="true"
              />
              <span className="text-2xl font-bold tabular-nums text-[var(--md-sys-color-on-surface)]">
                {glossaryTerms.length}
              </span>
              <span>{t.totalTerms}</span>
            </div>
          </div>
        </section>

        {/* Search & Category Filters */}
        <section className="py-8">
          <div className="relative max-w-2xl">
            <Search
              size={18}
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--md-sys-color-on-surface-variant)]"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchPlaceholder}
              className="w-full rounded-full border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-low)] py-3 pl-11 pr-11 text-sm text-[var(--md-sys-color-on-surface)] placeholder:text-[var(--md-sys-color-on-surface-variant)] focus:border-[var(--md-sys-color-primary)] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label={t.clearSearch}
                className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[var(--md-sys-color-on-surface-variant)] transition-colors hover:bg-[var(--md-sys-color-surface-container-high)]"
              >
                <X size={16} aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            className="mt-5 flex flex-wrap gap-2"
            role="tablist"
            aria-label={t.title}
          >
            {(["all", ...categoryOrder] as CategoryFilter[]).map((cat) => {
              const isActive = activeCategory === cat;
              const label =
                cat === "all" ? t.allCategories : t.categories[cat];

              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className="inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors"
                  style={
                    isActive
                      ? {
                          background: "var(--md-sys-color-secondary-container)",
                          color: "var(--md-sys-color-on-secondary-container)",
                          borderColor: "transparent",
                        }
                      : {
                          background: "transparent",
                          color: "var(--md-sys-color-on-surface-variant)",
                          borderColor: "var(--md-sys-color-outline-variant)",
                        }
                  }
                >
                  <span>{label}</span>
                  <span className="text-xs tabular-nums opacity-75">
                    {categoryCounts[cat]}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-5 text-sm text-[var(--md-sys-color-on-surface-variant)]">
            {t.showingPrefix}{" "}
            <span className="font-semibold tabular-nums text-[var(--md-sys-color-on-surface)]">
              {filteredTerms.length}
            </span>{" "}
            {t.showingSuffix}
          </p>
        </section>

        {/* Term list */}
        {filteredTerms.length > 0 ? (
          <section
            aria-label={t.title}
            className="grid grid-cols-1 gap-4 md:grid-cols-2"
          >
            {filteredTerms.map((item) => {
              const primaryTerm = item.term[locale];
              const secondaryTerm =
                locale === "en" ? item.term["zh-CN"] : item.term.en;
              const showSecondary =
                secondaryTerm.toLowerCase() !== primaryTerm.toLowerCase();

              return (
                <article
                  key={item.id}
                  id={item.id}
                  className="scroll-mt-8 rounded-2xl border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-low)] p-6 transition-colors"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h2 className="text-lg font-bold text-[var(--md-sys-color-on-surface)]">
                        {primaryTerm}
                      </h2>
                      {showSecondary && (
                        <p className="mt-1 text-xs font-medium tracking-wide text-[var(--md-sys-color-on-surface-variant)]">
                          {secondaryTerm}
                        </p>
                      )}
                    </div>

                    <span
                      className="rounded-full px-3 py-1 text-xs font-medium"
                      style={{
                        background: "var(--md-sys-color-surface-container-high)",
                        color: "var(--md-sys-color-on-surface-variant)",
                      }}
                    >
                      {t.categories[item.category]}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-6 text-[var(--md-sys-color-on-surface-variant)]">
                    {item.definition[locale]}
                  </p>
                </article>
              );
            })}
          </section>
        ) : (
          <section className="rounded-2xl border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-low)] px-6 py-14 text-center">
            <h2 className="text-lg font-bold text-[var(--md-sys-color-on-surface)]">
              {t.emptyTitle}
            </h2>
            <p className="mt-2 text-sm text-[var(--md-sys-color-on-surface-variant)]">
              {t.emptyDescription}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="md3-state-layer md3-button mt-6 inline-flex min-h-10 cursor-pointer items-center bg-primary px-5 text-sm font-semibold text-on-primary"
            >
              {t.resetFilters}
            </button>
          </section>
        )}

        {/* Footer */}
        <footer className="mt-14 border-t border-[var(--md-sys-color-outline-variant)] pt-7 text-center text-sm text-[var(--md-sys-color-on-surface-variant)]">
          <div className="mb-2 flex items-center justify-center gap-2">
            <CheckCircle2 size={16} aria-hidden="true" />
            {t.footer}
          </div>
          <span>© 2026 归悟（KweiWu）</span>
        </footer>
      </div>
    </main>
  );
}
