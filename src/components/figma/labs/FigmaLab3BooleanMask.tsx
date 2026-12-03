import React, { useEffect, useState } from 'react';
import { LabShell } from '../../labs/LabShell';

interface FigmaLabProps {
  isCompleted: boolean;
  onComplete: () => void;
}

type BoolOp = 'union' | 'subtract' | 'intersect' | 'exclude';
type MaskShape = 'circle' | 'rounded' | 'star';

export const FigmaLab3BooleanMask: React.FC<FigmaLabProps> = ({ isCompleted, onComplete }) => {
  const [op, setOp] = useState<BoolOp>('union');
  const [offsetX, setOffsetX] = useState(44);
  const [flattened, setFlattened] = useState(false);
  const [triedOps, setTriedOps] = useState<BoolOp[]>(['union']);

  const [maskShape, setMaskShape] = useState<MaskShape>('circle');
  const [fillMode, setFillMode] = useState<'cover' | 'contain'>('cover');
  const [testedMask, setTestedMask] = useState(false);

  const allDone = triedOps.length >= 3 && testedMask;

  useEffect(() => {
    if (allDone && !isCompleted) onComplete();
  }, [allDone, isCompleted, onComplete]);

  const pickOp = (next: BoolOp) => {
    setOp(next);
    setTriedOps((prev) => (prev.includes(next) ? prev : [...prev, next]));
  };

  const reset = () => {
    setOp('union');
    setOffsetX(44);
    setFlattened(false);
    setTriedOps(['union']);
    setMaskShape('circle');
    setFillMode('cover');
    setTestedMask(false);
  };

  const cx1 = 95;
  const cx2 = 95 + offsetX;
  const cy = 85;
  const r = 46;

  return (
    <LabShell
      title="Figma Lab 3: Vector Boolean Operations & Masking Playground"
      subtitle="Chapter 4 & 7: Trực quan hóa 4 phép toán Boolean không phá hủy (Union, Subtract, Intersect, Exclude), lệnh Flatten (Cmd/Ctrl+E) và Image Fill / Masking."
      isCompleted={isCompleted}
      onReset={reset}
      exportFilename="figma-lab3-boolean-mask.md"
      getExportMarkdown={() =>
        `# Figma Boolean & Masking Lab\n- Boolean operations explored: ${triedOps.join(', ')}\n- Flattened: ${flattened}\n- Mask shape: ${maskShape} (${fillMode})\n`
      }
      hints={[
        'Thử ít nhất 3 trong 4 phép toán Boolean (Union, Subtract, Intersect, Exclude) và kéo thanh Offset để thấy tính chất non-destructive (vẫn chỉnh được 2 hình gốc).',
        'Đổi hình dạng Mask (Tròn / Bo góc / Ngôi sao) ở khung bên phải để trải nghiệm Cmd+Option+M.',
      ]}
      missions={[
        { id: 'bm1', label: `Khám phá ít nhất 3 phép toán Boolean (${triedOps.length}/3)`, done: triedOps.length >= 3 },
        { id: 'bm2', label: 'Thử đổi hình Masking hoặc chế độ Image Fill/Fit', done: testedMask },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Boolean Simulator */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              1. 4 Phép Toán Boolean (Ch.4.5)
            </h3>
            <button
              type="button"
              onClick={() => setFlattened((f) => !f)}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                flattened ? 'bg-amber-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {flattened ? 'Flattened (1 Path)' : 'Non-destructive'}
            </button>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            {(['union', 'subtract', 'intersect', 'exclude'] as BoolOp[]).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => pickOp(b)}
                className={`rounded-xl py-2 text-xs font-bold capitalize ${
                  op === b ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
                }`}
              >
                {b}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-center p-2">
            <svg viewBox="0 0 260 170" className="w-full max-w-xs h-44">
              <defs>
                <clipPath id="clip-c1">
                  <circle cx={cx1} cy={cy} r={r} />
                </clipPath>
                <mask id="mask-subtract">
                  <rect width="260" height="170" fill="white" />
                  <circle cx={cx2} cy={cy} r={r} fill="black" />
                </mask>
                <mask id="mask-exclude">
                  <rect width="260" height="170" fill="white" />
                  <circle cx={cx2} cy={cy} r={r} fill="black" clipPath="url(#clip-c1)" />
                </mask>
              </defs>

              {/* Ghost outlines when non-destructive */}
              {!flattened && (
                <>
                  <circle cx={cx1} cy={cy} r={r} fill="none" stroke="#94a3b8" strokeDasharray="4 3" strokeWidth="1" />
                  <circle cx={cx2} cy={cy} r={r} fill="none" stroke="#94a3b8" strokeDasharray="4 3" strokeWidth="1" />
                </>
              )}

              {op === 'union' && (
                <g fill="#4f46e5" fillOpacity="0.88">
                  <circle cx={cx1} cy={cy} r={r} />
                  <circle cx={cx2} cy={cy} r={r} />
                </g>
              )}
              {op === 'subtract' && (
                <circle cx={cx1} cy={cy} r={r} fill="#4f46e5" mask="url(#mask-subtract)" />
              )}
              {op === 'intersect' && (
                <circle cx={cx2} cy={cy} r={r} fill="#10b981" clipPath="url(#clip-c1)" />
              )}
              {op === 'exclude' && (
                <g fill="#f59e0b" mask="url(#mask-exclude)">
                  <circle cx={cx1} cy={cy} r={r} />
                  <circle cx={cx2} cy={cy} r={r} />
                </g>
              )}
            </svg>
          </div>

          <label className="block text-xs">
            <div className="flex justify-between font-semibold mb-1">
              <span>Kéo vị trí Hình tròn #2 {flattened ? '(Đã khóa sau khi Flatten!)' : '(Chỉnh tự do)'}</span>
              <span className="font-mono">{offsetX}px</span>
            </div>
            <input
              type="range"
              min={12}
              max={82}
              disabled={flattened}
              value={offsetX}
              onChange={(e) => setOffsetX(Number(e.target.value))}
              className="w-full accent-indigo-600 disabled:opacity-40"
            />
          </label>
        </div>

        {/* Masking & Image Fill */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            2. Image Fill (Fill vs. Fit) & Masking (Cmd+Option+M)
          </h3>

          <div className="flex flex-wrap gap-2">
            {(
              [
                ['circle', 'Avatar Tròn'],
                ['rounded', 'Card Bo góc'],
                ['star', 'Mask Ngôi sao'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setMaskShape(id);
                  setTestedMask(true);
                }}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold ${
                  maskShape === id ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
                }`}
              >
                {label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setFillMode((m) => (m === 'cover' ? 'contain' : 'cover'));
                setTestedMask(true);
              }}
              className="ml-auto rounded-xl border border-indigo-300 dark:border-indigo-700 px-3 py-1.5 text-xs font-bold text-indigo-700 dark:text-indigo-300"
            >
              Mode: {fillMode === 'cover' ? 'Fill (Cover)' : 'Fit (Contain)'}
            </button>
          </div>

          <div className="flex items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-6">
            <div
              className="h-40 w-40 overflow-hidden bg-slate-200 dark:bg-slate-800 transition-all shadow-md flex items-center justify-center"
              style={{
                borderRadius: maskShape === 'circle' ? '9999px' : maskShape === 'rounded' ? '24px' : '0px',
                clipPath:
                  maskShape === 'star'
                    ? 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)'
                    : undefined,
              }}
            >
              {/* Pure SVG mountain landscape illustration (zero external image) */}
              <svg
                viewBox="0 0 240 160"
                className={fillMode === 'cover' ? 'w-full h-full object-cover' : 'w-36 h-24'}
                preserveAspectRatio={fillMode === 'cover' ? 'xMidYMid slice' : 'xMidYMid meet'}
              >
                <defs>
                  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0ea5e9" />
                    <stop offset="100%" stopColor="#6366f1" />
                  </linearGradient>
                </defs>
                <rect width="240" height="160" fill="url(#sky)" />
                <circle cx="185" cy="40" r="18" fill="#fde047" />
                <polygon points="0,160 85,55 165,160" fill="#1e293b" />
                <polygon points="95,160 175,70 240,160" fill="#0f172a" />
              </svg>
            </div>
          </div>

          <p className="text-xs text-slate-500">
            <strong>Quy tắc Ch.7:</strong> Trong Figma, hình làm Mask luôn nằm <strong>bên dưới</strong> layer ảnh trong bảng Layers. Chế độ <strong>Fill</strong> (tương đương CSS <code>object-fit: cover</code>) lấp đầy khung mà không méo ảnh.
          </p>
        </div>
      </div>
    </LabShell>
  );
};
