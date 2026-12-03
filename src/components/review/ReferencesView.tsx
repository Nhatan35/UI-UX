import React from 'react';
import { Library } from 'lucide-react';
import { REFERENCES_LIST } from '../../data/references';

export const ReferencesView: React.FC = () => {
  const categories = Array.from(new Set(REFERENCES_LIST.map((r) => r.category)));

  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-12">
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
          <Library className="h-4 w-4" /> REFERENCES & HỌC THUẬT
        </div>
        <h1 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
          Tài Liệu Tham Khảo Chuẩn
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Danh mục giáo trình chính, sách kinh điển, tiêu chuẩn quốc tế (WCAG 2.2, ISO 9241-210) và các công trình nền tảng của ngành UI/UX.
        </p>
      </div>

      {categories.map((cat) => (
        <section key={cat} className="space-y-3">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-500 px-1">
            {cat}
          </h2>
          <div className="space-y-3">
            {REFERENCES_LIST.filter((r) => r.category === cat).map((ref) => (
              <div
                key={ref.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5"
              >
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {ref.title}
                </div>
                <div className="mt-1 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                  {ref.authors} ({ref.year}) — {ref.publisherOrSource}
                </div>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {ref.relevance}
                </p>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};
