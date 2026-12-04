import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Circle,
  Code2,
  Copy,
  FlaskConical,
  Link2,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import { RESTAPI_CHAPTERS, RESTAPI_LABS } from '../../data/restapi';
import { RestApiDiagram } from './RestApiDiagrams';
import type { FontSizePref, LearningProgressState } from '../../types/curriculum';

interface RestApiChapterReaderProps {
  chapterId: number;
  progress: LearningProgressState;
  fontSize: FontSizePref;
  onNavigate: (hash: string) => void;
  onToggleComplete: (chapterId: number) => void;
}

export const RestApiChapterReader: React.FC<RestApiChapterReaderProps> = ({
  chapterId,
  progress,
  fontSize,
  onNavigate,
  onToggleComplete,
}) => {
  const idx = RESTAPI_CHAPTERS.findIndex((c) => c.id === chapterId);
  const ch = RESTAPI_CHAPTERS[idx >= 0 ? idx : 0];
  const prevCh = idx > 0 ? RESTAPI_CHAPTERS[idx - 1] : null;
  const nextCh = idx >= 0 && idx < RESTAPI_CHAPTERS.length - 1 ? RESTAPI_CHAPTERS[idx + 1] : null;
  const isDone = progress.apiCompletedChapters.includes(ch.id);
  const lab = RESTAPI_LABS.find((l) => l.id === ch.recommendedLabId);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const proseClass =
    fontSize === 'lg' ? 'reading-lg' : fontSize === 'sm' ? 'reading-sm' : 'reading-md';

  const scrollToSection = (secId: string) => {
    const el = document.getElementById(`api-sec-${secId}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const copyCode = (key: string, code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey((cur) => (cur === key ? null : cur)), 1800);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-16">
      {/* Header */}
      <div className="studio-card relative overflow-hidden rounded-3xl p-6 sm:p-7 space-y-5">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-rose-600 via-pink-500 to-orange-500" />

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <button
            type="button"
            onClick={() => onNavigate('#/restapi')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700 dark:text-rose-400 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Tổng quan RESTful API Design
          </button>
          <span className="rounded-full bg-rose-50 dark:bg-rose-950/60 border border-rose-200/70 dark:border-rose-800/70 px-3 py-1 text-[11px] font-mono font-bold text-rose-700 dark:text-rose-300">
            {ch.pages} • ⏱ {ch.readingMinutes} phút
          </span>
        </div>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 flex-1 min-w-0">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
              Chapter {ch.id}: {ch.title}
            </h1>
            <p className="text-sm sm:text-base font-bold text-rose-700 dark:text-rose-400">
              {ch.vietnameseTitle}
            </p>
            {ch.rfcBadges && ch.rfcBadges.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {ch.rfcBadges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-md bg-rose-100/80 dark:bg-rose-950/70 border border-rose-200 dark:border-rose-800 px-2 py-0.5 text-[11px] font-mono font-bold text-rose-800 dark:text-rose-300"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            )}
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
                : 'border border-rose-300 dark:border-rose-700 bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-200 hover:bg-rose-100'
            }`}
          >
            {isDone ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
            {isDone ? 'Đã học xong chương này' : 'Đánh dấu hoàn thành'}
          </button>
        </div>

        {ch.objectives.length > 0 && (
          <div className="rounded-2xl bg-stone-50/80 dark:bg-slate-800/60 border border-stone-200/80 dark:border-slate-700/80 p-4 space-y-2">
            <div className="text-xs font-extrabold uppercase tracking-wider text-rose-700 dark:text-rose-300 flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" /> Mục tiêu nắm vững sau chương này
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700 dark:text-slate-300">
              {ch.objectives.map((obj, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-rose-500 shrink-0" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-wrap gap-1.5 pt-1">
          {ch.sections.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              className="rounded-full border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 px-3 py-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300 hover:border-rose-400 hover:text-rose-700 dark:hover:text-rose-300 transition-colors"
            >
              {sec.heading}
            </button>
          ))}
        </div>
      </div>

      {ch.diagram && <RestApiDiagram diagramKey={ch.diagram} />}

      <div className={`space-y-6 ${proseClass}`}>
        {ch.sections.map((sec, sIdx) => (
          <article
            key={sec.id}
            id={`api-sec-${sec.id}`}
            className="studio-card scroll-mt-24 rounded-3xl p-6 sm:p-7 space-y-4"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-rose-100 dark:bg-rose-950/70 text-xs font-extrabold text-rose-700 dark:text-rose-300 shrink-0">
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
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-rose-500 shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}

            {sec.codeSnippet && (
              <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 text-slate-100">
                <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800">
                  <div className="flex items-center gap-2 text-xs font-bold text-rose-300">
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
                        <Copy className="h-3.5 w-3.5" /> Copy spec
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-4 text-xs font-mono leading-relaxed overflow-x-auto">
                  <code>{sec.codeSnippet.code}</code>
                </pre>
              </div>
            )}

            {sec.patternVsAntiPattern && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/70 bg-emerald-50/70 dark:bg-emerald-950/30 p-4 space-y-1">
                  <div className="font-extrabold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                    <ThumbsUp className="h-3.5 w-3.5" /> BEST PRACTICE / PATTERN
                  </div>
                  <p className="text-emerald-950 dark:text-emerald-100 leading-relaxed">
                    {sec.patternVsAntiPattern.pattern}
                  </p>
                </div>
                <div className="rounded-2xl border border-rose-200 dark:border-rose-900/70 bg-rose-50/70 dark:bg-rose-950/30 p-4 space-y-1">
                  <div className="font-extrabold text-rose-800 dark:text-rose-300 flex items-center gap-1.5">
                    <ThumbsDown className="h-3.5 w-3.5" /> ANTI-PATTERN CẦN TRÁNH
                  </div>
                  <p className="text-rose-950 dark:text-rose-100 leading-relaxed">
                    {sec.patternVsAntiPattern.antiPattern}
                  </p>
                </div>
              </div>
            )}

            {sec.caseStudyBox && (
              <div className="rounded-2xl border border-amber-200/80 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 p-4 text-xs sm:text-sm text-amber-950 dark:text-amber-200 flex items-start gap-2.5">
                <Building2 className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="font-extrabold">Real-World Case Study: </strong>
                  {sec.caseStudyBox}
                </div>
              </div>
            )}
          </article>
        ))}
      </div>

      {/* Architect Warning */}
      <div className="rounded-2xl border border-amber-300 dark:border-amber-800 bg-amber-50/80 dark:bg-amber-950/30 p-5 flex items-start gap-3">
        <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <div className="text-xs font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">
            API Architect&apos;s Rule (Jarzyna &amp; Amzani)
          </div>
          <p className="text-sm text-amber-950 dark:text-amber-100 leading-relaxed">
            {ch.architectWarning}
          </p>
        </div>
      </div>

      {/* Lab & Cross-Link */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {lab && (
          <button
            type="button"
            onClick={() => onNavigate(`#/restapi/lab/${lab.id}`)}
            className="studio-card group rounded-2xl p-5 text-left hover:border-rose-400 transition-all space-y-2"
          >
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-rose-700 dark:text-rose-300">
              <FlaskConical className="h-4 w-4" /> THỰC HÀNH NGAY API LAB
            </div>
            <div className="text-sm font-extrabold text-slate-900 dark:text-white group-hover:text-rose-700">
              {lab.title}
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">{lab.summary}</p>
          </button>
        )}

        {ch.crossLink && (
          <button
            type="button"
            onClick={() => onNavigate(ch.crossLink!.targetHash)}
            className="studio-card group rounded-2xl p-5 text-left hover:border-violet-400 transition-all space-y-2"
          >
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-violet-700 dark:text-violet-300">
              <Link2 className="h-4 w-4" /> LIÊN KẾT LIÊN MÔN TRONG STUDIO
            </div>
            <div className="text-sm font-extrabold text-slate-900 dark:text-white group-hover:text-violet-700">
              {ch.crossLink.label}
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Mở nội dung liên kết để nối liền kiến thức giữa Database, Backend và API Architecture.
            </p>
          </button>
        )}
      </div>

      {/* Prev / Next */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        {prevCh ? (
          <button
            type="button"
            onClick={() => onNavigate(`#/restapi/chapter/${prevCh.id}`)}
            className="inline-flex items-center gap-2 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-rose-400"
          >
            <ArrowLeft className="h-4 w-4" /> Ch.{prevCh.id}: {prevCh.title}
          </button>
        ) : (
          <div />
        )}
        {nextCh ? (
          <button
            type="button"
            onClick={() => onNavigate(`#/restapi/chapter/${nextCh.id}`)}
            className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-rose-700"
          >
            Ch.{nextCh.id}: {nextCh.title} <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('#/restapi/capstone')}
            className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-rose-700"
          >
            Tới Magic Store Capstone &amp; OAS Architect <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
};
