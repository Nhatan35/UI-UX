import React, { useMemo, useState } from 'react';
import { Search, ArrowUpRight } from 'lucide-react';
import { GLOSSARY_ITEMS } from '../../data/glossary';
import type { ContentSource } from '../../types/curriculum';

interface GlossaryViewProps {
  onNavigate: (hash: string) => void;
}

export const GlossaryView: React.FC<GlossaryViewProps> = ({ onNavigate }) => {
  const [query, setQuery] = useState('');
  const [sourceFilter, setSourceFilter] = useState<'all' | ContentSource>('all');
  const [chapterFilter, setChapterFilter] = useState(0);

  const sonowalCount = GLOSSARY_ITEMS.filter((g) => (g.source ?? 'sonowal') === 'sonowal').length;
  const ux101Count = GLOSSARY_ITEMS.filter((g) => g.source === 'ux101').length;
  const figmaCount = GLOSSARY_ITEMS.filter((g) => g.source === 'figma').length;
  const dbCount = GLOSSARY_ITEMS.filter((g) => g.source === 'db').length;
  const backendCount = GLOSSARY_ITEMS.filter((g) => g.source === 'backend').length;
  const restapiCount = GLOSSARY_ITEMS.filter((g) => g.source === 'restapi').length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_ITEMS.filter((item) => {
      const src = item.source ?? 'sonowal';
      if (sourceFilter !== 'all' && src !== sourceFilter) return false;
      if (sourceFilter === 'sonowal' && chapterFilter !== 0 && item.chapterId !== chapterFilter) return false;
      if (!q) return true;
      return `${item.term} ${item.vietnamese} ${item.definition} ${item.example}`.toLowerCase().includes(q);
    });
  }, [query, sourceFilter, chapterFilter]);

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-12">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Từ Điển Thuật Ngữ 6 Giáo Trình ({GLOSSARY_ITEMS.length} thuật ngữ)
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Tổng hợp {sonowalCount} thuật ngữ Sonowal + {ux101Count} thuật ngữ 101 UX + {figmaCount} thuật ngữ Figma + {dbCount} thuật ngữ DB Design + {backendCount} thuật ngữ Backend + {restapiCount} thuật ngữ REST API.
        </p>
      </div>

      {/* 6-Track Source Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['all', `Tất cả (${GLOSSARY_ITEMS.length})`],
            ['sonowal', `Track 1: Sonowal (${sonowalCount})`],
            ['ux101', `Track 2: 101 UX (${ux101Count})`],
            ['figma', `Track 3: Figma Glossary (${figmaCount})`],
            ['db', `Track 4: DB Design (${dbCount})`],
            ['backend', `Track 5: Backend (${backendCount})`],
            ['restapi', `Track 6: REST API (${restapiCount})`],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => {
              setSourceFilter(key);
              setChapterFilter(0);
            }}
            className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
              sourceFilter === key
                ? key === 'restapi'
                  ? 'bg-rose-600 text-white'
                  : key === 'backend'
                  ? 'bg-violet-600 text-white'
                  : key === 'db'
                  ? 'bg-cyan-600 text-white'
                  : key === 'figma'
                  ? 'bg-emerald-600 text-white'
                  : key === 'ux101'
                  ? 'bg-amber-600 text-white'
                  : 'bg-indigo-600 text-white'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Lọc thuật ngữ (VD: Auto Layout, WCAG, Circuit Breaker, p99, OpenAPI 3.1, RFC 9457, HAL-FORMS...)"
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white"
          />
        </div>
        {sourceFilter === 'sonowal' && (
          <select
            aria-label="Lọc theo chương"
            value={chapterFilter}
            onChange={(e) => setChapterFilter(Number(e.target.value))}
            className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2.5 text-sm text-slate-800 dark:text-slate-200"
          >
            <option value={0}>Tất cả 7 chương</option>
            {[1, 2, 3, 4, 5, 6, 7].map((id) => (
              <option key={id} value={id}>
                Chương {id}
              </option>
            ))}
          </select>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((item) => {
          const isRestApi = item.source === 'restapi';
          const isBackend = item.source === 'backend';
          const isDb = item.source === 'db';
          const isFigma = item.source === 'figma';
          const isUx101 = item.source === 'ux101';
          return (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-base font-bold text-slate-900 dark:text-white">{item.term}</h2>
                    <div
                      className={`text-xs font-semibold ${
                        isRestApi
                          ? 'text-rose-600 dark:text-rose-400'
                          : isBackend
                          ? 'text-violet-600 dark:text-violet-400'
                          : isDb
                          ? 'text-cyan-600 dark:text-cyan-400'
                          : isFigma
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : isUx101
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-indigo-600 dark:text-indigo-400'
                      }`}
                    >
                      {item.vietnamese}
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[10px] font-bold ${
                      isRestApi
                        ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300'
                        : isBackend
                        ? 'bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300'
                        : isDb
                        ? 'bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300'
                        : isFigma
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                        : isUx101
                        ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                    }`}
                  >
                    {isRestApi
                      ? `REST API Ch.${item.chapterId}`
                      : isBackend
                      ? `Backend Ch.${item.chapterId}`
                      : isDb
                      ? `DB Ch.${item.chapterId}`
                      : isFigma
                      ? `Figma Ch.${item.chapterId}`
                      : isUx101
                      ? '101 UX'
                      : `Sonowal Ch.${item.chapterId}`}
                  </span>
                </div>
                <p className="mt-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {item.definition}
                </p>
                <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                  <strong>Ví dụ:</strong> {item.example}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate(item.targetHash)}
                className={`mt-4 inline-flex items-center gap-1 text-xs font-semibold hover:underline self-start ${
                  isRestApi
                    ? 'text-rose-600 dark:text-rose-400'
                    : isBackend
                    ? 'text-violet-600 dark:text-violet-400'
                    : isDb
                    ? 'text-cyan-600 dark:text-cyan-400'
                    : isFigma
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : isUx101
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-indigo-600 dark:text-indigo-400'
                }`}
              >
                <span>
                  {isRestApi
                    ? 'Mở chương REST API'
                    : isBackend
                    ? 'Mở chương Backend'
                    : isDb
                    ? 'Mở chương DB Design'
                    : isFigma
                    ? 'Mở bài / Simulator Figma'
                    : isUx101
                    ? 'Mở nguyên tắc trong 101 UX'
                    : 'Đọc chi tiết trong bài học'}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
