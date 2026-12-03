import React from 'react';
import {
  PenTool,
  ArrowRight,
  FlaskConical,
  FolderKanban,
  Puzzle,
  HelpCircle,
  CheckCircle2,
  Flame,
  BookOpen,
} from 'lucide-react';
import { FIGMA_CHAPTERS, FIGMA_LABS, FIGMA_PARTS, FIGMA_PROJECTS } from '../../data/figma';
import type { LearningProgressState } from '../../types/curriculum';

interface FigmaOverviewProps {
  progress: LearningProgressState;
  onNavigate: (hash: string) => void;
}

export const FigmaOverview: React.FC<FigmaOverviewProps> = ({ progress, onNavigate }) => {
  const chDone = progress.figmaCompletedChapters.length;
  const labDone = progress.figmaCompletedLabs.length;
  const totalSteps = FIGMA_PROJECTS.reduce((a, p) => a + p.steps.length, 0);
  const doneSteps = Object.values(progress.figmaProjectSteps).reduce((a, arr) => a + arr.length, 0);
  const pct = Math.round(
    ((chDone / FIGMA_CHAPTERS.length) * 0.4 +
      (labDone / FIGMA_LABS.length) * 0.4 +
      (doneSteps / totalSteps) * 0.2) *
      100,
  );

  return (
    <div className="mx-auto max-w-6xl space-y-8 pb-12">
      {/* Hero */}
      <section className="rounded-3xl bg-gradient-to-br from-emerald-600 via-teal-700 to-cyan-800 p-6 sm:p-8 text-white shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
              <PenTool className="h-3.5 w-3.5 text-emerald-200" />
              <span>Track 3 • Figma for Beginners (2026) • 20 Chương • 7 Live Simulators • 4 Dự Án</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Figma Mastery Studio — Làm Chủ Auto Layout, Variants, Variables & Handoff
            </h1>
            <p className="text-sm sm:text-base text-emerald-50/95 leading-relaxed">
              Thực hành trực tiếp các khái niệm khó nhất của Figma ngay trên trình duyệt bằng 7 Live Simulators, luyện phản xạ 14 phím tắt thật và hoàn thiện 4 dự án Portfolio chuẩn thiết kế sản phẩm (Finio, Focusly, Orbit UI, Serene).
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('#/figma/chapter/1')}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-emerald-800 hover:bg-emerald-50"
              >
                <span>Bắt đầu Chương 1</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('#/figma/lab/1')}
                className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-white/25"
              >
                <FlaskConical className="h-4 w-4" />
                <span>Mở Auto Layout Simulator</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('#/figma/projects')}
                className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-white/25"
              >
                <FolderKanban className="h-4 w-4" />
                <span>4 Dự án Portfolio</span>
              </button>
            </div>
          </div>

          <div className="shrink-0 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-5 w-full lg:w-72">
            <div className="flex items-center justify-between text-xs font-semibold text-emerald-100">
              <span>Tiến độ Figma Mastery</span>
              <span className="font-mono text-base font-bold text-white">{pct}%</span>
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/20">
              <div className="h-full rounded-full bg-amber-300 transition-all" style={{ width: `${pct}%` }} />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-white/10 p-2">
                <div className="font-mono text-sm font-bold">{chDone}/20</div>
                <div className="text-[10px] text-emerald-100">Chương</div>
              </div>
              <div className="rounded-xl bg-white/10 p-2">
                <div className="font-mono text-sm font-bold">{labDone}/7</div>
                <div className="text-[10px] text-emerald-100">Simulators</div>
              </div>
              <div className="rounded-xl bg-white/10 p-2">
                <div className="font-mono text-sm font-bold">{doneSteps}/{totalSteps}</div>
                <div className="text-[10px] text-emerald-100">Bước DA</div>
              </div>
            </div>
            <div className="mt-2.5 flex items-center justify-between rounded-xl bg-white/10 px-3 py-1.5 text-xs">
              <span className="inline-flex items-center gap-1 text-emerald-100">
                <Flame className="h-3.5 w-3.5 text-amber-300" /> Kỷ lục Phím tắt
              </span>
              <span className="font-mono font-bold text-amber-300">{progress.figmaShortcutBestStreak} streak</span>
            </div>
          </div>
        </div>
      </section>

      {/* 7 Live Figma Simulators */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            7 Live Figma Simulators (Thực hành ngay không cần chuyển app)
          </h2>
          <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
            {labDone}/7 hoàn thành
          </span>
        </div>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {FIGMA_LABS.map((lab) => {
            const done = progress.figmaCompletedLabs.includes(lab.id);
            return (
              <button
                key={lab.id}
                type="button"
                onClick={() => onNavigate(`#/figma/lab/${lab.id}`)}
                className="flex flex-col justify-between rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-white dark:bg-slate-900 p-4 text-left hover:border-emerald-400 hover:shadow-md transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-300">
                      {lab.chapterRef}
                    </span>
                    {done && <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />}
                  </div>
                  <h3 className="mt-2 text-sm font-bold text-slate-900 dark:text-white leading-snug">
                    {lab.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {lab.summary}
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-slate-100 dark:border-slate-800 inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  <FlaskConical className="h-3.5 w-3.5" /> Mở Simulator {lab.id}
                </div>
              </button>
            );
          })}
          {/* Quick access card to Plugins & Quiz */}
          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('#/figma/plugins')}
              className="flex-1 rounded-2xl border border-sky-200 dark:border-sky-900/60 bg-sky-50/70 dark:bg-sky-950/30 p-4 text-left hover:border-sky-400 transition-colors"
            >
              <Puzzle className="h-5 w-5 text-sky-600 dark:text-sky-400" />
              <div className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
                8 Plugins & 5 Icon Kits
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                Unsplash, Iconify, Stark, Content Reel & nguồn học mỗi ngày.
              </p>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('#/figma/quiz')}
              className="flex-1 rounded-2xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/70 dark:bg-indigo-950/30 p-4 text-left hover:border-indigo-400 transition-colors"
            >
              <HelpCircle className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              <div className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">
                Figma Quiz (20 câu)
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                Kỷ lục:{' '}
                {progress.figmaQuizResult
                  ? `${progress.figmaQuizResult.bestScore}/${progress.figmaQuizResult.total}`
                  : 'Chưa làm'}
              </p>
            </button>
          </div>
        </div>
      </section>

      {/* 7 Parts / 20 Chapters */}
      <section className="space-y-4">
        <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
          Giáo Trình 7 Phần • 20 Chương Chi Tiết
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {FIGMA_PARTS.map((part) => {
            const chs = FIGMA_CHAPTERS.filter((c) => c.partNumber === part.partNumber);
            const doneInPart = chs.filter((c) => progress.figmaCompletedChapters.includes(c.id)).length;
            return (
              <div
                key={part.partNumber}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-extrabold text-emerald-700 dark:text-emerald-400">
                    {part.title}
                  </h3>
                  <span className="font-mono text-xs font-bold text-slate-400">
                    {doneInPart}/{chs.length}
                  </span>
                </div>
                <div className="space-y-1.5">
                  {chs.map((ch) => {
                    const done = progress.figmaCompletedChapters.includes(ch.id);
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => onNavigate(`#/figma/chapter/${ch.id}`)}
                        className="flex w-full items-center justify-between gap-2 rounded-xl border border-slate-100 dark:border-slate-800/80 px-3 py-2 text-left hover:border-emerald-300 dark:hover:border-emerald-700 hover:bg-emerald-50/40 dark:hover:bg-emerald-950/20 transition-colors"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          {done ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                          ) : (
                            <BookOpen className="h-4 w-4 text-slate-400 shrink-0" />
                          )}
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                              Ch.{ch.id}: {ch.title}
                            </div>
                            <div className="text-[11px] text-slate-500 truncate">
                              {ch.vietnameseTitle}
                            </div>
                          </div>
                        </div>
                        <span className="shrink-0 font-mono text-[10px] text-slate-400">{ch.pages}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
