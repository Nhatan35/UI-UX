import React, { useEffect, useState } from 'react';
import { Keyboard, Flame, Eye, CheckCircle2 } from 'lucide-react';
import { ALL_FIGMA_SHORTCUTS } from '../../../data/figma';
import { LabShell } from '../../labs/LabShell';

interface FigmaLab7Props {
  isCompleted: boolean;
  bestStreak: number;
  onComplete: () => void;
  onUpdateStreak: (streak: number) => void;
  onGameActiveChange: (active: boolean) => void;
}

interface InspectTarget {
  id: string;
  name: string;
  size: string;
  spacing: string;
  colorHex: string;
  colorRgb: string;
  css: string;
  exportTip: string;
}

const FINIO_INSPECT_ITEMS: InspectTarget[] = [
  {
    id: 'balance',
    name: 'Balance Card (Auto Layout)',
    size: '361 × 180 px • Radius 16px',
    spacing: 'Padding 24px • Margin Bottom 24px (8pt grid)',
    colorHex: '#1A2736',
    colorRgb: 'rgb(26, 39, 54)',
    css: 'background: #1A2736; border-radius: 16px; padding: 24px;',
    exportTip: 'Code bằng CSS thuần — KHÔNG xuất ảnh PNG!',
  },
  {
    id: 'bell',
    name: 'Notification Bell Icon (Vector)',
    size: '24 × 24 px',
    spacing: 'Top 16px • Right 16px',
    colorHex: '#0FBCB6',
    colorRgb: 'rgb(15, 188, 182)',
    css: 'width: 24px; height: 24px; color: #0FBCB6;',
    exportTip: 'Xuất SVG (vector sắc nét mọi màn hình, nhẹ <1KB).',
  },
  {
    id: 'tx',
    name: 'Transaction Row (Component)',
    size: '361 × 64 px • Gap 12px',
    spacing: 'Padding 12px 16px',
    colorHex: '#2ECC71',
    colorRgb: 'rgb(46, 204, 113)',
    css: 'display: flex; align-items: center; justify-content: space-between; height: 64px;',
    exportTip: 'Khung hàng & chữ code bằng CSS Flexbox; icon danh mục xuất SVG (nếu có avatar ảnh chụp mới xuất PNG @2x/@3x hoặc WebP).',
  },
];

