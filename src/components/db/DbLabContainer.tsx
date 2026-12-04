import React from 'react';
import { CheckCircle2, Terminal } from 'lucide-react';
import { DB_LABS } from '../../data/db';
import { DbLab1WorkloadPaperTrail } from './labs/DbLab1WorkloadPaperTrail';
import { DbLab2ErdAndRiTorture } from './labs/DbLab2ErdAndRiTorture';
import { DbLab3NormalizationWorkbench } from './labs/DbLab3NormalizationWorkbench';
import { DbLab4SqlLiveRunner } from './labs/DbLab4SqlLiveRunner';
import { DbLab5DenormalizationBench } from './labs/DbLab5DenormalizationBench';
import { DbLab6DataWarehouseStar } from './labs/DbLab6DataWarehouseStar';
import { DbLab7TuningAndIndexLab } from './labs/DbLab7TuningAndIndexLab';
import { DbLab8FieldRulesHardware } from './labs/DbLab8FieldRulesHardware';

interface DbLabContainerProps {
  labId: number;
  completedLabs: number[];
  onCompleteLab: (labId: number) => void;
  onNavigate: (hash: string) => void;
}

export const DbLabContainer: React.FC<DbLabContainerProps> = ({
  labId,
  completedLabs,
  onCompleteLab,
  onNavigate,
}) => {
  const safeLabId = labId >= 1 && labId <= 8 ? labId : 1;
  const isCompleted = completedLabs.includes(safeLabId);

  const renderLab = () => {
    const props = { isCompleted, onComplete: () => onCompleteLab(safeLabId) };
    switch (safeLabId) {
      case 1:
        return <DbLab1WorkloadPaperTrail {...props} />;
      case 2:
        return <DbLab2ErdAndRiTorture {...props} />;
      case 3:
        return <DbLab3NormalizationWorkbench {...props} />;
      case 4:
        return <DbLab4SqlLiveRunner {...props} />;
      case 5:
        return <DbLab5DenormalizationBench {...props} />;
      case 6:
        return <DbLab6DataWarehouseStar {...props} />;
      case 7:
        return <DbLab7TuningAndIndexLab {...props} />;
      case 8:
        return <DbLab8FieldRulesHardware {...props} />;
      default:
        return <DbLab1WorkloadPaperTrail {...props} />;
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Lab Switcher Bar */}
      <div className="mb-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-3">
        <div className="flex items-center justify-between gap-2 mb-2 px-1">
          <div className="flex items-center gap-2 text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider">
            <Terminal className="w-4 h-4" /> Database Design Interactive Labs (1–8)
          </div>
          <span className="text-xs text-slate-500">
            Hoàn thành: {completedLabs.length}/{DB_LABS.length} Labs
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-1.5">
          {DB_LABS.map((lab) => {
            const active = lab.id === safeLabId;
            const done = completedLabs.includes(lab.id);
            return (
              <button
                key={lab.id}
                onClick={() => onNavigate(`#/db/lab/${lab.id}`)}
                className={`px-2.5 py-2 rounded-xl text-left transition border text-xs ${
                  active
                    ? 'bg-cyan-600 text-white border-cyan-600 shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-cyan-400'
                }`}
              >
                <div className="flex items-center justify-between font-bold">
                  <span>Lab {lab.id}</span>
                  {done && <CheckCircle2 className={`w-3.5 h-3.5 ${active ? 'text-white' : 'text-emerald-500'}`} />}
                </div>
                <div className={`truncate text-[10px] mt-0.5 ${active ? 'text-cyan-100' : 'text-slate-500'}`}>
                  {lab.title.replace(/^DB Lab \d+:\s*/, '')}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {renderLab()}
    </div>
  );
};
