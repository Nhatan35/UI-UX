import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { BookOpen, FlaskConical, HelpCircle } from 'lucide-react';
import { ALL_LESSONS, getChapterById } from './data/chapters';
import { UX101_GROUPS, UX101_QUIZ } from './data/ux101';
import { FIGMA_CHAPTERS, FIGMA_QUIZ } from './data/figma';
import { useHashRoute } from './hooks/useHashRoute';
import { useLearningProgress } from './hooks/useLearningProgress';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { TopBar } from './components/layout/TopBar';
import { Sidebar } from './components/layout/Sidebar';
import { SearchModal } from './components/layout/SearchModal';
import { NotesDrawer } from './components/layout/NotesDrawer';
import { CourseOverview } from './components/dashboard/CourseOverview';
import { PrefaceView } from './components/lesson/PrefaceView';
import { LessonReader } from './components/lesson/LessonReader';
import { QuizRunner } from './components/quiz/QuizRunner';
import { FlashcardsAndCheatSheet } from './components/review/FlashcardsAndCheatSheet';
import { GlossaryView } from './components/review/GlossaryView';
import { ProductionChecklistView } from './components/review/ProductionChecklistView';
import { ReferencesView } from './components/review/ReferencesView';
import { Lab1UiUxDissector } from './components/labs/Lab1UiUxDissector';
import { Lab2DesignThinking } from './components/labs/Lab2DesignThinking';
import { Lab3PsychologyLab } from './components/labs/Lab3PsychologyLab';
import { Lab4CardSorting } from './components/labs/Lab4CardSorting';
import { Lab5HeuristicAudit } from './components/labs/Lab5HeuristicAudit';
import { Lab6VisualDesignLab } from './components/labs/Lab6VisualDesignLab';
import { Lab7AccessibilityLab } from './components/labs/Lab7AccessibilityLab';
import { CapstoneChallenge } from './components/labs/CapstoneChallenge';
import type { ChapterTab, TrackId } from './types/curriculum';

// Code-split Track 2 (101 UX) & Track 3 (Figma Mastery) for crisp bundle chunks
const Ux101Overview = lazy(() =>
  import('./components/ux101/Ux101Overview').then((m) => ({ default: m.Ux101Overview })),
);
const Ux101GroupReader = lazy(() =>
  import('./components/ux101/Ux101GroupReader').then((m) => ({ default: m.Ux101GroupReader })),
);
const Ux101LabContainer = lazy(() =>
  import('./components/ux101/Ux101LabContainer').then((m) => ({ default: m.Ux101LabContainer })),
);
const TrackQuizRunner = lazy(() =>
  import('./components/ux101/TrackQuizRunner').then((m) => ({ default: m.TrackQuizRunner })),
);

const FigmaOverview = lazy(() =>
  import('./components/figma/FigmaOverview').then((m) => ({ default: m.FigmaOverview })),
);
const FigmaChapterReader = lazy(() =>
  import('./components/figma/FigmaChapterReader').then((m) => ({ default: m.FigmaChapterReader })),
);
const FigmaLabContainer = lazy(() =>
  import('./components/figma/FigmaLabContainer').then((m) => ({ default: m.FigmaLabContainer })),
);
const FigmaProjectsHub = lazy(() =>
  import('./components/figma/FigmaProjectsHub').then((m) => ({ default: m.FigmaProjectsHub })),
);
const FigmaPluginsView = lazy(() =>
  import('./components/figma/FigmaPluginsView').then((m) => ({ default: m.FigmaPluginsView })),
);

const TrackLoader: React.FC = () => (
  <div className="mx-auto max-w-4xl py-16 text-center text-sm text-slate-500 animate-pulse">
    Đang tải không gian học tập...
  </div>
);

