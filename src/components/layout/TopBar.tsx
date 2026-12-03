import React, { useRef } from 'react';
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
  BookOpen,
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

  const handleExport = () => {
    downloadTextFile(
      `uiux-studio-backup-${new Date().toISOString().slice(0, 10)}.json`,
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
    if (window.confirm('Bạn có chắc muốn xóa toàn bộ tiến độ học, điểm Quiz, ghi chú và bản nháp Lab để học lại từ đầu không?')) {
      onResetProgress();
      onNotify('Đã đặt lại toàn bộ tiến độ học tập.');
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md">
      <div className="flex h-15 items-center justify-between gap-2 px-3 sm:px-5">
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleMobileMenu}
            aria-label="Mở menu điều hướng"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={onNavigateHome}
            className="flex items-center gap-2.5 text-left group shrink-0"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm group-hover:bg-indigo-700 transition-colors">
              <BookOpen className="h-5 w-5" />
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight whitespace-nowrap">
                UI/UX & Figma Studio
              </div>
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap">
                3 Giáo Trình • Sonowal • 101 UX • Figma
              </div>
            </div>
          </button>
        </div>

        {/* Search trigger */}
        <button
          type="button"
          onClick={onOpenSearch}
          className="flex flex-1 min-w-0 max-w-md items-center justify-between gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 text-sm text-slate-500 dark:text-slate-300 hover:border-indigo-400 dark:hover:border-indigo-500 transition-colors"
        >
          <span className="flex items-center gap-2 min-w-0 truncate">
            <Search className="h-4 w-4 shrink-0" />
            <span className="truncate">Tìm bài học, 101 UX, Figma, thuật ngữ...</span>
          </span>
          <kbd className="hidden md:inline-flex shrink-0 whitespace-nowrap items-center rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-1.5 py-0.5 text-[11px] font-mono text-slate-500 dark:text-slate-300">
            Ctrl K
          </kbd>
        </button>

        {/* Utility controls */}
        <div className="flex items-center gap-1 sm:gap-1.5">
          {/* Font size switcher A- / A / A+ */}
          <div
            className="hidden md:flex items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-0.5"
            role="group"
            aria-label="Chỉnh cỡ chữ đọc bài"
          >
            {(['sm', 'md', 'lg'] as FontSizePref[]).map((sz, idx) => (
              <button
                key={sz}
                type="button"
                onClick={() => onSetFontSize(sz)}
                title={sz === 'sm' ? 'Cỡ chữ nhỏ' : sz === 'md' ? 'Cỡ chữ tiêu chuẩn' : 'Cỡ chữ lớn'}
                className={`px-2 py-1 text-xs font-semibold rounded-md transition-colors ${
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
            className="inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <StickyNote className="h-4 w-4 text-amber-500" />
            <span className="hidden xl:inline">Ghi chú</span>
          </button>

          <button
            type="button"
            onClick={onToggleFocus}
            title={progress.preferences.focusMode ? 'Thoát chế độ tập trung' : 'Chế độ đọc tập trung (ẩn sidebar)'}
            className={`hidden lg:inline-flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
              progress.preferences.focusMode
                ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {progress.preferences.focusMode ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => onSetTheme(progress.preferences.theme === 'dark' ? 'light' : 'dark')}
            title="Đổi giao diện Sáng / Tối"
            aria-label="Đổi giao diện Sáng / Tối"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {progress.preferences.theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Backup / Restore / Reset compact icons */}
          <div className="hidden sm:flex items-center border-l border-slate-200 dark:border-slate-700 pl-1.5 ml-0.5 gap-0.5">
            <button
              type="button"
              onClick={handleExport}
              title="Sao lưu tiến độ (.json)"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              <Download className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title="Khôi phục tiến độ (.json)"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800"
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
