import React, { useState } from 'react';
import {
  LayoutDashboard,
  BookMarked,
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronRight,
  FlaskConical,
  Trophy,
  ClipboardCheck,
  Layers,
  BookA,
  Library,
  Bookmark,
  X,
  Sparkles,
  PenTool,
  HelpCircle,
  FolderKanban,
  Puzzle,
  BookOpen,
  Database,
  Network,
  Wrench,
  Server,
  Waypoints,
  FileCode2,
} from 'lucide-react';
import { CHAPTERS } from '../../data/chapters';
import { UX101_GROUPS, UX101_LABS, getPrinciplesByGroup } from '../../data/ux101';
import { FIGMA_CHAPTERS, FIGMA_LABS, FIGMA_PARTS } from '../../data/figma';
import { DB_CHAPTERS, DB_LABS, DB_PARTS } from '../../data/db';
import { BACKEND_CHAPTERS, BACKEND_LABS, BACKEND_PARTS } from '../../data/backend';
import { RESTAPI_CHAPTERS, RESTAPI_LABS, RESTAPI_PARTS } from '../../data/restapi';
import type { AppRoute, LearningProgressState, TrackId } from '../../types/curriculum';

interface SidebarProps {
  route: AppRoute;
  progress: LearningProgressState;
  onNavigate: (hash: string) => void;
  onSelectTrack: (track: TrackId) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  route,
  progress,
  onNavigate,
  onSelectTrack,
  mobileOpen,
  onCloseMobile,
}) => {
  const [expanded, setExpanded] = useState<Record<number, boolean>>({
    1: true,
    2: false,
    3: false,
    4: false,
    5: false,
    6: false,
    7: false,
  });
  const [expandedFigmaParts, setExpandedFigmaParts] = useState<Record<number, boolean>>({
    1: true,
    2: false,
    3: false,
    4: false,
    5: false,
    6: false,
    7: false,
  });
  const [expandedDbParts, setExpandedDbParts] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: false,
    4: false,
  });
  const [expandedBeParts, setExpandedBeParts] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: false,
  });
  const [expandedApiParts, setExpandedApiParts] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: false,
  });
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);

  const toggleChapter = (id: number) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleFigmaPart = (partNumber: number) => {
    setExpandedFigmaParts((prev) => ({ ...prev, [partNumber]: !prev[partNumber] }));
  };

  const toggleDbPart = (partNumber: number) => {
    setExpandedDbParts((prev) => ({ ...prev, [partNumber]: !prev[partNumber] }));
  };

  const toggleBePart = (partNumber: number) => {
    setExpandedBeParts((prev) => ({ ...prev, [partNumber]: !prev[partNumber] }));
  };

  const toggleApiPart = (partNumber: number) => {
    setExpandedApiParts((prev) => ({ ...prev, [partNumber]: !prev[partNumber] }));
  };

  const go = (hash: string) => {
    onNavigate(hash);
    onCloseMobile();
  };

  const handleTrackSwitch = (track: TrackId) => {
    onSelectTrack(track);
    if (track === 'ux101' && !route.view.startsWith('ux101')) {
      go('#/ux101');
    } else if (track === 'figma' && !route.view.startsWith('figma')) {
      go('#/figma');
    } else if (track === 'db' && !route.view.startsWith('db')) {
      go('#/db');
    } else if (track === 'backend' && !route.view.startsWith('backend')) {
      go('#/backend');
    } else if (track === 'restapi' && !route.view.startsWith('restapi')) {
      go('#/restapi');
    } else if (
      track === 'foundation' &&
      (route.view.startsWith('ux101') ||
        route.view.startsWith('figma') ||
        route.view.startsWith('db') ||
        route.view.startsWith('backend') ||
        route.view.startsWith('restapi'))
    ) {
      go('#/');
    }
  };

  const activeTrack = progress.activeTrack;

  const trackPcts: Record<TrackId, number> = {
    foundation: Math.round((progress.completedLessons.length / 39) * 100),
    ux101: Math.round((progress.ux101MasteredIds.length / 102) * 100),
    figma: Math.round((progress.figmaCompletedChapters.length / 20) * 100),
    db: Math.round((progress.dbCompletedChapters.length / 13) * 100),
    backend: Math.round((progress.beCompletedChapters.length / 12) * 100),
    restapi: Math.round((progress.apiCompletedChapters.length / 13) * 100),
  };

  const overallPct = Math.round(
    (trackPcts.foundation +
      trackPcts.ux101 +
      trackPcts.figma +
      trackPcts.db +
      trackPcts.backend +
      trackPcts.restapi) /
      6,
  );
  const rankLabel =
    overallPct >= 80
      ? 'Principal Full-Stack Architect'
      : overallPct >= 45
      ? 'Senior Builder'
      : overallPct >= 15
      ? 'Người Thực Chiến'
      : 'Người Khởi Hành';

  const activeNavTone =
    activeTrack === 'ux101'
      ? 'bg-amber-50/90 text-amber-800 border-l-2 border-amber-500 font-semibold dark:bg-amber-950/60 dark:text-amber-300'
      : activeTrack === 'figma'
      ? 'bg-emerald-50/90 text-emerald-800 border-l-2 border-emerald-500 font-semibold dark:bg-emerald-950/60 dark:text-emerald-300'
      : activeTrack === 'db'
      ? 'bg-cyan-50/90 text-cyan-800 border-l-2 border-cyan-500 font-semibold dark:bg-cyan-950/60 dark:text-cyan-300'
      : activeTrack === 'backend'
      ? 'bg-violet-50/90 text-violet-800 border-l-2 border-violet-500 font-semibold dark:bg-violet-950/60 dark:text-violet-300'
      : activeTrack === 'restapi'
      ? 'bg-rose-50/90 text-rose-800 border-l-2 border-rose-500 font-semibold dark:bg-rose-950/60 dark:text-rose-300'
      : 'bg-indigo-50/90 text-indigo-700 border-l-2 border-indigo-500 font-semibold dark:bg-indigo-950/70 dark:text-indigo-300';

  const navItemClass = (active: boolean) =>
    `flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition-all ${
      active
        ? activeNavTone
        : 'text-slate-600 hover:bg-stone-100/80 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
    }`;

  const content = (
    <div className="flex h-full flex-col bg-white/95 dark:bg-slate-950/95 border-r border-stone-200/80 dark:border-slate-800/90">
      <div className="flex items-center justify-between px-4 py-3 lg:hidden border-b border-stone-200 dark:border-slate-800">
        <span className="text-sm font-bold text-slate-900 dark:text-white">Điều hướng khóa học</span>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Đóng menu"
          className="rounded-lg p-1.5 text-slate-500 hover:bg-stone-100 dark:hover:bg-slate-800"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* 6-Track Switcher with Icons & Live Progress */}
      <div className="px-3 pt-3 pb-2.5 border-b border-stone-200/80 dark:border-slate-800">
        <div className="flex items-center justify-between px-1 mb-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            6 Lộ Trình Học
          </span>
          <span className="text-[10px] font-mono font-bold text-indigo-600 dark:text-indigo-400">
            {overallPct}% tổng
          </span>
        </div>
        <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-stone-100/90 dark:bg-slate-900 p-1.5">
          {(
            [
              { id: 'foundation', label: 'Nền tảng', icon: BookOpen, activeCls: 'text-indigo-700 dark:text-indigo-300 ring-1 ring-indigo-200 dark:ring-indigo-800' },
              { id: 'ux101', label: '101 UX', icon: Sparkles, activeCls: 'text-amber-700 dark:text-amber-300 ring-1 ring-amber-200 dark:ring-amber-800' },
              { id: 'figma', label: 'Figma', icon: PenTool, activeCls: 'text-emerald-700 dark:text-emerald-300 ring-1 ring-emerald-200 dark:ring-emerald-800' },
              { id: 'db', label: 'DB Design', icon: Database, activeCls: 'text-cyan-700 dark:text-cyan-300 ring-1 ring-cyan-200 dark:ring-cyan-800' },
              { id: 'backend', label: 'Backend', icon: Server, activeCls: 'text-violet-700 dark:text-violet-300 ring-1 ring-violet-200 dark:ring-violet-800' },
              { id: 'restapi', label: 'REST API', icon: Waypoints, activeCls: 'text-rose-700 dark:text-rose-300 ring-1 ring-rose-200 dark:ring-rose-800' },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            const isAct = activeTrack === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => handleTrackSwitch(t.id)}
                className={`flex items-center justify-between gap-1 rounded-xl px-2 py-1.5 text-[11px] font-bold transition-all ${
                  isAct
                    ? `bg-white dark:bg-slate-800 shadow-xs ${t.activeCls}`
                    : 'text-slate-600 dark:text-slate-400 hover:bg-white/60 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span className="flex items-center gap-1.5 truncate">
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{t.label}</span>
                </span>
                <span className="font-mono text-[10px] opacity-75">{trackPcts[t.id]}%</span>
              </button>
            );
          })}
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-5" aria-label="Điều hướng chính">
        {/* Global Dashboard */}
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => go('#/')}
            className={navItemClass(route.view === 'dashboard')}
          >
            <LayoutDashboard className="h-4 w-4 shrink-0" />
            <span>Trung tâm 6 Tracks</span>
          </button>
        </div>

        {/* TRACK 1: FOUNDATION */}
        {activeTrack === 'foundation' && (
          <>
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => go('#/preface')}
                className={navItemClass(route.view === 'preface')}
              >
                <BookMarked className="h-4 w-4 shrink-0" />
                <span>Preface & Lộ trình học</span>
              </button>
            </div>

            <div>
              <div className="flex items-center justify-between px-3 mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  7 Chương Giáo Trình
                </span>
                <button
                  type="button"
                  onClick={() => setOnlyBookmarked((v) => !v)}
                  title="Lọc chỉ xem các bài đã Bookmark"
                  className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-semibold transition-colors ${
                    onlyBookmarked
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300'
                      : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                  }`}
                >
                  <Bookmark className="h-3 w-3" />
                  <span>{progress.bookmarks.length}</span>
                </button>
              </div>

              <div className="space-y-1">
                {CHAPTERS.map((ch) => {
                  const isCurrentCh = route.view === 'chapter' && route.chapterId === ch.id;
                  const isOpen = expanded[ch.id] || isCurrentCh || onlyBookmarked;
                  const filteredLessons = onlyBookmarked
                    ? ch.lessons.filter((l) => progress.bookmarks.includes(l.id))
                    : ch.lessons;
                  if (onlyBookmarked && filteredLessons.length === 0) return null;

                  const doneCount = ch.lessons.filter((l) =>
                    progress.completedLessons.includes(l.id),
                  ).length;
                  const labDone = progress.completedLabs.includes(ch.id);

                  return (
                    <div key={ch.id} className="rounded-xl">
                      <button
                        type="button"
                        onClick={() => toggleChapter(ch.id)}
                        className={`flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition-colors ${
                          isCurrentCh
                            ? 'bg-indigo-50/90 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200'
                            : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
                        }`}
                      >
                        <span className="flex items-center gap-1.5 min-w-0">
                          {isOpen ? (
                            <ChevronDown className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                          ) : (
                            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                          )}
                          <span className="font-mono text-[10px] text-indigo-600 dark:text-indigo-400 shrink-0">
                            {ch.code}
                          </span>
                          <span className="truncate">{ch.vietnameseTitle}</span>
                        </span>
                        <span className="shrink-0 text-[10px] font-mono text-slate-400">
                          {doneCount}/{ch.lessons.length}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="mt-1 ml-3.5 border-l border-slate-200 dark:border-slate-800 pl-2.5 space-y-0.5">
                          {filteredLessons.map((lesson) => {
                            const isDone = progress.completedLessons.includes(lesson.id);
                            const isActive =
                              route.view === 'chapter' &&
                              route.chapterId === ch.id &&
                              route.tab === 'lesson' &&
                              (route.lessonId === lesson.id ||
                                (!route.lessonId && lesson.id === ch.lessons[0].id));
                            return (
                              <button
                                key={lesson.id}
                                type="button"
                                onClick={() => go(`#/chapter/${ch.id}/lesson/${lesson.id}`)}
                                className={`flex w-full items-start gap-2 rounded-lg px-2 py-1.5 text-left text-xs transition-colors ${
                                  isActive
                                    ? 'bg-indigo-600 text-white font-semibold'
                                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800/70'
                                }`}
                              >
                                {isDone ? (
                                  <CheckCircle2
                                    className={`h-3.5 w-3.5 mt-0.5 shrink-0 ${
                                      isActive ? 'text-indigo-200' : 'text-emerald-500'
                                    }`}
                                  />
                                ) : (
                                  <Circle className="h-3.5 w-3.5 mt-0.5 shrink-0 opacity-40" />
                                )}
                                <span className="line-clamp-2 leading-snug">
                                  {lesson.id} {lesson.title}
                                </span>
                              </button>
                            );
                          })}
                          {!onlyBookmarked && (
                            <button
                              type="button"
                              onClick={() => go(`#/chapter/${ch.id}/lab`)}
                              className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs font-medium transition-colors ${
                                route.view === 'chapter' &&
                                route.chapterId === ch.id &&
                                route.tab === 'lab'
                                  ? 'bg-emerald-600 text-white font-semibold'
                                  : 'text-emerald-700 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/40'
                              }`}
                            >
                              <FlaskConical className="h-3.5 w-3.5 shrink-0" />
                              <span className="truncate">
                                Phòng Lab {ch.id} {labDone ? '✓' : ''}
                              </span>
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
                {onlyBookmarked && progress.bookmarks.length === 0 && (
                  <p className="px-3 py-2 text-xs text-slate-400 italic">
                    Chưa có bài học nào được đánh dấu Bookmark.
                  </p>
                )}
              </div>
            </div>
          </>
        )}

        {/* TRACK 2: 101 UX PRINCIPLES */}
        {activeTrack === 'ux101' && (
          <>
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => go('#/ux101')}
                className={navItemClass(route.view === 'ux101-overview')}
              >
                <Sparkles className="h-4 w-4 shrink-0 text-amber-500" />
                <span>Tổng quan 101+1 Nguyên tắc</span>
              </button>
              <button
                type="button"
                onClick={() => go('#/ux101/quiz')}
                className={navItemClass(route.view === 'ux101-quiz')}
              >
                <HelpCircle className="h-4 w-4 shrink-0 text-indigo-500" />
                <span>Quiz Tình huống (30 câu)</span>
              </button>
            </div>

            <div>
              <div className="px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                15 Nhóm Nguyên Tắc ({progress.ux101MasteredIds.length}/102)
              </div>
              <div className="space-y-0.5">
                {UX101_GROUPS.map((g) => {
                  const items = getPrinciplesByGroup(g.id);
                  const mastered = items.filter((p) =>
                    progress.ux101MasteredIds.includes(p.id),
                  ).length;
                  const isActive = route.view === 'ux101-group' && route.groupId === g.id;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => go(`#/ux101/group/${g.id}`)}
                      className={`flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-left text-xs transition-colors ${
                        isActive
                          ? 'bg-amber-600 text-white font-semibold'
                          : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
                      }`}
                    >
                      <span className="truncate">
                        <span
                          className={`font-mono text-[10px] mr-1.5 ${
                            isActive ? 'text-amber-100' : 'text-amber-600 dark:text-amber-400'
                          }`}
                        >
                          {g.rangeLabel}
                        </span>
                        {g.title}
                      </span>
                      <span
                        className={`shrink-0 font-mono text-[10px] ${
                          isActive ? 'text-amber-100' : 'text-slate-400'
                        }`}
                      >
                        {mastered}/{items.length}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                8 Phòng Lab 101 UX ({progress.ux101CompletedLabs.length}/8)
              </div>
              <div className="space-y-0.5">
                {UX101_LABS.map((lab) => {
                  const isActive = route.view === 'ux101-lab' && route.labId === lab.id;
                  const done = progress.ux101CompletedLabs.includes(lab.id);
                  return (
                    <button
                      key={lab.id}
                      type="button"
                      onClick={() => go(`#/ux101/lab/${lab.id}`)}
                      className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors ${
                        isActive
                          ? 'bg-emerald-600 text-white font-semibold'
                          : 'text-emerald-700 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/40'
                      }`}
                    >
                      <FlaskConical className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">
                        Lab {lab.id}: {lab.title.replace(/^UX Lab \d+:\s*/, '')} {done ? '✓' : ''}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {/* TRACK 3: FIGMA MASTERY */}
        {activeTrack === 'figma' && (
          <>
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => go('#/figma')}
                className={navItemClass(route.view === 'figma-overview')}
              >
                <PenTool className="h-4 w-4 shrink-0 text-emerald-500" />
                <span>Tổng quan Figma Mastery</span>
              </button>
              <button
                type="button"
                onClick={() => go('#/figma/projects')}
                className={navItemClass(route.view === 'figma-projects')}
              >
                <FolderKanban className="h-4 w-4 shrink-0 text-violet-500" />
                <span>4 Dự án Portfolio</span>
              </button>
              <button
                type="button"
                onClick={() => go('#/figma/plugins')}
                className={navItemClass(route.view === 'figma-plugins')}
              >
                <Puzzle className="h-4 w-4 shrink-0 text-sky-500" />
                <span>Plugins & Icon Kits</span>
              </button>
              <button
                type="button"
                onClick={() => go('#/figma/quiz')}
                className={navItemClass(route.view === 'figma-quiz')}
              >
                <HelpCircle className="h-4 w-4 shrink-0 text-indigo-500" />
                <span>Figma Quiz (20 câu)</span>
              </button>
            </div>

            <div>
              <div className="px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                7 Phần • 20 Chương ({progress.figmaCompletedChapters.length}/20)
              </div>
              <div className="space-y-1">
                {FIGMA_PARTS.map((part) => {
                  const partChs = FIGMA_CHAPTERS.filter((c) => c.partNumber === part.partNumber);
                  const containsActive =
                    route.view === 'figma-chapter' && part.chapters.includes(route.chapterId);
                  const isOpen = expandedFigmaParts[part.partNumber] || containsActive;
                  const doneCount = partChs.filter((c) =>
                    progress.figmaCompletedChapters.includes(c.id),
                  ).length;

                  return (
                    <div key={part.partNumber}>
                      <button
                        type="button"
                        onClick={() => toggleFigmaPart(part.partNumber)}
                        className={`flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition-colors ${
                          containsActive
                            ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
                            : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
                        }`}
                      >
                        <span className="flex items-center gap-1.5 min-w-0">
                          {isOpen ? (
                            <ChevronDown className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                          ) : (
                            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                          )}
                          <span className="truncate">{part.title}</span>
                        </span>
                        <span className="shrink-0 font-mono text-[10px] text-slate-400">
                          {doneCount}/{partChs.length}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="mt-1 ml-3.5 border-l border-slate-200 dark:border-slate-800 pl-2.5 space-y-0.5">
                          {partChs.map((ch) => {
                            const isDone = progress.figmaCompletedChapters.includes(ch.id);
                            const isActive =
                              route.view === 'figma-chapter' && route.chapterId === ch.id;
                            return (
                              <button
                                key={ch.id}
                                type="button"
                                onClick={() => go(`#/figma/chapter/${ch.id}`)}
                                className={`flex w-full items-start gap-2 rounded-lg px-2 py-1.5 text-left text-xs transition-colors ${
                                  isActive
                                    ? 'bg-emerald-600 text-white font-semibold'
                                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800/70'
                                }`}
                              >
                                {isDone ? (
                                  <CheckCircle2
                                    className={`h-3.5 w-3.5 mt-0.5 shrink-0 ${
                                      isActive ? 'text-emerald-200' : 'text-emerald-500'
                                    }`}
                                  />
                                ) : (
                                  <BookOpen className="h-3.5 w-3.5 mt-0.5 shrink-0 opacity-40" />
                                )}
                                <span className="line-clamp-2 leading-snug">
                                  Ch.{ch.id}: {ch.title}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                7 Figma Simulators ({progress.figmaCompletedLabs.length}/7)
              </div>
              <div className="space-y-0.5">
                {FIGMA_LABS.map((lab) => {
                  const isActive = route.view === 'figma-lab' && route.labId === lab.id;
                  const done = progress.figmaCompletedLabs.includes(lab.id);
                  return (
                    <button
                      key={lab.id}
                      type="button"
                      onClick={() => go(`#/figma/lab/${lab.id}`)}
                      className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors ${
                        isActive
                          ? 'bg-emerald-600 text-white font-semibold'
                          : 'text-emerald-700 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/40'
                      }`}
                    >
                      <FlaskConical className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">
                        Sim {lab.id}: {lab.title.replace(/^Figma Lab \d+:\s*/, '')}{' '}
                        {done ? '✓' : ''}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {/* TRACK 4: BEGINNING DATABASE DESIGN */}
        {activeTrack === 'db' && (
          <>
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => go('#/db')}
                className={navItemClass(route.view === 'db-overview')}
              >
                <Database className="h-4 w-4 shrink-0 text-cyan-600" />
                <span>Tổng quan DB Design</span>
              </button>
              <button
                type="button"
                onClick={() => go('#/db/erd')}
                className={navItemClass(route.view === 'db-erd')}
              >
                <Network className="h-4 w-4 shrink-0 text-indigo-500" />
                <span>7 ERD Mẫu (Appendix B)</span>
              </button>
              <button
                type="button"
                onClick={() => go('#/db/casestudy')}
                className={navItemClass(route.view === 'db-casestudy')}
              >
                <Wrench className="h-4 w-4 shrink-0 text-violet-500" />
                <span>Case Study & Capstone DB</span>
              </button>
              <button
                type="button"
                onClick={() => go('#/db/quiz')}
                className={navItemClass(route.view === 'db-quiz')}
              >
                <HelpCircle className="h-4 w-4 shrink-0 text-indigo-500" />
                <span>DB Design Quiz (40 câu)</span>
              </button>
            </div>

            <div>
              <div className="px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                4 Phần • 13 Chương ({progress.dbCompletedChapters.length}/13)
              </div>
              <div className="space-y-1">
                {DB_PARTS.map((part) => {
                  const partChs = DB_CHAPTERS.filter((c) => c.partNumber === part.partNumber);
                  const containsActive =
                    route.view === 'db-chapter' && part.chapters.includes(route.chapterId);
                  const isOpen = expandedDbParts[part.partNumber] || containsActive;
                  const doneCount = partChs.filter((c) =>
                    progress.dbCompletedChapters.includes(c.id),
                  ).length;

                  return (
                    <div key={part.partNumber}>
                      <button
                        type="button"
                        onClick={() => toggleDbPart(part.partNumber)}
                        className={`flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition-colors ${
                          containsActive
                            ? 'bg-cyan-50 text-cyan-800 dark:bg-cyan-950/60 dark:text-cyan-200'
                            : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70'
                        }`}
                      >
                        <span className="flex items-center gap-1.5 min-w-0">
                          {isOpen ? (
                            <ChevronDown className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                          ) : (
                            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                          )}
                          <span className="truncate">{part.title}</span>
                        </span>
                        <span className="shrink-0 font-mono text-[10px] text-slate-400">
                          {doneCount}/{partChs.length}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="mt-1 ml-3.5 border-l border-slate-200 dark:border-slate-800 pl-2.5 space-y-0.5">
                          {partChs.map((ch) => {
                            const isDone = progress.dbCompletedChapters.includes(ch.id);
                            const isActive =
                              route.view === 'db-chapter' && route.chapterId === ch.id;
                            return (
                              <button
                                key={ch.id}
                                type="button"
                                onClick={() => go(`#/db/chapter/${ch.id}`)}
                                className={`flex w-full items-start gap-2 rounded-lg px-2 py-1.5 text-left text-xs transition-colors ${
                                  isActive
                                    ? 'bg-cyan-600 text-white font-semibold'
                                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800/70'
                                }`}
                              >
                                {isDone ? (
                                  <CheckCircle2
                                    className={`h-3.5 w-3.5 mt-0.5 shrink-0 ${
                                      isActive ? 'text-cyan-200' : 'text-emerald-500'
                                    }`}
                                  />
                                ) : (
                                  <BookOpen className="h-3.5 w-3.5 mt-0.5 shrink-0 opacity-40" />
                                )}
                                <span className="line-clamp-2 leading-snug">
                                  Ch.{ch.id}: {ch.title}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                8 Phòng Lab DB ({progress.dbCompletedLabs.length}/8)
              </div>
              <div className="space-y-0.5">
                {DB_LABS.map((lab) => {
                  const isActive = route.view === 'db-lab' && route.labId === lab.id;
                  const done = progress.dbCompletedLabs.includes(lab.id);
                  return (
                    <button
                      key={lab.id}
                      type="button"
                      onClick={() => go(`#/db/lab/${lab.id}`)}
                      className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors ${
                        isActive
                          ? 'bg-emerald-600 text-white font-semibold'
                          : 'text-emerald-700 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/40'
                      }`}
                    >
                      <FlaskConical className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">
                        Lab {lab.id}: {lab.title.replace(/^DB Lab \d+:\s*/, '')}{' '}
                        {done ? '✓' : ''}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {/* TRACK 5: BACKEND ENGINEERING */}
        {activeTrack === 'backend' && (
          <>
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => go('#/backend')}
                className={navItemClass(route.view === 'backend-overview')}
              >
                <Server className="h-4 w-4 shrink-0 text-violet-600" />
                <span>Tổng quan Backend (12 Ch.)</span>
              </button>
              <button
                type="button"
                onClick={() => go('#/backend/capstone')}
                className={navItemClass(route.view === 'backend-capstone')}
              >
                <Trophy className="h-4 w-4 shrink-0 text-amber-500" />
                <span>Pizza v2 Capstone & Career</span>
              </button>
              <button
                type="button"
                onClick={() => go('#/backend/quiz')}
                className={navItemClass(route.view === 'backend-quiz')}
              >
                <HelpCircle className="h-4 w-4 shrink-0 text-violet-500" />
                <span>Quiz Backend (40 câu)</span>
              </button>
            </div>

            <div>
              <div className="px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                12 Chương ({progress.beCompletedChapters.length}/12)
              </div>
              <div className="space-y-1">
                {BACKEND_PARTS.map((part) => {
                  const partChs = BACKEND_CHAPTERS.filter((c) => part.chapters.includes(c.id));
                  const hasActive =
                    route.view === 'backend-chapter' && part.chapters.includes(route.chapterId);
                  const isOpen = expandedBeParts[part.partNumber] || hasActive;
                  const doneCnt = partChs.filter((c) =>
                    progress.beCompletedChapters.includes(c.id),
                  ).length;

                  return (
                    <div key={part.partNumber} className="rounded-xl">
                      <button
                        type="button"
                        onClick={() => toggleBePart(part.partNumber)}
                        className="flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70"
                      >
                        <span className="flex items-center gap-1.5 min-w-0">
                          {isOpen ? (
                            <ChevronDown className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                          ) : (
                            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                          )}
                          <span className="truncate">{part.title}</span>
                        </span>
                        <span className="shrink-0 font-mono text-[10px] text-slate-400">
                          {doneCnt}/{partChs.length}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="mt-1 ml-3.5 border-l border-slate-200 dark:border-slate-800 pl-2.5 space-y-0.5">
                          {partChs.map((ch) => {
                            const isActive =
                              route.view === 'backend-chapter' && route.chapterId === ch.id;
                            const done = progress.beCompletedChapters.includes(ch.id);
                            return (
                              <button
                                key={ch.id}
                                type="button"
                                onClick={() => go(`#/backend/chapter/${ch.id}`)}
                                className={`flex w-full items-start gap-2 rounded-lg px-2 py-1.5 text-left text-xs transition-colors ${
                                  isActive
                                    ? 'bg-violet-600 text-white font-semibold'
                                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800/70'
                                }`}
                              >
                                {done ? (
                                  <CheckCircle2
                                    className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${
                                      isActive ? 'text-white' : 'text-emerald-500'
                                    }`}
                                  />
                                ) : (
                                  <Circle className="h-3.5 w-3.5 shrink-0 mt-0.5 opacity-50" />
                                )}
                                <span className="truncate">
                                  Ch.{ch.id}: {ch.title}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                8 Phòng Lab Backend ({progress.beCompletedLabs.length}/8)
              </div>
              <div className="space-y-0.5">
                {BACKEND_LABS.map((lab) => {
                  const isActive = route.view === 'backend-lab' && route.labId === lab.id;
                  const done = progress.beCompletedLabs.includes(lab.id);
                  return (
                    <button
                      key={lab.id}
                      type="button"
                      onClick={() => go(`#/backend/lab/${lab.id}`)}
                      className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors ${
                        isActive
                          ? 'bg-violet-600 text-white font-semibold'
                          : 'text-violet-700 hover:bg-violet-50 dark:text-violet-400 dark:hover:bg-violet-950/40'
                      }`}
                    >
                      <FlaskConical className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">
                        Lab {lab.id}: {lab.title.replace(/^BE Lab \d+:\s*/, '')}{' '}
                        {done ? '✓' : ''}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {/* TRACK 6: RESTFUL API DESIGN PATTERNS */}
        {activeTrack === 'restapi' && (
          <>
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => go('#/restapi')}
                className={navItemClass(route.view === 'restapi-overview')}
              >
                <Waypoints className="h-4 w-4 shrink-0 text-rose-600" />
                <span>Tổng quan REST API (13 Ch.)</span>
              </button>
              <button
                type="button"
                onClick={() => go('#/restapi/specs')}
                className={navItemClass(route.view === 'restapi-specs')}
              >
                <FileCode2 className="h-4 w-4 shrink-0 text-rose-500" />
                <span>Thư viện 7 Specs Chuẩn</span>
              </button>
              <button
                type="button"
                onClick={() => go('#/restapi/capstone')}
                className={navItemClass(route.view === 'restapi-capstone')}
              >
                <Trophy className="h-4 w-4 shrink-0 text-amber-500" />
                <span>Magic Store & OAS Architect</span>
              </button>
              <button
                type="button"
                onClick={() => go('#/restapi/quiz')}
                className={navItemClass(route.view === 'restapi-quiz')}
              >
                <HelpCircle className="h-4 w-4 shrink-0 text-rose-500" />
                <span>Quiz REST API (40 câu)</span>
              </button>
            </div>

            <div>
              <div className="px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                13 Chương ({progress.apiCompletedChapters.length}/13)
              </div>
              <div className="space-y-1">
                {RESTAPI_PARTS.map((part) => {
                  const partChs = RESTAPI_CHAPTERS.filter((c) => part.chapters.includes(c.id));
                  const hasActive =
                    route.view === 'restapi-chapter' && part.chapters.includes(route.chapterId);
                  const isOpen = expandedApiParts[part.partNumber] || hasActive;
                  const doneCnt = partChs.filter((c) =>
                    progress.apiCompletedChapters.includes(c.id),
                  ).length;

                  return (
                    <div key={part.partNumber} className="rounded-xl">
                      <button
                        type="button"
                        onClick={() => toggleApiPart(part.partNumber)}
                        className="flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/70"
                      >
                        <span className="flex items-center gap-1.5 min-w-0">
                          {isOpen ? (
                            <ChevronDown className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                          ) : (
                            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                          )}
                          <span className="truncate">Part {part.partNumber}: {part.title.split('—')[1]?.trim() ?? part.title}</span>
                        </span>
                        <span className="shrink-0 font-mono text-[10px] text-slate-400">
                          {doneCnt}/{partChs.length}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="mt-1 ml-3.5 border-l border-slate-200 dark:border-slate-800 pl-2.5 space-y-0.5">
                          {partChs.map((ch) => {
                            const isActive =
                              route.view === 'restapi-chapter' && route.chapterId === ch.id;
                            const done = progress.apiCompletedChapters.includes(ch.id);
                            return (
                              <button
                                key={ch.id}
                                type="button"
                                onClick={() => go(`#/restapi/chapter/${ch.id}`)}
                                className={`flex w-full items-start gap-2 rounded-lg px-2 py-1.5 text-left text-xs transition-colors ${
                                  isActive
                                    ? 'bg-rose-600 text-white font-semibold'
                                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800/70'
                                }`}
                              >
                                {done ? (
                                  <CheckCircle2
                                    className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${
                                      isActive ? 'text-white' : 'text-emerald-500'
                                    }`}
                                  />
                                ) : (
                                  <Circle className="h-3.5 w-3.5 shrink-0 mt-0.5 opacity-50" />
                                )}
                                <span className="truncate">
                                  Ch.{ch.id}: {ch.title}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                8 Phòng Lab API ({progress.apiCompletedLabs.length}/8)
              </div>
              <div className="space-y-0.5">
                {RESTAPI_LABS.map((lab) => {
                  const isActive = route.view === 'restapi-lab' && route.labId === lab.id;
                  const done = progress.apiCompletedLabs.includes(lab.id);
                  return (
                    <button
                      key={lab.id}
                      type="button"
                      onClick={() => go(`#/restapi/lab/${lab.id}`)}
                      className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors ${
                        isActive
                          ? 'bg-rose-600 text-white font-semibold'
                          : 'text-rose-700 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40'
                      }`}
                    >
                      <FlaskConical className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">
                        Lab {lab.id}: {lab.title.replace(/^API Lab \d+:\s*/, '')}{' '}
                        {done ? '✓' : ''}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {/* Shared Practice & Review Tools */}
        <div>
          <div className="px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Thực Chiến & Ôn Tập Chung
          </div>
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => go('#/capstone')}
              className={navItemClass(route.view === 'capstone')}
            >
              <Trophy className="h-4 w-4 shrink-0 text-amber-500" />
              <span>Dự án Capstone (5 chặng)</span>
            </button>
            <button
              type="button"
              onClick={() => go('#/checklist')}
              className={navItemClass(route.view === 'checklist')}
            >
              <ClipboardCheck className="h-4 w-4 shrink-0 text-emerald-500" />
              <span>UI/UX Checklist (35)</span>
            </button>
            <button
              type="button"
              onClick={() => go('#/review')}
              className={navItemClass(route.view === 'review')}
            >
              <Layers className="h-4 w-4 shrink-0 text-violet-500" />
              <span>Flashcards (116) & Cheat Sheet</span>
            </button>
            <button
              type="button"
              onClick={() => go('#/glossary')}
              className={navItemClass(route.view === 'glossary')}
            >
              <BookA className="h-4 w-4 shrink-0 text-sky-500" />
              <span>Từ điển Thuật ngữ (247)</span>
            </button>
            <button
              type="button"
              onClick={() => go('#/references')}
              className={navItemClass(route.view === 'references')}
            >
              <Library className="h-4 w-4 shrink-0 text-slate-500" />
              <span>Tài liệu Tham khảo</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Motivation Rank Footer */}
      <div className="border-t border-stone-200/80 dark:border-slate-800 px-3.5 py-3 bg-stone-50/70 dark:bg-slate-900/60">
        <div className="flex items-center justify-between text-[11px] mb-1.5">
          <span className="font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
            <Trophy className="h-3.5 w-3.5 text-amber-500" />
            {rankLabel}
          </span>
          <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{overallPct}%</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-stone-200 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-emerald-500 to-cyan-500 transition-all duration-500"
            style={{ width: `${Math.max(4, overallPct)}%` }}
          />
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-72 shrink-0 sticky top-15 h-[calc(100vh-3.75rem)]">
        {content}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 w-80 max-w-[85vw] h-full shadow-2xl">{content}</div>
        </div>
      )}
    </>
  );
};
