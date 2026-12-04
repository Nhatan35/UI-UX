import React from 'react';
import { ArrowLeft, ArrowRight, FlaskConical } from 'lucide-react';
import { RESTAPI_LABS } from '../../data/restapi';
import { ApiLab1StrategyMonetization } from './labs/ApiLab1StrategyMonetization';
import { ApiLab2DddExperience } from './labs/ApiLab2DddExperience';
import { ApiLab3StylePatchMaturity } from './labs/ApiLab3StylePatchMaturity';
import { ApiLab4MinimalSla } from './labs/ApiLab4MinimalSla';
import { ApiLab5OasCicdRunner } from './labs/ApiLab5OasCicdRunner';
import { ApiLab6ProblemCursorAsync } from './labs/ApiLab6ProblemCursorAsync';
import { ApiLab7JsonSchemaSecurity } from './labs/ApiLab7JsonSchemaSecurity';
import { ApiLab8HypermediaAiSunset } from './labs/ApiLab8HypermediaAiSunset';

interface RestApiLabContainerProps {
  labId: number;
  completedLabs: number[];
  onCompleteLab: (id: number) => void;
  onNavigate: (hash: string) => void;
}

export const RestApiLabContainer: React.FC<RestApiLabContainerProps> = ({
  labId,
  completedLabs,
  onCompleteLab,
  onNavigate,
}) => {
  const safeId = labId >= 1 && labId <= 8 ? labId : 1;
  const isCompleted = completedLabs.includes(safeId);
  const meta = RESTAPI_LABS.find((l) => l.id === safeId) ?? RESTAPI_LABS[0];

  const renderLab = () => {
    const props = { isCompleted, onComplete: () => onCompleteLab(safeId) };
    switch (safeId) {
      case 1:
        return <ApiLab1StrategyMonetization {...props} />;
      case 2:
        return <ApiLab2DddExperience {...props} />;
      case 3:
        return <ApiLab3StylePatchMaturity {...props} />;
      case 4:
        return <ApiLab4MinimalSla {...props} />;
      case 5:
        return <ApiLab5OasCicdRunner {...props} />;
      case 6:
        return <ApiLab6ProblemCursorAsync {...props} />;
      case 7:
        return <ApiLab7JsonSchemaSecurity {...props} />;
      case 8:
        return <ApiLab8HypermediaAiSunset {...props} />;
      default:
        return <ApiLab1StrategyMonetization {...props} />;
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onNavigate('#/restapi')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700 dark:text-rose-400 hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Quay lại Track 6: REST API
        </button>

        <div className="flex items-center gap-1.5 flex-wrap">
          {RESTAPI_LABS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(`#/restapi/lab/${item.id}`)}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                item.id === safeId
                  ? 'bg-rose-600 text-white'
                  : completedLabs.includes(item.id)
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'bg-stone-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300 hover:bg-stone-200'
              }`}
            >
              L{item.id}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-rose-200/80 dark:border-rose-900/60 bg-rose-50/50 dark:bg-rose-950/30 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="inline-flex items-center gap-1.5 font-bold text-rose-800 dark:text-rose-300">
          <FlaskConical className="h-4 w-4" /> {meta.title} ({meta.chapterRef})
        </span>
        {safeId < 8 && (
          <button
            type="button"
            onClick={() => onNavigate(`#/restapi/lab/${safeId + 1}`)}
            className="inline-flex items-center gap-1 font-bold text-rose-700 dark:text-rose-300 hover:underline"
          >
            Lab tiếp theo <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {renderLab()}
    </div>
  );
};
