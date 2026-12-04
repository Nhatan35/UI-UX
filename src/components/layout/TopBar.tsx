import React, { useEffect, useRef, useState } from 'react';
import {
  Search,
  Sun,
  Moon,
  StickyNote,
  Maximize2,
  Minimize2,
  Menu,
  Download,
  Upload,
  RotateCcw,
  GraduationCap,
  Timer,
  Pause,
  Play,
} from 'lucide-react';
import type { FontSizePref, LearningProgressState, ThemePref } from '../../types/curriculum';
import { downloadTextFile } from '../../utils/exportMarkdown';

interface TopBarProps {
  progress: LearningProgressState;
  onToggleMobileMenu: () => void;
  onOpenSearch: () => void;
  onOpenNotes: () => void;
  onSetTheme: (theme: ThemePref) => void;
  onSetFontSize: (size: FontSizePref) => void;
  onToggleFocus: () => void;
  onImportJson: (raw: string) => { ok: boolean; error?: string };
  onResetProgress: () => void;
  onNavigateHome: () => void;
  onNotify: (msg: string) => void;
}

const FOCUS_DURATION_SEC = 25 * 60;

export const TopBar: React.FC<TopBarProps> = ({
  progress,
  onToggleMobileMenu,
  onOpenSearch,
  onOpenNotes,
  onSetTheme,
  onSetFontSize,
  onToggleFocus,
  onImportJson,
  onResetProgress,
  onNavigateHome,
  onNotify,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [secondsLeft, setSecondsLeft] = useState(FOCUS_DURATION_SEC);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          onNotify('🎉 Hoàn thành 1 phiên tập trung 25 phút! Nghỉ mắt 5 phút nhé.');
          return FOCUS_DURATION_SEC;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, onNotify]);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleExport = () => {
    downloadTextFile(
      `mastery-studio-backup-${new Date().toISOString().slice(0, 10)}.json`,
      JSON.stringify(progress, null, 2),
      'application/json;charset=utf-8',
    );
    onNotify('Đã xuất file sao lưu tiến độ (.json).');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = onImportJson(String(reader.result || ''));
      onNotify(res.ok ? 'Đã khôi phục tiến độ học tập thành công!' : res.error || 'Import thất bại.');
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleReset = () => {
    if (
      window.confirm(
        'Bạn có chắc muốn xóa toàn bộ tiến độ học, điểm Quiz, ghi chú và bản nháp Lab để học lại từ đầu không?',
      )
    ) {
      onResetProgress();
      onNotify('Đã đặt lại toàn bộ tiến độ học tập.');
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/80 dark:border-slate-800/90 bg-white/85 dark:bg-slate-950/85 backdrop-blur-xl">
      <div className="flex h-15 items-center justify-between gap-2.5 px-3 sm:px-5">
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleMobileMenu}
            aria-label="Mở menu điều hướng"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-slate-600 hover:bg-stone-100 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={onNavigateHome}
            className="flex items-center gap-2.5 text-left group shrink-0"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 via-violet-600 to-cyan-600 text-white shadow-sm shadow-indigo-500/20 group-hover:scale-[1.03] transition-transform">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight whitespace-nowrap">
                Full-Stack Product Studio
              </div>
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap">
                6 Giáo Trình • UX • 101 UX • Figma • DB • Backend • REST API
              </div>
            </div>
          </button>
        </div>

        {/* Airy Search Pill */}
        <button
          type="button"
          onClick={onOpenSearch}
          className="flex flex-1 min-w-0 max-w-md items-center justify-between gap-2 rounded-full border border-stone-200 dark:border-slate-700/80 bg-stone-100/70 dark:bg-slate-900/80 px-3.5 py-1.5 text-sm text-slate-500 dark:text-slate-300 hover:border-indigo-400 hover:bg-white dark:hover:bg-slate-800 transition-all"
        >
          <span className="flex items-center gap-2 min-w-0 truncate">
            <Search className="h-4 w-4 shrink-0 text-slate-400" />
            <span className="truncate text-xs sm:text-sm">Tìm bài học, UX, Figma, SQL, Docker, OpenAPI...</span>
          </span>
          <kbd className="hidden md:inline-flex shrink-0 whitespace-nowrap items-center rounded-full border border-stone-300/80 dark:border-slate-600 bg-white dark:bg-slate-800 px-2 py-0.5 text-[10px] font-mono font-semibold text-slate-500 dark:text-slate-300">
            Ctrl K
          </kbd>
        </button>

        {/* Utility controls */}
        <div className="flex items-center gap-1 sm:gap-1.5">
          {/* Built-in Study Focus Pomodoro Pill */}
          <div
            className={`hidden xl:flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold transition-all ${
              timerRunning
                ? 'border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                : 'border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300'
            }`}
          >
            <Timer className={`h-3.5 w-3.5 ${timerRunning ? 'text-emerald-600 animate-pulse' : 'text-slate-400'}`} />
            <span className="font-mono text-[11px] font-bold tabular-nums">{formatTimer(secondsLeft)}</span>
            <button
              type="button"
              onClick={() => setTimerRunning((r) => !r)}
              title={timerRunning ? 'Tạm dừng phiên tập trung' : 'Bắt đầu phiên học tập trung 25 phút'}
              aria-label={timerRunning ? 'Tạm dừng đồng hồ học' : 'Bắt đầu đồng hồ học 25 phút'}
              className="ml-0.5 rounded-full p-0.5 hover:bg-black/5 dark:hover:bg-white/10"
            >
              {timerRunning ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            </button>
            {secondsLeft !== FOCUS_DURATION_SEC && (
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setSecondsLeft(FOCUS_DURATION_SEC);
                }}
                title="Đặt lại 25:00"
                className="rounded-full p-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-white"
              >
                <RotateCcw className="h-3 w-3" />
              </button>
            )}
          </div>

          {/* Font size switcher A- / A / A+ */}
          <div
            className="hidden md:flex items-center rounded-xl border border-stone-200 dark:border-slate-700 bg-stone-100/70 dark:bg-slate-900 p-0.5"
            role="group"
            aria-label="Chỉnh cỡ chữ đọc bài"
          >
            {(['sm', 'md', 'lg'] as FontSizePref[]).map((sz, idx) => (
              <button
                key={sz}
                type="button"
                onClick={() => onSetFontSize(sz)}
                title={sz === 'sm' ? 'Cỡ chữ nhỏ' : sz === 'md' ? 'Cỡ chữ tiêu chuẩn' : 'Cỡ chữ lớn'}
                className={`px-2 py-1 text-xs font-semibold rounded-lg transition-colors ${
                  progress.preferences.fontSize === sz
                    ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {idx === 0 ? 'A-' : idx === 1 ? 'A' : 'A+'}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenNotes}
            title="Sổ ghi chú cá nhân"
            className="inline-flex h-9 items-center gap-1.5 rounded-xl px-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors"
          >
            <StickyNote className="h-4 w-4 text-amber-500" />
            <span className="hidden lg:inline">Ghi chú</span>
          </button>

          <button
            type="button"
            onClick={onToggleFocus}
            title={progress.preferences.focusMode ? 'Thoát chế độ tập trung' : 'Chế độ đọc tập trung (ẩn sidebar)'}
            className={`hidden lg:inline-flex h-9 items-center gap-1.5 rounded-xl px-2.5 text-xs font-semibold transition-colors ${
              progress.preferences.focusMode
                ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300'
                : 'text-slate-600 hover:bg-stone-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {progress.preferences.focusMode ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            <span className="hidden 2xl:inline">{progress.preferences.focusMode ? 'Hiện menu' : 'Tập trung'}</span>
          </button>

          <button
            type="button"
            onClick={() => onSetTheme(progress.preferences.theme === 'dark' ? 'light' : 'dark')}
            title="Đổi giao diện Sáng / Tối"
            aria-label="Đổi giao diện Sáng / Tối"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-slate-600 hover:bg-stone-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
          >
            {progress.preferences.theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          {/* Backup / Restore / Reset compact icons */}
          <div className="hidden sm:flex items-center border-l border-stone-200 dark:border-slate-700 pl-1.5 ml-0.5 gap-0.5">
            <button
              type="button"
              onClick={handleExport}
              title="Sao lưu tiến độ (.json)"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-stone-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              <Download className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title="Khôi phục tiến độ (.json)"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-stone-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              <Upload className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleReset}
              title="Đặt lại toàn bộ tiến độ"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-rose-50 hover:text-rose-600 dark:text-slate-400 dark:hover:bg-rose-950/50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
            <input ref={fileInputRef} type="file" accept="application/json" onChange={handleFileChange} className="hidden" />
          </div>
        </div>
      </div>
    </header>
  );
};
