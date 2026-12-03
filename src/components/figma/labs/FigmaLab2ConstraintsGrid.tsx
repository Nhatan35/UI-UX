import React, { useEffect, useState } from 'react';
import { LabShell } from '../../labs/LabShell';

interface FigmaLabProps {
  isCompleted: boolean;
  onComplete: () => void;
}

type HConstraint = 'left' | 'right' | 'left-right' | 'center' | 'scale';

export const FigmaLab2ConstraintsGrid: React.FC<FigmaLabProps> = ({ isCompleted, onComplete }) => {
  const [width, setWidth] = useState(520);
  const [showGrid, setShowGrid] = useState(true);
  const [ctaConstraint, setCtaConstraint] = useState<HConstraint>('left');
  const [heroConstraint, setHeroConstraint] = useState<HConstraint>('left');
  const [fabPinned, setFabPinned] = useState(false);

  const [testedResize, setTestedResize] = useState(false);
  const [fixedCtaRight, setFixedCtaRight] = useState(false);
  const [fixedHeroStretch, setFixedHeroStretch] = useState(false);

  const cols = width < 440 ? 4 : width < 640 ? 8 : 12;
  const allDone = testedResize && fixedCtaRight && fixedHeroStretch && fabPinned;

  useEffect(() => {
    if (allDone && !isCompleted) onComplete();
  }, [allDone, isCompleted, onComplete]);

  const reset = () => {
    setWidth(520);
    setShowGrid(true);
    setCtaConstraint('left');
    setHeroConstraint('left');
    setFabPinned(false);
    setTestedResize(false);
    setFixedCtaRight(false);
    setFixedHeroStretch(false);
  };

  return (
    <LabShell
      title="Figma Lab 2: Responsive Constraints & Layout Grid Simulator"
      subtitle="Chapter 4 & 8: Kéo đổi kích thước Frame giữa Mobile / Tablet / Desktop, bật tắt lưới 4/8/12 cột và gắn Constraints đúng để Navbar & Hero Card không bị vỡ bố cục."
      isCompleted={isCompleted}
      onReset={reset}
      exportFilename="figma-lab2-constraints.md"
      getExportMarkdown={() =>
        `# Figma Constraints Config\n- Tested Width: ${width}px (${cols} cols)\n- Navbar CTA Constraint: ${ctaConstraint}\n- Hero Card Constraint: ${heroConstraint}\n`
      }
      hints={[
        'Kéo thanh trượt độ rộng Frame (hoặc bấm preset Mobile / Desktop) — bạn sẽ thấy nút CTA bị kẹt bên trái nếu đang để Left.',
        'Đổi Constraints của nút CTA trên Navbar sang "Right" để nó luôn dính sát mép phải.',
        'Đổi Constraints của Hero Card sang "Left & Right" để thẻ tự co giãn theo độ rộng màn hình.',
      ]}
      missions={[
        { id: 'cg1', label: 'Kéo thay đổi kích thước Frame (Mobile ↔ Desktop)', done: testedResize },
        { id: 'cg2', label: 'Gắn nút CTA trên Navbar thành Constraint = Right', done: fixedCtaRight },
        { id: 'cg3', label: 'Gắn Hero Card thành Left & Right hoặc Scale', done: fixedHeroStretch },
        { id: 'cg4', label: 'Neo nút nổi FAB xuống góc Right + Bottom', done: fabPinned },
      ]}
    >
      <div className="space-y-5">
        {/* Controls bar */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 grid gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span>Độ rộng Viewport</span>
              <span className="font-mono text-indigo-600">{width}px ({cols} cột)</span>
            </div>
            <input
              type="range"
              min={320}
              max={760}
              value={width}
              onChange={(e) => {
                setWidth(Number(e.target.value));
                setTestedResize(true);
              }}
              className="w-full accent-indigo-600"
            />
            <div className="flex gap-1.5 text-[11px]">
              {[
                ['Mobile', 340],
                ['Tablet', 540],
                ['Desktop', 740],
              ].map(([lbl, w]) => (
                <button
                  key={lbl as string}
                  type="button"
                  onClick={() => {
                    setWidth(w as number);
                    setTestedResize(true);
                  }}
                  className="rounded-lg bg-slate-100 dark:bg-slate-800 px-2 py-1 font-semibold hover:bg-indigo-100"
                >
                  {lbl}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setShowGrid((s) => !s)}
                className={`ml-auto rounded-lg px-2 py-1 font-bold ${
                  showGrid ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-500'
                }`}
              >
                Grid {showGrid ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              Constraint của nút CTA Navbar
            </label>
            <select
              value={ctaConstraint}
              onChange={(e) => {
                const v = e.target.value as HConstraint;
                setCtaConstraint(v);
                if (v === 'right') setFixedCtaRight(true);
              }}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-semibold"
            >
              <option value="left">Left (Mặc định — sẽ kẹt bên trái)</option>
              <option value="right">Right (Luôn neo sát mép phải ✅)</option>
              <option value="center">Center (Luôn ở giữa)</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              Constraint Hero Card & Nút FAB
            </label>
            <select
              value={heroConstraint}
              onChange={(e) => {
                const v = e.target.value as HConstraint;
                setHeroConstraint(v);
                if (v === 'left-right' || v === 'scale') setFixedHeroStretch(true);
              }}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-semibold"
            >
              <option value="left">Left (Cố định 240px — để trống bên phải)</option>
              <option value="left-right">Left & Right (Tự co giãn lấp đầy ✅)</option>
              <option value="scale">Scale (Co giãn theo tỷ lệ % — 65% ✅)</option>
              <option value="center">Center (Giữ nguyên 240px ở giữa)</option>
            </select>
            <label className="flex items-center gap-2 pt-1 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={fabPinned}
                onChange={() => setFabPinned((v) => !v)}
                className="accent-emerald-600"
              />
              Neo nút nổi FAB = Right + Bottom (thay vì Left + Top)
            </label>
          </div>
        </div>

        {/* Interactive Frame Preview */}
        <div className="overflow-x-auto rounded-2xl bg-slate-200/70 dark:bg-slate-950 p-6 flex justify-center">
          <div
            className="relative h-64 rounded-2xl bg-white dark:bg-slate-900 border-2 border-indigo-500 shadow-lg overflow-hidden transition-[width] duration-150"
            style={{ width: `${width}px` }}
          >
            {/* Layout Grid Overlay */}
            {showGrid && (
              <div
                className="pointer-events-none absolute inset-0 px-4 grid gap-2"
                style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
              >
                {Array.from({ length: cols }, (_, i) => (
                  <div key={i} className="h-full bg-rose-500/10 border-x border-rose-500/15" />
                ))}
              </div>
            )}

            {/* Navbar */}
            <div className="relative h-12 border-b border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-800/80">
              <div className="absolute left-4 top-3 text-xs font-black text-indigo-700 dark:text-indigo-300">
                Focusly
              </div>
              <button
                type="button"
                className="absolute top-2 rounded-lg bg-indigo-600 px-3 py-1.5 text-[11px] font-bold text-white transition-all"
                style={
                  ctaConstraint === 'right'
                    ? { right: '16px' }
                    : ctaConstraint === 'center'
                    ? { left: '50%', transform: 'translateX(-50%)' }
                    : { left: '120px' }
                }
              >
                Start Free
              </button>
            </div>

            {/* Hero Card & FAB */}
            <div className="relative p-4 h-48">
              <div
                className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 p-4 text-white shadow-md transition-all"
                style={
                  heroConstraint === 'left-right'
                    ? { width: '100%' }
                    : heroConstraint === 'scale'
                    ? { width: '68%' }
                    : heroConstraint === 'center'
                    ? { width: '240px', margin: '0 auto' }
                    : { width: '240px' }
                }
              >
                <div className="text-xs font-extrabold">Hero Banner Card ({heroConstraint})</div>
                <p className="mt-1 text-[11px] text-indigo-100">
                  {heroConstraint === 'left-right' || heroConstraint === 'scale'
                    ? '✅ Tự động giãn rộng/thu gọn đẹp mắt theo mọi màn hình!'
                    : '⚠️ Bị cứng 240px — lãng phí khoảng trống khi mở rộng!'}
                </p>
              </div>

              {/* Floating Action Button (FAB) */}
              <div
                className="absolute flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-white font-black shadow-lg transition-all text-base"
                title={fabPinned ? 'FAB: Right + Bottom' : 'FAB: Left + Top'}
                style={fabPinned ? { right: '16px', bottom: '12px' } : { left: '16px', top: '120px' }}
              >
                +
              </div>
            </div>
          </div>
        </div>
      </div>
    </LabShell>
  );
};