export const FigmaLab7ShortcutAndInspect: React.FC<FigmaLab7Props> = ({
  isCompleted,
  bestStreak,
  onComplete,
  onUpdateStreak,
  onGameActiveChange,
}) => {
  const [os, setOs] = useState<'win' | 'mac'>('win');
  const [playing, setPlaying] = useState(false);
  const [idx, setIdx] = useState(0);
  const [streak, setStreak] = useState(0);
  const [feedback, setFeedback] = useState<string>('');

  const [selectedInspect, setSelectedInspect] = useState<InspectTarget>(FINIO_INSPECT_ITEMS[0]);
  const [inspectedIds, setInspectedIds] = useState<string[]>(['balance']);
  const [showAnnotations, setShowAnnotations] = useState(true);

  const currentShortcut = ALL_FIGMA_SHORTCUTS[idx % ALL_FIGMA_SHORTCUTS.length];

  useEffect(() => {
    onGameActiveChange(playing);
    return () => onGameActiveChange(false);
  }, [playing, onGameActiveChange]);

  useEffect(() => {
    if (!playing) return;
    const handler = (e: KeyboardEvent) => {
      if (['Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) return;
      e.preventDefault();
      const key = e.key.toLowerCase();
      const needShift = Boolean(currentShortcut.requireShift);
      const needMod = Boolean(currentShortcut.requireMod);
      const needAlt = Boolean(currentShortcut.requireAlt);

      const hasMod = e.ctrlKey || e.metaKey;
      const keyMatches = key === currentShortcut.keyCode || e.code === `Digit${currentShortcut.keyCode}` || e.code === `Key${currentShortcut.keyCode.toUpperCase()}`;

      if (
        keyMatches &&
        e.shiftKey === needShift &&
        hasMod === needMod &&
        e.altKey === needAlt
      ) {
        const nextStreak = streak + 1;
        setStreak(nextStreak);
        onUpdateStreak(nextStreak);
        setFeedback(`✅ Chính xác! (${os === 'mac' ? currentShortcut.mac : currentShortcut.win})`);
        setIdx((i) => (i + 1) % ALL_FIGMA_SHORTCUTS.length);
      } else {
        setStreak(0);
        setFeedback(
          `❌ Chưa khớp — Đáp án đúng là ${os === 'mac' ? currentShortcut.mac : currentShortcut.win}. Thử lại nhé!`,
        );
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [playing, currentShortcut, streak, os, onUpdateStreak]);

  const reachedStreak3 = streak >= 3 || bestStreak >= 3;
  const inspectedAll = inspectedIds.length >= 3;
  const allDone = reachedStreak3 && inspectedAll;

  useEffect(() => {
    if (allDone && !isCompleted) onComplete();
  }, [allDone, isCompleted, onComplete]);

  const pickInspect = (item: InspectTarget) => {
    setSelectedInspect(item);
    setInspectedIds((prev) => (prev.includes(item.id) ? prev : [...prev, item.id]));
  };

  const reset = () => {
    setPlaying(false);
    setIdx(0);
    setStreak(0);
    setFeedback('');
    setSelectedInspect(FINIO_INSPECT_ITEMS[0]);
    setInspectedIds(['balance']);
  };

  return (
    <LabShell
      title="Figma Lab 7: Live Shortcut Trainer & Dev Handoff Inspect Mode"
      subtitle="Chapter 3, 14 & 15: Luyện phản xạ bàn phím thật với 16 phím tắt cốt lõi (Mac/Windows) và thực hành đọc thông số Dev Mode (W/H, 8pt spacing, HEX/RGB, CSS, SVG vs. PNG@2x) trên Finio."
      isCompleted={isCompleted}
      onReset={reset}
      exportFilename="figma-lab7-handoff.md"
      getExportMarkdown={() =>
        `# Figma Handoff & Shortcut Report\n- Best Shortcut Streak: ${Math.max(bestStreak, streak)}\n- Elements Inspected: ${inspectedIds.length}/3\n`
      }
      hints={[
        'Bấm "Bắt đầu luyện phím tắt" rồi nhấn phím thật trên bàn phím (hoặc bấm nút "Giả lập phím đúng" nếu dùng điện thoại/tablet) để đạt streak ≥ 3.',
        'Trong khung Finio Dev Handoff bên phải, bấm lần lượt vào cả 3 thành phần (Balance Card, Bell Icon, Transaction Row) để soi đủ thông số bàn giao.',
      ]}
      missions={[
        { id: 'si1', label: `Đạt chuỗi ≥ 3 phím tắt đúng liên tiếp (Kỷ lục: ${Math.max(bestStreak, streak)})`, done: reachedStreak3 },
        { id: 'si2', label: `Soi đủ 3 thành phần trong Finio Dev Handoff (${inspectedIds.length}/3)`, done: inspectedAll },
      ]}
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Part 1: Shortcut Trainer */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
              <Keyboard className="h-4 w-4 text-emerald-600" /> 1. Figma Shortcut Trainer (16 phím)
            </div>
            <div className="flex rounded-lg bg-slate-100 dark:bg-slate-800 p-0.5 text-xs">
              <button
                type="button"
                onClick={() => setOs('win')}
                className={`rounded-md px-2 py-1 font-bold ${os === 'win' ? 'bg-indigo-600 text-white' : ''}`}
              >
                Windows
              </button>
              <button
                type="button"
                onClick={() => setOs('mac')}
                className={`rounded-md px-2 py-1 font-bold ${os === 'mac' ? 'bg-indigo-600 text-white' : ''}`}
              >
                macOS
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 px-4 py-2.5 text-xs">
            <span className="inline-flex items-center gap-1.5 font-bold text-amber-800 dark:text-amber-300">
              <Flame className="h-4 w-4" /> Chuỗi hiện tại: {streak}
            </span>
            <span className="font-mono font-bold text-slate-600 dark:text-slate-300">
              Kỷ lục: {Math.max(bestStreak, streak)}
            </span>
          </div>

          <div className="rounded-2xl bg-slate-950 text-white p-5 text-center space-y-3">
            <div className="text-[11px] uppercase tracking-wider text-slate-400">
              Lệnh cần bấm ({idx + 1}/{ALL_FIGMA_SHORTCUTS.length})
            </div>
            <div className="text-base font-extrabold text-emerald-300">{currentShortcut.action}</div>
            <div className="text-xs text-slate-400">
              Gợi ý: <kbd className="rounded bg-slate-800 px-2 py-0.5 font-mono text-amber-300">{os === 'mac' ? currentShortcut.mac : currentShortcut.win}</kbd>
            </div>

            <div className="flex flex-wrap justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                  playing ? 'bg-rose-600 hover:bg-rose-700' : 'bg-emerald-600 hover:bg-emerald-700'
                }`}
              >
                {playing ? 'Tạm dừng bắt phím' : 'Bắt đầu luyện phím tắt thật'}
              </button>
              <button
                type="button"
                onClick={() => {
                  const next = streak + 1;
                  setStreak(next);
                  onUpdateStreak(next);
                  setFeedback(`✅ Đã ghi nhận ${os === 'mac' ? currentShortcut.mac : currentShortcut.win}`);
                  setIdx((i) => (i + 1) % ALL_FIGMA_SHORTCUTS.length);
                }}
                className="rounded-xl bg-white/10 hover:bg-white/20 px-3 py-2 text-xs font-semibold"
              >
                Bấm thử trên màn hình →
              </button>
            </div>

            {playing && (
              <div className="text-[11px] text-emerald-300">
                🟢 Đang lắng nghe bàn phím thật (phím tắt toàn cục của app đã tự động tạm tắt).
              </div>
            )}
            {feedback && <div className="text-xs font-semibold text-amber-200">{feedback}</div>}
          </div>
        </div>

        {/* Part 2: Finio Dev Handoff Inspect */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
              <Eye className="h-4 w-4 text-indigo-600" /> 2. Dev Handoff Inspect Mode (Finio)
            </div>
            <button
              type="button"
              onClick={() => setShowAnnotations((s) => !s)}
              className="rounded-lg bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-[11px] font-bold"
            >
              Annotations: {showAnnotations ? 'ON' : 'OFF'}
            </button>
          </div>

          {/* Finio mini dark screen */}
          <div className="rounded-2xl bg-[#0F1923] p-4 text-white space-y-3 border border-slate-700">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-300">Good morning, Alex</span>
              <button
                type="button"
                onClick={() => pickInspect(FINIO_INSPECT_ITEMS[1])}
                className={`relative rounded-lg px-2 py-1 text-xs font-bold border ${
                  selectedInspect.id === 'bell' ? 'border-[#0FBCB6] bg-[#0FBCB6]/20' : 'border-slate-700'
                }`}
              >
                🔔 Bell (24×24)
              </button>
            </div>

            <button
              type="button"
              onClick={() => pickInspect(FINIO_INSPECT_ITEMS[0])}
              className={`w-full rounded-2xl bg-[#1A2736] p-4 text-left border-2 transition-all ${
                selectedInspect.id === 'balance' ? 'border-[#0FBCB6]' : 'border-transparent hover:border-slate-600'
              }`}
            >
              <div className="text-[10px] uppercase text-[#8A9BB0]">Total Balance</div>
              <div className="text-xl font-extrabold mt-0.5">$12,480.00</div>
              {showAnnotations && (
                <div className="mt-1 text-[10px] font-mono text-[#0FBCB6]">
                  📌 Radius 16px • Padding 24px
                </div>
              )}
            </button>

            <button
              type="button"
              onClick={() => pickInspect(FINIO_INSPECT_ITEMS[2])}
              className={`w-full flex items-center justify-between rounded-xl bg-[#1A2736]/80 px-3.5 py-2.5 text-xs border-2 transition-all ${
                selectedInspect.id === 'tx' ? 'border-[#0FBCB6]' : 'border-transparent hover:border-slate-600'
              }`}
            >
              <span>Salary Deposit</span>
              <span className="font-mono font-bold text-[#2ECC71]">+$4,200.00</span>
            </button>
          </div>

          {/* Inspect Specs Panel */}
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-3.5 space-y-1.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-indigo-700 dark:text-indigo-300">{selectedInspect.name}</span>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600">
                <CheckCircle2 className="h-3.5 w-3.5" /> Đã soi ({inspectedIds.length}/3)
              </span>
            </div>
            <div><strong>Kích thước:</strong> <span className="font-mono">{selectedInspect.size}</span></div>
            <div><strong>Spacing:</strong> <span className="font-mono">{selectedInspect.spacing}</span></div>
            <div><strong>Màu sắc:</strong> <span className="font-mono">{selectedInspect.colorHex} / {selectedInspect.colorRgb}</span></div>
            <div className="rounded-lg bg-slate-950 text-emerald-300 p-2 font-mono text-[11px]">
              {selectedInspect.css}
            </div>
            <div className="text-[11px] text-amber-700 dark:text-amber-300 font-semibold">
              💡 Export chuẩn (Ch.14): {selectedInspect.exportTip}
            </div>
          </div>
        </div>
      </div>
    </LabShell>
  );
};
