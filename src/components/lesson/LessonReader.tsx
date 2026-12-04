import React from 'react';
import {
  Bookmark,
  CheckCircle2,
  Clock,
  ArrowLeft,
  ArrowRight,
  Lightbulb,
  AlertTriangle,
  Info,
  Sparkles,
  Check,
  X,
  Link2,
  FlaskConical,
} from 'lucide-react';
import type { Chapter, FontSizePref, Lesson } from '../../types/curriculum';
import { ALL_LESSONS } from '../../data/chapters';
import { LessonDiagram } from './LessonDiagram';

interface LessonReaderProps {
  chapter: Chapter;
  lesson: Lesson;
  fontSize: FontSizePref;
  focusMode: boolean;
  isCompleted: boolean;
  isBookmarked: boolean;
  onToggleComplete: () => void;
  onToggleBookmark: () => void;
  onNavigate: (hash: string) => void;
}

export const LessonReader: React.FC<LessonReaderProps> = ({
  chapter,
  lesson,
  fontSize,
  focusMode,
  isCompleted,
  isBookmarked,
  onToggleComplete,
  onToggleBookmark,
  onNavigate,
}) => {
  const globalIdx = ALL_LESSONS.findIndex((l) => l.id === lesson.id);
  const prevLesson = globalIdx > 0 ? ALL_LESSONS[globalIdx - 1] : null;
  const nextLesson = globalIdx < ALL_LESSONS.length - 1 ? ALL_LESSONS[globalIdx + 1] : null;
  const isLastInChapter = chapter.lessons[chapter.lessons.length - 1].id === lesson.id;

  const fontClass = fontSize === 'sm' ? 'reading-sm' : fontSize === 'lg' ? 'reading-lg' : 'reading-md';

  const calloutStyle = (type: 'info' | 'tip' | 'warning' | 'example') => {
    switch (type) {
      case 'tip':
        return {
          box: 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-900/60 dark:bg-emerald-950/30',
          icon: <Lightbulb className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0" />,
        };
      case 'warning':
        return {
          box: 'border-amber-200 bg-amber-50/70 dark:border-amber-900/60 dark:bg-amber-950/30',
          icon: <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0" />,
        };
      case 'example':
        return {
          box: 'border-violet-200 bg-violet-50/70 dark:border-violet-900/60 dark:bg-violet-950/30',
          icon: <Sparkles className="h-5 w-5 text-violet-600 dark:text-violet-400 shrink-0" />,
        };
      default:
        return {
          box: 'border-sky-200 bg-sky-50/70 dark:border-sky-900/60 dark:bg-sky-950/30',
          icon: <Info className="h-5 w-5 text-sky-600 dark:text-sky-400 shrink-0" />,
        };
    }
  };

  return (
    <div className="flex gap-8 items-start">
      {/* Main reading column (65-75ch ergonomics) */}
      <article className={`flex-1 min-w-0 max-w-3xl space-y-8 pb-12 ${fontClass}`}>
        {/* Lesson pills inside current chapter */}
        <div className="flex flex-wrap gap-2">
          {chapter.lessons.map((l) => {
            const active = l.id === lesson.id;
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => onNavigate(`#/chapter/${chapter.id}/lesson/${l.id}`)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-indigo-400'
                }`}
              >
                Bài {l.id}
              </button>
            );
          })}
        </div>

        {/* Header */}
        <header className="space-y-3 border-b border-slate-200 dark:border-slate-800 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                Bài {lesson.id}
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" /> ~{lesson.readingMinutes} phút đọc
              </span>
              <span>•</span>
              <span className="font-mono text-[11px] bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                {lesson.bookRef}
              </span>
            </div>

            <button
              type="button"
              onClick={onToggleBookmark}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                isBookmarked
                  ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-amber-500 text-amber-500' : ''}`} />
              <span>{isBookmarked ? 'Đã lưu' : 'Bookmark'}</span>
            </button>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
            {lesson.title}
          </h1>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{lesson.englishTitle}</p>
          <p className="text-slate-700 dark:text-slate-300 pt-1">{lesson.summary}</p>

          {/* Learning objectives */}
          <div className="mt-4 rounded-2xl border border-indigo-200/70 dark:border-indigo-900/60 bg-indigo-50/50 dark:bg-indigo-950/30 p-4">
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 mb-2">
              Mục tiêu sau bài học này
            </div>
            <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
              {lesson.objectives.map((obj, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 mt-0.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>
        </header>

        {/* Visual Diagram if available */}
        {lesson.diagram && <LessonDiagram diagram={lesson.diagram} />}

        {/* Sections */}
        {lesson.sections.map((sec, idxSec) => (
          <section
            key={sec.id}
            id={sec.id}
            className="studio-card scroll-mt-24 rounded-2xl p-6 sm:p-7 space-y-4"
          >
            <div className="flex items-start gap-3">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-100/80 dark:bg-indigo-950 text-xs font-mono font-extrabold text-indigo-700 dark:text-indigo-300 shrink-0 mt-0.5">
                {String(idxSec + 1).padStart(2, '0')}
              </span>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white leading-snug">
                {sec.heading}
              </h2>
            </div>

            <div className="space-y-3.5 max-w-[70ch]">
              {sec.paragraphs.map((p, idx) => (
                <p key={idx} className="text-slate-700 dark:text-slate-200">
                  {p}
                </p>
              ))}
            </div>

            {sec.bullets && (
              <ul className="space-y-2.5 pl-1 max-w-[70ch]">
                {sec.bullets.map((b, idx) => {
                  const colonIdx = b.indexOf(':');
                  const lead = colonIdx > 0 && colonIdx < 65 ? b.slice(0, colonIdx + 1) : '';
                  const rest = lead ? b.slice(colonIdx + 1) : b;
                  return (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 rounded-xl bg-stone-50/80 dark:bg-slate-800/50 border border-stone-200/70 dark:border-slate-800 p-3.5 text-slate-700 dark:text-slate-200"
                    >
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-indigo-500 shrink-0" />
                      <span>
                        {lead && <strong className="text-slate-900 dark:text-white">{lead}</strong>}
                        {rest}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}

            {sec.table && (
              <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <div className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  {sec.table.title}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500">
                        <th className="px-4 py-3 font-semibold w-1/4">Tiêu chí</th>
                        <th className="px-4 py-3 font-semibold">{sec.table.leftHeader}</th>
                        <th className="px-4 py-3 font-semibold">{sec.table.rightHeader}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {sec.table.rows.map((row, idx) => (
                        <tr key={idx}>
                          <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white whitespace-pre-line align-top">
                            {row.aspect}
                          </td>
                          <td className="px-4 py-3 text-slate-600 dark:text-slate-300 align-top">
                            {row.left}
                          </td>
                          <td className="px-4 py-3 text-slate-700 dark:text-slate-200 align-top">
                            {row.right}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {sec.doDont && (
              <div className="space-y-3">
                {sec.doDont.map((dd, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3"
                  >
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Thực hành Đúng vs. Sai — {dd.title}
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/60 dark:bg-emerald-950/30 p-3.5">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-1">
                          <Check className="h-4 w-4" /> NÊN LÀM (DO)
                        </div>
                        <p className="text-sm text-slate-700 dark:text-slate-200">{dd.doText}</p>
                      </div>
                      <div className="rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/60 dark:bg-rose-950/30 p-3.5">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-rose-700 dark:text-rose-400 mb-1">
                          <X className="h-4 w-4" /> TRÁNH LÀM (DON'T)
                        </div>
                        <p className="text-sm text-slate-700 dark:text-slate-200">{dd.dontText}</p>
                      </div>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      <strong>Vì sao:</strong> {dd.why}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {sec.callout && (() => {
              const st = calloutStyle(sec.callout.type);
              return (
                <div className={`flex gap-3 rounded-2xl border p-4 ${st.box}`}>
                  {st.icon}
                  <div className="space-y-1 text-sm">
                    <div className="font-bold text-slate-900 dark:text-white">{sec.callout.title}</div>
                    <p className="text-slate-700 dark:text-slate-300">{sec.callout.content}</p>
                  </div>
                </div>
              );
            })()}
          </section>
        ))}

        {/* Key Takeaways */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900 text-slate-100 dark:bg-slate-800/80 p-5 sm:p-6">
          <div className="text-xs font-bold uppercase tracking-wider text-indigo-300 mb-3">
            Tóm tắt cốt lõi (Key Takeaways)
          </div>
          <ul className="space-y-2 text-sm">
            {lesson.keyTakeaways.map((kt, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="font-mono text-indigo-400 font-bold">0{idx + 1}.</span>
                <span>{kt}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Cross-links */}
        {lesson.crossLinks && lesson.crossLinks.length > 0 && (
          <section className="space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Liên kết kiến thức & Thực hành liên quan
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {lesson.crossLinks.map((cl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onNavigate(cl.targetHash)}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 text-left hover:border-indigo-400 transition-colors"
                >
                  <Link2 className="h-4 w-4 mt-0.5 text-indigo-500 shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">
                      {cl.label}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{cl.reason}</div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Complete & Navigation Footer */}
        <footer className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-6 border-t border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={onToggleComplete}
            className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors ${
              isCompleted
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'border border-indigo-300 dark:border-indigo-700 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>{isCompleted ? 'Đã hoàn thành bài học ✓' : 'Đánh dấu hoàn thành bài này'}</span>
          </button>

          <div className="flex items-center gap-2">
            {prevLesson && (
              <button
                type="button"
                onClick={() => onNavigate(`#/chapter/${prevLesson.chapterId}/lesson/${prevLesson.id}`)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <ArrowLeft className="h-4 w-4" /> Bài {prevLesson.id}
              </button>
            )}
            {isLastInChapter ? (
              <button
                type="button"
                onClick={() => onNavigate(`#/chapter/${chapter.id}/lab`)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
              >
                <FlaskConical className="h-4 w-4" /> Sang Phòng Lab {chapter.id}
              </button>
            ) : (
              nextLesson && (
                <button
                  type="button"
                  onClick={() => onNavigate(`#/chapter/${nextLesson.chapterId}/lesson/${nextLesson.id}`)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-700"
                >
                  Bài tiếp ({nextLesson.id}) <ArrowRight className="h-4 w-4" />
                </button>
              )
            )}
          </div>
        </footer>
      </article>

      {/* On-page TOC (Right column, hidden on small screens or Focus Mode) */}
      {!focusMode && (
        <aside className="hidden xl:block w-56 shrink-0 sticky top-24">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
              Trong bài học này
            </div>
            <ul className="space-y-1.5 text-xs">
              {lesson.sections.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-left text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 leading-snug"
                  >
                    {s.heading}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400">
              Phím tắt: <kbd className="font-mono">Alt + ←/→</kbd> đổi bài
            </div>
          </div>
        </aside>
      )}
    </div>
  );
};
