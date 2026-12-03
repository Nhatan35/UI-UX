import React, { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Circle,
  FlaskConical,
  Link2,
  XCircle,
} from 'lucide-react';
import { UX101_GROUPS, UX101_LABS, getPrinciplesByGroup } from '../../data/ux101';
import type { FontSizePref, LearningProgressState } from '../../types/curriculum';

interface Ux101GroupReaderProps {
  groupId: string;
  highlightId?: number;
  progress: LearningProgressState;
  fontSize: FontSizePref;
  onNavigate: (hash: string) => void;
  onToggleMastered: (id: number) => void;
  onToggleBookmark: (id: number) => void;
}

export const Ux101GroupReader: React.FC<Ux101GroupReaderProps> = ({
  groupId,
  highlightId,
  progress,
  fontSize,
  onNavigate,
  onToggleMastered,
  onToggleBookmark,
}) => {
  useEffect(() => {
    if (!highlightId) return;
    const scrollTarget = () => {
      const el = document.getElementById(`ux-principle-${highlightId}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    const raf = requestAnimationFrame(scrollTarget);
    const t = setTimeout(scrollTarget, 260);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
    };
  }, [groupId, highlightId]);
  const groupIdx = UX101_GROUPS.findIndex((g) => g.id === groupId);
  const group = UX101_GROUPS[groupIdx >= 0 ? groupIdx : 0];
  const prevGroup = groupIdx > 0 ? UX101_GROUPS[groupIdx - 1] : null;
  const nextGroup = groupIdx >= 0 && groupIdx < UX101_GROUPS.length - 1 ? UX101_GROUPS[groupIdx + 1] : null;
  const principles = getPrinciplesByGroup(group.id);
  const recommendedLab = UX101_LABS.find((l) => l.id === group.recommendedLabId);

  const masteredInGroup = principles.filter((p) => progress.ux101MasteredIds.includes(p.id)).length;
  const bodyTextClass =
    fontSize === 'lg' ? 'text-base' : fontSize === 'sm' ? 'text-xs' : 'text-sm';

  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-14">
      {/* Header */}
      <div className="rounded-3xl border border-amber-200 dark:border-amber-900/60 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onNavigate('#/ux101')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Quay lại tổng quan 101 UX
          </button>
          <span className="rounded-full bg-amber-100 dark:bg-amber-950/60 px-3 py-1 text-xs font-mono font-bold text-amber-800 dark:text-amber-300">
            Nhóm {group.order}/15 • {group.rangeLabel} • Đã nắm {masteredInGroup}/{principles.length}
          </span>
        </div>

        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {group.vietnameseTitle}
          </h1>
          <p className="text-sm font-medium text-slate-400">{group.title}</p>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {group.summary}
          </p>
        </div>

        {recommendedLab && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 p-4">
            <div className="min-w-0">
              <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                🧪 Phòng Lab tương ứng với nhóm này
              </div>
              <div className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                {recommendedLab.title}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate(`#/ux101/lab/${recommendedLab.id}`)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 shrink-0"
            >
              <FlaskConical className="h-4 w-4" /> Mở Lab {recommendedLab.id}
            </button>
          </div>
        )}
      </div>

      {/* Principle Cards */}
      <div className="space-y-4">
        {principles.map((p) => {
          const mastered = progress.ux101MasteredIds.includes(p.id);
          const bookmarked = progress.ux101BookmarkedIds.includes(p.id);
          const isHighlighted = highlightId === p.id;

          return (
            <article
              key={p.id}
              id={`ux-principle-${p.id}`}
              className={`rounded-2xl border p-5 sm:p-6 transition-all bg-white dark:bg-slate-900 ${
                isHighlighted
                  ? 'border-amber-500 ring-2 ring-amber-400/70 shadow-lg'
                  : mastered
                  ? 'border-emerald-300 dark:border-emerald-800/80'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="rounded-lg bg-amber-600 px-2.5 py-0.5 font-mono text-xs font-extrabold text-white">
                      {p.code}
                    </span>
                    <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                      {p.englishTitle}
                    </h2>
                  </div>
                  <p className="text-sm font-semibold text-amber-700 dark:text-amber-400">
                    {p.vietnameseTitle}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(p.id)}
                    className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                      bookmarked
                        ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
                        : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Bookmark className="h-3.5 w-3.5" /> {bookmarked ? 'Đã lưu' : 'Lưu'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleMastered(p.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-colors ${
                      mastered
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
                    }`}
                  >
                    {mastered ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" /> Đã nắm vững
                      </>
                    ) : (
                      <>
                        <Circle className="h-3.5 w-3.5" /> Đánh dấu đã nắm
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className={`mt-4 space-y-3 ${bodyTextClass} leading-relaxed`}>
                <p className="text-slate-700 dark:text-slate-200">
                  <strong className="text-slate-900 dark:text-white">Quy tắc cốt lõi: </strong>
                  {p.rule}
                </p>

                <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/70 p-3.5 text-slate-700 dark:text-slate-300">
                  <strong className="text-indigo-700 dark:text-indigo-300">📌 Ví dụ thực tế (Will Grant): </strong>
                  {p.example}
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/70 dark:bg-rose-950/25 p-3.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-rose-700 dark:text-rose-300 mb-1">
                      <XCircle className="h-4 w-4" /> Bad UX (Nên tránh)
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      {p.badUx}
                    </p>
                  </div>
                  <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/25 p-3.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 mb-1">
                      <CheckCircle2 className="h-4 w-4" /> Good UX (Chuẩn thực chiến)
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      {p.goodUx}
                    </p>
                  </div>
                </div>

                {p.crossLink && (
                  <button
                    type="button"
                    onClick={() => onNavigate(p.crossLink!.targetHash)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 px-3 py-1.5 text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/50"
                  >
                    <Link2 className="h-3.5 w-3.5" /> Liên kết liên môn: {p.crossLink.label}
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Prev / Next group nav */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
        {prevGroup ? (
          <button
            type="button"
            onClick={() => onNavigate(`#/ux101/group/${prevGroup.id}`)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-4 w-4" /> Nhóm trước: {prevGroup.title} ({prevGroup.rangeLabel})
          </button>
        ) : (
          <div />
        )}
        {nextGroup ? (
          <button
            type="button"
            onClick={() => onNavigate(`#/ux101/group/${nextGroup.id}`)}
            className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-amber-700"
          >
            Nhóm tiếp: {nextGroup.title} ({nextGroup.rangeLabel}) <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('#/ux101/quiz')}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-700"
          >
            Chinh phục Quiz 30 câu 101 UX <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
};
