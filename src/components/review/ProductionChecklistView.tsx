import React from 'react';
import { ClipboardCheck, Download, RotateCcw, CheckSquare, Square } from 'lucide-react';
import { PRODUCTION_CHECKLIST } from '../../data/checklist';
import { downloadTextFile } from '../../utils/exportMarkdown';

interface ProductionChecklistViewProps {
  checkedIds: string[];
  onToggle: (id: string) => void;
  onClear: () => void;
}

export const ProductionChecklistView: React.FC<ProductionChecklistViewProps> = ({
  checkedIds,
  onToggle,
  onClear,
}) => {
  const groups = Array.from(new Set(PRODUCTION_CHECKLIST.map((i) => i.group)));
  const pct = Math.round((checkedIds.length / PRODUCTION_CHECKLIST.length) * 100);

  const handleExport = () => {
    const lines = [
      `# Báo Cáo Kiểm Định UI/UX Production Checklist`,
      `- **Tỷ lệ đạt:** ${checkedIds.length}/${PRODUCTION_CHECKLIST.length} (${pct}%)`,
      `- **Ngày kiểm định:** ${new Date().toLocaleDateString('vi-VN')}\n`,
    ];
    for (const g of groups) {
      lines.push(`## ${g}`);
      for (const item of PRODUCTION_CHECKLIST.filter((i) => i.group === g)) {
        const ok = checkedIds.includes(item.id);
        lines.push(`- [${ok ? 'x' : ' '}] **[${item.priority}] ${item.title}** — ${item.description}`);
      }
      lines.push('');
    }
    downloadTextFile('uiux-production-audit.md', lines.join('\n'));
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-12">
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            <ClipboardCheck className="h-4 w-4" /> CÔNG CỤ KIỂM ĐỊNH SẢN PHẨM THẬT
          </div>
          <h1 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
            UI/UX Production Checklist (35 Tiêu Chí)
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Dùng trực tiếp để review website/app dự án của bạn trước khi release, sau đó xuất báo cáo Audit (.md).
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <span className="rounded-xl bg-emerald-50 dark:bg-emerald-950/50 px-3.5 py-2 font-mono text-sm font-bold text-emerald-700 dark:text-emerald-300">
            {checkedIds.length}/{PRODUCTION_CHECKLIST.length} ({pct}%)
          </span>
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-700"
          >
            <Download className="h-4 w-4" /> Xuất Audit (.md)
          </button>
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Bỏ chọn hết
          </button>
        </div>
      </div>

      <div className="space-y-5">
        {groups.map((g) => {
          const items = PRODUCTION_CHECKLIST.filter((i) => i.group === g);
          const done = items.filter((i) => checkedIds.includes(i.id)).length;
          return (
            <section
              key={g}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 px-5 py-3">
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">{g}</h2>
                <span className="font-mono text-xs font-bold text-slate-500">
                  {done}/{items.length}
                </span>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {items.map((item) => {
                  const checked = checkedIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onToggle(item.id)}
                      className="flex w-full items-start gap-3 px-5 py-3.5 text-left hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                    >
                      {checked ? (
                        <CheckSquare className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <Square className="h-5 w-5 text-slate-300 dark:text-slate-600 shrink-0 mt-0.5" />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`text-sm font-semibold ${
                              checked
                                ? 'line-through text-slate-400'
                                : 'text-slate-900 dark:text-slate-100'
                            }`}
                          >
                            {item.title}
                          </span>
                          <span
                            className={`rounded px-1.5 py-0.5 text-[10px] font-mono font-bold ${
                              item.priority === 'P0'
                                ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                            }`}
                          >
                            {item.priority}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {item.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