export const App: React.FC = () => {
  const { route, navigate, currentHash } = useHashRoute();
  const {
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
    toggleBookmark,
    updateNote,
    toggleChecklistItem,
    clearChecklist,
    setTheme,
    setFontSize,
    toggleFocusMode,
    importProgressJson,
    resetAllProgress,
  } = useLearningProgress();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [shortcutGameActive, setShortcutGameActive] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 3000);
  }, []);

  useEffect(() => {
    setLastVisitedHash(currentHash);
  }, [currentHash, setLastVisitedHash]);

  // Auto-sync activeTrack whenever navigating into a Track-specific route
  useEffect(() => {
    let targetTrack: TrackId | null = null;
    if (route.view.startsWith('ux101')) targetTrack = 'ux101';
    else if (route.view.startsWith('figma')) targetTrack = 'figma';
    else if (route.view === 'chapter' || route.view === 'preface') targetTrack = 'foundation';
    if (targetTrack && targetTrack !== progress.activeTrack) {
      setActiveTrack(targetTrack);
    }
  }, [route.view, progress.activeTrack, setActiveTrack]);

  // Reset shortcut game active lock when leaving Figma Lab 7
  useEffect(() => {
    if (route.view !== 'figma-lab' || route.labId !== 7) {
      setShortcutGameActive(false);
    }
  }, [route]);

  // Prev / Next item keyboard navigation across all 3 tracks
  const activeChapter = route.view === 'chapter' ? getChapterById(route.chapterId) : undefined;
  const activeLesson =
    route.view === 'chapter' && activeChapter
      ? activeChapter.lessons.find((l) => l.id === route.lessonId) ?? activeChapter.lessons[0]
      : undefined;

  const goRelativeItem = useCallback(
    (delta: number) => {
      if (route.view === 'chapter' && activeLesson) {
        const idx = ALL_LESSONS.findIndex((l) => l.id === activeLesson.id);
        const target = ALL_LESSONS[idx + delta];
        if (target) navigate(`#/chapter/${target.chapterId}/lesson/${target.id}`);
      } else if (route.view === 'ux101-group') {
        const idx = UX101_GROUPS.findIndex((g) => g.id === route.groupId);
        const target = UX101_GROUPS[idx + delta];
        if (target) navigate(`#/ux101/group/${target.id}`);
      } else if (route.view === 'figma-chapter') {
        const idx = FIGMA_CHAPTERS.findIndex((c) => c.id === route.chapterId);
        const target = FIGMA_CHAPTERS[idx + delta];
        if (target) navigate(`#/figma/chapter/${target.id}`);
      }
    },
    [route, activeLesson, navigate],
  );

  const canStepItems =
    Boolean(activeLesson) || route.view === 'ux101-group' || route.view === 'figma-chapter';

  useKeyboardShortcuts({
    disabled: shortcutGameActive,
    onOpenSearch: () => setSearchOpen(true),
    onEscape: () => {
      setSearchOpen(false);
      setNotesOpen(false);
      setMobileMenuOpen(false);
    },
    onPrevItem: canStepItems ? () => goRelativeItem(-1) : undefined,
    onNextItem: canStepItems ? () => goRelativeItem(1) : undefined,
  });

  // Compute contextual note target for NotesDrawer
  const activeNoteKey = (() => {
    if (route.view === 'chapter') return String(route.chapterId);
    if (route.view === 'ux101-lab') return 'ux101-labs';
    if (route.view.startsWith('ux101')) return 'ux101-general';
    if (route.view === 'figma-projects') return 'figma-projects';
    if (route.view.startsWith('figma')) return 'figma-general';
    return '1';
  })();

  const handleLabComplete = (chId: number) => {
    markLabComplete(chId);
    notify(`🎉 Chúc mừng! Bạn đã hoàn thành Phòng Lab Chương ${chId}!`);
  };

  const renderLab = (chId: number) => {
    const done = progress.completedLabs.includes(chId);
    switch (chId) {
      case 1:
        return <Lab1UiUxDissector isCompleted={done} onComplete={() => handleLabComplete(1)} />;
      case 2:
        return (
          <Lab2DesignThinking
            isCompleted={done}
            savedDraft={progress.labDrafts['lab2']}
            onSaveDraft={(d) => saveLabDraft('lab2', d)}
            onClearDraft={() => clearLabDraft('lab2')}
            onComplete={() => handleLabComplete(2)}
          />
        );
      case 3:
        return <Lab3PsychologyLab isCompleted={done} onComplete={() => handleLabComplete(3)} />;
      case 4:
        return (
          <Lab4CardSorting
            isCompleted={done}
            savedDraft={progress.labDrafts['lab4']}
            onSaveDraft={(d) => saveLabDraft('lab4', d)}
            onClearDraft={() => clearLabDraft('lab4')}
            onComplete={() => handleLabComplete(4)}
          />
        );
      case 5:
        return (
          <Lab5HeuristicAudit
            isCompleted={done}
            savedDraft={progress.labDrafts['lab5']}
            onSaveDraft={(d) => saveLabDraft('lab5', d)}
            onClearDraft={() => clearLabDraft('lab5')}
            onComplete={() => handleLabComplete(5)}
          />
        );
      case 6:
        return (
          <Lab6VisualDesignLab
            isCompleted={done}
            savedDraft={progress.labDrafts['lab6']}
            onSaveDraft={(d) => saveLabDraft('lab6', d)}
            onClearDraft={() => clearLabDraft('lab6')}
            onComplete={() => handleLabComplete(6)}
          />
        );
      case 7:
        return <Lab7AccessibilityLab isCompleted={done} onComplete={() => handleLabComplete(7)} />;
      default:
        return null;
    }
  };

  const renderChapterWorkspace = () => {
    if (!activeChapter || !activeLesson || route.view !== 'chapter') return null;

    const tabs: { id: ChapterTab; label: string; icon: React.ReactNode }[] = [
      {
        id: 'lesson',
        label: `Lý thuyết (${activeChapter.lessons.length} bài)`,
        icon: <BookOpen className="h-4 w-4" />,
      },
      { id: 'lab', label: `Phòng Lab ${activeChapter.id}`, icon: <FlaskConical className="h-4 w-4" /> },
      {
        id: 'quiz',
        label: `Quiz (${activeChapter.quiz.length}) & Case Study`,
        icon: <HelpCircle className="h-4 w-4" />,
      },
    ];

    return (
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
                {activeChapter.code} • {activeChapter.title}
              </span>
              <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                {activeChapter.vietnameseTitle}
              </h1>
            </div>
          </div>

          <div
            className="flex flex-wrap gap-2 border-t border-slate-100 dark:border-slate-800 pt-3"
            role="tablist"
          >
            {tabs.map((t) => {
              const active = route.tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() =>
                    navigate(
                      t.id === 'lesson'
                        ? `#/chapter/${activeChapter.id}/lesson/${activeLesson.id}`
                        : `#/chapter/${activeChapter.id}/${t.id}`,
                    )
                  }
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                    active
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {t.icon}
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {route.tab === 'lesson' && (
          <ErrorBoundary label="Bài học lý thuyết">
            <LessonReader
              chapter={activeChapter}
              lesson={activeLesson}
              fontSize={progress.preferences.fontSize}
              focusMode={progress.preferences.focusMode}
              isCompleted={progress.completedLessons.includes(activeLesson.id)}
              isBookmarked={progress.bookmarks.includes(activeLesson.id)}
              onToggleComplete={() => toggleLessonComplete(activeLesson.id)}
              onToggleBookmark={() => toggleBookmark(activeLesson.id)}
              onNavigate={navigate}
            />
          </ErrorBoundary>
        )}

        {route.tab === 'lab' && (
          <ErrorBoundary label={`Phòng Lab ${activeChapter.id}`}>
            {renderLab(activeChapter.id)}
          </ErrorBoundary>
        )}

        {route.tab === 'quiz' && (
          <ErrorBoundary label="Quiz & Case Study">
            <QuizRunner
              key={activeChapter.id}
              chapter={activeChapter}
              record={progress.quizResults[activeChapter.id]}
              onRecordResult={recordQuizResult}
            />
          </ErrorBoundary>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main-content" className="skip-link">
        Chuyển tới nội dung chính
      </a>

      <TopBar
        progress={progress}
        onToggleMobileMenu={() => setMobileMenuOpen((v) => !v)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenNotes={() => setNotesOpen(true)}
        onSetTheme={setTheme}
        onSetFontSize={setFontSize}
        onToggleFocus={toggleFocusMode}
        onImportJson={importProgressJson}
        onResetProgress={resetAllProgress}
        onNavigateHome={() => navigate('#/')}
        onNotify={notify}
      />

      <div className="flex flex-1 min-w-0">
        {!progress.preferences.focusMode && (
          <Sidebar
            route={route}
            progress={progress}
            onNavigate={navigate}
            onSelectTrack={setActiveTrack}
            mobileOpen={mobileMenuOpen}
            onCloseMobile={() => setMobileMenuOpen(false)}
          />
        )}

        <main id="main-content" className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 py-6">
          <ErrorBoundary label="Nội dung chính">
            <Suspense fallback={<TrackLoader />}>
              {route.view === 'dashboard' && (
                <CourseOverview
                  progress={progress}
                  onNavigate={navigate}
                  onSelectPath={(path) => {
                    setSelectedPath(path);
                    notify('Đã lưu lộ trình học ưu tiên của bạn.');
                  }}
                />
              )}
              {route.view === 'preface' && (
                <PrefaceView
                  selectedPath={progress.selectedPath}
                  onSelectPath={setSelectedPath}
                  onNavigate={navigate}
                />
              )}
              {route.view === 'chapter' && renderChapterWorkspace()}
              {route.view === 'capstone' && (
                <CapstoneChallenge
                  completedStages={progress.capstoneCompletedStages}
                  onCompleteStage={(stage) => {
                    markCapstoneStage(stage);
                    notify(`🏆 Đã hoàn thành Chặng ${stage} của Dự án Capstone!`);
                  }}
                />
              )}
              {route.view === 'checklist' && (
                <ProductionChecklistView
                  checkedIds={progress.checklistCheckedIds}
                  onToggle={toggleChecklistItem}
                  onClear={clearChecklist}
                />
              )}
              {route.view === 'review' && <FlashcardsAndCheatSheet />}
              {route.view === 'glossary' && <GlossaryView onNavigate={navigate} />}
              {route.view === 'references' && <ReferencesView />}

              {/* TRACK 2: 101 UX PRINCIPLES */}
              {route.view === 'ux101-overview' && (
                <Ux101Overview
                  progress={progress}
                  onNavigate={navigate}
                  onToggleMastered={toggleUx101Mastered}
                  onToggleBookmark={toggleUx101Bookmark}
                />
              )}
              {route.view === 'ux101-group' && (
                <Ux101GroupReader
                  groupId={route.groupId}
                  highlightId={route.highlightId}
                  progress={progress}
                  fontSize={progress.preferences.fontSize}
                  onNavigate={navigate}
                  onToggleMastered={toggleUx101Mastered}
                  onToggleBookmark={toggleUx101Bookmark}
                />
              )}
              {route.view === 'ux101-lab' && (
                <Ux101LabContainer
                  labId={route.labId}
                  completedLabs={progress.ux101CompletedLabs}
                  onCompleteLab={(id) => {
                    markUx101LabComplete(id);
                    notify(`🎉 Đã hoàn thành 101 UX Lab ${id}!`);
                  }}
                  onNavigate={navigate}
                />
              )}
              {route.view === 'ux101-quiz' && (
                <TrackQuizRunner
                  title="Quiz Tình Huống Thực Chiến — 101 UX Principles (30 Câu)"
                  subtitle="Kiểm định phản xạ xử lý giao diện theo đúng 15 nhóm nguyên tắc của Will Grant — hỗ trợ chế độ Làm nhanh 10 câu ngẫu nhiên."
                  backHash="#/ux101"
                  backLabel="Quay lại Tổng quan 101 UX"
                  questions={UX101_QUIZ}
                  previousRecord={progress.ux101QuizResult}
                  enableQuick10
                  onComplete={(score, total, wrongIds) => {
                    recordUx101QuizResult(score, total, wrongIds);
                    notify(`✅ Đã lưu kết quả 101 UX Quiz: ${score}/${total}`);
                  }}
                  onNavigate={navigate}
                />
              )}

              {/* TRACK 3: FIGMA MASTERY */}
              {route.view === 'figma-overview' && (
                <FigmaOverview progress={progress} onNavigate={navigate} />
              )}
              {route.view === 'figma-chapter' && (
                <FigmaChapterReader
                  chapterId={route.chapterId}
                  progress={progress}
                  fontSize={progress.preferences.fontSize}
                  onNavigate={navigate}
                  onToggleComplete={toggleFigmaChapterComplete}
                />
              )}
              {route.view === 'figma-lab' && (
                <FigmaLabContainer
                  labId={route.labId}
                  completedLabs={progress.figmaCompletedLabs}
                  shortcutBestStreak={progress.figmaShortcutBestStreak}
                  onCompleteLab={(id) => {
                    markFigmaLabComplete(id);
                    notify(`🎉 Đã hoàn thành Figma Simulator ${id}!`);
                  }}
                  onUpdateShortcutStreak={updateFigmaShortcutStreak}
                  onGameActiveChange={setShortcutGameActive}
                  onNavigate={navigate}
                />
              )}
              {route.view === 'figma-projects' && (
                <FigmaProjectsHub
                  selectedProjectId={route.projectId}
                  progress={progress}
                  onToggleStep={toggleFigmaProjectStep}
                  onSaveCaseStudy={(draft) => saveLabDraft('figma_portfolio_casestudy', draft)}
                  onNavigate={navigate}
                />
              )}
              {route.view === 'figma-plugins' && <FigmaPluginsView onNavigate={navigate} />}
              {route.view === 'figma-quiz' && (
                <TrackQuizRunner
                  title="Figma Mastery Quiz — 20 Câu Thực Chiến"
                  subtitle="Kiểm tra kiến thức Frame, Auto Layout, Constraints, Boolean, Variants, Variables, Smart Animate và Dev Mode Handoff."
                  backHash="#/figma"
                  backLabel="Quay lại Tổng quan Figma"
                  questions={FIGMA_QUIZ}
                  previousRecord={progress.figmaQuizResult}
                  onComplete={(score, total, wrongIds) => {
                    recordFigmaQuizResult(score, total, wrongIds);
                    notify(`✅ Đã lưu kết quả Figma Quiz: ${score}/${total}`);
                  }}
                  onNavigate={navigate}
                />
              )}
            </Suspense>
          </ErrorBoundary>
        </main>
      </div>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} onNavigate={navigate} />

      <NotesDrawer
        open={notesOpen}
        onClose={() => setNotesOpen(false)}
        activeNoteKey={activeNoteKey}
        notes={progress.notes}
        onUpdateNote={updateNote}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-2xl bg-slate-900 dark:bg-indigo-600 px-4 py-3 text-xs font-bold text-white shadow-xl"
        >
          {toast}
        </div>
      )}
    </div>
  );
};

export default App;
