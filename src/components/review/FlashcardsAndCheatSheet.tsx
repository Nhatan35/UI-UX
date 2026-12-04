import React, { useState } from 'react';
import { RotateCw, ChevronLeft, ChevronRight, Layers, FileText } from 'lucide-react';
import { CHEAT_SHEET_BLOCKS, FLASHCARDS } from '../../data/flashcards';
import type { ContentSource } from '../../types/curriculum';

export const FlashcardsAndCheatSheet: React.FC = () => {
  const [mode, setMode] = useState<'flashcards' | 'cheatsheet'>('flashcards');
  const [sourceFilter, setSourceFilter] = useState<'all' | ContentSource>('all');
  const [filterCh, setFilterCh] = useState<number>(0);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const cards = FLASHCARDS.filter((c) => {
    const src = c.source ?? 'sonowal';
    if (sourceFilter !== 'all' && src !== sourceFilter) return false;
    if (sourceFilter === 'sonowal' && filterCh !== 0 && c.chapterId !== filterCh) return false;
    return true;
  });

  const current = cards.length > 0 ? cards[index % cards.length] : undefined;

  const go = (delta: number) => {
    if (cards.length === 0) return;
    setFlipped(false);
    setIndex((prev) => (prev + delta + cards.length) % cards.length);
  };

  const countBySource = (src: ContentSource) =>
    FLASHCARDS.filter((c) => (c.source ?? 'sonowal') === src).length;

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Trung Tâm Ôn Tập 6 Sách: Flashcards & Cheat Sheet
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Ôn nhanh {FLASHCARDS.length} thẻ kiến thức cốt lõi (Sonowal + 101 UX + Figma + DB Design + Backend + REST API) và {CHEAT_SHEET_BLOCKS.length} khối tra cứu 1 trang.
          </p>
        </div>

        <div className="flex rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-1">
          <button
            type="button"
            onClick={() => setMode('flashcards')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
              mode === 'flashcards'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Layers className="h-4 w-4" /> Flashcards ({FLASHCARDS.length})
          </button>
          <button
            type="button"
            onClick={() => setMode('cheatsheet')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
              mode === 'cheatsheet'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <FileText className="h-4 w-4" /> Cheat Sheet 6 Sách ({CHEAT_SHEET_BLOCKS.length})
          </button>
        </div>
      </div>

      {mode === 'flashcards' ? (
        <div className="space-y-4">
          {/* 6-Track source filter */}
          <div className="flex flex-wrap gap-2">
            {(
              [
                ['all', `Tất cả (${FLASHCARDS.length})`],
                ['sonowal', `Track 1: Sonowal (${countBySource('sonowal')})`],
                ['ux101', `Track 2: 101 UX (${countBySource('ux101')})`],
                ['figma', `Track 3: Figma (${countBySource('figma')})`],
                ['db', `Track 4: DB Design (${countBySource('db')})`],
                ['backend', `Track 5: Backend (${countBySource('backend')})`],
                ['restapi', `Track 6: REST API (${countBySource('restapi')})`],
              ] as const
            ).map(([src, label]) => (
              <button
                key={src}
                type="button"
                onClick={() => {
                  setSourceFilter(src);
                  setFilterCh(0);
                  setIndex(0);
                  setFlipped(false);
                }}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition-colors ${
                  sourceFilter === src
                    ? src === 'restapi'
                      ? 'bg-rose-600 text-white'
                      : src === 'backend'
                      ? 'bg-violet-600 text-white'
                      : src === 'ux101'
                      ? 'bg-amber-600 text-white'
                      : src === 'figma'
                      ? 'bg-emerald-600 text-white'
                      : src === 'db'
                      ? 'bg-cyan-600 text-white'
                      : 'bg-indigo-600 text-white'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Track 1 Chapter sub-filter */}
          {sourceFilter === 'sonowal' && (
            <div className="flex flex-wrap gap-1.5">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => {
                    setFilterCh(ch);
                    setIndex(0);
                    setFlipped(false);
                  }}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                    filterCh === ch
                      ? 'bg-indigo-600 text-white'
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {ch === 0 ? 'Tất cả 7 Ch.' : `Ch.${ch}`}
                </button>
              ))}
            </div>
          )}

          {/* Interactive flip card */}
          {current && (
            <div className="mx-auto max-w-2xl">
              <button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                className="w-full min-h-[280px] rounded-3xl border-2 border-indigo-200 dark:border-indigo-900 bg-white dark:bg-slate-900 p-8 text-left shadow-md hover:border-indigo-400 transition-all flex flex-col justify-between"
              >
                <div className="flex items-center justify-between text-xs gap-2">
                  <span
                    className={`rounded-lg px-2.5 py-1 font-bold ${
                      current.source === 'restapi'
                        ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300'
                        : current.source === 'backend'
                        ? 'bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300'
                        : current.source === 'ux101'
                        ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300'
                        : current.source === 'figma'
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                        : current.source === 'db'
                        ? 'bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300'
                        : 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                    }`}
                  >
                    {current.source === 'ux101' ||
                    current.source === 'figma' ||
                    current.source === 'db' ||
                    current.source === 'backend' ||
                    current.source === 'restapi'
                      ? current.category
                      : `Ch.${current.chapterId} • ${current.category}`}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-400 font-medium">
                    <RotateCw className="h-3.5 w-3.5" />{' '}
                    {flipped ? 'Mặt sau (Đáp án)' : 'Bấm để lật xem đáp án'}
                  </span>
                </div>

                <div className="my-6">
                  {!flipped ? (
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-snug">
                      {current.front}
                    </h2>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-base text-slate-800 dark:text-slate-200 leading-relaxed">
                        {current.back}
                      </p>
                      {current.formulaOrRule && (
                        <div className="inline-block rounded-xl bg-slate-900 dark:bg-slate-800 px-3.5 py-2 font-mono text-xs font-semibold text-emerald-400">
                          {current.formulaOrRule}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="text-xs font-mono text-slate-400">
                  Thẻ {(index % cards.length) + 1} / {cards.length}
                </div>
              </button>

              <div className="mt-4 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50"
                >
                  <ChevronLeft className="h-4 w-4" /> Thẻ trước
                </button>
                <button
                  type="button"
                  onClick={() => setFlipped((f) => !f)}
                  className="rounded-xl bg-indigo-600 px-5 py-2 text-sm font-bold text-white hover:bg-indigo-700"
                >
                  Lật thẻ
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50"
                >
                  Thẻ tiếp <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {CHEAT_SHEET_BLOCKS.map((blk, i) => {
            const isTrack5 = blk.title.includes('Track 5');
            const isTrack6 = blk.title.includes('Track 6');
            return (
              <div
                key={i}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
              >
                <h2
                  className={`text-base font-extrabold ${
                    isTrack6
                      ? 'text-rose-700 dark:text-rose-300'
                      : isTrack5
                      ? 'text-violet-700 dark:text-violet-300'
                      : 'text-indigo-700 dark:text-indigo-300'
                  }`}
                >
                  {blk.title}
                </h2>
                <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  {blk.items.map((it, j) => (
                    <li key={j} className="flex items-start gap-2">
                      <span
                        className={`mt-2 h-1.5 w-1.5 rounded-full shrink-0 ${
                          isTrack6
                            ? 'bg-rose-500'
                            : isTrack5
                            ? 'bg-violet-500'
                            : 'bg-indigo-500'
                        }`}
                      />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
