import React from 'react';
import { BookOpen, CheckCircle2, ArrowRight, Compass } from 'lucide-react';
import { LEARNING_PATHS, PREFACE_CONTENT } from '../../data/preface';
import type { LearningPathId } from '../../types/curriculum';

interface PrefaceViewProps {
  selectedPath: LearningPathId | null;
  onSelectPath: (id: LearningPathId) => void;
  onNavigate: (hash: string) => void;
}

export const PrefaceView: React.FC<PrefaceViewProps> = ({
  selectedPath,
  onSelectPath,
  onNavigate,
}) => {
  return (
    <div className="mx-auto max-w-4xl space-y-8 pb-12">
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/70 px-3 py-1 text-xs font-bold text-indigo-700 dark:text-indigo-300">
          <BookOpen className="h-3.5 w-3.5" /> PREFACE & ĐỊNH HƯỚNG GIÁO TRÌNH
        </span>
        <h1 className="mt-4 text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight">
          {PREFACE_CONTENT.bookTitle}
        </h1>
        <p className="mt-2 text-sm font-medium text-slate-500 dark:text-slate-400">
          Tác giả: <strong className="text-slate-800 dark:text-slate-200">{PREFACE_CONTENT.author}</strong> • {PREFACE_CONTENT.publisher}
        </p>
        <p className="text-xs font-mono text-slate-400 mt-1">{PREFACE_CONTENT.isbn}</p>

        <div className="mt-6 space-y-4 text-slate-700 dark:text-slate-300 leading-relaxed">
          {PREFACE_CONTENT.introParagraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {PREFACE_CONTENT.howToUseSteps.map((s) => (
            <div
              key={s.step}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-4"
            >
              <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
                BƯỚC {s.step}
              </span>
              <h3 className="mt-1 text-sm font-bold text-slate-900 dark:text-white">{s.title}</h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8">
        <div className="flex items-center gap-2 mb-4">
          <Compass className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            Chọn Lộ Trình Học Phù Hợp Với Mục Tiêu Của Bạn
          </h2>
        </div>

        <div className="space-y-3">
          {LEARNING_PATHS.map((path) => {
            const active = selectedPath === path.id;
            return (
              <button
                key={path.id}
                type="button"
                onClick={() => onSelectPath(path.id)}
                className={`w-full rounded-2xl border p-5 text-left transition-all ${
                  active
                    ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/40 ring-1 ring-indigo-500'
                    : 'border-slate-200 dark:border-slate-800 hover:border-indigo-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{path.title}</h3>
                  {active && <CheckCircle2 className="h-5 w-5 text-indigo-600 dark:text-indigo-400 shrink-0" />}
                </div>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{path.subtitle}</p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                  <span>🎯 Đối tượng: {path.audience}</span>
                  <span>⏱ {path.duration}</span>
                </div>
                <div className="mt-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  ★ {path.highlight}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={() => {
              const firstCh = LEARNING_PATHS.find((p) => p.id === selectedPath)?.recommendedChapters[0] ?? 1;
              onNavigate(`#/chapter/${firstCh}/lesson/${firstCh}.1`);
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
          >
            <span>Bắt đầu học ngay</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
