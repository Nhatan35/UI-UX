import React from 'react';
import {
  Database,
  ArrowRight,
  FlaskConical,
  Network,
  Wrench,
  HelpCircle,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import { DB_CHAPTERS, DB_LABS, DB_PARTS } from '../../data/db';
import type { LearningProgressState } from '../../types/curriculum';

interface DbOverviewProps {
  progress: LearningProgressState;
  onNavigate: (hash: string) => void;
}

export const DbOverview: React.FC<DbOverviewProps> = ({ progress, onNavigate }) => {
  const chDone = progress.dbCompletedChapters.length;
  const labDone = progress.dbCompletedLabs.length;
  const caseDone = progress.dbCaseStudyCompletedStages.length;
  const pct = Math.round(
    ((chDone / DB_CHAPTERS.length) * 0.45 + (labDone / DB_LABS.length) * 0.4 + (caseDone / 4) * 0.15) *
      100,
  );

  return (
    <div className="mx-auto max-w-6xl space-y-8 pb-12">
      {/* Hero */}
      <section className="rounded-3xl bg-gradient-to-br from-cyan-700 via-sky-700 to-indigo-800 p-6 sm:p-8 text-white shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
              <Database className="h-3.5 w-3.5 text-cyan-200" />
              <span>Track 4 • Gavin Powell (Wiley/Wrox • 496 trang) • 13 Chương • 8 DB Labs • 7 ERD</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Beginning Database Design — Từ Crow’s Foot ERD & 3NF Đến Star Schema & SQL Tuning
            </h1>
            <p className="text-sm sm:text-base text-cyan-50/95 leading-relaxed">
              Làm chủ thiết kế CSDL quan hệ từ góc nhìn thực chiến: vừa học sâu toán học 1NF → DKNF, vừa biết khi nào nên Denormalize để web phản hồi dưới 0.5s, tự gõ chạy SQL trên 7 bảng Bookstore và tự dựng Schema xuất `.sql` chuẩn Production.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('#/db/chapter/1')}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-cyan-800 hover:bg-cyan-50"
              >
                <span>Bắt đầu Chương 1</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('#/db/lab/4')}
                className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-white/25"
              >
                <FlaskConical className="h-4 w-4" />
                <span>Mở Mini SQL Live Runner</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('#/db/erd')}
                className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-white/25"
              >
                <Network className="h-4 w-4" />
                <span>7 ERD Mẫu (Appendix B)</span>
              </button>
            </div>
          </div>

          <div className="shrink-0 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-5 w-full lg:w-76">
            <div className="flex items-center justify-between text-xs font-semibold text-cyan-100">
              <span>Tiến độ Database Design</span>
              <span className="font-mono text-base font-bold text-white">{pct}%</span>
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/20">
              <div className="h-full rounded-full bg-emerald-300 transition-all" style={{ width: `${pct}%` }} />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-white/10 p-2">
                <div className="font-mono text-sm font-bold">{chDone}/13</div>
                <div className="text-[10px] text-cyan-100">Chương</div>
              </div>
              <div className="rounded-xl bg-white/10 p-2">
                <div className="font-mono text-sm font-bold">{labDone}/8</div>
                <div className="text-[10px] text-cyan-100">DB Labs</div>
              </div>
              <div className="rounded-xl bg-white/10 p-2">
                <div className="font-mono text-sm font-bold">{caseDone}/4</div>
                <div className="text-[10px] text-cyan-100">Case Study</div>
              </div>
            </div>
            <div className="mt-2.5 flex items-center justify-between rounded-xl bg-white/10 px-3 py-1.5 text-xs">
              <span className="text-cyan-100">Kỷ lục DB Quiz (40 câu)</span>
              <span className="font-mono font-bold text-amber-300">
                {progress.dbQuizResult ? `${progress.dbQuizResult.bestScore}/${progress.dbQuizResult.total}` : 'Chưa làm'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Tools Strip */}
      <section className="grid gap-4 md:grid-cols-3">
        <button
          type="button"
          onClick={() => onNavigate('#/db/erd')}
          className="rounded-2xl border border-indigo-200 dark:border-indigo-900/60 bg-white dark:bg-slate-900 p-5 text-left hover:border-indigo-400 hover:shadow-md transition-all"
        >
          <Network className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
          <h2 className="mt-2.5 text-sm font-extrabold text-slate-900 dark:text-white">
            Thư Viện 7 ERD Chuẩn (Appendix B)
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Xem SVG Crow’s Foot tương tác của Bookstore, Musicians & Online Auction (OLTP + Star Schema DW) & copy DDL.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('#/db/casestudy')}
          className="rounded-2xl border border-violet-200 dark:border-violet-900/60 bg-white dark:bg-slate-900 p-5 text-left hover:border-violet-400 hover:shadow-md transition-all"
        >
          <Wrench className="h-6 w-6 text-violet-600 dark:text-violet-400" />
          <h2 className="mt-2.5 text-sm font-extrabold text-slate-900 dark:text-white">
            Case Study, Capstone DB & 20-Item Checklist
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Theo dõi 4 chặng Auction House, tự thiết kế Schema Finio/Focusly xuất `.sql` & tick 20 tiêu chí ship Production.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('#/db/quiz')}
          className="rounded-2xl border border-cyan-200 dark:border-cyan-900/60 bg-white dark:bg-slate-900 p-5 text-left hover:border-cyan-400 hover:shadow-md transition-all"
        >
          <HelpCircle className="h-6 w-6 text-cyan-600 dark:text-cyan-400" />
          <h2 className="mt-2.5 text-sm font-extrabold text-slate-900 dark:text-white">
            DB Design Quiz (40 Câu Thực Chiến)
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Phủ đủ 13 chương với chế độ làm nhanh 10 câu ngẫu nhiên, giải thích bám sát trang sách và ôn lại câu sai.
          </p>
        </button>
      </section>

      {/* 8 Interactive DB Labs */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            8 Phòng Lab Database Design Tương Tác
          </h2>
          <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
            {labDone}/8 hoàn thành
          </span>
        </div>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {DB_LABS.map((lab) => {
            const done = progress.dbCompletedLabs.includes(lab.id);
            return (
              <button
                key={lab.id}
                type="button"
                onClick={() => onNavigate(`#/db/lab/${lab.id}`)}
                className="flex flex-col justify-between rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-white dark:bg-slate-900 p-4 text-left hover:border-emerald-400 hover:shadow-md transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-300">
                      {lab.chapterRef}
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
                  <FlaskConical className="h-3.5 w-3.5" /> Mở DB Lab {lab.id}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4 Parts / 13 Chapters */}
      <section className="space-y-4">
        <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
          Giáo Trình 4 Phần • {DB_CHAPTERS.length} Chương ({DB_CHAPTERS.reduce((acc, c) => acc + c.sections.length, 0)} Tiết Mục Chuyên Sâu)
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {DB_PARTS.map((part) => {
            const chs = DB_CHAPTERS.filter((c) => c.partNumber === part.partNumber);
            const doneInPart = chs.filter((c) => progress.dbCompletedChapters.includes(c.id)).length;
            return (
              <div
                key={part.partNumber}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-extrabold text-cyan-700 dark:text-cyan-400">
                    {part.title}
                  </h3>
                  <span className="font-mono text-xs font-bold text-slate-400">
                    {doneInPart}/{chs.length}
                  </span>
                </div>
                <div className="space-y-1.5">
                  {chs.map((ch) => {
                    const done = progress.dbCompletedChapters.includes(ch.id);
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => onNavigate(`#/db/chapter/${ch.id}`)}
                        className="flex w-full items-center justify-between gap-2 rounded-xl border border-slate-100 dark:border-slate-800/80 px-3 py-2 text-left hover:border-cyan-300 dark:hover:border-cyan-700 hover:bg-cyan-50/40 dark:hover:bg-cyan-950/20 transition-colors"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          {done ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                          ) : (
                            <BookOpen className="h-4 w-4 text-slate-400 shrink-0" />
                          )}
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                              Ch.{ch.id}: {ch.title} ({ch.sections.length} mục)
                            </div>
                            <div className="text-[11px] text-slate-500 truncate">
                              {ch.vietnameseTitle}
                            </div>
                          </div>
                        </div>
                        <span className="shrink-0 font-mono text-[10px] text-slate-400">
                          {ch.pages.split('|')[0].trim()}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
