import React, { useMemo, useState } from 'react';
import { Search, ArrowUpRight } from 'lucide-react';
import { GLOSSARY_ITEMS } from '../../data/glossary';

interface GlossaryViewProps {
  onNavigate: (hash: string) => void;
}

export const GlossaryView: React.FC<GlossaryViewProps> = ({ onNavigate }) => {
  const [query, setQuery] = useState('');
  const [sourceFilter, setSourceFilter] = useState<'all' | 'sonowal' | 'figma'>('all');
  const [chapterFilter, setChapterFilter] = useState(0);

  const sonowalCount = GLOSSARY_ITEMS.filter((g) => (g.source ?? 'sonowal') === 'sonowal').length;
  const figmaCount = GLOSSARY_ITEMS.filter((g) => g.source === 'figma').length;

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
          Từ Điển Thuật Ngữ UI/UX & Figma ({GLOSSARY_ITEMS.length} thuật ngữ)
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Tổng hợp {sonowalCount} thuật ngữ nền tảng UI/UX (Sonowal) + {figmaCount} thuật ngữ thiết kế sản phẩm chuẩn Figma Glossary (pp. 186–189).
        </p>
      </div>

      {/* Source Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['all', `Tất cả (${GLOSSARY_ITEMS.length})`],
            ['sonowal', `Track 1: Nền tảng UI/UX (${sonowalCount})`],
            ['figma', `Track 3: Figma Glossary (${figmaCount})`],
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
                ? key === 'figma'
                  ? 'bg-emerald-600 text-white'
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
            placeholder="Lọc thuật ngữ (VD: Auto Layout, Component Set, Boolean, Gestalt, WCAG, Token...)"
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
          const isFigma = item.source === 'figma';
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
                        isFigma ? 'text-emerald-600 dark:text-emerald-400' : 'text-indigo-600 dark:text-indigo-400'
                      }`}
                    >
                      {item.vietnamese}
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[10px] font-bold ${
                      isFigma
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                    }`}
                  >
                    {isFigma ? `Figma Ch.${item.chapterId}` : `Sonowal Ch.${item.chapterId}`}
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
                  isFigma ? 'text-emerald-600 dark:text-emerald-400' : 'text-indigo-600 dark:text-indigo-400'
                }`}
              >
                <span>{isFigma ? 'Mở bài / Simulator Figma' : 'Đọc chi tiết trong bài học'}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
