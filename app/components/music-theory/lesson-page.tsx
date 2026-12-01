
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock3,
  Lightbulb,
  ListChecks,
  RotateCcw,
  Trophy,
} from "lucide-react";

import type { Locale } from "../../lib/i18n";
import type {
  CourseLesson,
  CourseStage,
  LessonNavigation,
} from "../../lib/music-theory/types";
import type { LessonContent } from "../../lib/music-theory/lesson-content";

import {
  loadCourseProgress,
  markLessonCompleted,
  markLessonIncomplete,
  setLastVisitedLesson,
} from "../../lib/music-theory/progress";

type LessonPageProps = {
  locale: Locale;
  stage: CourseStage;
  lesson: CourseLesson;
  content: LessonContent;
  navigation: LessonNavigation;
};

const copy = {
  "zh-CN": {
    back: "返回课程目录",
    stage: "学习阶段",
    lesson: "课程",
    objectives: "本课学习目标",
    reading: "课程内容",
    keyPoints: "核心知识总结",
    activity: "实践活动",
    reflection: "思考题",
    quiz: "知识检查",
    quizDescription: "选择正确答案，检查自己是否理解了本课内容。",
    correct: "回答正确！",
    incorrect: "再想一想。",
    explanation: "答案解析",
    complete: "标记为已完成",
    incomplete: "取消完成状态",
    completed: "本课已完成",
    previous: "上一课",
    next: "下一课",
    nextStage: "本阶段已完成",
    nextStageDescription: "你已经到达本阶段最后一课，可以返回课程目录。",
    minutes: "分钟",
    objectivesEmpty: "完成本课后，你将掌握以下知识。",
    progress: "本阶段课程进度",
    retry: "重新练习",
    score: "答对题目",
    of: "/",
    allCorrect: "太棒了！你已经答对全部题目。",
    quizIncomplete: "完成所有题目后，可以查看本次测验结果。",
    noPrevious: "这是本阶段第一课。",
    noNext: "这是本阶段最后一课。",
  },
  en: {
    back: "Back to course",
    stage: "Learning stage",
    lesson: "Lesson",
    objectives: "Learning objectives",
    reading: "Lesson content",
    keyPoints: "Key takeaways",
    activity: "Practical activity",
    reflection: "Reflection",
    quiz: "Knowledge check",
    quizDescription: "Choose the correct answers to check your understanding.",
    correct: "Correct!",
    incorrect: "Not quite. Try again.",
    explanation: "Explanation",
    complete: "Mark as completed",
    incomplete: "Undo completion",
    completed: "Lesson completed",
    previous: "Previous lesson",
    next: "Next lesson",
    nextStage: "Stage completed",
    nextStageDescription: "You have reached the final lesson of this stage. Return to the course overview.",
    minutes: "min",
    objectivesEmpty: "By the end of this lesson, you should understand the following.",
    progress: "Stage progress",
    retry: "Try again",
    score: "Correct answers",
    of: "of",
    allCorrect: "Excellent! You answered every question correctly.",
    quizIncomplete: "Complete every question to see your quiz result.",
    noPrevious: "This is the first lesson in this stage.",
    noNext: "This is the final lesson in this stage.",
  },
  ja: {
    back: "コース一覧に戻る",
    stage: "学習ステージ",
    lesson: "レッスン",
    objectives: "このレッスンの目標",
    reading: "レッスン内容",
    keyPoints: "重要ポイント",
    activity: "実践課題",
    reflection: "考えてみよう",
    quiz: "理解度チェック",
    quizDescription: "正しい答えを選び、内容を理解できたか確認しましょう。",
    correct: "正解です！",
    incorrect: "もう一度考えてみましょう。",
    explanation: "解説",
    complete: "完了としてマーク",
    incomplete: "完了状態を取り消す",
    completed: "このレッスンは完了しました",
    previous: "前のレッスン",
    next: "次のレッスン",
    nextStage: "ステージ完了",
    nextStageDescription: "このステージの最後のレッスンに到達しました。コース一覧に戻りましょう。",
    minutes: "分",
    objectivesEmpty: "このレッスンを終えると、次の内容を理解できるようになります。",
    progress: "ステージの進捗",
    retry: "もう一度挑戦",
    score: "正解数",
    of: "/",
    allCorrect: "素晴らしい！すべての問題に正解しました。",
    quizIncomplete: "すべての問題に回答すると、結果が表示されます。",
    noPrevious: "このステージの最初のレッスンです。",
    noNext: "このステージの最後のレッスンです。",
  },
} satisfies Record<Locale, Record<string, string>>;

