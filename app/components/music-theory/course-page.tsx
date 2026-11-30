"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  GraduationCap,
  Target,
} from "lucide-react";

import type { Locale } from "../../lib/i18n";
import { courseStages } from "../../lib/music-theory/courses";
import type {
  CourseProgress,
  CourseStage,
} from "../../lib/music-theory/types";
import {
  loadCourseProgress,
  setLastVisitedLesson,
} from "../../lib/music-theory/progress";

type CoursePageProps = {
  stage: CourseStage;
  locale: Locale;
};

const copy = {
  "zh-CN": {
    back: "返回音乐理论",
    stage: "学习阶段",
    lessons: "课程",
    duration: "预计学习时间",
    completed: "已完成",
    objectives: "本阶段学习目标",
    curriculum: "课程目录",
    start: "开始学习",
    continue: "继续学习",
    review: "重新学习",
    previous: "上一阶段",
    next: "下一阶段",
    allStages: "全部课程",
    beginner: "零基础",
    elementary: "初级",
    intermediate: "中级",
    advanced: "进阶",
    minutes: "分钟",
    progress: "阶段完成进度",
    noLessons: "当前阶段还没有课程。",
  },
  en: {
    back: "Back to Music Theory",
    stage: "Learning Stage",
    lessons: "Lessons",
    duration: "Estimated study time",
    completed: "Completed",
    objectives: "Learning Objectives",
    curriculum: "Course Curriculum",
    start: "Start Learning",
    continue: "Continue Learning",
    review: "Review Lesson",
    previous: "Previous Stage",
    next: "Next Stage",
    allStages: "All Courses",
    beginner: "Beginner",
    elementary: "Elementary",
    intermediate: "Intermediate",
    advanced: "Advanced",
    minutes: "min",
    progress: "Stage Progress",
    noLessons: "There are no lessons in this stage yet.",
  },
  ja: {
    back: "音楽理論に戻る",
    stage: "学習ステージ",
    lessons: "レッスン",
    duration: "推定学習時間",
    completed: "完了",
    objectives: "このステージの学習目標",
    curriculum: "レッスン一覧",
    start: "学習を始める",
    continue: "学習を続ける",
    review: "もう一度学習する",
    previous: "前のステージ",
    next: "次のステージ",
    allStages: "すべてのコース",
    beginner: "入門",
    elementary: "初級",
    intermediate: "中級",
    advanced: "上級",
    minutes: "分",
    progress: "ステージの進捗",
    noLessons: "このステージにはまだレッスンがありません。",
  },
} satisfies Record<Locale, Record<string, string>>;

const difficultyKey = {
  beginner: "beginner",
  elementary: "elementary",
  intermediate: "intermediate",
  advanced: "advanced",
} as const;

