import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LessonPage } from "../../../../components/music-theory/lesson-page";
import { isLocale } from "../../../../lib/i18n";
import type { Locale } from "../../../../lib/i18n";

import {
  courseStages,
  getLessonNavigation,
} from "../../../../lib/music-theory/courses";

import {
  getLessonContentById,
} from "../../../../lib/music-theory/lesson-content";

type RouteParams = {
  locale: string;
  category: string;
  lesson: string;
};

export function generateStaticParams() {
  return courseStages.flatMap((stage) =>
    stage.lessons.map((lesson) => ({
      category: stage.id,
      lesson: lesson.id,
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<RouteParams>;
}): Promise<Metadata> {
  const { locale, category, lesson } = await params;

  if (!isLocale(locale)) return {};

  const navigation = getLessonNavigation(category, lesson);

  if (!navigation) return {};

  const courseLesson = navigation.stage.lessons.find(
    (item) => item.id === lesson,
  );

  if (!courseLesson) return {};

  return {
    title: `${courseLesson.title[locale]} | Music Theory`,
    description: courseLesson.description[locale],
  };
}

async function LessonRouteContent({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const { locale, category, lesson } = await params;

  if (!isLocale(locale)) notFound();

  const navigation = getLessonNavigation(category, lesson);

  if (!navigation) notFound();

  const courseLesson = navigation.stage.lessons.find(
    (item) => item.id === lesson,
  );

  if (!courseLesson) notFound();

  const content = getLessonContentById(lesson);

  if (!content) notFound();

  return (
    <LessonPage
      locale={locale as Locale}
      stage={navigation.stage}
      lesson={courseLesson}
      content={content}
      navigation={navigation}
    />
  );
}

function LessonPageFallback() {
  return (
    <main className="mx-auto min-h-[60vh] w-full max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div
        className="animate-pulse space-y-6 rounded-3xl p-8"
        style={{
          background: "var(--md-sys-color-surface-container-low)",
        }}
      >
        <div
          className="h-4 w-32 rounded-full"
          style={{ background: "var(--md-sys-color-surface-container-highest)" }}
        />
        <div
          className="h-10 w-3/4 rounded-xl"
          style={{ background: "var(--md-sys-color-surface-container-highest)" }}
        />
        <div className="space-y-3">
          <div
            className="h-4 w-full rounded-full"
            style={{ background: "var(--md-sys-color-surface-container-highest)" }}
          />
          <div
            className="h-4 w-5/6 rounded-full"
            style={{ background: "var(--md-sys-color-surface-container-highest)" }}
          />
          <div
            className="h-4 w-2/3 rounded-full"
            style={{ background: "var(--md-sys-color-surface-container-highest)" }}
          />
        </div>
      </div>
    </main>
  );
}

export default function LessonRoute({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  return (
    <Suspense fallback={<LessonPageFallback />}>
      <LessonRouteContent params={params} />
    </Suspense>
  );
}