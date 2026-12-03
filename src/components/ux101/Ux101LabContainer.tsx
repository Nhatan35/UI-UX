import React from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { UX101_LABS } from '../../data/ux101';
import { UxLab1ComplexityTypeA11y } from './labs/UxLab1ComplexityTypeA11y';
import { UxLab2ControlsTorture } from './labs/UxLab2ControlsTorture';
import { UxLab3ContentNavProgress } from './labs/UxLab3ContentNavProgress';
import { UxLab4IconsCopyMakeover } from './labs/UxLab4IconsCopyMakeover';
import { UxLab5FormsForgiveness } from './labs/UxLab5FormsForgiveness';
import { UxLab6JourneysSearch } from './labs/UxLab6JourneysSearch';
import { UxLab7ModalDefaultsTier } from './labs/UxLab7ModalDefaultsTier';
import { UxLab8DarkPatternsEthics } from './labs/UxLab8DarkPatternsEthics';

interface Ux101LabContainerProps {
  labId: number;
  completedLabs: number[];
  onCompleteLab: (labId: number) => void;
  onNavigate: (hash: string) => void;
}

export const Ux101LabContainer: React.FC<Ux101LabContainerProps> = ({
  labId,
  completedLabs,
  onCompleteLab,
  onNavigate,
}) => {
  const safeId = labId >= 1 && labId <= 8 ? labId : 1;
  const isCompleted = completedLabs.includes(safeId);
  const handleComplete = () => onCompleteLab(safeId);

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onNavigate('#/ux101')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Quay lại Tổng quan 101 UX
        </button>

        <div className="flex flex-wrap gap-1">
          {UX101_LABS.map((l) => {
            const active = l.id === safeId;
            const done = completedLabs.includes(l.id);
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => onNavigate(`#/ux101/lab/${l.id}`)}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                  active
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-emerald-400'
                }`}
              >
                <span>Lab {l.id}</span>
                {done && <CheckCircle2 className="h-3 w-3" />}
              </button>
            );
          })}
        </div>
      </div>

      {safeId === 1 && <UxLab1ComplexityTypeA11y isCompleted={isCompleted} onComplete={handleComplete} />}
      {safeId === 2 && <UxLab2ControlsTorture isCompleted={isCompleted} onComplete={handleComplete} />}
      {safeId === 3 && <UxLab3ContentNavProgress isCompleted={isCompleted} onComplete={handleComplete} />}
      {safeId === 4 && <UxLab4IconsCopyMakeover isCompleted={isCompleted} onComplete={handleComplete} />}
      {safeId === 5 && <UxLab5FormsForgiveness isCompleted={isCompleted} onComplete={handleComplete} />}
      {safeId === 6 && <UxLab6JourneysSearch isCompleted={isCompleted} onComplete={handleComplete} />}
      {safeId === 7 && <UxLab7ModalDefaultsTier isCompleted={isCompleted} onComplete={handleComplete} />}
      {safeId === 8 && <UxLab8DarkPatternsEthics isCompleted={isCompleted} onComplete={handleComplete} />}
    </div>
  );
};
