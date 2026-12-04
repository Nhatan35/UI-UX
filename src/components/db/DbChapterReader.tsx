import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  FlaskConical,
  AlertTriangle,
  Link2,
  BookOpen,
  Lightbulb,
  Cpu,
  ChevronDown,
  Copy,
  Check,
  Sparkles,
} from 'lucide-react';
import { DB_CHAPTERS, DB_LABS } from '../../data/db';
import type { FontSizePref, LearningProgressState } from '../../types/curriculum';

interface DbChapterReaderProps {
  chapterId: number;
  progress: LearningProgressState;
  fontSize: FontSizePref;
  onNavigate: (hash: string) => void;
  onToggleComplete: (chapterId: number) => void;
}

export const DbChapterReader: React.FC<DbChapterReaderProps> = ({
  chapterId,
  progress,
  fontSize,
  onNavigate,
  onToggleComplete,
}) => {
  const idx = DB_CHAPTERS.findIndex((c) => c.id === chapterId);
  const ch = DB_CHAPTERS[idx >= 0 ? idx : 0];
  const prevCh = idx > 0 ? DB_CHAPTERS[idx - 1] : null;
  const nextCh = idx >= 0 && idx < DB_CHAPTERS.length - 1 ? DB_CHAPTERS[idx + 1] : null;
  const isDone = progress.dbCompletedChapters.includes(ch.id);
  const lab = DB_LABS.find((l) => l.id === ch.recommendedLabId);
  const [revealedAnswers, setRevealedAnswers] = useState<Record<number, boolean>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const proseClass =
    fontSize === 'lg' ? 'reading-lg' : fontSize === 'sm' ? 'reading-sm' : 'reading-md';

  const scrollToSection = (secId: string) => {
    const el = document.getElementById(`db-sec-${secId}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const copySql = (key: string, sql: string) => {
    navigator.clipboard?.writeText(sql);
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey((cur) => (cur === key ? null : cur)), 1800);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-16">
      {/* Calm Elevated Chapter Header */}
      <div className="studio-card relative overflow-hidden rounded-3xl p-6 sm:p-7 space-y-5">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-500" />

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <button
            type="button"
            onClick={() => onNavigate('#/db')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-700 dark:text-cyan-400 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Tổng quan Database Design
          </button>
          <span className="rounded-full bg-cyan-50 dark:bg-cyan-950/60 border border-cyan-200/70 dark:border-cyan-800/70 px-3 py-1 text-[11px] font-mono font-bold text-cyan-700 dark:text-cyan-300">
            {ch.partTitle} • {ch.pages} • ⏱ {ch.readingMinutes} phút
          </span>
        </div>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 flex-1 min-w-0">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
              Chapter {ch.id}: {ch.title}
            </h1>
            <p className="text-sm sm:text-base font-bold text-cyan-700 dark:text-cyan-400">
              {ch.vietnameseTitle}
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
              {ch.summary}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onToggleComplete(ch.id)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold shrink-0 transition-all shadow-xs ${
              isDone
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'bg-stone-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-emerald-50 hover:text-emerald-700 dark:hover:bg-emerald-950/40'
            }`}
          >
            {isDone ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
            <span>{isDone ? 'Đã hoàn thành chương' : 'Đánh dấu hoàn thành'}</span>
          </button>
        </div>

        {/* Objectives */}
        <div className="rounded-2xl bg-stone-50/90 dark:bg-slate-800/50 border border-stone-200/80 dark:border-slate-800 p-4 sm:p-5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Bạn sẽ làm chủ được gì sau chương này?
          </div>
          <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
            {ch.objectives.map((ob) => (
              <li key={ob} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 mt-0.5 text-cyan-600 dark:text-cyan-400 shrink-0" />
                <span>{ob}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick-Jump Section Pills */}
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
            Mục lục nhanh ({ch.sections.length} tiết mục)
          </div>
          <div className="flex flex-wrap gap-1.5">
            {ch.sections.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSection(sec.id)}
                className="rounded-full border border-cyan-200/90 dark:border-cyan-800 bg-cyan-50/60 dark:bg-cyan-950/40 px-3 py-1 text-[11px] font-semibold text-cyan-800 dark:text-cyan-300 hover:bg-cyan-100 dark:hover:bg-cyan-900/60 transition-colors"
              >
                {sec.id} • {sec.heading.replace(/^\d+\.\d+\s*/, '').slice(0, 38)}
                {sec.heading.replace(/^\d+\.\d+\s*/, '').length > 38 ? '…' : ''}
              </button>
            ))}
          </div>
        </div>

        {lab && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 p-4">
            <div>
              <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                🧪 Phòng Lab Thực Hành Cho Chương Này
              </div>
              <div className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                {lab.title}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate(`#/db/lab/${lab.id}`)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 shadow-xs"
            >
              <FlaskConical className="h-4 w-4" /> Mở DB Lab {lab.id}
            </button>
          </div>
        )}
      </div>

      {/* Granular Reading Sections */}
      <div className="space-y-5">
        {ch.sections.map((sec) => (
          <section
            key={sec.id}
            id={`db-sec-${sec.id}`}
            className="studio-card scroll-mt-20 rounded-2xl p-6 sm:p-7 space-y-4"
          >
            <div className="flex items-start gap-3">
              <span className="inline-flex h-7 px-2.5 items-center justify-center rounded-lg bg-cyan-100/80 dark:bg-cyan-950 text-xs font-mono font-extrabold text-cyan-800 dark:text-cyan-300 shrink-0 mt-0.5">
                {sec.id}
              </span>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white leading-snug">
                {sec.heading.replace(/^\d+\.\d+\s*/, '')}
              </h2>
            </div>

            <div className={`space-y-3.5 max-w-[70ch] ${proseClass} text-slate-700 dark:text-slate-200`}>
              {sec.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {sec.bullets && (
              <ul className={`space-y-2 pt-1 max-w-[70ch] ${proseClass} text-slate-700 dark:text-slate-200`}>
                {sec.bullets.map((b, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 rounded-xl bg-stone-50/80 dark:bg-slate-800/50 border border-stone-200/70 dark:border-slate-800 px-4 py-3 text-sm"
                  >
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-500 shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}

            {sec.academicVsEasy && (
              <div className="grid gap-3.5 sm:grid-cols-2 pt-2">
                <div className="rounded-2xl border border-indigo-200/80 dark:border-indigo-900/60 bg-indigo-50/50 dark:bg-indigo-950/30 p-4">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 mb-1.5">
                    🎓 Academic Way (Chuẩn Toán học)
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    {sec.academicVsEasy.academic}
                  </p>
                </div>
                <div className="rounded-2xl border border-emerald-200/80 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/30 p-4">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 mb-1.5">
                    ⚡ Easy Way (Thực dụng Gavin Powell)
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    {sec.academicVsEasy.easy}
                  </p>
                </div>
              </div>
            )}

            {sec.sqlSnippet && (
              <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-950">
                <div className="flex items-center justify-between px-4 py-2 bg-slate-900/90 border-b border-slate-800 text-[11px] font-mono text-slate-400">
                  <span>SQL / DDL Example</span>
                  <button
                    type="button"
                    onClick={() => copySql(`sec-${sec.id}`, sec.sqlSnippet!)}
                    className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                  >
                    {copiedKey === `sec-${sec.id}` ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" /> Đã chép
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" /> Sao chép SQL
                      </>
                    )}
                  </button>
                </div>
                <pre className="text-emerald-300 p-4 font-mono text-xs overflow-x-auto leading-relaxed">
                  {sec.sqlSnippet}
                </pre>
              </div>
            )}

            {sec.modernBridge && (
              <div className="flex items-start gap-3 rounded-2xl border-l-4 border-sky-500 bg-sky-50/70 dark:bg-sky-950/30 p-4 text-xs sm:text-sm text-sky-950 dark:text-sky-100 leading-relaxed">
                <Cpu className="h-4 w-4 text-sky-600 dark:text-sky-400 shrink-0 mt-1" />
                <div>
                  <strong>Góc Thực Chiến Hiện Đại (PostgreSQL / MySQL 8 / SQLite): </strong>
                  {sec.modernBridge}
                </div>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Try It Out Walkthrough */}
      {ch.tryItOut && (
        <div className="rounded-3xl border border-indigo-200/80 dark:border-indigo-900/60 bg-indigo-50/60 dark:bg-indigo-950/30 p-6 space-y-3">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
            <Lightbulb className="h-4 w-4" /> {ch.tryItOut.title}
          </div>
          <ol className={`space-y-2 list-decimal pl-5 text-slate-800 dark:text-slate-100 ${proseClass}`}>
            {ch.tryItOut.steps.map((st, i) => (
              <li key={i}>{st}</li>
            ))}
          </ol>
        </div>
      )}

      {/* Author Warning */}
      <div className="rounded-2xl border-l-4 border-amber-500 bg-amber-50/80 dark:bg-amber-950/30 p-5 space-y-1.5">
        <div className="flex items-center gap-2 text-xs font-extrabold text-amber-800 dark:text-amber-300">
          <AlertTriangle className="h-4 w-4" /> Cảnh Báo Từ Tác Giả (Gavin Powell’s Rule)
        </div>
        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
          {ch.authorWarning}
        </p>
      </div>

      {/* End-of-Chapter Exercises + Appendix A Answers */}
      {ch.exercises && ch.exercises.length > 0 && (
        <div className="studio-card rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
              <BookOpen className="h-4 w-4 text-cyan-600" /> Bài Tập Cuối Chương & Đáp Án Chuẩn Appendix A ({ch.exercises.length} bài)
            </div>
          </div>
          <div className="space-y-3">
            {ch.exercises.map((ex, idxEx) => {
              const open = Boolean(revealedAnswers[idxEx]);
              const exCopyKey = `ex-${ch.id}-${idxEx}`;
              return (
                <div
                  key={idxEx}
                  className="rounded-2xl border border-stone-200/90 dark:border-slate-800 bg-stone-50/50 dark:bg-slate-900/60 p-4 space-y-2.5"
                >
                  <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-relaxed">
                    {ex.question}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedAnswers((prev) => ({ ...prev, [idxEx]: !prev[idxEx] }))
                    }
                    className="inline-flex items-center gap-1 rounded-full bg-cyan-50 dark:bg-cyan-950/60 px-3 py-1 text-xs font-bold text-cyan-700 dark:text-cyan-300 hover:bg-cyan-100 dark:hover:bg-cyan-900/70 transition-colors"
                  >
                    <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
                    {open ? 'Ẩn đáp án Appendix A' : 'Xem đáp án chuẩn Appendix A'}
                  </button>
                  {open && (
                    <div className="space-y-2.5 pt-1">
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {ex.answer}
                      </p>
                      {ex.sql && (
                        <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
                          <div className="flex items-center justify-between px-3 py-1.5 bg-slate-900 border-b border-slate-800 text-[10px] font-mono text-slate-400">
                            <span>Appendix A — Official SQL Solution</span>
                            <button
                              type="button"
                              onClick={() => copySql(exCopyKey, ex.sql!)}
                              className="inline-flex items-center gap-1 text-slate-300 hover:text-white"
                            >
                              {copiedKey === exCopyKey ? (
                                <>
                                  <Check className="h-3 w-3 text-emerald-400" /> Đã chép
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3" /> Copy SQL
                                </>
                              )}
                            </button>
                          </div>
                          <pre className="text-emerald-300 p-3.5 font-mono text-xs overflow-x-auto leading-relaxed">
                            {ex.sql}
                          </pre>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Encouraging Completion & Practice Bar */}
      <div
        className={`rounded-3xl border p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 transition-all ${
          isDone
            ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30'
            : 'border-cyan-200 dark:border-cyan-900/60 bg-gradient-to-r from-cyan-50/80 to-indigo-50/70 dark:from-cyan-950/30 dark:to-indigo-950/30'
        }`}
      >
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-sm font-extrabold text-slate-900 dark:text-white">
            <Sparkles className={`h-4 w-4 ${isDone ? 'text-emerald-600' : 'text-cyan-600'}`} />
            {isDone
              ? `Tuyệt vời! Bạn đã hoàn thành Chapter ${ch.id}`
              : `Bạn đã đọc xong Chapter ${ch.id} chưa?`}
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            {isDone
              ? 'Hãy thử tay ngay với Phòng Lab tương tác hoặc chuyển tiếp sang chương kế tiếp.'
              : 'Đánh dấu hoàn thành để cộng điểm Mastery và giữ đà tiến độ học tập.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleComplete(ch.id)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-colors shadow-xs ${
              isDone
                ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                : 'bg-emerald-600 text-white hover:bg-emerald-700'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            {isDone ? 'Đã hoàn thành ✓' : 'Hoàn thành Chapter này'}
          </button>
          {lab && (
            <button
              type="button"
              onClick={() => onNavigate(`#/db/lab/${lab.id}`)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-cyan-700 shadow-xs"
            >
              <FlaskConical className="h-4 w-4" /> Thực hành Lab {lab.id}
            </button>
          )}
        </div>
      </div>

      {/* Cross-Track Link */}
      {ch.crossLink && (
        <div>
          <button
            type="button"
            onClick={() => onNavigate(ch.crossLink!.targetHash)}
            className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200/70 dark:border-indigo-800 px-4 py-2 text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 transition-colors"
          >
            <Link2 className="h-3.5 w-3.5" /> Liên kết UI/UX & Figma: {ch.crossLink.label}
          </button>
        </div>
      )}

      {/* Prev / Next */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-stone-200 dark:border-slate-800">
        {prevCh ? (
          <button
            type="button"
            onClick={() => {
              setRevealedAnswers({});
              onNavigate(`#/db/chapter/${prevCh.id}`);
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-stone-50 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-4 w-4" /> Ch.{prevCh.id}: {prevCh.title}
          </button>
        ) : (
          <div />
        )}
        {nextCh ? (
          <button
            type="button"
            onClick={() => {
              setRevealedAnswers({});
              onNavigate(`#/db/chapter/${nextCh.id}`);
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-cyan-700 shadow-xs"
          >
            Ch.{nextCh.id}: {nextCh.title} <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('#/db/quiz')}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-indigo-700 shadow-xs"
          >
            Chinh phục DB Quiz 40 câu <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
};
