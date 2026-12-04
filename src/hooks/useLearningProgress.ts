import { useState, useEffect, useCallback } from 'react';
import type {
  FontSizePref,
  LearningPathId,
  LearningProgressState,
  QuizRecord,
  ThemePref,
  TrackId,
} from '../types/curriculum';

const STORAGE_KEY_V4 = 'uiux_studio_progress_v4';
const STORAGE_KEY_V3 = 'uiux_studio_progress_v3';
const STORAGE_KEY_V2 = 'uiux_studio_progress_v2';
const STORAGE_KEY_V1 = 'uiux_studio_progress_v1';

export const DEFAULT_PROGRESS: LearningProgressState = {
  schemaVersion: 4,
  activeTrack: 'foundation',
  selectedPath: null,
  lastVisitedHash: '#/chapter/1/lesson/1.1',
  completedLessons: [],
  completedLabs: [],
  labDrafts: {},
  capstoneCompletedStages: [],
  quizResults: {},
  bookmarks: [],
  notes: {},
  checklistCheckedIds: [],
  ux101MasteredIds: [],
  ux101BookmarkedIds: [],
  ux101CompletedLabs: [],
  figmaCompletedChapters: [],
  figmaCompletedLabs: [],
  figmaProjectSteps: {},
  figmaShortcutBestStreak: 0,
  dbCompletedChapters: [],
  dbCompletedLabs: [],
  dbCaseStudyCompletedStages: [],
  dbChecklistCheckedIds: [],
  beCompletedChapters: [],
  beCompletedLabs: [],
  beCapstoneCompletedStages: [],
  beChecklistCheckedIds: [],
  apiCompletedChapters: [],
  apiCompletedLabs: [],
  apiCapstoneCompletedStages: [],
  apiChecklistCheckedIds: [],
  preferences: {
    theme: 'light',
    fontSize: 'md',
    focusMode: false,
  },
};

function normalizeState(raw: unknown): LearningProgressState {
  if (!raw || typeof raw !== 'object') return DEFAULT_PROGRESS;
  const parsed = raw as Omit<Partial<LearningProgressState>, 'schemaVersion'> & {
    schemaVersion?: number;
  };
  return {
    ...DEFAULT_PROGRESS,
    ...parsed,
    schemaVersion: 4,
    activeTrack:
      parsed.activeTrack === 'ux101' ||
      parsed.activeTrack === 'figma' ||
      parsed.activeTrack === 'db' ||
      parsed.activeTrack === 'backend' ||
      parsed.activeTrack === 'restapi'
        ? parsed.activeTrack
        : 'foundation',
    preferences: {
      ...DEFAULT_PROGRESS.preferences,
      ...(parsed.preferences ?? {}),
    },
    labDrafts: parsed.labDrafts && typeof parsed.labDrafts === 'object' ? parsed.labDrafts : {},
    quizResults:
      parsed.quizResults && typeof parsed.quizResults === 'object' ? parsed.quizResults : {},
    notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
    completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
    completedLabs: Array.isArray(parsed.completedLabs) ? parsed.completedLabs : [],
    capstoneCompletedStages: Array.isArray(parsed.capstoneCompletedStages)
      ? parsed.capstoneCompletedStages
      : [],
    bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
    checklistCheckedIds: Array.isArray(parsed.checklistCheckedIds)
      ? parsed.checklistCheckedIds
      : [],
    ux101MasteredIds: Array.isArray(parsed.ux101MasteredIds) ? parsed.ux101MasteredIds : [],
    ux101BookmarkedIds: Array.isArray(parsed.ux101BookmarkedIds) ? parsed.ux101BookmarkedIds : [],
    ux101CompletedLabs: Array.isArray(parsed.ux101CompletedLabs) ? parsed.ux101CompletedLabs : [],
    figmaCompletedChapters: Array.isArray(parsed.figmaCompletedChapters)
      ? parsed.figmaCompletedChapters
      : [],
    figmaCompletedLabs: Array.isArray(parsed.figmaCompletedLabs) ? parsed.figmaCompletedLabs : [],
    figmaProjectSteps:
      parsed.figmaProjectSteps && typeof parsed.figmaProjectSteps === 'object'
        ? parsed.figmaProjectSteps
        : {},
    figmaShortcutBestStreak:
      typeof parsed.figmaShortcutBestStreak === 'number' ? parsed.figmaShortcutBestStreak : 0,
    dbCompletedChapters: Array.isArray(parsed.dbCompletedChapters) ? parsed.dbCompletedChapters : [],
    dbCompletedLabs: Array.isArray(parsed.dbCompletedLabs) ? parsed.dbCompletedLabs : [],
    dbCaseStudyCompletedStages: Array.isArray(parsed.dbCaseStudyCompletedStages)
      ? parsed.dbCaseStudyCompletedStages
      : [],
    dbChecklistCheckedIds: Array.isArray(parsed.dbChecklistCheckedIds)
      ? parsed.dbChecklistCheckedIds
      : [],
    beCompletedChapters: Array.isArray(parsed.beCompletedChapters) ? parsed.beCompletedChapters : [],
    beCompletedLabs: Array.isArray(parsed.beCompletedLabs) ? parsed.beCompletedLabs : [],
    beCapstoneCompletedStages: Array.isArray(parsed.beCapstoneCompletedStages)
      ? parsed.beCapstoneCompletedStages
      : [],
    beChecklistCheckedIds: Array.isArray(parsed.beChecklistCheckedIds)
      ? parsed.beChecklistCheckedIds
      : [],
    apiCompletedChapters: Array.isArray(parsed.apiCompletedChapters)
      ? parsed.apiCompletedChapters
      : [],
    apiCompletedLabs: Array.isArray(parsed.apiCompletedLabs) ? parsed.apiCompletedLabs : [],
    apiCapstoneCompletedStages: Array.isArray(parsed.apiCapstoneCompletedStages)
      ? parsed.apiCapstoneCompletedStages
      : [],
    apiChecklistCheckedIds: Array.isArray(parsed.apiChecklistCheckedIds)
      ? parsed.apiChecklistCheckedIds
      : [],
  };
}

