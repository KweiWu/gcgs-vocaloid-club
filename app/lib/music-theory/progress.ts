import type { CourseProgress } from "./types";

const STORAGE_KEY = "gcgs-music-theory-progress";

const DEFAULT_PROGRESS: CourseProgress = {
  completedLessons: [],
  lastVisitedLesson: null,
};

/**
 * 检查当前环境是否支持浏览器本地存储。
 */
function canUseStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

/**
 * 读取学习进度。
 */
export function loadCourseProgress(): CourseProgress {
  if (!canUseStorage()) {
    return { ...DEFAULT_PROGRESS, completedLessons: [] };
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return { ...DEFAULT_PROGRESS, completedLessons: [] };
    }

    const parsed: unknown = JSON.parse(raw);

    if (
      typeof parsed !== "object" ||
      parsed === null ||
      !("completedLessons" in parsed) ||
      !Array.isArray(parsed.completedLessons)
    ) {
      return { ...DEFAULT_PROGRESS, completedLessons: [] };
    }

    const completedLessons = parsed.completedLessons.filter(
      (item): item is string => typeof item === "string",
    );

    const lastVisitedLesson =
      "lastVisitedLesson" in parsed &&
      typeof parsed.lastVisitedLesson === "string"
        ? parsed.lastVisitedLesson
        : null;

    return {
      completedLessons: [...new Set(completedLessons)],
      lastVisitedLesson,
    };
  } catch {
    return { ...DEFAULT_PROGRESS, completedLessons: [] };
  }
}

/**
 * 保存学习进度。
 */
export function saveCourseProgress(progress: CourseProgress): boolean {
  if (!canUseStorage()) {
    return false;
  }

  try {
    const normalized: CourseProgress = {
      completedLessons: [...new Set(progress.completedLessons)],
      lastVisitedLesson: progress.lastVisitedLesson,
    };

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
    return true;
  } catch {
    return false;
  }
}

/**
 * 将课程标记为已完成。
 */
export function markLessonCompleted(lessonId: string): CourseProgress {
  const current = loadCourseProgress();

  const updated: CourseProgress = {
    ...current,
    completedLessons: current.completedLessons.includes(lessonId)
      ? current.completedLessons
      : [...current.completedLessons, lessonId],
  };

  saveCourseProgress(updated);
  return updated;
}

/**
 * 取消课程的完成状态。
 */
export function markLessonIncomplete(lessonId: string): CourseProgress {
  const current = loadCourseProgress();

  const updated: CourseProgress = {
    ...current,
    completedLessons: current.completedLessons.filter(
      (id) => id !== lessonId,
    ),
  };

  saveCourseProgress(updated);
  return updated;
}

/**
 * 更新最近访问的课程。
 */
export function setLastVisitedLesson(lessonId: string): CourseProgress {
  const current = loadCourseProgress();

  const updated: CourseProgress = {
    ...current,
    lastVisitedLesson: lessonId,
  };

  saveCourseProgress(updated);
  return updated;
}

/**
 * 检查某节课程是否已经完成。
 */
export function isLessonCompleted(lessonId: string): boolean {
  return loadCourseProgress().completedLessons.includes(lessonId);
}

/**
 * 计算课程完成百分比。
 */
export function getCourseCompletionPercentage(totalLessons: number): number {
  if (totalLessons <= 0) {
    return 0;
  }

  const completed = loadCourseProgress().completedLessons.length;

  return Math.min(100, Math.round((completed / totalLessons) * 100));
}

/**
 * 清空当前浏览器中的音乐理论学习进度。
 */
export function resetCourseProgress(): CourseProgress {
  const reset: CourseProgress = {
    completedLessons: [],
    lastVisitedLesson: null,
  };

  saveCourseProgress(reset);
  return reset;
}
