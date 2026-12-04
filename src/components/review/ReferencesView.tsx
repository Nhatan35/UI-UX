import React from 'react';
import { Library } from 'lucide-react';
import { REFERENCES_LIST } from '../../data/references';

export const ReferencesView: React.FC = () => {
  const categories = Array.from(new Set(REFERENCES_LIST.map((r) => r.category)));

  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-12">
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
          <Library className="h-4 w-4" /> REFERENCES & CHUẨN HỌC THUẬT ({REFERENCES_LIST.length} TÀI LIỆU)
        </div>
        <h1 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
          Tài Liệu Tham Khảo Chuẩn 6 Giáo Trình
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Danh mục đầy đủ 6 giáo trình chính (Sonowal, Will Grant, Figma Mastery, Gavin Powell, Pedro Marquez-Soto, Andrzej Jarzyna &amp; Samir Amzani), sách kinh điển, tài liệu kỹ thuật và các chuẩn quốc tế/RFC (WCAG 2.2, ISO 9241-11, NIST SP 800-63B, OWASP Top 10 &amp; API Security Top 10, OpenAPI 3.1, JSON Schema 2020-12, AsyncAPI 3.0, Arazzo 1.0, RFC 6902/7396/8594/9457).
        </p>
      </div>

      {categories.map((cat) => {
        const items = REFERENCES_LIST.filter((r) => r.category === cat);
        const isPrimary = cat === 'Primary Textbook';
        return (
          <section key={cat} className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-500">
                {cat}
              </h2>
              <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 font-mono text-[11px] font-bold text-slate-600 dark:text-slate-300">
                {items.length}
              </span>
            </div>
            <div className={isPrimary ? 'grid gap-3 md:grid-cols-2' : 'space-y-3'}>
              {items.map((ref, idx) => (
                <div
                  key={ref.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        {ref.title}
                      </div>
                      {isPrimary && (
                        <span
                          className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[10px] font-bold ${
                            idx === 5
                              ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300'
                              : idx === 4
                              ? 'bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300'
                              : idx === 3
                              ? 'bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300'
                              : idx === 2
                              ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                              : idx === 1
                              ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300'
                              : 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                          }`}
                        >
                          Track {idx + 1}
                        </span>
                      )}
                    </div>
                    <div className="mt-1 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                      {ref.authors} ({ref.year}) — {ref.publisherOrSource}
                    </div>
                    <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {ref.relevance}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
};
