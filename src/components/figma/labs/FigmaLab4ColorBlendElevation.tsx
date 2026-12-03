import React, { useEffect, useState } from 'react';
import { LabShell } from '../../labs/LabShell';

interface FigmaLabProps {
  isCompleted: boolean;
  onComplete: () => void;
}

type BlendMode = 'normal' | 'multiply' | 'screen' | 'overlay';
type ShadowLevel = 'low' | 'medium' | 'high';

export const FigmaLab4ColorBlendElevation: React.FC<FigmaLabProps> = ({ isCompleted, onComplete }) => {
  const [gradType, setGradType] = useState<'linear' | 'radial' | 'conic'>('linear');
  const [blend, setBlend] = useState<BlendMode>('normal');
  const [shadow, setShadow] = useState<ShadowLevel>('medium');
  const [glassBlur, setGlassBlur] = useState(12);
  const [brandPrimary, setBrandPrimary] = useState('#2563EB');

  const [testedBlend, setTestedBlend] = useState(false);
  const [testedElevation, setTestedElevation] = useState(false);
  const [editedToken, setEditedToken] = useState(false);

  const allDone = testedBlend && testedElevation && editedToken;

  useEffect(() => {
    if (allDone && !isCompleted) onComplete();
  }, [allDone, isCompleted, onComplete]);

  const bgGradient =
    gradType === 'linear'
      ? `linear-gradient(135deg, ${brandPrimary}, #9333ea)`
      : gradType === 'radial'
      ? `radial-gradient(circle at 30% 30%, ${brandPrimary}, #0f172a)`
      : `conic-gradient(from 45deg, ${brandPrimary}, #06b6d4, #9333ea, ${brandPrimary})`;

  const shadowMap: Record<ShadowLevel, string> = {
    low: '0 2px 6px rgba(15, 23, 42, 0.12)',
    medium: '0 10px 25px -5px rgba(15, 23, 42, 0.22)',
    high: '0 25px 50px -12px rgba(15, 23, 42, 0.38)',
  };

  const reset = () => {
    setGradType('linear');
    setBlend('normal');
    setShadow('medium');
    setGlassBlur(12);
    setBrandPrimary('#2563EB');
    setTestedBlend(false);
    setTestedElevation(false);
    setEditedToken(false);
  };

  return (
    <LabShell
      title="Figma Lab 4: Color, Gradient, Blend Modes, Elevation & Semantic Tokens"
      subtitle="Chapter 6 & 10: Thực hành Gradient (Linear/Radial/Angular), Blend Modes, Shadow Elevation + Frosted Glass Blur và đổi 1 Semantic Token cập nhật đồng loạt toàn bộ UI."
      isCompleted={isCompleted}
      onReset={reset}
      exportFilename="figma-lab4-color-tokens.md"
      getExportMarkdown={() =>
        `# Figma Color & Elevation Tokens\n- Brand/Primary: \`${brandPrimary}\`\n- Gradient: ${gradType}\n- Blend Mode: ${blend}\n- Shadow Level: ${shadow}\n- Background Blur: ${glassBlur}px\n`
      }
      hints={[
        'Thử đổi Blend Mode (Multiply / Screen / Overlay) để xem cách lớp màu tương tác với nền phía sau.',
        'Đổi cấp độ Shadow Elevation (Low / Medium / High) hoặc kéo Background Blur cho thẻ Frosted Glass.',
        'Đổi màu Token "Brand/Primary" sang Finio Teal (#0FBCB6) hoặc Focusly Indigo (#4F46E5) để thấy sức mạnh của Semantic Tokens (Ch.10.2).',
      ]}
      missions={[
        { id: 'cb1', label: 'Thử nghiệm Blend Modes (Multiply / Screen / Overlay)', done: testedBlend },
        { id: 'cb2', label: 'Điều chỉnh Shadow Elevation hoặc Glass Background Blur', done: testedElevation },
        { id: 'cb3', label: 'Cập nhật Semantic Token Brand/Primary đồng bộ 4 UI elements', done: editedToken },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Gradient, Blend & Glass */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            1. Gradient, Blend Mode & Frosted Glass (Ch.6)
          </h3>

          <div className="flex flex-wrap gap-1.5 text-xs">
            {(['linear', 'radial', 'conic'] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGradType(g)}
                className={`rounded-lg px-2.5 py-1 font-bold capitalize ${
                  gradType === g ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
                }`}
              >
                {g === 'conic' ? 'Angular' : g}
              </button>
            ))}
            <span className="mx-1 text-slate-300">|</span>
            {(['normal', 'multiply', 'screen', 'overlay'] as BlendMode[]).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => {
                  setBlend(b);
                  if (b !== 'normal') setTestedBlend(true);
                }}
                className={`rounded-lg px-2.5 py-1 font-bold capitalize ${
                  blend === b ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
                }`}
              >
                {b}
              </button>
            ))}
          </div>

          {/* Preview Stage */}
          <div
            className="relative h-48 rounded-2xl p-5 flex items-center justify-center overflow-hidden"
            style={{ background: bgGradient }}
          >
            <div
              className="absolute left-8 top-6 h-24 w-24 rounded-full bg-amber-300"
              style={{ mixBlendMode: blend }}
            />
            <div
              className="relative z-10 w-60 rounded-2xl border border-white/30 bg-white/25 p-4 text-white transition-all"
              style={{
                backdropFilter: `blur(${glassBlur}px)`,
                boxShadow: shadowMap[shadow],
              }}
            >
              <div className="text-xs font-extrabold">Frosted Glass Card</div>
              <div className="text-[11px] text-white/90 mt-1">
                Blend: {blend} • Shadow/{shadow} • Blur {glassBlur}px
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <div className="font-semibold mb-1">Shadow Elevation</div>
              <div className="flex gap-1">
                {(['low', 'medium', 'high'] as ShadowLevel[]).map((lv) => (
                  <button
                    key={lv}
                    type="button"
                    onClick={() => {
                      setShadow(lv);
                      setTestedElevation(true);
                    }}
                    className={`flex-1 rounded-lg py-1 font-bold capitalize ${
                      shadow === lv ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
                    }`}
                  >
                    {lv}
                  </button>
                ))}
              </div>
            </div>
            <label>
              <div className="flex justify-between font-semibold mb-1">
                <span>Background Blur</span>
                <span className="font-mono">{glassBlur}px</span>
              </div>
              <input
                type="range"
                min={0}
                max={24}
                value={glassBlur}
                onChange={(e) => {
                  setGlassBlur(Number(e.target.value));
                  setTestedElevation(true);
                }}
                className="w-full accent-indigo-600"
              />
            </label>
          </div>
        </div>

        {/* 2-Tier Semantic Token Editor */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            2. 2-Tier Semantic Token Live Updater (Ch.10.2)
          </h3>
          <p className="text-xs text-slate-500">
            Thay vì đổi tay từng nút/badge khi rebrand, chỉ cần đổi giá trị Token <code className="font-mono font-bold">Brand/Primary</code> — toàn bộ hệ thống tự đồng bộ!
          </p>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { name: 'Orbit Blue', hex: '#2563EB' },
              { name: 'Finio Teal', hex: '#0FBCB6' },
              { name: 'Focusly Indigo', hex: '#4F46E5' },
              { name: 'Serene Sage', hex: '#7FB5A0' },
              { name: 'Rose Accent', hex: '#E11D48' },
            ].map((p) => (
              <button
                key={p.hex}
                type="button"
                onClick={() => {
                  setBrandPrimary(p.hex);
                  setEditedToken(true);
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-bold ${
                  brandPrimary === p.hex
                    ? 'border-slate-900 dark:border-white ring-1 ring-slate-900 dark:ring-white'
                    : 'border-slate-200 dark:border-slate-700'
                }`}
              >
                <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: p.hex }} />
                <span>{p.name}</span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 space-y-2">
              <div className="text-[10px] font-mono text-slate-400">Primary Button</div>
              <button
                type="button"
                className="w-full rounded-lg py-2 text-xs font-bold text-white transition-colors"
                style={{ backgroundColor: brandPrimary }}
              >
                Xác nhận thanh toán
              </button>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 space-y-2">
              <div className="text-[10px] font-mono text-slate-400">Active Tab & Badge</div>
              <div className="flex items-center gap-2">
                <span
                  className="rounded-full px-2.5 py-0.5 text-[11px] font-bold text-white"
                  style={{ backgroundColor: brandPrimary }}
                >
                  PRO
                </span>
                <span
                  className="text-xs font-bold border-b-2 pb-0.5"
                  style={{ color: brandPrimary, borderColor: brandPrimary }}
                >
                  Tổng quan
                </span>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 space-y-2">
              <div className="text-[10px] font-mono text-slate-400">Progress Bar</div>
              <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div className="h-full w-3/4 rounded-full transition-colors" style={{ backgroundColor: brandPrimary }} />
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 space-y-2">
              <div className="text-[10px] font-mono text-slate-400">Focus Ring Input</div>
              <div
                className="rounded-lg border-2 px-2.5 py-1.5 text-xs text-slate-600 dark:text-slate-300"
                style={{ borderColor: brandPrimary }}
              >
                hello@studio.design
              </div>
            </div>
          </div>
        </div>
      </div>
    </LabShell>
  );
};
