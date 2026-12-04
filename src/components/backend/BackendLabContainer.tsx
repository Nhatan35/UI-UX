import React from 'react';
import { ArrowLeft, ArrowRight, FlaskConical } from 'lucide-react';
import { BACKEND_LABS } from '../../data/backend';
import { BeLab1ThreadStateless } from './labs/BeLab1ThreadStateless';
import { BeLab2ProtocolDbIndex } from './labs/BeLab2ProtocolDbIndex';
import { BeLab3TestingTdd } from './labs/BeLab3TestingTdd';
import { BeLab4SecurityOauthStride } from './labs/BeLab4SecurityOauthStride';
import { BeLab5ErrorElkRollout } from './labs/BeLab5ErrorElkRollout';
import { BeLab6DiOrmDocker } from './labs/BeLab6DiOrmDocker';
import { BeLab7CachePercentileAsync } from './labs/BeLab7CachePercentileAsync';
import { BeLab8SystemScaleChaos } from './labs/BeLab8SystemScaleChaos';

interface BackendLabContainerProps {
  labId: number;
  completedLabs: number[];
  onCompleteLab: (id: number) => void;
  onNavigate: (hash: string) => void;
}

export const BackendLabContainer: React.FC<BackendLabContainerProps> = ({
  labId,
  completedLabs,
  onCompleteLab,
  onNavigate,
}) => {
  const safeId = labId >= 1 && labId <= 8 ? labId : 1;
  const isCompleted = completedLabs.includes(safeId);
  const meta = BACKEND_LABS.find((l) => l.id === safeId) ?? BACKEND_LABS[0];

  const renderLab = () => {
    const props = { isCompleted, onComplete: () => onCompleteLab(safeId) };
    switch (safeId) {
      case 1:
        return <BeLab1ThreadStateless {...props} />;
      case 2:
        return <BeLab2ProtocolDbIndex {...props} />;
      case 3:
        return <BeLab3TestingTdd {...props} />;
      case 4:
        return <BeLab4SecurityOauthStride {...props} />;
      case 5:
        return <BeLab5ErrorElkRollout {...props} />;
      case 6:
        return <BeLab6DiOrmDocker {...props} />;
      case 7:
        return <BeLab7CachePercentileAsync {...props} />;
      case 8:
        return <BeLab8SystemScaleChaos {...props} />;
      default:
        return <BeLab1ThreadStateless {...props} />;
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onNavigate('#/backend')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 dark:text-violet-400 hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Quay lại Track 5: Backend
        </button>

        <div className="flex items-center gap-1.5 flex-wrap">
          {BACKEND_LABS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(`#/backend/lab/${item.id}`)}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors ${
                item.id === safeId
                  ? 'bg-violet-600 text-white'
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

      <div className="rounded-2xl border border-violet-200/80 dark:border-violet-900/60 bg-violet-50/50 dark:bg-violet-950/30 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="inline-flex items-center gap-1.5 font-bold text-violet-800 dark:text-violet-300">
          <FlaskConical className="h-4 w-4" /> {meta.title} ({meta.chapterRef})
        </span>
        {safeId < 8 && (
          <button
            type="button"
            onClick={() => onNavigate(`#/backend/lab/${safeId + 1}`)}
            className="inline-flex items-center gap-1 font-bold text-violet-700 dark:text-violet-300 hover:underline"
          >
            Lab tiếp theo <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {renderLab()}
    </div>
  );
};
