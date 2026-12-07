import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, Clock3 } from "lucide-react";

import type { Locale } from "../../lib/i18n";
import type { CourseStage } from "../../lib/music-theory/types";

type CourseCardProps = {
  stage: CourseStage;
  locale: Locale;
  completedCount: number;
};

const labels = {
  "zh-CN": {
    stage: "阶段",
    lessons: "节课程",
    minutes: "分钟",
    completed: "已完成",
    start: "进入学习",
    continue: "继续学习",
  },
  en: {
    stage: "Stage",
    lessons: "lessons",
    minutes: "min",
    completed: "completed",
    start: "Explore stage",
    continue: "Continue learning",
  },
  ja: {
    stage: "ステージ",
    lessons: "レッスン",
    minutes: "分",
    completed: "完了",
    start: "学習を始める",
    continue: "学習を続ける",
  },
} satisfies Record<Locale, Record<string, string>>;

export function CourseCard({
  stage,
  locale,
  completedCount,
}: CourseCardProps) {
  const t = labels[locale];
  const total = stage.lessons.length;
  const completed = Math.min(completedCount, total);
  const percentage =
    total > 0 ? Math.round((completed / total) * 100) : 0;

  const estimatedMinutes = stage.lessons.reduce(
    (sum, item) => sum + item.estimatedMinutes,
    0,
  );

  const isComplete = total > 0 && completed >= total;

  return (
    <article className="flex flex-col gap-5 py-7 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="md3-label rounded-full bg-secondary-container px-3 py-1 text-on-secondary-container">
            {t.stage} {String(stage.order).padStart(2, "0")}
          </span>

          <span className="md3-label inline-flex items-center gap-1 rounded-full bg-surface-container-high px-3 py-1 text-on-surface-variant">
            <BookOpen size={12} aria-hidden="true" />
            {total} {t.lessons}
          </span>

          <span className="md3-label inline-flex items-center gap-1 rounded-full bg-surface-container-high px-3 py-1 text-on-surface-variant">
            <Clock3 size={12} aria-hidden="true" />
            {estimatedMinutes} {t.minutes}
          </span>

          {isComplete ? (
            <span className="md3-label inline-flex items-center gap-1 rounded-full bg-primary-container px-3 py-1 text-on-primary-container">
              <CheckCircle2 size={12} aria-hidden="true" />
              {t.completed}
            </span>
          ) : (
            <span className="text-xs font-medium text-on-surface-variant">
              {completed}/{total} ({percentage}%)
            </span>
          )}
        </div>

        <h3 className="md3-title mt-3 text-on-surface">
          {stage.title[locale]}
        </h3>

        <p className="mt-2 max-w-2xl text-sm leading-7 text-on-surface-variant">
          {stage.description[locale]}
        </p>

        <div
          className="mt-4 h-1.5 max-w-md overflow-hidden rounded-full bg-surface-container-highest"
          role="progressbar"
          aria-label={`${stage.title[locale]} ${percentage}%`}
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full bg-primary transition-all duration-500"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      <Link
        href={`/${locale}/music-theory/${stage.id}`}
        className={`md3-state-layer md3-button inline-flex min-h-10 shrink-0 items-center justify-center gap-2 px-5 text-sm font-semibold ${
          completed > 0
            ? "bg-primary text-on-primary"
            : "bg-secondary-container text-on-secondary-container"
        }`}
      >
        <span>{completed > 0 ? t.continue : t.start}</span>
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </article>
  );
}
