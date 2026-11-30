import type { Locale } from "../i18n";

export type LocalizedText = Record<Locale, string>;

export type LocalizedList = Record<Locale, string[]>;

export type CourseDifficulty =
  | "beginner"
  | "elementary"
  | "intermediate"
  | "advanced";

export type CourseLesson = {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  objectives: LocalizedList;
  difficulty: CourseDifficulty;
  estimatedMinutes: number;
  prerequisites: string[];
};

export type CourseStage = {
  id: string;
  order: number;
  icon: string;
  title: LocalizedText;
  description: LocalizedText;
  learningOutcomes: LocalizedList;
  lessons: CourseLesson[];
};

export type LessonNavigation = {
  previous: CourseLesson | null;
  next: CourseLesson | null;
  stage: CourseStage;
};

export type CourseProgress = {
  completedLessons: string[];
  lastVisitedLesson: string | null;
};
