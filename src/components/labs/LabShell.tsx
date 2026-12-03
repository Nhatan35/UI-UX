import React, { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Download,
  FlaskConical,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { downloadTextFile } from '../../utils/exportMarkdown';

export interface LabMission {
  id: string;
  label: string;
  done: boolean;
}

interface LabShellProps {
  title: string;
  subtitle: string;
  missions: LabMission[];
  hints: string[];
  isCompleted: boolean;
  onReset: () => void;
  exportFilename?: string;
  getExportMarkdown?: () => string;
  children: React.ReactNode;
}

export const LabShell: React.FC<LabShellProps> = ({
  title,
  subtitle,
  missions,
  hints,
  isCompleted,
  onReset,
  exportFilename,
  getExportMarkdown,
  children,
}) => {
  const [showHints, setShowHints] = useState(false);

  const handleExport = () => {
    if (!exportFilename || !getExportMarkdown) return;
    downloadTextFile(exportFilename, getExportMarkdown());
  };

  return (
    <div className="max-w-5xl space-y-6 pb-12">
      {/* Header card */}
      <div className="rounded-3xl border border-emerald-200 dark:border-emerald-900/60 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
              <FlaskConical className="h-3.5 w-3.5" /> PHÒNG LAB THỰC HÀNH TƯƠNG TÁC
            </div>
            <h2 className="mt-2 text-xl font-extrabold text-slate-900 dark:text-white">{title}</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isCompleted && (
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white">
                <CheckCircle2 className="h-4 w-4" /> Đã hoàn thành Lab
              </span>
            )}
            <button
              type="button"
              onClick={() => setShowHints((s) => !s)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 px-3 py-1.5 text-xs font-semibold text-amber-800 dark:text-amber-300 hover:bg-amber-100"
            >
              <HelpCircle className="h-3.5 w-3.5" /> {showHints ? 'Ẩn gợi ý' : 'Gợi ý (Hint)'}
            </button>
            {exportFilename && getExportMarkdown && (
              <button
                type="button"
                onClick={handleExport}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-700"
              >
                <Download className="h-3.5 w-3.5" /> Xuất báo cáo (.md)
              </button>
            )}
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>
        </div>

        {/* Mission Checklist */}
        <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 p-4">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
            Nhiệm vụ hoàn thành Lab (Mission Checklist)
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {missions.map((m) => (
              <div key={m.id} className="flex items-start gap-2 text-xs">
                {m.done ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                ) : (
                  <Circle className="h-4 w-4 text-slate-300 dark:text-slate-600 shrink-0 mt-0.5" />
                )}
                <span className={m.done ? 'text-slate-800 dark:text-slate-200 font-medium' : 'text-slate-500'}>
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {showHints && (
          <div className="rounded-2xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 p-4 space-y-1.5 text-xs text-amber-900 dark:text-amber-200">
            <div className="font-bold">Gợi ý thực hành:</div>
            <ul className="list-disc pl-5 space-y-1">
              {hints.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Main sandbox body */}
      <div>{children}</div>
    </div>
  );
};