function lessonUrl(
  locale: Locale,
  stageId: string,
  lessonId: string,
): string {
  return `/${locale}/music-theory/${stageId}/${lessonId}`;
}

export function LessonPage({
  locale,
  stage,
  lesson,
  content,
  navigation,
}: LessonPageProps) {
  const labels = copy[locale];

  const [isCompleted, setIsCompleted] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<
    Record<number, number>
  >({});
  const [progressLoaded, setProgressLoaded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const progress = loadCourseProgress();

      setIsCompleted(progress.completedLessons.includes(lesson.id));
      setCompletedCount(
        progress.completedLessons.filter((id) =>
          stage.lessons.some((stageLesson) => stageLesson.id === id),
        ).length,
      );

      setLastVisitedLesson(lesson.id);
      setProgressLoaded(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, [lesson.id, stage.lessons]);

  const answeredCount = Object.keys(selectedAnswers).length;

  const correctCount = content.quiz.reduce((total, question, index) => {
    return total + (selectedAnswers[index] === question.answerIndex ? 1 : 0);
  }, 0);

  const quizFinished = answeredCount === content.quiz.length;
  const stageLessons = stage.lessons;

  function handleCompletionToggle() {
    if (isCompleted) {
      markLessonIncomplete(lesson.id);
      setIsCompleted(false);
      setCompletedCount((count) => Math.max(0, count - 1));
    } else {
      markLessonCompleted(lesson.id);
      setIsCompleted(true);
      setCompletedCount((count) =>
        Math.min(stageLessons.length, count + 1),
      );
    }
  }

  function handleAnswer(questionIndex: number, answerIndex: number) {
    setSelectedAnswers((current) => ({
      ...current,
      [questionIndex]: answerIndex,
    }));
  }

  function handleRetry() {
    setSelectedAnswers({});
  }

  const stagePercentage =
    stageLessons.length > 0
      ? Math.round((completedCount / stageLessons.length) * 100)
      : 0;

  const lessonIndex = stageLessons.findIndex(
    (item) => item.id === lesson.id,
  );

  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-5 pb-20 pt-8 text-[var(--md-sys-color-on-background)] sm:px-8">
      {/* Back navigation */}
      <Link
        href={`/${locale}/music-theory/${stage.id}`}
        className="mb-12 inline-flex min-h-10 items-center gap-2 text-sm font-medium text-[var(--md-sys-color-on-surface-variant)] transition-colors hover:text-[var(--md-sys-color-primary)]"
      >
        <ArrowLeft size={17} />
        {labels.back}
      </Link>

      {/* Lesson header */}
      <header className="border-b border-[var(--md-sys-color-outline-variant)] pb-9 sm:pb-11">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
          <span className="font-semibold text-[var(--md-sys-color-primary)]">
            {labels.stage} {String(stage.order).padStart(2, "0")}
          </span>
          <span className="text-[var(--md-sys-color-outline)]">/</span>
          <span className="text-[var(--md-sys-color-on-surface-variant)]">
            {stage.title[locale]}
          </span>
        </div>

        <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold tracking-wide text-[var(--md-sys-color-primary)]">
              {labels.lesson} {lessonIndex + 1}
            </p>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {lesson.title[locale]}
            </h1>

            <p className="mt-5 text-sm leading-8 text-[var(--md-sys-color-on-surface-variant)] sm:text-base">
              {lesson.description[locale]}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2 text-sm text-[var(--md-sys-color-on-surface-variant)]">
            <Clock3 size={17} />
            {lesson.estimatedMinutes} {labels.minutes}
          </div>
        </div>

        {/* Stage progress */}
        <div className="mt-9 max-w-xl">
          <div className="mb-2 flex items-center justify-between gap-4 text-xs font-medium">
            <span className="text-[var(--md-sys-color-on-surface-variant)]">
              {labels.progress}
            </span>
            <span className="tabular-nums text-[var(--md-sys-color-primary)]">
              {stagePercentage}%
            </span>
          </div>

          <div
            className="h-2 overflow-hidden rounded-full bg-[var(--md-sys-color-surface-container-highest)]"
            role="progressbar"
            aria-label={labels.progress}
            aria-valuenow={stagePercentage}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full bg-[var(--md-sys-color-primary)] transition-all duration-500"
              style={{ width: `${stagePercentage}%` }}
            />
          </div>
        </div>
      </header>

      {/* Learning objectives */}
      <section className="mt-11">
        <div className="mb-5 flex items-center gap-3">
          <ListChecks
            size={22}
            className="text-[var(--md-sys-color-primary)]"
          />
          <h2 className="text-xl font-bold">{labels.objectives}</h2>
        </div>

        <ul className="grid gap-x-10 sm:grid-cols-2">
          {lesson.objectives[locale].map((objective, index) => (
            <li
              key={index}
              className="flex items-start gap-3 border-b border-[var(--md-sys-color-outline-variant)] py-4 text-sm leading-7"
            >
              <CheckCircle2
                size={18}
                className="mt-1 shrink-0 text-[var(--md-sys-color-primary)]"
              />
              <span>{objective}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Lesson content */}
      <section className="mt-14">
        <div className="mb-7 flex items-center gap-3">
          <BookOpen
            size={23}
            className="text-[var(--md-sys-color-primary)]"
          />
          <h2 className="text-2xl font-bold">{labels.reading}</h2>
        </div>

        <div className="divide-y divide-[var(--md-sys-color-outline-variant)] border-t border-[var(--md-sys-color-outline-variant)]">
          {content.sections.map((section) => (
            <article key={section.id} className="py-8 sm:py-9">
              <h3 className="mb-5 text-xl font-bold leading-snug sm:text-2xl">
                {section.title[locale]}
              </h3>

              <div className="max-w-4xl space-y-4">
                {section.paragraphs[locale].map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-[15px] leading-8 text-[var(--md-sys-color-on-surface-variant)]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {section.bullets && (
                <ul className="mt-5 max-w-4xl space-y-3">
                  {section.bullets[locale].map((bullet, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-sm leading-7"
                    >
                      <Circle
                        size={8}
                        className="mt-2.5 shrink-0 fill-[var(--md-sys-color-primary)] text-[var(--md-sys-color-primary)]"
                      />
                      <span className="text-[var(--md-sys-color-on-surface)]">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {section.example && (
                <div className="mt-7 border-l-2 border-[var(--md-sys-color-primary)] py-2 pl-5 sm:pl-6">
                  <h4 className="mb-3 flex items-center gap-2 font-bold text-[var(--md-sys-color-on-surface)]">
                    <Lightbulb
                      size={18}
                      className="text-[var(--md-sys-color-primary)]"
                    />
                    {section.example.title[locale]}
                  </h4>

                  <ul className="space-y-2">
                    {section.example.lines[locale].map((line, index) => (
                      <li
                        key={index}
                        className="text-sm leading-7 text-[var(--md-sys-color-on-surface-variant)]"
                      >
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Key takeaways */}
      <section className="mt-12 border-y border-[var(--md-sys-color-outline-variant)] py-8">
        <div className="mb-6 flex items-center gap-3">
          <Trophy
            size={23}
            className="text-[var(--md-sys-color-primary)]"
          />
          <h2 className="text-xl font-bold">{labels.keyPoints}</h2>
        </div>

        <ol className="grid gap-x-10 sm:grid-cols-2">
          {content.keyTakeaways[locale].map((point, index) => (
            <li
              key={index}
              className="flex items-start gap-3 border-b border-[var(--md-sys-color-outline-variant)] py-4"
            >
              <span className="shrink-0 text-sm font-bold tabular-nums text-[var(--md-sys-color-primary)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="text-sm leading-7">{point}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Practical activity */}
      <section className="mt-12">
        <div className="mb-6 flex items-center gap-3">
          <Lightbulb
            size={23}
            className="text-[var(--md-sys-color-primary)]"
          />
          <h2 className="text-xl font-bold">{labels.activity}</h2>
        </div>

        <h3 className="mb-5 text-lg font-semibold">
          {content.activity.title[locale]}
        </h3>

        <ol className="max-w-4xl list-inside list-decimal space-y-4">
          {content.activity.instructions[locale].map((instruction, index) => (
            <li
              key={index}
              className="text-sm leading-8 text-[var(--md-sys-color-on-surface-variant)]"
            >
              {instruction}
            </li>
          ))}
        </ol>

        <div className="mt-8 border-l-2 border-[var(--md-sys-color-tertiary)] py-2 pl-5 sm:pl-6">
          <p className="mb-2 text-sm font-bold text-[var(--md-sys-color-tertiary)]">
            {labels.reflection}
          </p>
          <p className="max-w-4xl text-sm leading-8 text-[var(--md-sys-color-on-surface-variant)]">
            {content.activity.reflection[locale]}
          </p>
        </div>
      </section>

      {/* Quiz */}
      <section className="mt-14 border-t border-[var(--md-sys-color-outline-variant)] pt-9">
        <div className="mb-2 flex items-center gap-3">
          <ListChecks
            size={23}
            className="text-[var(--md-sys-color-primary)]"
          />
          <h2 className="text-xl font-bold">{labels.quiz}</h2>
        </div>

        <p className="mb-8 text-sm leading-7 text-[var(--md-sys-color-on-surface-variant)]">
          {labels.quizDescription}
        </p>

        <div className="divide-y divide-[var(--md-sys-color-outline-variant)] border-t border-[var(--md-sys-color-outline-variant)]">
          {content.quiz.map((question, questionIndex) => {
            const selected = selectedAnswers[questionIndex];
            const hasAnswered = selected !== undefined;
            const isCorrect = selected === question.answerIndex;

            return (
              <article key={questionIndex} className="py-7">
                <h3 className="mb-5 font-semibold leading-7">
                  {questionIndex + 1}. {question.question[locale]}
                </h3>

                <div className="grid gap-2">
                  {question.options[locale].map((option, optionIndex) => {
                    const isSelected = selected === optionIndex;
                    const isAnswer = question.answerIndex === optionIndex;

                    let background =
                      "var(--md-sys-color-surface-container-low)";
                    let border =
                      "var(--md-sys-color-outline-variant)";
                    let color = "var(--md-sys-color-on-surface)";

                    if (hasAnswered && isAnswer) {
                      background =
                        "var(--md-sys-color-primary-container)";
                      border = "var(--md-sys-color-primary)";
                      color =
                        "var(--md-sys-color-on-primary-container)";
                    } else if (isSelected && !isCorrect) {
                      background =
                        "var(--md-sys-color-error-container)";
                      border = "var(--md-sys-color-error)";
                      color = "var(--md-sys-color-on-error-container)";
                    }

                    return (
                      <button
                        key={optionIndex}
                        type="button"
                        disabled={hasAnswered}
                        aria-pressed={isSelected}
                        onClick={() =>
                          handleAnswer(questionIndex, optionIndex)
                        }
                        className="flex items-center gap-3 border px-4 py-3.5 text-left text-sm leading-6 transition-colors disabled:cursor-default"
                        style={{
                          background,
                          borderColor: border,
                          color,
                        }}
                      >
                        <span
                          className="flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                          style={{
                            background:
                              "var(--md-sys-color-surface-container-high)",
                          }}
                        >
                          {String.fromCharCode(65 + optionIndex)}
                        </span>
                        {option}
                      </button>
                    );
                  })}
                </div>

                {hasAnswered && (
                  <div
                    className="mt-5 border-l-2 py-2 pl-4"
                    style={{
                      borderColor: isCorrect
                        ? "var(--md-sys-color-primary)"
                        : "var(--md-sys-color-error)",
                    }}
                  >
                    <p
                      className="mb-2 text-sm font-bold"
                      style={{
                        color: isCorrect
                          ? "var(--md-sys-color-primary)"
                          : "var(--md-sys-color-error)",
                      }}
                    >
                      {isCorrect ? labels.correct : labels.incorrect}
                    </p>
                    <p className="text-sm leading-7 text-[var(--md-sys-color-on-surface-variant)]">
                      {labels.explanation}：{question.explanation[locale]}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Quiz result */}
        <div className="mt-7 border-t border-[var(--md-sys-color-outline-variant)] pt-6">
          {quizFinished ? (
            <>
              <p className="font-bold">
                {labels.score}：{correctCount} {labels.of} {content.quiz.length}
              </p>
              <p className="mt-2 text-sm leading-7 text-[var(--md-sys-color-on-surface-variant)]">
                {correctCount === content.quiz.length
                  ? labels.allCorrect
                  : labels.quizDescription}
              </p>
              <button
                type="button"
                onClick={handleRetry}
                className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-full bg-[var(--md-sys-color-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--md-sys-color-on-primary)] transition-opacity hover:opacity-90"
              >
                <RotateCcw size={16} />
                {labels.retry}
              </button>
            </>
          ) : (
            <p className="text-sm leading-7 text-[var(--md-sys-color-on-surface-variant)]">
              {labels.quizIncomplete}（{answeredCount}/{content.quiz.length}）
            </p>
          )}
        </div>
      </section>

      {/* Completion */}
      <section className="mt-12 border-y border-[var(--md-sys-color-outline-variant)] py-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              {isCompleted ? (
                <CheckCircle2
                  size={22}
                  className="text-[var(--md-sys-color-primary)]"
                />
              ) : (
                <Circle
                  size={22}
                  className="text-[var(--md-sys-color-on-surface-variant)]"
                />
              )}

              <h2 className="font-bold">
                {isCompleted ? labels.completed : labels.complete}
              </h2>
            </div>

            <p className="text-sm leading-7 text-[var(--md-sys-color-on-surface-variant)]">
              {isCompleted
                ? labels.completed
                : labels.objectivesEmpty}
            </p>
          </div>

          <button
            type="button"
            disabled={!progressLoaded}
            onClick={handleCompletionToggle}
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 self-start rounded-full px-6 py-3 text-sm font-bold transition-opacity disabled:opacity-50 sm:self-center"
            style={{
              background: isCompleted
                ? "var(--md-sys-color-secondary-container)"
                : "var(--md-sys-color-primary)",
              color: isCompleted
                ? "var(--md-sys-color-on-secondary-container)"
                : "var(--md-sys-color-on-primary)",
            }}
          >
            <CheckCircle2 size={18} />
            {isCompleted ? labels.incomplete : labels.complete}
          </button>
        </div>
      </section>

      {/* Lesson navigation */}
      <nav className="mt-8 grid gap-6 border-b border-[var(--md-sys-color-outline-variant)] pb-7 sm:grid-cols-2">
        {navigation.previous ? (
          <Link
            href={lessonUrl(locale, stage.id, navigation.previous.id)}
            className="group flex items-center gap-3"
          >
            <ArrowLeft
              size={20}
              className="shrink-0 text-[var(--md-sys-color-on-surface-variant)] transition-transform group-hover:-translate-x-1 group-hover:text-[var(--md-sys-color-primary)]"
            />
            <div className="min-w-0">
              <p className="mb-1 text-xs text-[var(--md-sys-color-on-surface-variant)]">
                {labels.previous}
              </p>
              <p className="truncate text-sm font-semibold transition-colors group-hover:text-[var(--md-sys-color-primary)]">
                {navigation.previous.title[locale]}
              </p>
            </div>
          </Link>
        ) : (
          <div className="flex items-center gap-3 text-sm text-[var(--md-sys-color-on-surface-variant)]">
            <ArrowLeft size={20} />
            {labels.noPrevious}
          </div>
        )}

        {navigation.next ? (
          <Link
            href={lessonUrl(locale, stage.id, navigation.next.id)}
            className="group flex items-center justify-end gap-3 text-right"
          >
            <div className="min-w-0">
              <p className="mb-1 text-xs text-[var(--md-sys-color-on-surface-variant)]">
                {labels.next}
              </p>
              <p className="truncate text-sm font-semibold transition-colors group-hover:text-[var(--md-sys-color-primary)]">
                {navigation.next.title[locale]}
              </p>
            </div>
            <ArrowRight
              size={20}
              className="shrink-0 text-[var(--md-sys-color-on-surface-variant)] transition-transform group-hover:translate-x-1 group-hover:text-[var(--md-sys-color-primary)]"
            />
          </Link>
        ) : (
          <Link
            href={`/${locale}/music-theory/${stage.id}`}
            className="group flex items-center justify-end gap-3 text-right"
          >
            <div className="min-w-0">
              <p className="mb-1 text-xs text-[var(--md-sys-color-on-surface-variant)]">
                {labels.nextStage}
              </p>
              <p className="text-sm font-semibold text-[var(--md-sys-color-primary)]">
                {labels.nextStageDescription}
              </p>
            </div>
            <ArrowRight
              size={20}
              className="shrink-0 text-[var(--md-sys-color-primary)]"
            />
          </Link>
        )}
      </nav>
    </main>
  );
}
