import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { TheoryHomePage } from "../../components/music-theory/theory-home-page";
import { isLocale, locales, type Locale } from "../../lib/i18n";

const metadataByLocale: Record<
  Locale,
  { title: string; description: string }
> = {
  "zh-CN": {
    title: "音乐理论课程 | GCGS Vocaloid Club",
    description:
      "从零基础学习音乐基础、和声、作曲、编曲、Vocaloid 调声和音乐制作，完成属于自己的原创歌曲。",
  },
  en: {
    title: "Music Theory | GCGS Vocaloid Club",
    description:
      "Learn music fundamentals, harmony, composition, arrangement, Vocaloid tuning, and music production through a structured course.",
  },
  ja: {
    title: "音楽理論コース | GCGS Vocaloid Club",
    description:
      "音楽の基礎、和声、作曲、編曲、VOCALOID調声、音楽制作を体系的に学び、オリジナル楽曲を完成させましょう。",
  },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  const metadata = metadataByLocale[locale];

  return {
    title: metadata.title,
    description: metadata.description,
    alternates: {
      canonical: `/${locale}/music-theory`,
      languages: {
        "zh-CN": "/zh-CN/music-theory",
        en: "/en/music-theory",
        ja: "/ja/music-theory",
        "x-default": "/zh-CN/music-theory",
      },
    },
    openGraph: {
      title: metadata.title,
      description: metadata.description,
      type: "website",
      url: `/${locale}/music-theory`,
      siteName: "GCGS Vocaloid Club",
    },
  };
}

export default async function MusicTheoryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return <TheoryHomePage locale={locale} />;
}