function loadProgress(): LearningProgressState {
  try {
    const rawV4 = localStorage.getItem(STORAGE_KEY_V4);
    if (rawV4) return normalizeState(JSON.parse(rawV4));
    const rawV3 = localStorage.getItem(STORAGE_KEY_V3);
    if (rawV3) return normalizeState(JSON.parse(rawV3));
    const rawV2 = localStorage.getItem(STORAGE_KEY_V2);
    if (rawV2) return normalizeState(JSON.parse(rawV2));
    const rawV1 = localStorage.getItem(STORAGE_KEY_V1);
    if (rawV1) return normalizeState(JSON.parse(rawV1));
    return DEFAULT_PROGRESS;
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useLearningProgress() {
  const [progress, setProgress] = useState<LearningProgressState>(loadProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_V4, JSON.stringify(progress));
    } catch {
      // Ignore quota errors
    }
  }, [progress]);

  useEffect(() => {
    const root = document.documentElement;
    if (progress.preferences.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [progress.preferences.theme]);

  const setActiveTrack = useCallback((track: TrackId) => {
    setProgress((p) => (p.activeTrack === track ? p : { ...p, activeTrack: track }));
  }, []);

  const setSelectedPath = useCallback((path: LearningPathId) => {
    setProgress((p) => ({ ...p, selectedPath: path }));
  }, []);

  const setLastVisitedHash = useCallback((hash: string) => {
    if (!hash || hash === '#/') return;
    setProgress((p) => (p.lastVisitedHash === hash ? p : { ...p, lastVisitedHash: hash }));
  }, []);

  const toggleLessonComplete = useCallback((lessonId: string) => {
    setProgress((p) => {
      const exists = p.completedLessons.includes(lessonId);
      return {
        ...p,
        completedLessons: exists
          ? p.completedLessons.filter((id) => id !== lessonId)
          : [...p.completedLessons, lessonId],
      };
    });
  }, []);

  const markLabComplete = useCallback((chapterId: number) => {
    setProgress((p) =>
      p.completedLabs.includes(chapterId)
        ? p
        : { ...p, completedLabs: [...p.completedLabs, chapterId] },
    );
  }, []);

  const saveLabDraft = useCallback((labKey: string, draft: unknown) => {
    setProgress((p) => ({
      ...p,
      labDrafts: { ...p.labDrafts, [labKey]: draft },
    }));
  }, []);

  const clearLabDraft = useCallback((labKey: string) => {
    setProgress((p) => {
      const next = { ...p.labDrafts };
      delete next[labKey];
      return { ...p, labDrafts: next };
    });
  }, []);

  const markCapstoneStage = useCallback((stage: number) => {
    setProgress((p) =>
      p.capstoneCompletedStages.includes(stage)
        ? p
        : { ...p, capstoneCompletedStages: [...p.capstoneCompletedStages, stage].sort() },
    );
  }, []);

  const recordQuizResult = useCallback(
    (chapterId: number, score: number, total: number, wrongIds: string[]) => {
      setProgress((p) => {
        const prev: QuizRecord | undefined = p.quizResults[chapterId];
        return {
          ...p,
          quizResults: {
            ...p.quizResults,
            [chapterId]: {
              bestScore: Math.max(prev?.bestScore ?? 0, score),
              total,
              wrongQuestionIds: wrongIds,
              attempts: (prev?.attempts ?? 0) + 1,
            },
          },
        };
      });
    },
    [],
  );

  // Track 2: 101 UX Principles
  const toggleUx101Mastered = useCallback((principleId: number) => {
    setProgress((p) => {
      const exists = p.ux101MasteredIds.includes(principleId);
      return {
        ...p,
        ux101MasteredIds: exists
          ? p.ux101MasteredIds.filter((id) => id !== principleId)
          : [...p.ux101MasteredIds, principleId],
      };
    });
  }, []);

  const toggleUx101Bookmark = useCallback((principleId: number) => {
    setProgress((p) => {
      const exists = p.ux101BookmarkedIds.includes(principleId);
      return {
        ...p,
        ux101BookmarkedIds: exists
          ? p.ux101BookmarkedIds.filter((id) => id !== principleId)
          : [...p.ux101BookmarkedIds, principleId],
      };
    });
  }, []);

  const markUx101LabComplete = useCallback((labId: number) => {
    setProgress((p) =>
      p.ux101CompletedLabs.includes(labId)
        ? p
        : { ...p, ux101CompletedLabs: [...p.ux101CompletedLabs, labId] },
    );
  }, []);

  const recordUx101QuizResult = useCallback((score: number, total: number, wrongIds: string[]) => {
    setProgress((p) => ({
      ...p,
      ux101QuizResult: {
        bestScore: Math.max(p.ux101QuizResult?.bestScore ?? 0, score),
        total,
        wrongQuestionIds: wrongIds,
        attempts: (p.ux101QuizResult?.attempts ?? 0) + 1,
      },
    }));
  }, []);

  // Track 3: Figma Mastery
  const toggleFigmaChapterComplete = useCallback((chapterId: number) => {
    setProgress((p) => {
      const exists = p.figmaCompletedChapters.includes(chapterId);
      return {
        ...p,
        figmaCompletedChapters: exists
          ? p.figmaCompletedChapters.filter((id) => id !== chapterId)
          : [...p.figmaCompletedChapters, chapterId],
      };
    });
  }, []);

  const markFigmaLabComplete = useCallback((labId: number) => {
    setProgress((p) =>
      p.figmaCompletedLabs.includes(labId)
        ? p
        : { ...p, figmaCompletedLabs: [...p.figmaCompletedLabs, labId] },
    );
  }, []);

  const toggleFigmaProjectStep = useCallback((projectId: string, stepId: string) => {
    setProgress((p) => {
      const cur = p.figmaProjectSteps[projectId] ?? [];
      const exists = cur.includes(stepId);
      return {
        ...p,
        figmaProjectSteps: {
          ...p.figmaProjectSteps,
          [projectId]: exists ? cur.filter((x) => x !== stepId) : [...cur, stepId],
        },
      };
    });
  }, []);

  const updateFigmaShortcutStreak = useCallback((streak: number) => {
    setProgress((p) =>
      streak > p.figmaShortcutBestStreak ? { ...p, figmaShortcutBestStreak: streak } : p,
    );
  }, []);

  const recordFigmaQuizResult = useCallback((score: number, total: number, wrongIds: string[]) => {
    setProgress((p) => ({
      ...p,
      figmaQuizResult: {
        bestScore: Math.max(p.figmaQuizResult?.bestScore ?? 0, score),
        total,
        wrongQuestionIds: wrongIds,
        attempts: (p.figmaQuizResult?.attempts ?? 0) + 1,
      },
    }));
  }, []);

  // Track 4: Beginning Database Design
  const toggleDbChapterComplete = useCallback((chapterId: number) => {
    setProgress((p) => {
      const exists = p.dbCompletedChapters.includes(chapterId);
      return {
        ...p,
        dbCompletedChapters: exists
          ? p.dbCompletedChapters.filter((id) => id !== chapterId)
          : [...p.dbCompletedChapters, chapterId],
      };
    });
  }, []);

  const markDbLabComplete = useCallback((labId: number) => {
    setProgress((p) =>
      p.dbCompletedLabs.includes(labId) ? p : { ...p, dbCompletedLabs: [...p.dbCompletedLabs, labId] },
    );
  }, []);

  const toggleDbCaseStudyStage = useCallback((stage: number) => {
    setProgress((p) => {
      const exists = p.dbCaseStudyCompletedStages.includes(stage);
      return {
        ...p,
        dbCaseStudyCompletedStages: exists
          ? p.dbCaseStudyCompletedStages.filter((s) => s !== stage)
          : [...p.dbCaseStudyCompletedStages, stage].sort(),
      };
    });
  }, []);

  const toggleDbChecklistItem = useCallback((itemId: string) => {
    setProgress((p) => {
      const exists = p.dbChecklistCheckedIds.includes(itemId);
      return {
        ...p,
        dbChecklistCheckedIds: exists
          ? p.dbChecklistCheckedIds.filter((id) => id !== itemId)
          : [...p.dbChecklistCheckedIds, itemId],
      };
    });
  }, []);

  const recordDbQuizResult = useCallback((score: number, total: number, wrongIds: string[]) => {
    setProgress((p) => ({
      ...p,
      dbQuizResult: {
        bestScore: Math.max(p.dbQuizResult?.bestScore ?? 0, score),
        total,
        wrongQuestionIds: wrongIds,
        attempts: (p.dbQuizResult?.attempts ?? 0) + 1,
      },
    }));
  }, []);

  // Track 5: Backend Developer in 30 Days
  const toggleBeChapterComplete = useCallback((chapterId: number) => {
    setProgress((p) => {
      const exists = p.beCompletedChapters.includes(chapterId);
      return {
        ...p,
        beCompletedChapters: exists
          ? p.beCompletedChapters.filter((id) => id !== chapterId)
          : [...p.beCompletedChapters, chapterId],
      };
    });
  }, []);

  const markBeLabComplete = useCallback((labId: number) => {
    setProgress((p) =>
      p.beCompletedLabs.includes(labId) ? p : { ...p, beCompletedLabs: [...p.beCompletedLabs, labId] },
    );
  }, []);

  const toggleBeCapstoneStage = useCallback((stage: number) => {
    setProgress((p) => {
      const exists = p.beCapstoneCompletedStages.includes(stage);
      return {
        ...p,
        beCapstoneCompletedStages: exists
          ? p.beCapstoneCompletedStages.filter((s) => s !== stage)
          : [...p.beCapstoneCompletedStages, stage].sort(),
      };
    });
  }, []);

  const toggleBeChecklistItem = useCallback((itemId: string) => {
    setProgress((p) => {
      const exists = p.beChecklistCheckedIds.includes(itemId);
      return {
        ...p,
        beChecklistCheckedIds: exists
          ? p.beChecklistCheckedIds.filter((id) => id !== itemId)
          : [...p.beChecklistCheckedIds, itemId],
      };
    });
  }, []);

  const recordBeQuizResult = useCallback((score: number, total: number, wrongIds: string[]) => {
    setProgress((p) => ({
      ...p,
      beQuizResult: {
        bestScore: Math.max(p.beQuizResult?.bestScore ?? 0, score),
        total,
        wrongQuestionIds: wrongIds,
        attempts: (p.beQuizResult?.attempts ?? 0) + 1,
      },
    }));
  }, []);

  // Track 6: RESTful API Design Patterns
  const toggleApiChapterComplete = useCallback((chapterId: number) => {
    setProgress((p) => {
      const exists = p.apiCompletedChapters.includes(chapterId);
      return {
        ...p,
        apiCompletedChapters: exists
          ? p.apiCompletedChapters.filter((id) => id !== chapterId)
          : [...p.apiCompletedChapters, chapterId],
      };
    });
  }, []);

  const markApiLabComplete = useCallback((labId: number) => {
    setProgress((p) =>
      p.apiCompletedLabs.includes(labId) ? p : { ...p, apiCompletedLabs: [...p.apiCompletedLabs, labId] },
    );
  }, []);

  const toggleApiCapstoneStage = useCallback((stage: number) => {
    setProgress((p) => {
      const exists = p.apiCapstoneCompletedStages.includes(stage);
      return {
        ...p,
        apiCapstoneCompletedStages: exists
          ? p.apiCapstoneCompletedStages.filter((s) => s !== stage)
          : [...p.apiCapstoneCompletedStages, stage].sort(),
      };
    });
  }, []);

  const toggleApiChecklistItem = useCallback((itemId: string) => {
    setProgress((p) => {
      const exists = p.apiChecklistCheckedIds.includes(itemId);
      return {
        ...p,
        apiChecklistCheckedIds: exists
          ? p.apiChecklistCheckedIds.filter((id) => id !== itemId)
          : [...p.apiChecklistCheckedIds, itemId],
      };
    });
  }, []);

  const recordApiQuizResult = useCallback((score: number, total: number, wrongIds: string[]) => {
    setProgress((p) => ({
      ...p,
      apiQuizResult: {
        bestScore: Math.max(p.apiQuizResult?.bestScore ?? 0, score),
        total,
        wrongQuestionIds: wrongIds,
        attempts: (p.apiQuizResult?.attempts ?? 0) + 1,
      },
    }));
  }, []);

  const toggleBookmark = useCallback((lessonId: string) => {
    setProgress((p) => {
      const exists = p.bookmarks.includes(lessonId);
      return {
        ...p,
        bookmarks: exists
          ? p.bookmarks.filter((id) => id !== lessonId)
          : [...p.bookmarks, lessonId],
      };
    });
  }, []);

  const updateNote = useCallback((noteKey: string, content: string) => {
    setProgress((p) => ({
      ...p,
      notes: { ...p.notes, [noteKey]: content },
    }));
  }, []);

  const toggleChecklistItem = useCallback((itemId: string) => {
    setProgress((p) => {
      const exists = p.checklistCheckedIds.includes(itemId);
      return {
        ...p,
        checklistCheckedIds: exists
          ? p.checklistCheckedIds.filter((id) => id !== itemId)
          : [...p.checklistCheckedIds, itemId],
      };
    });
  }, []);

  const clearChecklist = useCallback(() => {
    setProgress((p) => ({ ...p, checklistCheckedIds: [] }));
  }, []);

  const setTheme = useCallback((theme: ThemePref) => {
    setProgress((p) => ({ ...p, preferences: { ...p.preferences, theme } }));
  }, []);

  const setFontSize = useCallback((fontSize: FontSizePref) => {
    setProgress((p) => ({ ...p, preferences: { ...p.preferences, fontSize } }));
  }, []);

  const toggleFocusMode = useCallback(() => {
    setProgress((p) => ({
      ...p,
      preferences: { ...p.preferences, focusMode: !p.preferences.focusMode },
    }));
  }, []);

  const importProgressJson = useCallback((jsonString: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(jsonString) as Omit<Partial<LearningProgressState>, 'schemaVersion'> & {
        schemaVersion?: number;
      };
      if (
        !parsed ||
        (parsed.schemaVersion !== 1 &&
          parsed.schemaVersion !== 2 &&
          parsed.schemaVersion !== 3 &&
          parsed.schemaVersion !== 4) ||
        !Array.isArray(parsed.completedLessons)
      ) {
        return { ok: false, error: 'File JSON không đúng định dạng Studio (v1/v2/v3/v4).' };
      }
      setProgress(normalizeState(parsed));
      return { ok: true };
    } catch {
      return { ok: false, error: 'Không thể phân tích file JSON. Vui lòng kiểm tra lại.' };
    }
  }, []);

  const resetAllProgress = useCallback(() => {
    setProgress((p) => ({
      ...DEFAULT_PROGRESS,
      preferences: p.preferences,
    }));
  }, []);

  return {
    progress,
    setActiveTrack,
    setSelectedPath,
    setLastVisitedHash,
    toggleLessonComplete,
    markLabComplete,
    saveLabDraft,
    clearLabDraft,
    markCapstoneStage,
    recordQuizResult,
    toggleUx101Mastered,
    toggleUx101Bookmark,
    markUx101LabComplete,
    recordUx101QuizResult,
    toggleFigmaChapterComplete,
    markFigmaLabComplete,
    toggleFigmaProjectStep,
    updateFigmaShortcutStreak,
    recordFigmaQuizResult,
    toggleDbChapterComplete,
    markDbLabComplete,
    toggleDbCaseStudyStage,
    toggleDbChecklistItem,
    recordDbQuizResult,
    toggleBeChapterComplete,
    markBeLabComplete,
    toggleBeCapstoneStage,
    toggleBeChecklistItem,
    recordBeQuizResult,
    toggleApiChapterComplete,
    markApiLabComplete,
    toggleApiCapstoneStage,
    toggleApiChecklistItem,
    recordApiQuizResult,
    toggleBookmark,
    updateNote,
    toggleChecklistItem,
    clearChecklist,
    setTheme,
    setFontSize,
    toggleFocusMode,
    importProgressJson,
    resetAllProgress,
  };
}
