import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CoursePage } from "../../../components/music-theory/course-page";
import { isLocale } from "../../../lib/i18n";
import type { Locale } from "../../../lib/i18n";
import {
  courseStages,
  getCourseStageById,
} from "../../../lib/music-theory/courses";

type RouteParams = {
  locale: string;
  category: string;
};

export function generateStaticParams() {
  return courseStages.map((stage) => ({
    category: stage.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<RouteParams>;
}): Promise<Metadata> {
  const { locale, category } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  const stage = getCourseStageById(category);

  if (!stage) {
    return {};
  }

  const title = `${stage.title[locale]} | GCGS Vocaloid Club`;
  const description = stage.description[locale];

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      siteName: "GCGS Vocaloid Club",
    },
  };
}

async function CourseStageContent({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const { locale, category } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const stage = getCourseStageById(category);

  if (!stage) {
    notFound();
  }

  return <CoursePage stage={stage} locale={locale as Locale} />;
}

function CourseStageFallback() {
  return (
    <main className="min-h-screen bg-[var(--md-sys-color-background)] px-5 py-16 text-[var(--md-sys-color-on-background)]">
      <div className="mx-auto max-w-6xl animate-pulse">
        <div className="h-5 w-40 rounded-full bg-[var(--md-sys-color-surface-container-high)]" />

        <div className="mt-10 rounded-[2rem] bg-[var(--md-sys-color-surface-container-low)] p-8 sm:p-12">
          <div className="h-5 w-28 rounded-full bg-[var(--md-sys-color-surface-container-high)]" />
          <div className="mt-6 h-10 max-w-md rounded-xl bg-[var(--md-sys-color-surface-container-high)]" />
          <div className="mt-5 h-4 max-w-2xl rounded-full bg-[var(--md-sys-color-surface-container-high)]" />
          <div className="mt-3 h-4 max-w-xl rounded-full bg-[var(--md-sys-color-surface-container-high)]" />
        </div>
      </div>
    </main>
  );
}

export default function CourseStageRoute({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  return (
    <Suspense fallback={<CourseStageFallback />}>
      <CourseStageContent params={params} />
    </Suspense>
  );
}
