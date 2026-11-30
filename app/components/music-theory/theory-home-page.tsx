"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  GraduationCap,
  Library,
  Music2,
  PlayCircle,
} from "lucide-react";

import type { Locale } from "../../lib/i18n";
import {
  courseStages,
  getAllCourseLessons,
  getCourseEstimatedMinutes,
  getCourseLessonCount,
} from "../../lib/music-theory/courses";
import {
  loadCourseProgress,
} from "../../lib/music-theory/progress";
import type { CourseProgress } from "../../lib/music-theory/types";

import { CourseCard } from "./course-card";

type TheoryHomePageProps = {
  locale: Locale;
};

const copy = {
  "zh-CN": {
    eyebrow: "从基础到原创",
    title: "Music Theory",
    subtitle: "音乐理论学习中心",
    description:
      "从认识声音与音符开始，逐步学习和声、作曲、编曲、Vocaloid 调声和音乐制作，最终完成属于自己的原创歌曲。",
    startLearning: "开始学习",
    glossary: "音乐术语词典",
    curriculum: "系统课程",
    curriculumDescription: "六个阶段，循序渐进地建立完整的音乐知识体系。",
    totalLessons: "全部课程",
    estimatedTime: "预计学习时间",
    stages: "学习阶段",
    progressTitle: "我的学习进度",
    progressDescription: "学习进度保存在当前浏览器中。",
    completed: "已完成课程",
    remaining: "继续积累",
    continueTitle: "继续上次的学习",
    continueDescription: "从你上次访问的课程继续。",
    continueButton: "继续学习",
    noRecent: "还没有学习记录",
    noRecentDescription: "选择一个阶段，从第一节课开始你的音乐理论之旅。",
    explore: "浏览课程",
    outcomes: "完成本阶段后，你将能够",
    minutes: "分钟",
    hours: "小时",
    footer: "循序渐进地学习，认真聆听，大胆创作。",
  },
  en: {
    eyebrow: "From fundamentals to your own music",
    title: "Music Theory",
    subtitle: "A structured learning space",
    description:
      "Start with sound and musical notes, then explore harmony, composition, arrangement, Vocaloid tuning, and music production. Your journey ends with an original song of your own.",
    startLearning: "Start learning",
    glossary: "Music glossary",
    curriculum: "Structured curriculum",
    curriculumDescription:
      "Six progressive stages designed to build your musical knowledge step by step.",
    totalLessons: "Total lessons",
    estimatedTime: "Estimated study time",
    stages: "Learning stages",
    progressTitle: "My learning progress",
    progressDescription: "Your progress is saved in this browser.",
    completed: "Lessons completed",
    remaining: "Keep it going",
    continueTitle: "Continue where you left off",
    continueDescription: "Pick up from the lesson you last visited.",
    continueButton: "Continue learning",
    noRecent: "No learning activity yet",
    noRecentDescription:
      "Choose a stage and begin your music theory journey with its first lesson.",
    explore: "Explore courses",
    outcomes: "By the end of this stage, you will be able to",
    minutes: "min",
    hours: "hrs",
    footer: "Learn step by step. Listen closely. Create boldly.",
  },
  ja: {
    eyebrow: "基礎からオリジナル楽曲へ",
    title: "Music Theory",
    subtitle: "音楽理論の学習センター",
    description:
      "音と音符の基礎から始め、和声・作曲・編曲・VOCALOID調声・音楽制作を段階的に学び、最後には自分だけのオリジナル楽曲を完成させましょう。",
    startLearning: "学習を始める",
    glossary: "音楽用語辞典",
    curriculum: "体系的なカリキュラム",
    curriculumDescription:
      "6つのステージを通して、音楽の知識を段階的に身につけます。",
    totalLessons: "総レッスン数",
    estimatedTime: "学習時間の目安",
    stages: "学習ステージ",
    progressTitle: "学習の進捗",
    progressDescription: "学習の進捗はこのブラウザに保存されます。",
    completed: "完了したレッスン",
    remaining: "この調子で続けましょう",
    continueTitle: "前回の続きから学習",
    continueDescription: "最後に訪問したレッスンから再開できます。",
    continueButton: "学習を続ける",
    noRecent: "学習履歴はまだありません",
    noRecentDescription:
      "ステージを選び、最初のレッスンから音楽理論を学び始めましょう。",
    explore: "コースを見る",
    outcomes: "このステージを終えると、次のことができるようになります",
    minutes: "分",
    hours: "時間",
    footer: "一歩ずつ学び、よく聴き、大胆に創作しましょう。",
  },
} satisfies Record<Locale, Record<string, string>>;

function formatDuration(minutes: number, locale: Locale): string {
  const t = copy[locale];

  if (minutes >= 60) {
    const hours = Math.floor(minutes / 60);
    const remaining = minutes % 60;

    if (remaining === 0) {
      return `${hours} ${t.hours}`;
    }

    return `${hours} ${t.hours} ${remaining} ${t.minutes}`;
  }

  return `${minutes} ${t.minutes}`;
}

