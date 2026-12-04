import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Circle,
  Code2,
  Copy,
  FlaskConical,
  Lightbulb,
  Link2,
  Sparkles,
} from 'lucide-react';
import { BACKEND_CHAPTERS, BACKEND_LABS } from '../../data/backend';
import { BackendDiagram } from './BackendDiagrams';
import type { FontSizePref, LearningProgressState } from '../../types/curriculum';

interface BackendChapterReaderProps {
  chapterId: number;
  progress: LearningProgressState;
  fontSize: FontSizePref;
  onNavigate: (hash: string) => void;
  onToggleComplete: (chapterId: number) => void;
}

export const BackendChapterReader: React.FC<BackendChapterReaderProps> = ({
  chapterId,
  progress,
  fontSize,
  onNavigate,
  onToggleComplete,
}) => {
  const idx = BACKEND_CHAPTERS.findIndex((c) => c.id === chapterId);
  const ch = BACKEND_CHAPTERS[idx >= 0 ? idx : 0];
  const prevCh = idx > 0 ? BACKEND_CHAPTERS[idx - 1] : null;
  const nextCh = idx >= 0 && idx < BACKEND_CHAPTERS.length - 1 ? BACKEND_CHAPTERS[idx + 1] : null;
  const isDone = progress.beCompletedChapters.includes(ch.id);
  const lab = BACKEND_LABS.find((l) => l.id === ch.recommendedLabId);
  const [revealedAnswers, setRevealedAnswers] = useState<Record<number, boolean>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const proseClass =
    fontSize === 'lg' ? 'reading-lg' : fontSize === 'sm' ? 'reading-sm' : 'reading-md';

  const scrollToSection = (secId: string) => {
    const el = document.getElementById(`be-sec-${secId}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const copyCode = (key: string, code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey((cur) => (cur === key ? null : cur)), 1800);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-16">
      {/* Chapter Header */}
      <div className="studio-card relative overflow-hidden rounded-3xl p-6 sm:p-7 space-y-5">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-violet-600 via-purple-500 to-indigo-500" />

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <button
            type="button"
            onClick={() => onNavigate('#/backend')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 dark:text-violet-400 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Tổng quan Backend Engineering
          </button>
          <span className="rounded-full bg-violet-50 dark:bg-violet-950/60 border border-violet-200/70 dark:border-violet-800/70 px-3 py-1 text-[11px] font-mono font-bold text-violet-700 dark:text-violet-300">
            {ch.partTitle} • {ch.pages} • ⏱ {ch.readingMinutes} phút
          </span>
        </div>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 flex-1 min-w-0">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
              Chapter {ch.id}: {ch.title}
            </h1>
            <p className="text-sm sm:text-base font-bold text-violet-700 dark:text-violet-400">
              {ch.vietnameseTitle}
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
              {ch.summary}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onToggleComplete(ch.id)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all shrink-0 ${
              isDone
                ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-xs'
                : 'border border-violet-300 dark:border-violet-700 bg-violet-50 dark:bg-violet-950/50 text-violet-800 dark:text-violet-200 hover:bg-violet-100'
            }`}
          >
            {isDone ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
            {isDone ? 'Đã học xong chương này' : 'Đánh dấu hoàn thành'}
          </button>
        </div>

        {/* Objectives */}
        {ch.objectives.length > 0 && (
          <div className="rounded-2xl bg-stone-50/80 dark:bg-slate-800/60 border border-stone-200/80 dark:border-slate-700/80 p-4 space-y-2">
            <div className="text-xs font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-300 flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" /> Mục tiêu năng lực sau chương này
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700 dark:text-slate-300">
              {ch.objectives.map((obj, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-violet-500 shrink-0" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Section Quick-Jump Pills */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {ch.sections.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              className="rounded-full border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 px-3 py-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300 hover:border-violet-400 hover:text-violet-700 dark:hover:text-violet-300 transition-colors"
            >
              {sec.heading}
            </button>
          ))}
        </div>
      </div>

      {/* Chapter Architecture SVG Diagram */}
      {ch.diagram && <BackendDiagram diagramKey={ch.diagram} />}

      {/* Sections */}
      <div className={`space-y-6 ${proseClass}`}>
        {ch.sections.map((sec, sIdx) => (
          <article
            key={sec.id}
            id={`be-sec-${sec.id}`}
            className="studio-card scroll-mt-24 rounded-3xl p-6 sm:p-7 space-y-4"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-violet-100 dark:bg-violet-950/70 text-xs font-extrabold text-violet-700 dark:text-violet-300 shrink-0">
                {sIdx + 1}
              </span>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                {sec.heading}
              </h2>
            </div>

            <div className="space-y-3 text-slate-700 dark:text-slate-300 leading-relaxed">
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}
            </div>

            {sec.bullets && sec.bullets.length > 0 && (
              <ul className="space-y-2 rounded-2xl bg-stone-50/90 dark:bg-slate-800/50 border border-stone-200/70 dark:border-slate-700/70 p-4 text-sm text-slate-700 dark:text-slate-300">
                {sec.bullets.map((b, bIdx) => (
                  <li key={bIdx} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-violet-500 shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}

            {sec.codeSnippet && (
              <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 text-slate-100">
                <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800">
                  <div className="flex items-center gap-2 text-xs font-bold text-violet-300">
                    <Code2 className="h-3.5 w-3.5" />
                    <span>{sec.codeSnippet.title}</span>
                    <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-mono uppercase text-slate-400">
                      {sec.codeSnippet.language}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyCode(`${ch.id}-${sec.id}`, sec.codeSnippet!.code)}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-slate-200 hover:bg-slate-700"
                  >
                    {copiedKey === `${ch.id}-${sec.id}` ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" /> Đã copy
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" /> Copy code
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-4 text-xs font-mono leading-relaxed overflow-x-auto">
                  <code>{sec.codeSnippet.code}</code>
                </pre>
              </div>
            )}

            {sec.tradeOffTable && (
              <div className="overflow-x-auto rounded-2xl border border-stone-200 dark:border-slate-700">
                <div className="bg-stone-100/80 dark:bg-slate-800 px-4 py-2 text-xs font-extrabold text-slate-800 dark:text-slate-200">
                  {sec.tradeOffTable.title}
                </div>
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-900/60">
                      <th className="p-3 font-bold text-slate-700 dark:text-slate-300">Tiêu chí</th>
                      <th className="p-3 font-bold text-violet-700 dark:text-violet-300">{sec.tradeOffTable.leftHeader}</th>
                      <th className="p-3 font-bold text-indigo-700 dark:text-indigo-300">{sec.tradeOffTable.rightHeader}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 dark:divide-slate-800">
                    {sec.tradeOffTable.rows.map((r, rIdx) => (
                      <tr key={rIdx} className="bg-white dark:bg-slate-900/30">
                        <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">{r.aspect}</td>
                        <td className="p-3 text-slate-600 dark:text-slate-300">{r.left}</td>
                        <td className="p-3 text-slate-600 dark:text-slate-300">{r.right}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {sec.caseNote && (
              <div className="rounded-2xl border border-amber-200/80 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 p-4 text-xs sm:text-sm text-amber-950 dark:text-amber-200 flex items-start gap-2.5">
                <Lightbulb className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="font-extrabold">Góc Thực Chiến / Case Study: </strong>
                  {sec.caseNote}
                </div>
              </div>
            )}
          </article>
        ))}
      </div>

      {/* Production Pitfall */}
      <div className="rounded-2xl border border-rose-200 dark:border-rose-900/70 bg-rose-50/70 dark:bg-rose-950/30 p-5 flex items-start gap-3">
        <AlertTriangle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <div className="text-xs font-extrabold uppercase tracking-wider text-rose-700 dark:text-rose-300">
            Production Pitfall &amp; Author&apos;s Rule (Pedro Marquez-Soto)
          </div>
          <p className="text-sm text-rose-950 dark:text-rose-100 leading-relaxed">
            {ch.productionPitfall}
          </p>
        </div>
      </div>

      {/* Book End-of-Chapter Questions & Answers */}
      {ch.bookQuestions && ch.bookQuestions.length > 0 && (
        <section className="studio-card rounded-3xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-violet-600" />
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              Câu Hỏi Ôn Tập Cuối Chương Gốc (Book Questions &amp; Đáp Án Gợi Ý)
            </h3>
          </div>
          <div className="space-y-2.5">
            {ch.bookQuestions.map((q, qIdx) => {
              const open = Boolean(revealedAnswers[qIdx]);
              return (
                <div
                  key={qIdx}
                  className="rounded-2xl border border-stone-200 dark:border-slate-700 bg-stone-50/60 dark:bg-slate-800/40 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedAnswers((prev) => ({ ...prev, [qIdx]: !prev[qIdx] }))
                    }
                    className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 hover:bg-stone-100/80 dark:hover:bg-slate-800"
                  >
                    <span>
                      Câu {qIdx + 1}: {q.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${
                        open ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {open && (
                    <div className="border-t border-stone-200 dark:border-slate-700 px-4 py-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900/60 leading-relaxed">
                      <strong className="text-emerald-700 dark:text-emerald-400">Gợi ý chuẩn: </strong>
                      {q.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Recommended Lab & Cross-Link */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {lab && (
          <button
            type="button"
            onClick={() => onNavigate(`#/backend/lab/${lab.id}`)}
            className="studio-card group rounded-2xl p-5 text-left hover:border-violet-400 transition-all space-y-2"
          >
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-violet-700 dark:text-violet-300">
              <FlaskConical className="h-4 w-4" /> THỰC HÀNH NGAY LAB LIÊN QUAN
            </div>
            <div className="text-sm font-extrabold text-slate-900 dark:text-white group-hover:text-violet-700">
              {lab.title}
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">{lab.summary}</p>
          </button>
        )}

        {ch.crossLink && (
          <button
            type="button"
            onClick={() => onNavigate(ch.crossLink!.targetHash)}
            className="studio-card group rounded-2xl p-5 text-left hover:border-indigo-400 transition-all space-y-2"
          >
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-indigo-700 dark:text-indigo-300">
              <Link2 className="h-4 w-4" /> LIÊN KẾT LIÊN MÔN TRONG STUDIO
            </div>
            <div className="text-sm font-extrabold text-slate-900 dark:text-white group-hover:text-indigo-700">
              {ch.crossLink.label}
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Mở bài học/phòng Lab liên kết để kết nối kiến thức xuyên suốt 6 giáo trình.
            </p>
          </button>
        )}
      </div>

      {/* Prev / Next Chapter Nav */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        {prevCh ? (
          <button
            type="button"
            onClick={() => onNavigate(`#/backend/chapter/${prevCh.id}`)}
            className="inline-flex items-center gap-2 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-violet-400"
          >
            <ArrowLeft className="h-4 w-4" /> Ch.{prevCh.id}: {prevCh.title}
          </button>
        ) : (
          <div />
        )}
        {nextCh ? (
          <button
            type="button"
            onClick={() => onNavigate(`#/backend/chapter/${nextCh.id}`)}
            className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-violet-700"
          >
            Ch.{nextCh.id}: {nextCh.title} <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('#/backend/capstone')}
            className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-violet-700"
          >
            Tới Capstone &amp; Career Hub <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
};
