import React from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  FlaskConical,
  HelpCircle,
  Server,
  ShieldCheck,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { BACKEND_CHAPTERS, BACKEND_LABS, BACKEND_PARTS, BACKEND_QUIZ } from '../../data/backend';
import type { LearningProgressState } from '../../types/curriculum';

interface BackendOverviewProps {
  progress: LearningProgressState;
  onNavigate: (hash: string) => void;
}

export const BackendOverview: React.FC<BackendOverviewProps> = ({ progress, onNavigate }) => {
  const chDone = progress.beCompletedChapters.length;
  const labDone = progress.beCompletedLabs.length;
  const capDone = progress.beCapstoneCompletedStages.length;
  const quizBest = progress.beQuizResult?.bestScore ?? 0;

  const pct = Math.round(
    ((chDone / BACKEND_CHAPTERS.length) * 0.45 +
      (labDone / BACKEND_LABS.length) * 0.3 +
      (capDone / 6) * 0.1 +
      (quizBest / BACKEND_QUIZ.length) * 0.15) *
      100,
  );

  const nextChapter =
    BACKEND_CHAPTERS.find((c) => !progress.beCompletedChapters.includes(c.id)) ?? BACKEND_CHAPTERS[0];

  return (
    <div className="mx-auto max-w-6xl space-y-7 pb-14">
      {/* Calm Elevated Hero */}
      <div className="studio-card relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-violet-600 via-purple-500 to-indigo-500" />
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 dark:bg-violet-950/60 border border-violet-200/80 dark:border-violet-800/70 px-3 py-1 text-xs font-bold text-violet-700 dark:text-violet-300">
              <Server className="h-3.5 w-3.5" /> TRACK 5 • PEDRO MARQUEZ-SOTO (BPB 2022 • 539 TRANG)
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Backend Developer in 30 Days — Engineering Studio
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Bao phủ trọn vẹn <strong>100% 3 Phần / 12 Chương / 48 tiết mục</strong>, kèm 29 câu hỏi ôn tập theo sách,
              <strong> 8 Phòng Lab tương tác</strong> (Thread Pool, SQLite O(logN), NIST/OAuth2, ELK Grok, Docker+Nginx, Cache/p99, 7-SPOF Chaos),
              <strong> Pizza Place v2 Capstone</strong> và <strong>4-Module Senior Interview Hub</strong>.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => onNavigate(`#/backend/chapter/${nextChapter.id}`)}
                className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-violet-700 transition-colors"
              >
                <BookOpen className="h-4 w-4" />
                {chDone === 0 ? 'Bắt đầu Chương 1' : `Học tiếp Chương ${nextChapter.id}`}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('#/backend/capstone')}
                className="inline-flex items-center gap-2 rounded-xl border border-violet-200 dark:border-violet-800 bg-violet-50/70 dark:bg-violet-950/40 px-4 py-2.5 text-xs font-bold text-violet-800 dark:text-violet-300 hover:bg-violet-100 dark:hover:bg-violet-900/50 transition-colors"
              >
                <Trophy className="h-4 w-4" /> Pizza Place v2 Capstone & Career
              </button>
              <button
                type="button"
                onClick={() => onNavigate('#/backend/quiz')}
                className="inline-flex items-center gap-2 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-stone-50 dark:hover:bg-slate-800 transition-colors"
              >
                <HelpCircle className="h-4 w-4 text-violet-500" /> Quiz 40 câu
              </button>
            </div>
          </div>

          <div className="w-full sm:w-64 rounded-2xl border border-violet-200/80 dark:border-violet-900/60 bg-violet-50/50 dark:bg-slate-900/80 p-4 space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-violet-900 dark:text-violet-200">
              <span>Tiến độ Track 5</span>
              <span className="font-mono text-base">{pct}%</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-violet-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-600 to-indigo-500 transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600 dark:text-slate-300">
              <div className="rounded-xl bg-white/80 dark:bg-slate-800/70 p-2">
                <div className="font-bold text-slate-900 dark:text-white">{chDone}/{BACKEND_CHAPTERS.length}</div>
                <div>Chương sách</div>
              </div>
              <div className="rounded-xl bg-white/80 dark:bg-slate-800/70 p-2">
                <div className="font-bold text-slate-900 dark:text-white">{labDone}/{BACKEND_LABS.length}</div>
                <div>Phòng Lab</div>
              </div>
              <div className="rounded-xl bg-white/80 dark:bg-slate-800/70 p-2">
                <div className="font-bold text-slate-900 dark:text-white">{capDone}/6</div>
                <div>Chặng Capstone</div>
              </div>
              <div className="rounded-xl bg-white/80 dark:bg-slate-800/70 p-2">
                <div className="font-bold text-slate-900 dark:text-white">{quizBest}/{BACKEND_QUIZ.length}</div>
                <div>Điểm Quiz cao nhất</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3 Parts & 12 Chapters */}
      <div className="space-y-5">
        {BACKEND_PARTS.map((part) => {
          const partChapters = BACKEND_CHAPTERS.filter((c) => part.chapters.includes(c.id));
          return (
            <section key={part.partNumber} className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-violet-100 dark:bg-violet-950/70 px-2.5 py-1 text-xs font-extrabold text-violet-800 dark:text-violet-300">
                  PHẦN {part.partNumber}
                </span>
                <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                  {part.title}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {partChapters.map((ch) => {
                  const done = progress.beCompletedChapters.includes(ch.id);
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => onNavigate(`#/backend/chapter/${ch.id}`)}
                      className="studio-card group text-left rounded-2xl p-4 sm:p-5 hover:border-violet-400 dark:hover:border-violet-600 transition-all space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-mono text-[11px] font-bold text-violet-700 dark:text-violet-400">
                          CHƯƠNG {ch.id} • {ch.pages} • {ch.sections.length} tiết mục
                        </span>
                        {done ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                        ) : (
                          <Circle className="h-4 w-4 text-slate-300 dark:text-slate-600 shrink-0" />
                        )}
                      </div>
                      <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white group-hover:text-violet-700 dark:group-hover:text-violet-300">
                        {ch.title}
                      </h3>
                      <p className="text-xs font-semibold text-violet-700/90 dark:text-violet-300/90">
                        {ch.vietnameseTitle}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                        {ch.summary}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* 8 Interactive Labs */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FlaskConical className="h-5 w-5 text-violet-600" />
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              8 Phòng Lab Backend Thực Chiến
            </h2>
          </div>
          <span className="text-xs font-semibold text-slate-500">{labDone}/8 hoàn thành</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {BACKEND_LABS.map((lab) => {
            const done = progress.beCompletedLabs.includes(lab.id);
            return (
              <button
                key={lab.id}
                type="button"
                onClick={() => onNavigate(`#/backend/lab/${lab.id}`)}
                className="studio-card group text-left rounded-2xl p-4 hover:border-violet-400 dark:hover:border-violet-600 transition-all space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-violet-50 dark:bg-violet-950/60 px-2.5 py-0.5 text-[11px] font-bold text-violet-700 dark:text-violet-300">
                    {lab.chapterRef}
                  </span>
                  {done && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Đã xong
                    </span>
                  )}
                </div>
                <div className="text-sm font-extrabold text-slate-900 dark:text-white group-hover:text-violet-700 dark:group-hover:text-violet-300">
                  {lab.title}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                  {lab.summary}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {lab.skills.map((sk) => (
                    <span
                      key={sk}
                      className="rounded-md bg-stone-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:text-slate-300"
                    >
                      {sk}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Bottom Synergy Banner to Track 6 */}
      <div className="rounded-2xl border border-rose-200/80 dark:border-rose-900/60 bg-gradient-to-r from-violet-50/80 via-white to-rose-50/80 dark:from-violet-950/40 dark:via-slate-900 dark:to-rose-950/40 p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-rose-100 dark:bg-rose-950/70 p-2.5 text-rose-600 dark:text-rose-300">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-extrabold text-slate-900 dark:text-white">
              Muốn đào sâu tầng giao tiếp API chuẩn 2025 (OpenAPI 3.1, RFC 9457, AI Hypermedia)?
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
              Track 6 (<em>RESTful API Design Patterns</em>) nối tiếp hoàn hảo Chương 3 của cuốn này!
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('#/restapi')}
          className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700"
        >
          <ShieldCheck className="h-4 w-4" /> Mở Track 6: REST API
        </button>
      </div>
    </div>
  );
};
