import React, { useEffect, useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { LabShell } from './LabShell';

interface VisualTokensDraft {
  headingSize: number;
  bodySize: number;
  lineHeight: number;
  spacingUnit: 8 | 16 | 24 | 32;
  radius: number;
  accent: string;
  showBadBefore: boolean;
}

const DEFAULT_TOKENS: VisualTokensDraft = {
  headingSize: 28,
  bodySize: 15,
  lineHeight: 1.65,
  spacingUnit: 24,
  radius: 16,
  accent: '#4f46e5',
  showBadBefore: false,
};

const PALETTES = [
  { name: 'Indigo Trust (SaaS)', accent: '#4f46e5' },
  { name: 'Emerald Growth (Fintech)', accent: '#059669' },
  { name: 'Rose Creative (Media)', accent: '#e11d48' },
  { name: 'Amber Energy (EdTech)', accent: '#d97706' },
];

interface Lab6Props {
  isCompleted: boolean;
  savedDraft?: unknown;
  onSaveDraft: (draft: VisualTokensDraft) => void;
  onClearDraft: () => void;
  onComplete: () => void;
}

export const Lab6VisualDesignLab: React.FC<Lab6Props> = ({
  isCompleted,
  savedDraft,
  onSaveDraft,
  onClearDraft,
  onComplete,
}) => {
  const [tokens, setTokens] = useState<VisualTokensDraft>(() =>
    savedDraft && typeof savedDraft === 'object'
      ? { ...DEFAULT_TOKENS, ...(savedDraft as Partial<VisualTokensDraft>) }
      : DEFAULT_TOKENS,
  );
  const [touched, setTouched] = useState(false);
  const [toggledCompare, setToggledCompare] = useState(false);
  const [copied, setCopied] = useState(false);

  const update = (patch: Partial<VisualTokensDraft>) => {
    const next = { ...tokens, ...patch };
    setTokens(next);
    onSaveDraft(next);
    setTouched(true);
  };

  const cssSnippet = `:root {\n  /* 60-30-10 Color Tokens */\n  --color-bg-dominant: #f8fafc;\n  --color-surface-secondary: #ffffff;\n  --color-accent-primary: ${tokens.accent};\n\n  /* Typography & 8pt Grid Tokens */\n  --font-size-h2: ${tokens.headingSize}px;\n  --font-size-body: ${tokens.bodySize}px;\n  --line-height-body: ${tokens.lineHeight};\n  --space-card-padding: ${tokens.spacingUnit}px;\n  --radius-card: ${tokens.radius}px;\n}`;

  const copyCss = () => {
    navigator.clipboard?.writeText(cssSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  useEffect(() => {
    if (touched && toggledCompare && !isCompleted) {
      onComplete();
    }
  }, [touched, toggledCompare, isCompleted, onComplete]);

  const handleReset = () => {
    setTokens(DEFAULT_TOKENS);
    setTouched(false);
    setToggledCompare(false);
    onClearDraft();
  };

  return (
    <LabShell
      title="Lab 6: Live Visual Hierarchy & Design Tokens Studio"
      subtitle="Tinh chỉnh trực tiếp Type Scale, Line-height, 8pt Spacing và bảng màu 60-30-10 để thấy giao diện biến đổi tức thì và sinh bộ CSS Design Tokens chuẩn."
      isCompleted={isCompleted}
      onReset={handleReset}
      missions={[
        { id: 't1', label: 'Tinh chỉnh ít nhất 1 thông số Typography / Spacing / Màu sắc', done: touched },
        { id: 't2', label: 'Bật thử chế độ so sánh "Before (Rối mắt) vs. After (Chuẩn)"', done: toggledCompare },
      ]}
      hints={[
        'Kéo các thanh trượt ở cột trái để thấy Visual Hierarchy thay đổi trực tiếp trên thẻ sản phẩm bên phải.',
        'Bấm nút "So sánh Before (Chưa tối ưu)" để cảm nhận sự khác biệt rõ rệt khi thiếu khoảng trắng và phân cấp thị giác.',
      ]}
      exportFilename="lab6-design-tokens.css"
      getExportMarkdown={() => cssSnippet}
    >
      <div className="grid gap-6 lg:grid-cols-5 items-start">
        {/* Controls */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Bảng điều khiển Design Tokens</h3>
            <button
              type="button"
              onClick={() => {
                update({ showBadBefore: !tokens.showBadBefore });
                setToggledCompare(true);
              }}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold border ${
                tokens.showBadBefore
                  ? 'border-rose-500 bg-rose-600 text-white'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
              }`}
            >
              {tokens.showBadBefore ? 'Đang xem: Before (Tệ)' : 'So sánh Before (Tệ)'}
            </button>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span>Cỡ chữ Tiêu đề (Scale)</span>
              <span className="font-mono">{tokens.headingSize}px</span>
            </div>
            <input type="range" min={18} max={38} value={tokens.headingSize} onChange={(e) => update({ headingSize: Number(e.target.value) })} className="w-full accent-indigo-600" />
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span>Cỡ chữ Nội dung (Body)</span>
              <span className="font-mono">{tokens.bodySize}px</span>
            </div>
            <input type="range" min={13} max={19} value={tokens.bodySize} onChange={(e) => update({ bodySize: Number(e.target.value) })} className="w-full accent-indigo-600" />
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span>Line-height</span>
              <span className="font-mono">{tokens.lineHeight}</span>
            </div>
            <input type="range" min={1.1} max={2.0} step={0.05} value={tokens.lineHeight} onChange={(e) => update({ lineHeight: Number(e.target.value) })} className="w-full accent-indigo-600" />
          </div>

          <div>
            <div className="text-xs font-semibold mb-1.5">Padding theo 8pt Grid</div>
            <div className="grid grid-cols-4 gap-2">
              {([8, 16, 24, 32] as const).map((sp) => (
                <button
                  key={sp}
                  type="button"
                  onClick={() => update({ spacingUnit: sp })}
                  className={`rounded-lg py-1.5 font-mono text-xs font-bold border ${
                    tokens.spacingUnit === sp
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {sp}px
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span>Bo góc (Border Radius)</span>
              <span className="font-mono">{tokens.radius}px</span>
            </div>
            <input type="range" min={0} max={28} value={tokens.radius} onChange={(e) => update({ radius: Number(e.target.value) })} className="w-full accent-indigo-600" />
          </div>

          <div>
            <div className="text-xs font-semibold mb-1.5">10% Màu nhấn thương hiệu (Accent)</div>
            <div className="grid grid-cols-2 gap-2">
              {PALETTES.map((p) => (
                <button
                  key={p.accent}
                  type="button"
                  onClick={() => update({ accent: p.accent })}
                  className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs font-semibold ${
                    tokens.accent === p.accent
                      ? 'border-slate-900 dark:border-white ring-1 ring-slate-900 dark:ring-white'
                      : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <span className="h-3.5 w-3.5 rounded-full shrink-0" style={{ backgroundColor: p.accent }} />
                  <span className="truncate">{p.name.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Preview + CSS Output */}
        <div className="lg:col-span-3 space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-950/60 p-6">
            {tokens.showBadBefore ? (
              <div className="bg-yellow-200 border-4 border-pink-500 p-2 text-blue-800 space-y-1">
                <div className="text-sm font-bold uppercase">GÓI PRO NÂNG CAO — GIẢM 40% HÔM NAY</div>
                <div className="text-sm font-bold">299.000Đ/THÁNG — TẶNG KÈM 50GB LƯU TRỮ VÀ HỖ TRỢ 24/7 KHÔNG GIỚI HẠN SỐ THÀNH VIÊN TRONG NHÓM</div>
                <div className="flex gap-1">
                  <button type="button" className="bg-red-500 text-white px-2 py-1 text-xs font-bold">ĐĂNG KÝ NGAY</button>
                  <button type="button" className="bg-green-500 text-white px-2 py-1 text-xs font-bold">XEM CHI TIẾT</button>
                  <button type="button" className="bg-purple-500 text-white px-2 py-1 text-xs font-bold">SO SÁNH</button>
                </div>
              </div>
            ) : (
              <div
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg transition-all"
                style={{
                  padding: `${tokens.spacingUnit}px`,
                  borderRadius: `${tokens.radius}px`,
                }}
              >
                <span
                  className="inline-block rounded-full px-3 py-1 text-xs font-bold text-white mb-3"
                  style={{ backgroundColor: tokens.accent }}
                >
                  Phổ biến nhất • 60-30-10
                </span>
                <h4
                  className="font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight"
                  style={{ fontSize: `${tokens.headingSize}px` }}
                >
                  Gói Pro Cho Đội Sản Phẩm
                </h4>
                <p
                  className="mt-2.5 text-slate-600 dark:text-slate-300 max-w-prose"
                  style={{ fontSize: `${tokens.bodySize}px`, lineHeight: tokens.lineHeight }}
                >
                  Quản lý Design System, kiểm thử nguyên mẫu và đồng bộ Design Tokens trực tiếp giữa Figma và mã nguồn mà không cần cấu hình phức tạp.
                </p>
                <div className="mt-5 flex items-baseline gap-1.5">
                  <span className="text-3xl font-extrabold text-slate-900 dark:text-white font-mono">299.000đ</span>
                  <span className="text-xs text-slate-500">/ tháng</span>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    className="px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: tokens.accent,
                      borderRadius: `${Math.max(6, tokens.radius - 4)}px`,
                    }}
                  >
                    Bắt đầu dùng thử 14 ngày
                  </button>
                  <button
                    type="button"
                    className="px-4 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                  >
                    Xem so sánh tính năng
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Generated CSS Tokens */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900 text-slate-100 p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono font-bold text-indigo-300">CSS Design Tokens (Tự động sinh)</span>
              <button
                type="button"
                onClick={copyCss}
                className="inline-flex items-center gap-1 rounded-lg bg-slate-800 px-2.5 py-1 text-xs font-semibold text-slate-200 hover:bg-slate-700"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Đã copy' : 'Copy CSS'}</span>
              </button>
            </div>
            <pre className="overflow-x-auto text-xs font-mono text-emerald-300 leading-relaxed">{cssSnippet}</pre>
          </div>
        </div>
      </div>
    </LabShell>
  );
};
