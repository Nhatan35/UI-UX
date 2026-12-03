import React from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { FIGMA_LABS } from '../../data/figma';
import { FigmaLab1AutoLayout } from './labs/FigmaLab1AutoLayout';
import { FigmaLab2ConstraintsGrid } from './labs/FigmaLab2ConstraintsGrid';
import { FigmaLab3BooleanMask } from './labs/FigmaLab3BooleanMask';
import { FigmaLab4ColorBlendElevation } from './labs/FigmaLab4ColorBlendElevation';
import { FigmaLab5VariantsVariables } from './labs/FigmaLab5VariantsVariables';
import { FigmaLab6MotionSmartAnimate } from './labs/FigmaLab6MotionSmartAnimate';
import { FigmaLab7ShortcutAndInspect } from './labs/FigmaLab7ShortcutAndInspect';

interface FigmaLabContainerProps {
  labId: number;
  completedLabs: number[];
  shortcutBestStreak: number;
  onCompleteLab: (labId: number) => void;
  onUpdateShortcutStreak: (streak: number) => void;
  onGameActiveChange: (active: boolean) => void;
  onNavigate: (hash: string) => void;
}

export const FigmaLabContainer: React.FC<FigmaLabContainerProps> = ({
  labId,
  completedLabs,
  shortcutBestStreak,
  onCompleteLab,
  onUpdateShortcutStreak,
  onGameActiveChange,
  onNavigate,
}) => {
  const safeId = labId >= 1 && labId <= 7 ? labId : 1;
  const isCompleted = completedLabs.includes(safeId);
  const handleComplete = () => onCompleteLab(safeId);

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onNavigate('#/figma')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Quay lại Tổng quan Figma
        </button>

        <div className="flex flex-wrap gap-1">
          {FIGMA_LABS.map((l) => {
            const active = l.id === safeId;
            const done = completedLabs.includes(l.id);
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => onNavigate(`#/figma/lab/${l.id}`)}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                  active
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-emerald-400'
                }`}
              >
                <span>Sim {l.id}</span>
                {done && <CheckCircle2 className="h-3 w-3" />}
              </button>
            );
          })}
        </div>
      </div>

      {safeId === 1 && <FigmaLab1AutoLayout isCompleted={isCompleted} onComplete={handleComplete} />}
      {safeId === 2 && <FigmaLab2ConstraintsGrid isCompleted={isCompleted} onComplete={handleComplete} />}
      {safeId === 3 && <FigmaLab3BooleanMask isCompleted={isCompleted} onComplete={handleComplete} />}
      {safeId === 4 && <FigmaLab4ColorBlendElevation isCompleted={isCompleted} onComplete={handleComplete} />}
      {safeId === 5 && <FigmaLab5VariantsVariables isCompleted={isCompleted} onComplete={handleComplete} />}
      {safeId === 6 && <FigmaLab6MotionSmartAnimate isCompleted={isCompleted} onComplete={handleComplete} />}
      {safeId === 7 && (
        <FigmaLab7ShortcutAndInspect
          isCompleted={isCompleted}
          bestStreak={shortcutBestStreak}
          onComplete={handleComplete}
          onUpdateStreak={onUpdateShortcutStreak}
          onGameActiveChange={onGameActiveChange}
        />
      )}
    </div>
  );
};
