import { notFound } from "next/navigation";

import ClubPage from "@/app/components/club-page";
import {
  getClubPageBlocks,
  getPublishedActivities,
  getPublishedArticles,
  getPublishedMusicWorks,
} from "@/app/lib/notion";

export const instant = false;

const supportedLocales = ["zh-CN", "en", "ja"] as const;

type Locale = (typeof supportedLocales)[number];

type ClubRouteProps = {
  params: Promise<{
    locale: string;
  }>;
};


export default async function ClubRoute({
  params,
}: ClubRouteProps) {
  const { locale } = await params;

  if (!supportedLocales.includes(locale as Locale)) {
    notFound();
  }

  const [
    clubBlocks,
    articles,
    musicWorks,
    activities,
  ] = await Promise.all([
    getClubPageBlocks(),
    getPublishedArticles(),
    getPublishedMusicWorks(),
    getPublishedActivities(),
  ]);

  return (
    <ClubPage
      locale={locale as Locale}
      clubBlocks={clubBlocks}
      articles={articles}
      musicWorks={musicWorks}
      activities={activities}
    />
  );
}