export function CoursePage({ stage, locale }: CoursePageProps) {
  const t = copy[locale];

  const [progress, setProgress] = useState<CourseProgress>({
    completedLessons: [],
    lastVisitedLesson: null,
  });

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setProgress(loadCourseProgress());
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  const completedCount = stage.lessons.filter((lesson) =>
    progress.completedLessons.includes(lesson.id),
  ).length;

  const completion =
    stage.lessons.length > 0
      ? Math.round((completedCount / stage.lessons.length) * 100)
      : 0;

  const totalMinutes = stage.lessons.reduce(
    (total, lesson) => total + lesson.estimatedMinutes,
    0,
  );

  const stageIndex = courseStages.findIndex(
    (item) => item.id === stage.id,
  );

  const previousStage =
    stageIndex > 0 ? courseStages[stageIndex - 1] : null;

  const nextStage =
    stageIndex >= 0 && stageIndex < courseStages.length - 1
      ? courseStages[stageIndex + 1]
      : null;

  const firstIncompleteLesson = stage.lessons.find(
    (lesson) => !progress.completedLessons.includes(lesson.id),
  );

  const recommendedLesson =
    stage.lessons.find(
      (lesson) => lesson.id === progress.lastVisitedLesson,
    ) ?? firstIncompleteLesson ?? stage.lessons[0];

  const difficultyLabel = (difficulty: keyof typeof difficultyKey) =>
    t[difficultyKey[difficulty]];

  return (
    <main className="min-h-screen bg-[var(--md-sys-color-background)] text-[var(--md-sys-color-on-background)]">
      <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 lg:px-10">
        <Link
          href={`/${locale}/music-theory`}
          className="mb-8 inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-[var(--md-sys-color-primary)] transition-colors hover:bg-[var(--md-sys-color-secondary-container)]"
        >
          <ArrowLeft size={17} />
          {t.back}
        </Link>

        <section className="overflow-hidden rounded-[2rem] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-low)]">
          <div className="p-6 sm:p-9 lg:p-11">
            <div className="mb-6 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[var(--md-sys-color-primary-container)] px-3 py-1 text-xs font-semibold text-[var(--md-sys-color-on-primary-container)]">
                {t.stage} {String(stage.order).padStart(2, "0")}
              </span>
              <span className="rounded-full bg-[var(--md-sys-color-surface-container-high)] px-3 py-1 text-xs font-medium text-[var(--md-sys-color-on-surface-variant)]">
                {stage.lessons.length} {t.lessons}
              </span>
            </div>

            <div className="grid gap-8 lg:grid-cols-[1fr_280px] lg:items-end">
              <div>
                <div className="mb-4 text-5xl" aria-hidden="true">
                  {stage.icon}
                </div>
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                  {stage.title[locale]}
                </h1>
                <p className="mt-4 max-w-2xl text-base leading-8 text-[var(--md-sys-color-on-surface-variant)]">
                  {stage.description[locale]}
                </p>
              </div>

              <div className="rounded-3xl bg-[var(--md-sys-color-surface-container)] p-5">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="text-sm font-medium">
                    {t.progress}
                  </span>
                  <span className="text-2xl font-bold tabular-nums text-[var(--md-sys-color-primary)]">
                    {completion}%
                  </span>
                </div>

                <div
                  className="h-2.5 overflow-hidden rounded-full bg-[var(--md-sys-color-surface-container-highest)]"
                  role="progressbar"
                  aria-label={t.progress}
                  aria-valuenow={completion}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="h-full rounded-full bg-[var(--md-sys-color-primary)] transition-all duration-500"
                    style={{ width: `${completion}%` }}
                  />
                </div>

                <p className="mt-3 text-sm text-[var(--md-sys-color-on-surface-variant)]">
                  {completedCount} / {stage.lessons.length} {t.completed}
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-3 border-t border-[var(--md-sys-color-outline-variant)] pt-6 sm:grid-cols-2">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-[var(--md-sys-color-secondary-container)] p-3 text-[var(--md-sys-color-on-secondary-container)]">
                  <BookOpen size={20} />
                </div>
                <div>
                  <p className="text-xl font-semibold tabular-nums">
                    {stage.lessons.length}
                  </p>
                  <p className="text-sm text-[var(--md-sys-color-on-surface-variant)]">
                    {t.lessons}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-[var(--md-sys-color-tertiary-container)] p-3 text-[var(--md-sys-color-on-tertiary-container)]">
                  <Clock3 size={20} />
                </div>
                <div>
                  <p className="text-xl font-semibold tabular-nums">
                    {totalMinutes} {t.minutes}
                  </p>
                  <p className="text-sm text-[var(--md-sys-color-on-surface-variant)]">
                    {t.duration}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-10">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-2xl bg-[var(--md-sys-color-secondary-container)] p-3 text-[var(--md-sys-color-on-secondary-container)]">
              <Target size={21} />
            </div>
            <h2 className="text-xl font-bold">{t.objectives}</h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {stage.learningOutcomes[locale].map((outcome, index) => (
              <div
                key={`${stage.id}-outcome-${index}`}
                className="flex items-start gap-3 rounded-2xl border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-low)] p-4"
              >
                <CheckCircle2
                  size={19}
                  className="mt-0.5 shrink-0 text-[var(--md-sys-color-primary)]"
                />
                <p className="text-sm leading-6">{outcome}</p>
              </div>
            ))}
          </div>
        </section>

        {recommendedLesson && (
          <section className="mt-10 rounded-3xl bg-[var(--md-sys-color-primary-container)] p-5 text-[var(--md-sys-color-on-primary-container)] sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-medium opacity-80">
                  {t.continue}
                </p>
                <h2 className="mt-1 text-lg font-bold">
                  {recommendedLesson.title[locale]}
                </h2>
              </div>
              <Link
                href={`/${locale}/music-theory/${stage.id}/${recommendedLesson.id}`}
                onClick={() => setLastVisitedLesson(recommendedLesson.id)}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--md-sys-color-primary)] px-5 py-3 text-sm font-semibold text-[var(--md-sys-color-on-primary)] transition-opacity hover:opacity-90"
              >
                {t.continue}
                <ArrowRight size={17} />
              </Link>
            </div>
          </section>
        )}

        <section className="mt-10">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-[var(--md-sys-color-primary)]">
                {t.stage} {String(stage.order).padStart(2, "0")}
              </p>
              <h2 className="mt-1 text-2xl font-bold">{t.curriculum}</h2>
            </div>
            <span className="text-sm text-[var(--md-sys-color-on-surface-variant)]">
              {completedCount}/{stage.lessons.length}
            </span>
          </div>

          <div className="space-y-3">
            {stage.lessons.map((lesson, index) => {
              const isCompleted = progress.completedLessons.includes(
                lesson.id,
              );

              const isLastVisited =
                progress.lastVisitedLesson === lesson.id;

              return (
                <Link
                  key={lesson.id}
                  href={`/${locale}/music-theory/${stage.id}/${lesson.id}`}
                  onClick={() => setLastVisitedLesson(lesson.id)}
                  className="group flex flex-col gap-4 rounded-2xl border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-low)] p-4 transition-colors hover:bg-[var(--md-sys-color-surface-container)] sm:flex-row sm:items-center sm:p-5"
                >
                  <div className="flex items-center gap-4 sm:w-14 sm:shrink-0">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[var(--md-sys-color-surface-container-high)] text-sm font-bold tabular-nums text-[var(--md-sys-color-on-surface-variant)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="sm:hidden">
                      {isCompleted ? (
                        <CheckCircle2
                          size={20}
                          className="text-[var(--md-sys-color-primary)]"
                        />
                      ) : (
                        <GraduationCap
                          size={20}
                          className="text-[var(--md-sys-color-on-surface-variant)]"
                        />
                      )}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold group-hover:text-[var(--md-sys-color-primary)]">
                        {lesson.title[locale]}
                      </h3>
                      {isLastVisited && (
                        <span className="rounded-full bg-[var(--md-sys-color-primary-container)] px-2.5 py-0.5 text-xs font-medium text-[var(--md-sys-color-on-primary-container)]">
                          {t.continue}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm leading-6 text-[var(--md-sys-color-on-surface-variant)]">
                      {lesson.description[locale]}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-[var(--md-sys-color-on-surface-variant)]">
                      <span className="inline-flex items-center gap-1">
                        <Clock3 size={14} />
                        {lesson.estimatedMinutes} {t.minutes}
                      </span>
                      <span className="rounded-full bg-[var(--md-sys-color-surface-container-high)] px-2.5 py-1">
                        {difficultyLabel(lesson.difficulty)}
                      </span>
                    </div>
                  </div>

                  <div className="hidden shrink-0 items-center gap-3 sm:flex">
                    {isCompleted ? (
                      <CheckCircle2
                        size={22}
                        className="text-[var(--md-sys-color-primary)]"
                        aria-label={t.completed}
                      />
                    ) : (
                      <GraduationCap
                        size={22}
                        className="text-[var(--md-sys-color-on-surface-variant)]"
                      />
                    )}
                    <ArrowRight
                      size={19}
                      className="text-[var(--md-sys-color-on-surface-variant)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--md-sys-color-primary)]"
                    />
                  </div>
                </Link>
              );
            })}

            {stage.lessons.length === 0 && (
              <p className="rounded-2xl bg-[var(--md-sys-color-surface-container)] p-6 text-center text-sm text-[var(--md-sys-color-on-surface-variant)]">
                {t.noLessons}
              </p>
            )}
          </div>
        </section>

        <nav
          aria-label="Course stage navigation"
          className="mt-12 grid gap-3 border-t border-[var(--md-sys-color-outline-variant)] pt-6 sm:grid-cols-2"
        >
          {previousStage ? (
            <Link
              href={`/${locale}/music-theory/${previousStage.id}`}
              className="flex items-center gap-3 rounded-2xl border border-[var(--md-sys-color-outline-variant)] p-4 transition-colors hover:bg-[var(--md-sys-color-surface-container)]"
            >
              <ArrowLeft size={19} />
              <span className="min-w-0">
                <span className="block text-xs text-[var(--md-sys-color-on-surface-variant)]">
                  {t.previous}
                </span>
                <span className="block truncate text-sm font-semibold">
                  {previousStage.title[locale]}
                </span>
              </span>
            </Link>
          ) : (
            <Link
              href={`/${locale}/music-theory`}
              className="flex items-center gap-3 rounded-2xl border border-[var(--md-sys-color-outline-variant)] p-4 transition-colors hover:bg-[var(--md-sys-color-surface-container)]"
            >
              <ArrowLeft size={19} />
              <span className="text-sm font-semibold">{t.allStages}</span>
            </Link>
          )}

          {nextStage && (
            <Link
              href={`/${locale}/music-theory/${nextStage.id}`}
              className="flex items-center justify-end gap-3 rounded-2xl border border-[var(--md-sys-color-outline-variant)] p-4 text-right transition-colors hover:bg-[var(--md-sys-color-surface-container)]"
            >
              <span className="min-w-0">
                <span className="block text-xs text-[var(--md-sys-color-on-surface-variant)]">
                  {t.next}
                </span>
                <span className="block truncate text-sm font-semibold">
                  {nextStage.title[locale]}
                </span>
              </span>
              <ArrowRight size={19} />
            </Link>
          )}
        </nav>
      </div>
    </main>
  );
}
