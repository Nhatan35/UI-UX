import React from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  FileCode2,
  FlaskConical,
  HelpCircle,
  Sparkles,
  Trophy,
  Waypoints,
} from 'lucide-react';
import {
  RESTAPI_CHAPTERS,
  RESTAPI_LABS,
  RESTAPI_PARTS,
  RESTAPI_QUIZ,
  RESTAPI_SPEC_DOCS,
} from '../../data/restapi';
import type { LearningProgressState } from '../../types/curriculum';

interface RestApiOverviewProps {
  progress: LearningProgressState;
  onNavigate: (hash: string) => void;
}

export const RestApiOverview: React.FC<RestApiOverviewProps> = ({ progress, onNavigate }) => {
  const chDone = progress.apiCompletedChapters.length;
  const labDone = progress.apiCompletedLabs.length;
  const capDone = progress.apiCapstoneCompletedStages.length;
  const quizBest = progress.apiQuizResult?.bestScore ?? 0;

  const pct = Math.round(
    ((chDone / RESTAPI_CHAPTERS.length) * 0.45 +
      (labDone / RESTAPI_LABS.length) * 0.3 +
      (capDone / 4) * 0.1 +
      (quizBest / RESTAPI_QUIZ.length) * 0.15) *
      100,
  );

  const nextChapter =
    RESTAPI_CHAPTERS.find((c) => !progress.apiCompletedChapters.includes(c.id)) ??
    RESTAPI_CHAPTERS[0];

  return (
    <div className="mx-auto max-w-6xl space-y-7 pb-14">
      {/* Calm Elevated Hero */}
      <div className="studio-card relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-rose-600 via-pink-500 to-orange-500" />
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 dark:bg-rose-950/60 border border-rose-200/80 dark:border-rose-800/70 px-3 py-1 text-xs font-bold text-rose-700 dark:text-rose-300">
              <Waypoints className="h-3.5 w-3.5" /> TRACK 6 • JARZYNA &amp; AMZANI (PACKT 9/2025 • 529 TRANG)
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              RESTful API Design Patterns &amp; OpenAPI 3.1 Studio
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Trọn vẹn <strong>100% 3 Phần / 13 Chương</strong> chuẩn công nghiệp 2025: API-as-a-Product,
              DDD Experience APIs, <strong>OpenAPI 3.1 + JSON Schema 2020-12</strong>, 4-Gate Shift-Left CI/CD,
              <strong> RFC 9457 / 8594 / 6902 / 7396</strong>, <strong>AI-Navigable Hypermedia (HAL-FORMS)</strong>,
              <strong> 7 Specs mẫu</strong> và <strong>8 Phòng Lab tương tác</strong>.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => onNavigate(`#/restapi/chapter/${nextChapter.id}`)}
                className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-rose-700 transition-colors"
              >
                <BookOpen className="h-4 w-4" />
                {chDone === 0 ? 'Bắt đầu Chương 1' : `Học tiếp Chương ${nextChapter.id}`}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('#/restapi/specs')}
                className="inline-flex items-center gap-2 rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/40 px-4 py-2.5 text-xs font-bold text-rose-800 dark:text-rose-300 hover:bg-rose-100"
              >
                <FileCode2 className="h-4 w-4" /> Thư viện {RESTAPI_SPEC_DOCS.length} Specs chuẩn
              </button>
              <button
                type="button"
                onClick={() => onNavigate('#/restapi/capstone')}
                className="inline-flex items-center gap-2 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-stone-50"
              >
                <Trophy className="h-4 w-4 text-rose-500" /> Capstone &amp; OAS Architect
              </button>
              <button
                type="button"
                onClick={() => onNavigate('#/restapi/quiz')}
                className="inline-flex items-center gap-2 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-stone-50"
              >
                <HelpCircle className="h-4 w-4 text-rose-500" /> Quiz 40 câu
              </button>
            </div>
          </div>

          <div className="w-full sm:w-64 rounded-2xl border border-rose-200/80 dark:border-rose-900/60 bg-rose-50/50 dark:bg-slate-900/80 p-4 space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-rose-900 dark:text-rose-200">
              <span>Tiến độ Track 6</span>
              <span className="font-mono text-base">{pct}%</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-rose-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-rose-600 to-pink-500 transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600 dark:text-slate-300">
              <div className="rounded-xl bg-white/80 dark:bg-slate-800/70 p-2">
                <div className="font-bold text-slate-900 dark:text-white">{chDone}/{RESTAPI_CHAPTERS.length}</div>
                <div>Chương sách</div>
              </div>
              <div className="rounded-xl bg-white/80 dark:bg-slate-800/70 p-2">
                <div className="font-bold text-slate-900 dark:text-white">{labDone}/{RESTAPI_LABS.length}</div>
                <div>Phòng Lab</div>
              </div>
              <div className="rounded-xl bg-white/80 dark:bg-slate-800/70 p-2">
                <div className="font-bold text-slate-900 dark:text-white">{capDone}/4</div>
                <div>Chặng Capstone</div>
              </div>
              <div className="rounded-xl bg-white/80 dark:bg-slate-800/70 p-2">
                <div className="font-bold text-slate-900 dark:text-white">{quizBest}/{RESTAPI_QUIZ.length}</div>
                <div>Điểm Quiz cao nhất</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3 Parts & 13 Chapters */}
      <div className="space-y-5">
        {RESTAPI_PARTS.map((part) => {
          const partChapters = RESTAPI_CHAPTERS.filter((c) => part.chapters.includes(c.id));
          return (
            <section key={part.partNumber} className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-rose-100 dark:bg-rose-950/70 px-2.5 py-1 text-xs font-extrabold text-rose-800 dark:text-rose-300">
                  PART {part.partNumber}
                </span>
                <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                  {part.title}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {partChapters.map((ch) => {
                  const done = progress.apiCompletedChapters.includes(ch.id);
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => onNavigate(`#/restapi/chapter/${ch.id}`)}
                      className="studio-card group text-left rounded-2xl p-4 sm:p-5 hover:border-rose-400 dark:hover:border-rose-600 transition-all space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-mono text-[11px] font-bold text-rose-700 dark:text-rose-400">
                          CHƯƠNG {ch.id} • {ch.pages} • {ch.sections.length} tiết mục
                        </span>
                        {done ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                        ) : (
                          <Circle className="h-4 w-4 text-slate-300 dark:text-slate-600 shrink-0" />
                        )}
                      </div>
                      <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white group-hover:text-rose-700 dark:group-hover:text-rose-300">
                        {ch.title}
                      </h3>
                      <p className="text-xs font-semibold text-rose-700/90 dark:text-rose-300/90">
                        {ch.vietnameseTitle}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                        {ch.summary}
                      </p>
                      {ch.rfcBadges && ch.rfcBadges.length > 0 && (
                        <div className="flex flex-wrap gap-1 pt-1">
                          {ch.rfcBadges.map((b) => (
                            <span
                              key={b}
                              className="rounded bg-rose-50 dark:bg-rose-950/60 border border-rose-200/70 dark:border-rose-800/70 px-1.5 py-0.5 text-[10px] font-mono font-bold text-rose-700 dark:text-rose-300"
                            >
                              {b}
                            </span>
                          ))}
                        </div>
                      )}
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
            <FlaskConical className="h-5 w-5 text-rose-600" />
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              8 Phòng Lab REST API &amp; OpenAPI Thực Chiến
            </h2>
          </div>
          <span className="text-xs font-semibold text-slate-500">{labDone}/8 hoàn thành</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {RESTAPI_LABS.map((lab) => {
            const done = progress.apiCompletedLabs.includes(lab.id);
            return (
              <button
                key={lab.id}
                type="button"
                onClick={() => onNavigate(`#/restapi/lab/${lab.id}`)}
                className="studio-card group text-left rounded-2xl p-4 hover:border-rose-400 dark:hover:border-rose-600 transition-all space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-rose-50 dark:bg-rose-950/60 px-2.5 py-0.5 text-[11px] font-bold text-rose-700 dark:text-rose-300">
                    {lab.chapterRef}
                  </span>
                  {done && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Đã xong
                    </span>
                  )}
                </div>
                <div className="text-sm font-extrabold text-slate-900 dark:text-white group-hover:text-rose-700 dark:group-hover:text-rose-300">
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

      <div className="rounded-2xl border border-violet-200/80 dark:border-violet-900/60 bg-gradient-to-r from-rose-50/80 via-white to-violet-50/80 dark:from-rose-950/40 dark:via-slate-900 dark:to-violet-950/40 p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-violet-100 dark:bg-violet-950/70 p-2.5 text-violet-600 dark:text-violet-300">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-extrabold text-slate-900 dark:text-white">
              Cần củng cố hạ tầng thực thi phía sau API (Docker, Redis, ELK, System Design 6 bước)?
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
              Track 5 (<em>Backend Developer in 30 Days</em>) cung cấp toàn bộ tầng máy chủ, bảo mật và mở rộng quy mô!
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('#/backend')}
          className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-bold text-white hover:bg-violet-700"
        >
          Mở Track 5: Backend
        </button>
      </div>
    </div>
  );
};
