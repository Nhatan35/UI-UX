import React, { useMemo, useState } from 'react';
import {
  Sparkles,
  Search,
  FlaskConical,
  HelpCircle,
  CheckCircle2,
  Bookmark,
  ArrowRight,
  Circle,
} from 'lucide-react';
import { ALL_UX101_PRINCIPLES, UX101_GROUPS, UX101_LABS, getPrinciplesByGroup } from '../../data/ux101';
import type { LearningProgressState } from '../../types/curriculum';

interface Ux101OverviewProps {
  progress: LearningProgressState;
  onNavigate: (hash: string) => void;
  onToggleMastered: (id: number) => void;
  onToggleBookmark: (id: number) => void;
}

export const Ux101Overview: React.FC<Ux101OverviewProps> = ({
  progress,
  onNavigate,
  onToggleMastered,
  onToggleBookmark,
}) => {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'todo' | 'bookmarked'>('all');

  const masteredCount = progress.ux101MasteredIds.length;
  const totalCount = ALL_UX101_PRINCIPLES.length; // 102
  const pct = Math.round((masteredCount / totalCount) * 100);

  const filteredPrinciples = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_UX101_PRINCIPLES.filter((p) => {
      if (filter === 'todo' && progress.ux101MasteredIds.includes(p.id)) return false;
      if (filter === 'bookmarked' && !progress.ux101BookmarkedIds.includes(p.id)) return false;
      if (!q) return true;
      return `${p.code} ${p.englishTitle} ${p.vietnameseTitle} ${p.rule} ${p.example}`
        .toLowerCase()
        .includes(q);
    });
  }, [query, filter, progress.ux101MasteredIds, progress.ux101BookmarkedIds]);

  const showQuickSearchList = query.trim().length > 0 || filter !== 'all';

  return (
    <div className="mx-auto max-w-6xl space-y-8 pb-12">
      {/* Hero */}
      <section className="rounded-3xl bg-gradient-to-br from-amber-600 via-orange-600 to-rose-700 p-6 sm:p-8 text-white shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
              <Sparkles className="h-3.5 w-3.5 text-amber-200" />
              <span>Track 2 • Will Grant (2nd Ed., Packt) • 15 Nhóm • 101+1 Nguyên Tắc • 8 Phòng Lab</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              101 UX Principles — Từ Lý Thuyết Đến Phản Xạ Chữa Bệnh Giao Diện
            </h1>
            <p className="text-sm sm:text-base text-amber-50/95 leading-relaxed">
              Mỗi nguyên tắc đi kèm quy tắc hành động, ví dụ thực tế (Stripe, Amazon, NHS, Dropbox...), so sánh Bad UX ❌ vs. Good UX ✅ và 8 Phòng Lab tương tác để bạn tự tay trải nghiệm nỗi đau người dùng trước khi sửa.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('#/ux101/group/ux-field')}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-amber-800 hover:bg-amber-50 transition-colors"
              >
                <span>Bắt đầu Nhóm 1 (#01–#07)</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('#/ux101/lab/2')}
                className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-white/25 transition-colors"
              >
                <FlaskConical className="h-4 w-4" />
                <span>Thử ngay Controls Torture Lab</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('#/ux101/quiz')}
                className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-white/25 transition-colors"
              >
                <HelpCircle className="h-4 w-4" />
                <span>Quiz Tình Huống (30 câu)</span>
              </button>
            </div>
          </div>

          <div className="shrink-0 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-5 w-full lg:w-72">
            <div className="flex items-center justify-between text-xs font-semibold text-amber-100">
              <span>Độ thành thạo 101+1 UX</span>
              <span className="font-mono text-base font-bold text-white">{pct}%</span>
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/20">
              <div className="h-full rounded-full bg-emerald-300 transition-all" style={{ width: `${pct}%` }} />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-white/10 p-2">
                <div className="font-mono text-sm font-bold">{masteredCount}/{totalCount}</div>
                <div className="text-[10px] text-amber-100">Đã nắm</div>
              </div>
              <div className="rounded-xl bg-white/10 p-2">
                <div className="font-mono text-sm font-bold">{progress.ux101CompletedLabs.length}/8</div>
                <div className="text-[10px] text-amber-100">UX Labs</div>
              </div>
              <div className="rounded-xl bg-white/10 p-2">
                <div className="font-mono text-sm font-bold">
                  {progress.ux101QuizResult ? `${progress.ux101QuizResult.bestScore}/${progress.ux101QuizResult.total}` : '—'}
                </div>
                <div className="text-[10px] text-amber-100">Quiz</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instant Filter & Search across all 102 principles */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tra cứu nhanh 101+1 nguyên tắc (VD: #18, Slider, Password, Cookie, Modal, Dark Pattern)..."
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 pl-10 pr-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400"
            />
          </div>
          <div className="flex gap-1.5">
            {(
              [
                ['all', `Tất cả (${totalCount})`],
                ['todo', `Chưa nắm (${totalCount - masteredCount})`],
                ['bookmarked', `Đã lưu (${progress.ux101BookmarkedIds.length})`],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                  filter === key
                    ? 'bg-amber-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {showQuickSearchList && (
          <div className="space-y-2 max-h-96 overflow-y-auto pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="text-xs font-semibold text-slate-500">
              Tìm thấy {filteredPrinciples.length} nguyên tắc khớp:
            </div>
            {filteredPrinciples.length === 0 ? (
              <p className="text-sm text-slate-400 py-4 text-center">Không có nguyên tắc phù hợp.</p>
            ) : (
              filteredPrinciples.slice(0, 30).map((p) => {
                const mastered = progress.ux101MasteredIds.includes(p.id);
                const bookmarked = progress.ux101BookmarkedIds.includes(p.id);
                return (
                  <div
                    key={p.id}
                    className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 p-3 hover:border-amber-300 dark:hover:border-amber-700 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => onNavigate(`#/ux101/group/${p.groupId}/${p.id}`)}
                      className="text-left flex-1 min-w-0"
                    >
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-xs font-bold text-amber-700 dark:text-amber-400">
                          {p.code}
                        </span>
                        <span className="text-sm font-bold text-slate-900 dark:text-white">
                          {p.englishTitle}
                        </span>
                        <span className="text-xs text-slate-500">— {p.vietnameseTitle}</span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                        {p.rule}
                      </p>
                    </button>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => onToggleMastered(p.id)}
                        title="Đánh dấu đã nắm vững"
                        className={`rounded-lg p-1.5 ${
                          mastered
                            ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40'
                            : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        {mastered ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleBookmark(p.id)}
                        title="Lưu Bookmark"
                        className={`rounded-lg p-1.5 ${
                          bookmarked
                            ? 'text-amber-600 bg-amber-50 dark:bg-amber-950/40'
                            : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        <Bookmark className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </section>

      {/* 8 Interactive UX Labs */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            8 Phòng Lab Thực Chiến 101 UX (Phủ trọn 15 Nhóm)
          </h2>
          <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold">
            {progress.ux101CompletedLabs.length}/8 hoàn thành
          </span>
        </div>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {UX101_LABS.map((lab) => {
            const done = progress.ux101CompletedLabs.includes(lab.id);
            return (
              <button
                key={lab.id}
                type="button"
                onClick={() => onNavigate(`#/ux101/lab/${lab.id}`)}
                className="flex flex-col justify-between rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-white dark:bg-slate-900 p-4 text-left hover:border-emerald-400 hover:shadow-md transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-300">
                      {lab.range}
                    </span>
                    {done && <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />}
                  </div>
                  <h3 className="mt-2 text-sm font-bold text-slate-900 dark:text-white leading-snug">
                    {lab.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {lab.summary}
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-slate-100 dark:border-slate-800 inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  <FlaskConical className="h-3.5 w-3.5" /> Mở Lab {lab.id}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 15 Thematic Groups Grid */}
      <section>
        <h2 className="text-lg font-extrabold text-slate-900 dark:text-white mb-4">
          15 Nhóm Nguyên Tắc Chi Tiết (#01 → #101 + Bonus)
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {UX101_GROUPS.map((g) => {
            const items = getPrinciplesByGroup(g.id);
            const mastered = items.filter((p) => progress.ux101MasteredIds.includes(p.id)).length;
            const gPct = Math.round((mastered / items.length) * 100);
            return (
              <div
                key={g.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 hover:border-amber-300 dark:hover:border-amber-700 hover:shadow-md transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-lg bg-amber-50 dark:bg-amber-950/60 px-2.5 py-1 text-xs font-mono font-bold text-amber-700 dark:text-amber-300">
                      {g.rangeLabel}
                    </span>
                    <span className="font-mono text-xs font-bold text-slate-400">
                      {mastered}/{items.length}
                    </span>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                    {g.order}. {g.vietnameseTitle}
                  </h3>
                  <p className="text-xs font-medium text-slate-400">{g.title}</p>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {g.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
                  <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-amber-500 rounded-full transition-all"
                      style={{ width: `${gPct}%` }}
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => onNavigate(`#/ux101/group/${g.id}`)}
                      className="flex-1 rounded-xl bg-amber-600 px-3 py-2 text-xs font-bold text-white hover:bg-amber-700 transition-colors"
                    >
                      Học {items.length} nguyên tắc
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate(`#/ux101/lab/${g.recommendedLabId}`)}
                      className="inline-flex items-center gap-1 rounded-xl border border-emerald-200 dark:border-emerald-800 px-2.5 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40"
                    >
                      <FlaskConical className="h-3.5 w-3.5" /> Lab {g.recommendedLabId}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
