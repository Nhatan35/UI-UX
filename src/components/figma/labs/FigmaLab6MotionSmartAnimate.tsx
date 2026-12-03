import React, { useEffect, useState } from 'react';
import { Play } from 'lucide-react';
import { LabShell } from '../../labs/LabShell';

interface FigmaLabProps {
  isCompleted: boolean;
  onComplete: () => void;
}

export const FigmaLab6MotionSmartAnimate: React.FC<FigmaLabProps> = ({ isCompleted, onComplete }) => {
  // Part 1: Transition, Easing & Duration Playground (Ch.11.4)
  const [transitionType, setTransitionType] = useState<'instant' | 'dissolve' | 'move-in' | 'slide-in'>('move-in');
  const [easing, setEasing] = useState<'linear' | 'ease-in' | 'ease-out' | 'ease-in-out'>('ease-out');
  const [duration, setDuration] = useState(300);
  const [moved, setMoved] = useState(false);
  const [testedEasing, setTestedEasing] = useState(false);

  // Part 2: Smart Animate Layer Name Match vs Mismatch (Ch.12.1)
  const [matchingLayerNames, setMatchingLayerNames] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const [testedMatch, setTestedMatch] = useState(false);
  const [testedMismatch, setTestedMismatch] = useState(false);

  const allDone = testedEasing && testedMatch && testedMismatch;

  useEffect(() => {
    if (allDone && !isCompleted) onComplete();
  }, [allDone, isCompleted, onComplete]);

  const toggleCard = () => {
    setExpanded((e) => !e);
    if (matchingLayerNames) setTestedMatch(true);
    else setTestedMismatch(true);
  };

  const reset = () => {
    setTransitionType('move-in');
    setEasing('ease-out');
    setDuration(300);
    setMoved(false);
    setTestedEasing(false);
    setMatchingLayerNames(true);
    setExpanded(false);
    setTestedMatch(false);
    setTestedMismatch(false);
  };

  const effectiveMs = transitionType === 'instant' ? 0 : duration;

  return (
    <LabShell
      title="Figma Lab 6: Motion Easing & Smart Animate Layer-Matching Lab"
      subtitle="Chapter 11 & 12.1: So sánh tốc độ & đường cong Easing (Linear / Ease Out / Ease In-Out) và kiểm chứng quy tắc vàng của Smart Animate: Trùng tên Layer để Morph mượt vs. Lệch tên bị rớt về Dissolve."
      isCompleted={isCompleted}
      onReset={reset}
      exportFilename="figma-lab6-motion.md"
      getExportMarkdown={() =>
        `# Figma Motion Spec\n- Easing: ${easing}\n- Duration: ${duration}ms\n- Smart Animate Golden Rule verified: Matching=${testedMatch}, Mismatch=${testedMismatch}\n`
      }
      hints={[
        'Thử đổi Easing (Ease Out 300ms là chuẩn cho phần tử đi vào màn hình) và bấm "Chạy chuyển động".',
        'Ở Phần 2: Bấm mở rộng thẻ khi đang bật "Trùng tên Layer (CardContainer ↔ CardContainer)" để thấy hiệu ứng morph mượt, sau đó đổi sang "Lệch tên Layer" và bấm lại để thấy Figma fallback sang Dissolve!',
      ]}
      missions={[
        { id: 'ms1', label: 'Chạy thử chuyển động với Easing & Duration (150–700ms)', done: testedEasing },
        { id: 'ms2', label: 'Thử Smart Animate khi Trùng tên Layer (Morph mượt)', done: testedMatch },
        { id: 'ms3', label: 'Thử chế độ Lệch tên Layer để thấy lỗi fallback Dissolve', done: testedMismatch },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Part 1: Transitions, Easing & Duration */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            1. Transitions, Easing Curves & Duration (Ch.11.4)
          </h3>

          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="font-semibold text-slate-500">Transition:</span>
              {(
                [
                  ['instant', 'Instant'],
                  ['dissolve', 'Dissolve'],
                  ['move-in', 'Move In'],
                  ['slide-in', 'Slide In'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTransitionType(id)}
                  className={`rounded-lg px-2.5 py-1 font-bold ${
                    transitionType === id ? 'bg-violet-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="font-semibold text-slate-500">Easing:</span>
              {(['linear', 'ease-in', 'ease-out', 'ease-in-out'] as const).map((ez) => (
                <button
                  key={ez}
                  type="button"
                  onClick={() => setEasing(ez)}
                  className={`rounded-lg px-2.5 py-1 font-bold ${
                    easing === ez ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
                  }`}
                >
                  {ez}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="font-semibold text-slate-500">Duration:</span>
            {[150, 300, 700].map((ms) => (
              <button
                key={ms}
                type="button"
                onClick={() => setDuration(ms)}
                className={`rounded-lg px-2.5 py-1 font-mono font-bold ${
                  duration === ms ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
                }`}
              >
                {ms}ms
              </button>
            ))}
          </div>

          <div className="relative h-24 rounded-xl bg-slate-100 dark:bg-slate-950 p-3 overflow-hidden">
            {/* Screen A (pushed slightly left on Slide In) */}
            <div
              className="absolute inset-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 flex items-center justify-center text-xs font-bold text-slate-500"
              style={{
                transform: moved && transitionType === 'slide-in' ? 'translateX(-30%)' : 'translateX(0)',
                opacity: moved && transitionType === 'dissolve' ? 0 : 1,
                transition: `all ${effectiveMs}ms ${easing}`,
              }}
            >
              Màn hình A (Home)
            </div>
            {/* Screen B (incoming) */}
            <div
              className="absolute inset-3 rounded-xl bg-indigo-600 text-white flex items-center justify-center text-xs font-bold shadow-md"
              style={{
                transform:
                  transitionType === 'move-in' || transitionType === 'slide-in'
                    ? moved
                      ? 'translateX(0%)'
                      : 'translateX(108%)'
                    : 'translateX(0%)',
                opacity:
                  transitionType === 'dissolve' || transitionType === 'instant'
                    ? moved
                      ? 1
                      : 0
                    : 1,
                pointerEvents: moved ? 'auto' : 'none',
                transition: `all ${effectiveMs}ms ${easing}`,
              }}
            >
              Màn hình B ({transitionType} • {easing} • {effectiveMs}ms)
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setMoved((m) => !m);
              setTestedEasing(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
          >
            <Play className="h-3.5 w-3.5" /> Chuyển cảnh A ↔ B ({transitionType} • {effectiveMs}ms)
          </button>

          <p className="text-[11px] text-slate-500">
            <strong>Mẹo Ch.11:</strong> <strong>Ease Out (200–300ms)</strong> cho cảm giác nhạy nhất khi phần tử bước vào màn hình; <strong>Linear</strong> thường cứng như robot.
          </p>
        </div>

        {/* Part 2: Smart Animate Layer Name Matching */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              2. Quy tắc vàng Smart Animate (Ch.12.1)
            </h3>
            <div className="flex rounded-lg bg-slate-100 dark:bg-slate-800 p-0.5 text-[11px]">
              <button
                type="button"
                onClick={() => setMatchingLayerNames(true)}
                className={`rounded-md px-2 py-1 font-bold ${
                  matchingLayerNames ? 'bg-emerald-600 text-white' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Trùng tên Layer ✅
              </button>
              <button
                type="button"
                onClick={() => setMatchingLayerNames(false)}
                className={`rounded-md px-2 py-1 font-bold ${
                  !matchingLayerNames ? 'bg-rose-600 text-white' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Lệch tên Layer ❌
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-slate-50 dark:bg-slate-800/60 px-3 py-2 font-mono text-[11px]">
            <span>Frame 1: <strong>CardContainer</strong></span>
            <span>→</span>
            <span className={matchingLayerNames ? 'text-emerald-600 font-bold' : 'text-rose-600 font-bold'}>
              Frame 2: {matchingLayerNames ? 'CardContainer' : 'ExpandedCard'}
            </span>
          </div>

          <div className="flex items-center justify-center min-h-44 rounded-2xl bg-slate-100 dark:bg-slate-950 p-4">
            <button
              type="button"
              onClick={toggleCard}
              className={`rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white text-left shadow-lg ${
                matchingLayerNames ? 'transition-all duration-500 ease-out' : 'transition-opacity duration-200'
              }`}
              style={{
                width: expanded ? '100%' : '180px',
                padding: expanded ? '20px' : '14px',
              }}
            >
              <div className="text-xs font-extrabold">
                {expanded ? 'Serene • 10-Min Breathing Session' : 'Serene Card'}
              </div>
              <p className="mt-1 text-[11px] text-emerald-100">
                {expanded
                  ? matchingLayerNames
                    ? '✅ Trùng tên "CardContainer" -> Figma tự nội suy mượt chiều rộng, padding & vị trí!'
                    : '❌ Lệch tên ("CardContainer" ≠ "ExpandedCard") -> Figma bỏ qua morph, chỉ giật chuyển màn hình (Dissolve)!'
                  : 'Bấm vào thẻ để kích hoạt Smart Animate →'}
              </p>
            </button>
          </div>
        </div>
      </div>
    </LabShell>
  );
};
