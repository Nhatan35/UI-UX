import React, { useEffect, useState } from 'react';
import { LabShell } from '../../labs/LabShell';

interface FigmaLabProps {
  isCompleted: boolean;
  onComplete: () => void;
}

type ResizeMode = 'hug' | 'fixed' | 'fill';
type AlignPos =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'center-left'
  | 'center'
  | 'center-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

export const FigmaLab1AutoLayout: React.FC<FigmaLabProps> = ({ isCompleted, onComplete }) => {
  const [direction, setDirection] = useState<'row' | 'column'>('row');
  const [indepPadding, setIndepPadding] = useState(false);
  const [padTop, setPadTop] = useState(16);
  const [padRight, setPadRight] = useState(16);
  const [padBottom, setPadBottom] = useState(16);
  const [padLeft, setPadLeft] = useState(16);
  const [gap, setGap] = useState(12);
  const [align, setAlign] = useState<AlignPos>('center-left');
  const [childResize, setChildResize] = useState<ResizeMode>('hug');

  const [triedColumn, setTriedColumn] = useState(false);
  const [triedFill, setTriedFill] = useState(false);
  const [tried8pt, setTried8pt] = useState(false);

  const allDone = triedColumn && triedFill && tried8pt;

  useEffect(() => {
    if (allDone && !isCompleted) onComplete();
  }, [allDone, isCompleted, onComplete]);

  const mapAlign = (pos: AlignPos, dir: 'row' | 'column') => {
    const [v, h] = pos === 'center' ? ['center', 'center'] : pos.split('-');
    const vMap: Record<string, string> = { top: 'flex-start', center: 'center', bottom: 'flex-end' };
    const hMap: Record<string, string> = { left: 'flex-start', center: 'center', right: 'flex-end' };
    return dir === 'row'
      ? { justifyContent: hMap[h], alignItems: vMap[v] }
      : { justifyContent: vMap[v], alignItems: hMap[h] };
  };

  const flexAlign = mapAlign(align, direction);
  const paddingCss = indepPadding
    ? `${padTop}px ${padRight}px ${padBottom}px ${padLeft}px`
    : `${padTop}px ${padLeft}px`;

  const cssSnippet = `display: flex;\nflex-direction: ${direction};\ngap: ${gap}px;\npadding: ${paddingCss};\njustify-content: ${flexAlign.justifyContent};\nalign-items: ${flexAlign.alignItems};\n/* Child resizing: ${
    childResize === 'fill' ? 'flex: 1 1 0%' : childResize === 'fixed' ? 'width: 110px' : 'width: fit-content'
  } */`;

  const reset = () => {
    setDirection('row');
    setIndepPadding(false);
    setPadTop(16);
    setPadRight(16);
    setPadBottom(16);
    setPadLeft(16);
    setGap(12);
    setAlign('center-left');
    setChildResize('hug');
    setTriedColumn(false);
    setTriedFill(false);
    setTried8pt(false);
  };

  return (
    <LabShell
      title="Figma Lab 1: Live Auto Layout Sandbox (Shift + A)"
      subtitle="Chapter 8: Làm chủ bảng Properties Auto Layout sống — Direction, Padding, Gap theo hệ 8pt, 9-point Alignment và Hug / Fixed / Fill Container kèm CSS Flexbox sinh tự động."
      isCompleted={isCompleted}
      onReset={reset}
      exportFilename="figma-lab1-autolayout.md"
      getExportMarkdown={() => `# Figma Auto Layout CSS Export\n\n\`\`\`css\n${cssSnippet}\n\`\`\`\n`}
      hints={[
        'Bấm đổi hướng sang Vertical (Column) để thấy bố cục chuyển từ ngang sang dọc.',
        'Đổi Resizing của các phần tử con sang "Fill container" để thấy chúng tự chia đều không gian (tương đương flex: 1).',
        'Chỉnh Gap về một bội số của 8pt (VD: 8px, 16px, 24px) theo chuẩn hệ lưới 8-point grid.',
      ]}
      missions={[
        { id: 'al1', label: 'Thử chuyển Direction sang Vertical (Column)', done: triedColumn },
        { id: 'al2', label: 'Thử chế độ Fill Container cho các phần tử con', done: triedFill },
        { id: 'al3', label: 'Đặt Gap theo chuẩn 8-point grid (8, 16 hoặc 24px)', done: tried8pt },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-5">
        {/* Right-side style Figma Inspector */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
            Figma Properties • Auto Layout
          </div>

          {/* Direction */}
          <div>
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Direction</div>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setDirection('row')}
                className={`rounded-xl py-2 text-xs font-bold ${
                  direction === 'row' ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
                }`}
              >
                → Horizontal (Row)
              </button>
              <button
                type="button"
                onClick={() => {
                  setDirection('column');
                  setTriedColumn(true);
                }}
                className={`rounded-xl py-2 text-xs font-bold ${
                  direction === 'column' ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
                }`}
              >
                ↓ Vertical (Column)
              </button>
            </div>
          </div>

          {/* Gap & Padding */}
          <div className="space-y-2.5 text-xs">
            <label className="block">
              <div className="flex justify-between font-semibold mb-1">
                <span>Gap (Khoảng cách item)</span>
                <span className="font-mono text-emerald-600">{gap}px {gap % 8 === 0 ? '✓ 8pt' : ''}</span>
              </div>
              <input
                type="range"
                min={0}
                max={32}
                step={4}
                value={gap}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  setGap(v);
                  if (v > 0 && v % 8 === 0) setTried8pt(true);
                }}
                className="w-full accent-emerald-600"
              />
            </label>

            <div className="flex items-center justify-between pt-1">
              <span className="font-semibold text-slate-700 dark:text-slate-300">Padding</span>
              <button
                type="button"
                onClick={() => setIndepPadding((v) => !v)}
                className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                  indepPadding ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {indepPadding ? '4 cạnh độc lập (T/R/B/L)' : '2 trục (X / Y)'}
              </button>
            </div>

            {!indepPadding ? (
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <div className="flex justify-between font-semibold mb-1">
                    <span>Padding X</span>
                    <span className="font-mono">{padLeft}px</span>
                  </div>
                  <input
                    type="range"
                    min={4}
                    max={36}
                    step={4}
                    value={padLeft}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setPadLeft(v);
                      setPadRight(v);
                    }}
                    className="w-full accent-indigo-600"
                  />
                </label>
                <label className="block">
                  <div className="flex justify-between font-semibold mb-1">
                    <span>Padding Y</span>
                    <span className="font-mono">{padTop}px</span>
                  </div>
                  <input
                    type="range"
                    min={4}
                    max={36}
                    step={4}
                    value={padTop}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setPadTop(v);
                      setPadBottom(v);
                    }}
                    className="w-full accent-indigo-600"
                  />
                </label>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                {(
                  [
                    ['Top', padTop, setPadTop],
                    ['Right', padRight, setPadRight],
                    ['Bottom', padBottom, setPadBottom],
                    ['Left', padLeft, setPadLeft],
                  ] as const
                ).map(([lbl, val, setter]) => (
                  <label key={lbl} className="block">
                    <div className="flex justify-between font-semibold mb-0.5 text-[11px]">
                      <span>{lbl}</span>
                      <span className="font-mono">{val}px</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={40}
                      step={4}
                      value={val}
                      onChange={(e) => setter(Number(e.target.value))}
                      className="w-full accent-indigo-600"
                    />
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* 9-Point Alignment */}
          <div>
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              9-Point Alignment Grid
            </div>
            <div className="grid grid-cols-3 gap-1 w-28 rounded-xl bg-slate-100 dark:bg-slate-800 p-1.5">
              {(
                [
                  'top-left', 'top-center', 'top-right',
                  'center-left', 'center', 'center-right',
                  'bottom-left', 'bottom-center', 'bottom-right',
                ] as AlignPos[]
              ).map((pos) => (
                <button
                  key={pos}
                  type="button"
                  title={pos}
                  onClick={() => setAlign(pos)}
                  className={`h-6 rounded-md transition-colors ${
                    align === pos ? 'bg-indigo-600' : 'bg-white dark:bg-slate-700 hover:bg-indigo-200'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Child Resizing */}
          <div>
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Child Resizing (Hug / Fixed / Fill)
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {(['hug', 'fixed', 'fill'] as ResizeMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => {
                    setChildResize(m);
                    if (m === 'fill') setTriedFill(true);
                  }}
                  className={`rounded-lg py-1.5 text-xs font-bold capitalize ${
                    childResize === m ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Canvas + Generated CSS */}
        <div className="lg:col-span-3 space-y-4">
          <div className="rounded-2xl border-2 border-dashed border-emerald-400/70 bg-slate-100 dark:bg-slate-950 p-4">
            <div className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400 mb-2">
              Frame: CardContainer (Auto Layout • {direction})
            </div>
            <div
              className="min-h-60 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm transition-all"
              style={{
                display: 'flex',
                flexDirection: direction,
                gap: `${gap}px`,
                padding: paddingCss,
                justifyContent: flexAlign.justifyContent,
                alignItems: flexAlign.alignItems,
              }}
            >
              {['Tiêu đề thẻ', 'Mô tả ngắn', 'Nút CTA'].map((label, idx) => (
                <div
                  key={label}
                  className={`rounded-xl px-3.5 py-2.5 text-xs font-bold text-center transition-all ${
                    idx === 2
                      ? 'bg-indigo-600 text-white'
                      : 'bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                  }`}
                  style={{
                    flex: childResize === 'fill' ? '1 1 0%' : undefined,
                    width:
                      childResize === 'fixed'
                        ? '112px'
                        : childResize === 'fill' && direction === 'column'
                        ? '100%'
                        : undefined,
                  }}
                >
                  {label}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-slate-950 text-emerald-300 p-4 font-mono text-xs overflow-x-auto">
            <div className="text-[10px] uppercase text-slate-400 mb-1.5">
              Dev Mode • CSS Flexbox tương đương
            </div>
            <pre>{cssSnippet}</pre>
          </div>
        </div>
      </div>
    </LabShell>
  );
};