export function TheoryHomePage({ locale }: TheoryHomePageProps) {
  const t = copy[locale];

  const [progress, setProgress] = useState<CourseProgress>({
    completedLessons: [],
    lastVisitedLesson: null,
  });
  const [progressReady, setProgressReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setProgress(loadCourseProgress());
      setProgressReady(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const allLessons = getAllCourseLessons();
  const totalLessons = getCourseLessonCount();
  const totalMinutes = getCourseEstimatedMinutes();

  const completedCount = progress.completedLessons.filter((id) =>
    allLessons.some((lesson) => lesson.id === id),
  ).length;

  const completion = totalLessons > 0
    ? Math.min(100, Math.round((completedCount / totalLessons) * 100))
    : 0;

  const recentLesson = (() => {
    if (!progress.lastVisitedLesson) {
      return null;
    }

    for (const stage of courseStages) {
      const lesson = stage.lessons.find(
        (item) => item.id === progress.lastVisitedLesson,
      );

      if (lesson) {
        return { lesson, stage };
      }
    }

    return null;
  })();

  const firstStage = courseStages[0];
  const firstLesson = firstStage?.lessons[0];

  return (
    <main
      className="min-h-screen"
      style={{
        background: "var(--md-sys-color-background)",
        color: "var(--md-sys-color-on-background)",
      }}
    >
      <div className="mx-auto w-full max-w-7xl px-5 pb-20 pt-8 sm:px-8 lg:px-10">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-2 text-sm"
          style={{ color: "var(--md-sys-color-on-surface-variant)" }}
        >
          <Link href={`/${locale}`} className="transition-colors hover:underline">
            GCGS Vocaloid Club
          </Link>
          <span aria-hidden="true">/</span>
          <span style={{ color: "var(--md-sys-color-on-surface)" }}>
            {t.title}
          </span>
        </nav>

        <section
          className="relative isolate overflow-hidden rounded-[32px] px-6 py-10 sm:px-10 sm:py-14 lg:px-14"
          style={{
            background: "var(--md-sys-color-primary-container)",
            color: "var(--md-sys-color-on-primary-container)",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full opacity-30 blur-3xl"
            style={{ background: "var(--md-sys-color-primary)" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 right-1/4 h-64 w-64 rounded-full opacity-20 blur-3xl"
            style={{ background: "var(--md-sys-color-tertiary)" }}
          />

          <div className="relative max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-current/20 px-3 py-1.5 text-xs font-semibold">
              <Music2 size={14} />
              {t.eyebrow}
            </div>

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {t.title}
            </h1>
            <p className="mt-3 text-lg font-semibold opacity-90 sm:text-xl">
              {t.subtitle}
            </p>
            <p className="mt-5 max-w-2xl text-sm leading-7 opacity-85 sm:text-base sm:leading-8">
              {t.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#curriculum"
                className="inline-flex min-h-12 items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-90"
                style={{
                  background: "var(--md-sys-color-primary)",
                  color: "var(--md-sys-color-on-primary)",
                }}
              >
                <GraduationCap size={18} />
                {t.startLearning}
                <ArrowRight size={17} />
              </a>

              <Link
                href={`/${locale}/music-theory/glossary`}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-current/30 px-5 py-3 text-sm font-semibold transition-colors hover:bg-black/5"
              >
                <Library size={18} />
                {t.glossary}
              </Link>
            </div>
          </div>
        </section>

        <section
          aria-label={t.progressTitle}
          className="mt-7 grid gap-4 sm:grid-cols-3"
        >
          <div
            className="rounded-3xl p-5"
            style={{ background: "var(--md-sys-color-surface-container)" }}
          >
            <div
              className="mb-3 flex items-center gap-2 text-sm"
              style={{ color: "var(--md-sys-color-on-surface-variant)" }}
            >
              <BookOpen size={17} />
              {t.totalLessons}
            </div>
            <p className="text-3xl font-bold tabular-nums">{totalLessons}</p>
          </div>

          <div
            className="rounded-3xl p-5"
            style={{ background: "var(--md-sys-color-surface-container)" }}
          >
            <div
              className="mb-3 flex items-center gap-2 text-sm"
              style={{ color: "var(--md-sys-color-on-surface-variant)" }}
            >
              <Clock3 size={17} />
              {t.estimatedTime}
            </div>
            <p className="text-3xl font-bold tabular-nums">
              {formatDuration(totalMinutes, locale)}
            </p>
          </div>

          <div
            className="rounded-3xl p-5"
            style={{ background: "var(--md-sys-color-surface-container)" }}
          >
            <div
              className="mb-3 flex items-center gap-2 text-sm"
              style={{ color: "var(--md-sys-color-on-surface-variant)" }}
            >
              <GraduationCap size={17} />
              {t.stages}
            </div>
            <p className="text-3xl font-bold tabular-nums">
              {courseStages.length}
            </p>
          </div>
        </section>

        <section
          className="mt-10 rounded-[28px] border p-6 sm:p-8"
          style={{
            background: "var(--md-sys-color-surface-container-low)",
            borderColor: "var(--md-sys-color-outline-variant)",
          }}
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold">{t.progressTitle}</h2>
              <p
                className="mt-2 text-sm"
                style={{ color: "var(--md-sys-color-on-surface-variant)" }}
              >
                {t.progressDescription}
              </p>
            </div>
            <span
              className="text-2xl font-bold tabular-nums"
              style={{ color: "var(--md-sys-color-primary)" }}
            >
              {progressReady ? `${completion}%` : "—"}
            </span>
          </div>

          <div
            className="mt-5 h-3 overflow-hidden rounded-full"
            style={{ background: "var(--md-sys-color-surface-container-highest)" }}
            role="progressbar"
            aria-label={t.progressTitle}
            aria-valuenow={progressReady ? completion : 0}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: progressReady ? `${completion}%` : "0%",
                background: "var(--md-sys-color-primary)",
              }}
            />
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
            <span style={{ color: "var(--md-sys-color-on-surface-variant)" }}>
              {progressReady ? `${completedCount} / ${totalLessons} ${t.completed}` : " "}
            </span>
            <span
              className="font-medium"
              style={{ color: "var(--md-sys-color-primary)" }}
            >
              {t.remaining}
            </span>
          </div>
        </section>

        <section className="mt-10">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p
                className="mb-2 text-xs font-bold uppercase tracking-[0.18em]"
                style={{ color: "var(--md-sys-color-primary)" }}
              >
                {t.eyebrow}
              </p>
              <h2 className="text-2xl font-bold sm:text-3xl">
                {t.curriculum}
              </h2>
              <p
                className="mt-2 text-sm leading-6"
                style={{ color: "var(--md-sys-color-on-surface-variant)" }}
              >
                {t.curriculumDescription}
              </p>
            </div>
          </div>

          <div
            id="curriculum"
            className="grid scroll-mt-8 gap-5 md:grid-cols-2 xl:grid-cols-3"
          >
            {courseStages.map((stage) => {
              const completedInStage = stage.lessons.filter((lesson) =>
                progress.completedLessons.includes(lesson.id),
              ).length;

              return (
                <CourseCard
                  key={stage.id}
                  stage={stage}
                  locale={locale}
                  completedCount={completedInStage}
                />
              );
            })}
          </div>
        </section>

        <section
          className="mt-10 overflow-hidden rounded-[28px] border p-6 sm:p-8"
          style={{
            background: "var(--md-sys-color-surface-container)",
            borderColor: "var(--md-sys-color-outline-variant)",
          }}
        >
          <div className="flex items-start gap-4">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
              style={{
                background: "var(--md-sys-color-secondary-container)",
                color: "var(--md-sys-color-on-secondary-container)",
              }}
            >
              <PlayCircle size={25} />
            </div>

            <div className="min-w-0 flex-1">
              <h2 className="text-lg font-bold">{t.continueTitle}</h2>
              <p
                className="mt-2 text-sm leading-6"
                style={{ color: "var(--md-sys-color-on-surface-variant)" }}
              >
                {t.continueDescription}
              </p>

              {recentLesson ? (
                <div className="mt-5">
                  <p
                    className="text-xs font-medium"
                    style={{ color: "var(--md-sys-color-primary)" }}
                  >
                    {recentLesson.stage.title[locale]}
                  </p>
                  <p className="mt-1 font-semibold">
                    {recentLesson.lesson.title[locale]}
                  </p>
                  <Link
                    href={`/${locale}/music-theory/${recentLesson.stage.id}/${recentLesson.lesson.id}`}
                    className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
                    style={{
                      background: "var(--md-sys-color-primary)",
                      color: "var(--md-sys-color-on-primary)",
                    }}
                  >
                    {t.continueButton}
                    <ArrowRight size={17} />
                  </Link>
                </div>
              ) : (
                <div className="mt-5">
                  <p
                    className="text-sm"
                    style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                  >
                    {t.noRecentDescription}
                  </p>
                  {firstLesson && (
                    <Link
                      href={`/${locale}/music-theory/${firstStage.id}/${firstLesson.id}`}
                      className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
                      style={{
                        background: "var(--md-sys-color-primary)",
                        color: "var(--md-sys-color-on-primary)",
                      }}
                    >
                      {t.explore}
                      <ArrowRight size={17} />
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        <footer
          className="mt-12 border-t pt-7 text-center text-sm"
          style={{
            borderColor: "var(--md-sys-color-outline-variant)",
            color: "var(--md-sys-color-on-surface-variant)",
          }}
        >
          <div className="mb-2 flex items-center justify-center gap-2">
            <CheckCircle2 size={16} />
            {t.footer}
          </div>
          <span>© 2026 归悟（KweiWu）</span>
        </footer>
      </div>
    </main>
  );
}
