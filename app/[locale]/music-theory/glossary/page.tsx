import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { GlossaryPage } from "../../../components/music-theory/glossary-page";
import { isLocale, locales, type Locale } from "../../../lib/i18n";

const metadataByLocale: Record<
  Locale,
  { title: string; description: string }
> = {
  "zh-CN": {
    title: "音乐术语词典 | GCGS Vocaloid Club",
    description:
      "速查乐理基础、和声、编曲、歌声合成与音乐制作中的常见音乐术语及释义。",
  },
  en: {
    title: "Music Glossary | GCGS Vocaloid Club",
    description:
      "Quick reference for common music theory, harmony, arrangement, vocal synthesis, and production terms.",
  },
  ja: {
    title: "音楽用語辞典 | GCGS Vocaloid Club",
    description:
      "音楽の基礎、和声、編曲、歌声合成、音楽制作で使われる代表的な音楽用語をまとめた辞典です。",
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
      canonical: `/${locale}/music-theory/glossary`,
      languages: {
        "zh-CN": "/zh-CN/music-theory/glossary",
        en: "/en/music-theory/glossary",
        ja: "/ja/music-theory/glossary",
        "x-default": "/zh-CN/music-theory/glossary",
      },
    },
    openGraph: {
      title: metadata.title,
      description: metadata.description,
      type: "website",
      url: `/${locale}/music-theory/glossary`,
      siteName: "GCGS Vocaloid Club",
    },
  };
}

export default async function MusicTheoryGlossaryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return <GlossaryPage locale={locale} />;
}
