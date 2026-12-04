import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  FlaskConical,
  Lightbulb,
  AlertTriangle,
  Keyboard,
  Target,
  Link2,
} from 'lucide-react';
import { FIGMA_CHAPTERS, FIGMA_LABS } from '../../data/figma';
import type { FontSizePref, LearningProgressState } from '../../types/curriculum';

interface FigmaChapterReaderProps {
  chapterId: number;
  progress: LearningProgressState;
  fontSize: FontSizePref;
  onNavigate: (hash: string) => void;
  onToggleComplete: (chapterId: number) => void;
}

export const FigmaChapterReader: React.FC<FigmaChapterReaderProps> = ({
  chapterId,
  progress,
  fontSize,
  onNavigate,
  onToggleComplete,
}) => {
  const idx = FIGMA_CHAPTERS.findIndex((c) => c.id === chapterId);
  const ch = FIGMA_CHAPTERS[idx >= 0 ? idx : 0];
  const prevCh = idx > 0 ? FIGMA_CHAPTERS[idx - 1] : null;
  const nextCh = idx >= 0 && idx < FIGMA_CHAPTERS.length - 1 ? FIGMA_CHAPTERS[idx + 1] : null;
  const isDone = progress.figmaCompletedChapters.includes(ch.id);
  const lab = ch.recommendedLabId ? FIGMA_LABS.find((l) => l.id === ch.recommendedLabId) : null;

  const textSize = fontSize === 'lg' ? 'text-base' : fontSize === 'sm' ? 'text-xs' : 'text-sm';

  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-14">
      {/* Header */}
      <div className="rounded-3xl border border-emerald-200 dark:border-emerald-900/60 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onNavigate('#/figma')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Quay lại Tổng quan Figma
          </button>
          <span className="rounded-full bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 text-xs font-mono font-bold text-emerald-700 dark:text-emerald-300">
            {ch.partTitle} • {ch.pages} • ⏱ {ch.readingMinutes} phút
          </span>
        </div>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1 flex-1 min-w-0">
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Chapter {ch.id}: {ch.title}
            </h1>
            <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              {ch.vietnameseTitle}
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {ch.summary}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onToggleComplete(ch.id)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold shrink-0 transition-colors ${
              isDone
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
            }`}
          >
            {isDone ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
            <span>{isDone ? 'Đã hoàn thành chương' : 'Đánh dấu hoàn thành'}</span>
          </button>
        </div>

        {lab && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 p-4">
            <div>
              <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                🎛 Simulator thực hành trực tiếp cho chương này
              </div>
              <div className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                {lab.title}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate(`#/figma/lab/${lab.id}`)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
            >
              <FlaskConical className="h-4 w-4" /> Mở Simulator {lab.id}
            </button>
          </div>
        )}
      </div>

      {/* Content sections */}
      <div className="space-y-4">
        {ch.sections.map((sec, idxSec) => (
          <section
            key={sec.heading}
            className="studio-card rounded-2xl p-6 sm:p-7 space-y-3.5"
          >
            <div className="flex items-start gap-3">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100/80 dark:bg-emerald-950 text-xs font-mono font-extrabold text-emerald-700 dark:text-emerald-300 shrink-0 mt-0.5">
                {String(idxSec + 1).padStart(2, '0')}
              </span>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                {sec.heading}
              </h2>
            </div>
            <ul className={`space-y-2.5 pl-1 max-w-[70ch] text-slate-700 dark:text-slate-200 leading-relaxed ${textSize}`}>
              {sec.points.map((pt, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 rounded-xl bg-stone-50/80 dark:bg-slate-800/50 border border-stone-200/70 dark:border-slate-800 px-4 py-3"
                >
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {/* Practice Prompt */}
      <div className="rounded-2xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/70 dark:bg-indigo-950/30 p-5 space-y-2">
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
          <Target className="h-4 w-4" /> Bài Tập Thực Hành (Practice Prompt)
        </div>
        <p className={`${textSize} text-slate-800 dark:text-slate-100 leading-relaxed`}>
          {ch.practicePrompt}
        </p>
      </div>

      {/* Designer's Note & Common Mistake */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/25 p-5 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-amber-800 dark:text-amber-300">
            <Lightbulb className="h-4 w-4" /> Designer’s Note (Kinh nghiệm thực chiến)
          </div>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
            {ch.designerNote}
          </p>
        </div>

        <div className="rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/70 dark:bg-rose-950/25 p-5 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-rose-700 dark:text-rose-300">
            <AlertTriangle className="h-4 w-4" /> Lỗi Thường Gặp (Common Mistake)
          </div>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
            {ch.commonMistake}
          </p>
        </div>
      </div>

      {/* Chapter Shortcuts */}
      {ch.shortcuts && ch.shortcuts.length > 0 && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            <Keyboard className="h-4 w-4 text-emerald-600" /> Phím Tắt Trọng Tâm Của Chương
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400">
                  <th className="py-2 pr-4">Thao tác</th>
                  <th className="py-2 pr-4">macOS</th>
                  <th className="py-2">Windows</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {ch.shortcuts.map((sc) => (
                  <tr key={sc.action}>
                    <td className="py-2 pr-4 font-medium text-slate-800 dark:text-slate-100">{sc.action}</td>
                    <td className="py-2 pr-4 font-mono text-emerald-700 dark:text-emerald-300">{sc.mac}</td>
                    <td className="py-2 font-mono text-indigo-700 dark:text-indigo-300">{sc.win}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Cross-link & Project Hub CTA */}
      <div className="flex flex-wrap gap-2">
        {ch.crossLink && (
          <button
            type="button"
            onClick={() => onNavigate(ch.crossLink!.targetHash)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 px-3.5 py-2 text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100"
          >
            <Link2 className="h-3.5 w-3.5" /> Liên kết liên môn: {ch.crossLink.label}
          </button>
        )}
        {ch.id >= 15 && ch.id <= 18 && (
          <button
            type="button"
            onClick={() =>
              onNavigate(
                `#/figma/projects/${
                  ch.id === 15 ? 'finio' : ch.id === 16 ? 'focusly' : ch.id === 17 ? 'orbit' : 'serene'
                }`,
              )
            }
            className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-bold text-white hover:bg-violet-700"
          >
            Mở Workspace Dự Án (HEX Copy & Checklist) →
          </button>
        )}
      </div>

      {/* Prev / Next */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
        {prevCh ? (
          <button
            type="button"
            onClick={() => onNavigate(`#/figma/chapter/${prevCh.id}`)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-4 w-4" /> Ch.{prevCh.id}: {prevCh.title}
          </button>
        ) : (
          <div />
        )}
        {nextCh ? (
          <button
            type="button"
            onClick={() => onNavigate(`#/figma/chapter/${nextCh.id}`)}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
          >
            Ch.{nextCh.id}: {nextCh.title} <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('#/figma/quiz')}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-700"
          >
            Làm Figma Quiz 20 câu <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
};
