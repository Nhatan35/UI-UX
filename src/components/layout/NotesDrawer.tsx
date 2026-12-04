import React, { useEffect, useState } from 'react';
import { StickyNote, X, Download } from 'lucide-react';
import { CHAPTERS } from '../../data/chapters';
import { downloadTextFile } from '../../utils/exportMarkdown';

interface NotesDrawerProps {
  open: boolean;
  onClose: () => void;
  activeNoteKey: string;
  notes: Record<string, string>;
  onUpdateNote: (noteKey: string, content: string) => void;
}

const EXTRA_NOTE_TARGETS: { key: string; label: string }[] = [
  { key: 'ux101-general', label: 'Track 2 — 101 UX Principles (Ghi chú nguyên tắc)' },
  { key: 'ux101-labs', label: 'Track 2 — 8 Phòng Lab 101 UX' },
  { key: 'figma-general', label: 'Track 3 — Figma Mastery (20 Chương & Phím tắt)' },
  { key: 'figma-projects', label: 'Track 3 — 4 Dự án Portfolio (Finio/Focusly/Orbit/Serene)' },
  { key: 'db-general', label: 'Track 4 — Database Design (13 Chương & Normalization)' },
  { key: 'db-labs', label: 'Track 4 — 8 Phòng Lab DB & SQL Tuning' },
  { key: 'db-casestudy', label: 'Track 4 — Case Study OLTP/DW & DB Capstone' },
  { key: 'be-general', label: 'Track 5 — Backend Engineering (12 Chương & System Design)' },
  { key: 'be-labs', label: 'Track 5 — 8 Phòng Lab Backend (Docker, Redis, ELK, Chaos)' },
  { key: 'be-capstone', label: 'Track 5 — Pizza Place v2 Capstone & Interview Prep' },
  { key: 'api-general', label: 'Track 6 — RESTful API Design (13 Chương, OAS 3.1, AI HAL)' },
  { key: 'api-labs', label: 'Track 6 — 8 Phòng Lab REST API (PATCH, CI/CD, JSON Schema)' },
  { key: 'api-capstone', label: 'Track 6 — Magic Items Store Capstone & API Governance' },
];

export const NotesDrawer: React.FC<NotesDrawerProps> = ({
  open,
  onClose,
  activeNoteKey,
  notes,
  onUpdateNote,
}) => {
  const [selectedId, setSelectedId] = useState<string>(activeNoteKey || '1');

  useEffect(() => {
    if (open && activeNoteKey) {
      setSelectedId(activeNoteKey);
    }
  }, [open, activeNoteKey]);

  if (!open) return null;

  const currentNote = notes[selectedId] || '';

  const exportAllNotes = () => {
    const lines = ['# Sổ Ghi Chú Học Tập — UI/UX, Figma & Database Master Studio\n'];
    for (const ch of CHAPTERS) {
      const content = notes[String(ch.id)]?.trim();
      if (content) {
        lines.push(`## Track 1 — ${ch.code}: ${ch.vietnameseTitle}\n\n${content}\n`);
      }
    }
    for (const extra of EXTRA_NOTE_TARGETS) {
      const content = notes[extra.key]?.trim();
      if (content) {
        lines.push(`## ${extra.label}\n\n${content}\n`);
      }
    }
    if (lines.length === 1) {
      lines.push('_Chưa có ghi chú nào được lưu._');
    }
    downloadTextFile('uiux-figma-master-notes.md', lines.join('\n'));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Sổ ghi chú cá nhân"
        className="flex h-full w-full max-w-md flex-col bg-white dark:bg-slate-900 shadow-2xl border-l border-slate-200 dark:border-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 px-5 py-4">
          <div className="flex items-center gap-2">
            <StickyNote className="h-5 w-5 text-amber-500" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Sổ Ghi Chú 6 Tracks
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng sổ ghi chú"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="border-b border-slate-200 dark:border-slate-800 px-5 py-3">
          <label
            htmlFor="note-chapter-select"
            className="block text-xs font-semibold text-slate-500 mb-1.5"
          >
            Chọn mục ghi chú (Tự đồng bộ theo Track đang học)
          </label>
          <select
            id="note-chapter-select"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
          >
            <optgroup label="Track 1 — Nền tảng UI/UX (Sonowal)">
              {CHAPTERS.map((ch) => (
                <option key={ch.id} value={String(ch.id)}>
                  {ch.code}: {ch.vietnameseTitle} {notes[String(ch.id)]?.trim() ? '•' : ''}
                </option>
              ))}
            </optgroup>
            <optgroup label="Track 2 – 6 — 101 UX, Figma, DB, Backend & REST API">
              {EXTRA_NOTE_TARGETS.map((item) => (
                <option key={item.key} value={item.key}>
                  {item.label} {notes[item.key]?.trim() ? '•' : ''}
                </option>
              ))}
            </optgroup>
          </select>
        </div>

        <div className="flex-1 p-5 flex flex-col">
          <label htmlFor="note-textarea" className="sr-only">
            Nội dung ghi chú
          </label>
          <textarea
            id="note-textarea"
            value={currentNote}
            onChange={(e) => onUpdateNote(selectedId, e.target.value)}
            placeholder="Ghi lại ý tâm đắc, phím tắt hay quên, hoặc ví dụ áp dụng vào dự án thực tế của bạn... (Tự động lưu cục bộ)"
            className="flex-1 w-full resize-none rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/50 p-4 text-sm leading-relaxed text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
          />
          <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
            <span>Tự động lưu cục bộ (v2)</span>
            <button
              type="button"
              onClick={exportAllNotes}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 font-semibold text-white hover:bg-indigo-700"
            >
              <Download className="h-3.5 w-3.5" /> Xuất tất cả (.md)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
