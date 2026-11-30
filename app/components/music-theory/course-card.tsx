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

const stageAccents = [
  "var(--md-sys-color-primary)",
  "var(--md-sys-color-secondary)",
  "var(--md-sys-color-tertiary)",
  "var(--md-sys-color-primary)",
  "var(--md-sys-color-secondary)",
  "var(--md-sys-color-tertiary)",
];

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
    <article
      className="group flex h-full flex-col overflow-hidden rounded-[28px] border p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg sm:p-6"
      style={{
        background: "var(--md-sys-color-surface-container)",
        borderColor: "var(--md-sys-color-outline-variant)",
      }}
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <span
          className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold"
          style={{
            color: "var(--md-sys-color-on-secondary-container)",
            background: "var(--md-sys-color-secondary-container)",
          }}
        >
          {t.stage} {String(stage.order).padStart(2, "0")}
        </span>

        {isComplete ? (
          <span
            className="flex items-center gap-1.5 text-xs font-semibold"
            style={{ color: "var(--md-sys-color-primary)" }}
          >
            <CheckCircle2 size={15} />
            {t.completed}
          </span>
        ) : (
          <span
            className="text-xs font-medium"
            style={{ color: "var(--md-sys-color-on-surface-variant)" }}
          >
            {percentage}%
          </span>
        )}
      </div>

      <div className="mb-4 flex items-start gap-3">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
          style={{
            color: "var(--md-sys-color-on-primary-container)",
            background: "var(--md-sys-color-primary-container)",
          }}
          aria-hidden="true"
        >
          <BookOpen size={23} strokeWidth={1.8} />
        </div>

        <div className="min-w-0 flex-1">
          <h2
            className="text-lg font-semibold leading-snug"
            style={{ color: "var(--md-sys-color-on-surface)" }}
          >
            {stage.title[locale]}
          </h2>
          <p
            className="mt-1 text-xs"
            style={{ color: "var(--md-sys-color-on-surface-variant)" }}
          >
            {total} {t.lessons}
          </p>
        </div>
      </div>

      <p
        className="mb-6 flex-1 text-sm leading-7"
        style={{ color: "var(--md-sys-color-on-surface-variant)" }}
      >
        {stage.description[locale]}
      </p>

      <div className="mb-4 flex items-center justify-between text-xs">
        <span
          className="flex items-center gap-1.5"
          style={{ color: "var(--md-sys-color-on-surface-variant)" }}
        >
          <Clock3 size={14} />
          {estimatedMinutes} {t.minutes}
        </span>
        <span
          className="font-medium"
          style={{ color: "var(--md-sys-color-on-surface)" }}
        >
          {completed}/{total} {t.completed}
        </span>
      </div>

      <div
        className="mb-5 h-2 overflow-hidden rounded-full"
        style={{ background: "var(--md-sys-color-surface-container-highest)" }}
        role="progressbar"
        aria-label={`${stage.title[locale]} ${percentage}%`}
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${percentage}%`,
            background: stageAccents[(stage.order - 1) % stageAccents.length],
          }}
        />
      </div>

      <Link
        href={`/${locale}/music-theory/${stage.id}`}
        className="inline-flex min-h-11 items-center justify-between rounded-full px-4 py-2.5 text-sm font-semibold transition-colors"
        style={{
          color: "var(--md-sys-color-on-primary)",
          background: "var(--md-sys-color-primary)",
        }}
      >
        <span>{completed > 0 ? t.continue : t.start}</span>
        <ArrowRight
          size={17}
          className="transition-transform group-hover:translate-x-1"
        />
      </Link>
    </article>
  );
}
