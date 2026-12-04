import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  FlaskConical,
  Trophy,
  CheckCircle2,
  Sparkles,
  Compass,
  ClipboardCheck,
  Layers,
  PenTool,
  FolderKanban,
  Flame,
  Database,
  PlayCircle,
  BookA,
  Award,
  BarChart3,
  Server,
  Waypoints,
  FileCode2,
} from 'lucide-react';
import { ALL_LESSONS, CHAPTERS } from '../../data/chapters';
import { LEARNING_PATHS } from '../../data/preface';
import { ALL_UX101_PRINCIPLES, UX101_LABS } from '../../data/ux101';
import { FIGMA_CHAPTERS, FIGMA_LABS, FIGMA_PROJECTS } from '../../data/figma';
import { DB_CHAPTERS, DB_LABS } from '../../data/db';
import { BACKEND_CHAPTERS, BACKEND_LABS } from '../../data/backend';
import { RESTAPI_CHAPTERS, RESTAPI_LABS } from '../../data/restapi';
import type { LearningPathId, LearningProgressState } from '../../types/curriculum';

interface CourseOverviewProps {
  progress: LearningProgressState;
  onNavigate: (hash: string) => void;
  onSelectPath: (path: LearningPathId) => void;
}

export const CourseOverview: React.FC<CourseOverviewProps> = ({
  progress,
  onNavigate,
  onSelectPath,
}) => {
  const [lowerTab, setLowerTab] = useState<'chapters' | 'competency'>('chapters');

  // Track 1 metrics
  const totalLessons = ALL_LESSONS.length;
  const completedLessonsCount = progress.completedLessons.length;
  const completedLabsCount = progress.completedLabs.length;
  const track1Pct = Math.round(
    ((completedLessonsCount / totalLessons) * 0.5 +
      (completedLabsCount / CHAPTERS.length) * 0.35 +
      (progress.capstoneCompletedStages.length / 5) * 0.15) *
      100,
  );

  // Track 2 metrics
  const uxTotal = ALL_UX101_PRINCIPLES.length;
  const uxMastered = progress.ux101MasteredIds.length;
  const uxLabsDone = progress.ux101CompletedLabs.length;
  const track2Pct = Math.round(
    ((uxMastered / uxTotal) * 0.55 + (uxLabsDone / UX101_LABS.length) * 0.45) * 100,
  );

  // Track 3 metrics
  const figmaChDone = progress.figmaCompletedChapters.length;
  const figmaLabsDone = progress.figmaCompletedLabs.length;
  const totalProjectSteps = FIGMA_PROJECTS.reduce((acc, p) => acc + p.steps.length, 0);
  const doneProjectSteps = Object.values(progress.figmaProjectSteps).reduce(
    (acc, arr) => acc + arr.length,
    0,
  );
  const track3Pct = Math.round(
    ((figmaChDone / FIGMA_CHAPTERS.length) * 0.4 +
      (figmaLabsDone / FIGMA_LABS.length) * 0.4 +
      (doneProjectSteps / totalProjectSteps) * 0.2) *
      100,
  );

  // Track 4 metrics
  const dbChDone = progress.dbCompletedChapters.length;
  const dbLabsDone = progress.dbCompletedLabs.length;
  const dbCaseDone = progress.dbCaseStudyCompletedStages.length;
  const track4Pct = Math.round(
    ((dbChDone / DB_CHAPTERS.length) * 0.45 +
      (dbLabsDone / DB_LABS.length) * 0.4 +
      (dbCaseDone / 4) * 0.15) *
      100,
  );

  // Track 5 metrics (Backend)
  const beChDone = progress.beCompletedChapters.length;
  const beLabsDone = progress.beCompletedLabs.length;
  const beCapDone = progress.beCapstoneCompletedStages.length;
  const track5Pct = Math.round(
    ((beChDone / BACKEND_CHAPTERS.length) * 0.45 +
      (beLabsDone / BACKEND_LABS.length) * 0.4 +
      (beCapDone / 6) * 0.15) *
      100,
  );

  // Track 6 metrics (REST API)
  const apiChDone = progress.apiCompletedChapters.length;
  const apiLabsDone = progress.apiCompletedLabs.length;
  const apiCapDone = progress.apiCapstoneCompletedStages.length;
  const track6Pct = Math.round(
    ((apiChDone / RESTAPI_CHAPTERS.length) * 0.45 +
      (apiLabsDone / RESTAPI_LABS.length) * 0.4 +
      (apiCapDone / 4) * 0.15) *
      100,
  );

  const totalMasteryPct = Math.round(
    (track1Pct + track2Pct + track3Pct + track4Pct + track5Pct + track6Pct) / 6,
  );
  const totalLabsDoneAll =
    completedLabsCount + uxLabsDone + figmaLabsDone + dbLabsDone + beLabsDone + apiLabsDone;
  const totalLabsAll =
    CHAPTERS.length +
    UX101_LABS.length +
    FIGMA_LABS.length +
    DB_LABS.length +
    BACKEND_LABS.length +
    RESTAPI_LABS.length;

  const rankBadge =
    totalMasteryPct >= 80
      ? { title: 'Principal Full-Stack Architect', desc: 'Bạn đã làm chủ trọn vẹn UI/UX, Database, Backend & REST API!' }
      : totalMasteryPct >= 45
      ? { title: 'Senior Builder', desc: 'Đà tiến bộ rất vững — hãy kết hợp Labs & Capstone để bứt phá.' }
      : totalMasteryPct >= 15
      ? { title: 'Người Thực Chiến', desc: 'Đang xây dựng phản xạ Thiết kế, SQL, Backend & OpenAPI mỗi ngày.' }
      : { title: 'Người Khởi Hành', desc: 'Chỉ cần 15 phút mỗi ngày — chọn 1 bài ngắn bên dưới để bắt đầu!' };

  // Smart Next-Up suggestions
  const nextT1Lesson =
    ALL_LESSONS.find((l) => !progress.completedLessons.includes(l.id)) ?? ALL_LESSONS[0];
  const nextBeChapter =
    BACKEND_CHAPTERS.find((c) => !progress.beCompletedChapters.includes(c.id)) ??
    BACKEND_CHAPTERS[0];
  const nextApiChapter =
    RESTAPI_CHAPTERS.find((c) => !progress.apiCompletedChapters.includes(c.id)) ??
    RESTAPI_CHAPTERS[0];

  // Per-chapter competency score for Track 1
  const chapterScores = CHAPTERS.map((ch) => {
    const lDone = ch.lessons.filter((l) => progress.completedLessons.includes(l.id)).length;
    const lessonRatio = lDone / ch.lessons.length;
    const labRatio = progress.completedLabs.includes(ch.id) ? 1 : 0;
    const qRec = progress.quizResults[ch.id];
    const quizRatio = qRec && qRec.total > 0 ? qRec.bestScore / qRec.total : 0;
    return {
      chapter: ch,
      score: Math.round((lessonRatio * 0.4 + labRatio * 0.3 + quizRatio * 0.3) * 100),
      lDone,
      labDone: labRatio === 1,
      quizBest: qRec ? `${qRec.bestScore}/${qRec.total}` : 'Chưa làm',
    };
  });

  const isBrandNew =
    completedLessonsCount === 0 &&
    completedLabsCount === 0 &&
    uxMastered === 0 &&
    figmaChDone === 0 &&
    dbChDone === 0 &&
    beChDone === 0 &&
    apiChDone === 0;
  const selectedPathObj = LEARNING_PATHS.find((p) => p.id === progress.selectedPath);

  // Circular SVG Ring math
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (Math.max(2, totalMasteryPct) / 100) * circumference;

  return (
    <div className="mx-auto max-w-6xl space-y-8 pb-14">
      {/* Calm, Inspiring Atmospheric Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900 dark:bg-slate-950 studio-mesh-bg border border-slate-800/80 p-6 sm:p-8 text-white shadow-xl">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7">
          <div className="max-w-2xl space-y-3.5">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-semibold text-indigo-100 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              <span>6 Giáo Trình Chuẩn Quốc Tế • 46 Phòng Lab &amp; Simulators • 212 Câu Quiz</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-[1.18]">
              Full-Stack Product Studio —{' '}
              <span className="bg-gradient-to-r from-indigo-300 via-violet-300 to-rose-300 bg-clip-text text-transparent">
                UI/UX, Data, Backend &amp; REST API
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              Hợp nhất trọn vẹn 6 cuốn sách kinh điển (<strong className="text-white">Sonowal</strong>,{' '}
              <strong className="text-white">101 UX</strong>, <strong className="text-white">Figma</strong>,{' '}
              <strong className="text-white">Database Design</strong>, <strong className="text-white">Backend in 30 Days</strong>,{' '}
              <strong className="text-white">RESTful API 2025</strong>) trong không gian dễ học &amp; thực hành tương tác ngay.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1.5">
              <button
                type="button"
                onClick={() => onNavigate(isBrandNew ? '#/preface' : progress.lastVisitedHash)}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-900 shadow-md shadow-black/20 hover:bg-indigo-50 transition-all hover:scale-[1.01]"
              >
                <PlayCircle className="h-4 w-4 text-indigo-600" />
                <span>{isBrandNew ? 'Bắt đầu bài đầu tiên' : 'Tiếp tục bài đang học'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('#/backend')}
                className="inline-flex items-center gap-2 rounded-full bg-violet-500/20 border border-violet-400/35 px-4 py-2.5 text-xs sm:text-sm font-semibold text-violet-100 hover:bg-violet-500/30 transition-colors"
              >
                <Server className="h-4 w-4 text-violet-300" />
                <span>Backend (12 Ch.)</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('#/restapi')}
                className="inline-flex items-center gap-2 rounded-full bg-rose-500/20 border border-rose-400/35 px-4 py-2.5 text-xs sm:text-sm font-semibold text-rose-100 hover:bg-rose-500/30 transition-colors"
              >
                <Waypoints className="h-4 w-4 text-rose-300" />
                <span>REST API (13 Ch.)</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('#/db')}
                className="inline-flex items-center gap-2 rounded-full bg-cyan-500/20 border border-cyan-400/35 px-4 py-2.5 text-xs sm:text-sm font-semibold text-cyan-100 hover:bg-cyan-500/30 transition-colors"
              >
                <Database className="h-4 w-4 text-cyan-300" />
                <span>DB Design</span>
              </button>
            </div>
          </div>

          {/* Circular Mastery Ring Card */}
          <div className="shrink-0 rounded-2xl bg-white/[0.07] backdrop-blur-md border border-white/15 p-5 w-full lg:w-84">
            <div className="flex items-center gap-4">
              <div className="relative h-24 w-24 shrink-0">
                <svg className="h-24 w-24 -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
                  <circle
                    cx="50"
                    cy="50"
                    r={radius}
                    fill="none"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="8"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r={radius}
                    fill="none"
                    stroke="url(#masteryRingGrad)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                    className="transition-all duration-700 ease-out"
                  />
                  <defs>
                    <linearGradient id="masteryRingGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#818cf8" />
                      <stop offset="50%" stopColor="#a78bfa" />
                      <stop offset="100%" stopColor="#fb7185" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-mono text-xl font-extrabold text-white">{totalMasteryPct}%</span>
                  <span className="text-[9px] uppercase tracking-wider text-slate-300">Mastery</span>
                </div>
              </div>

              <div className="min-w-0 space-y-1">
                <div className="inline-flex items-center gap-1 rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[10px] font-bold text-amber-200">
                  <Award className="h-3 w-3" /> {rankBadge.title}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{rankBadge.desc}</p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-1.5 text-center">
              <div className="rounded-xl bg-white/[0.08] py-1.5 px-1">
                <div className="font-mono text-[11px] font-bold text-indigo-200">{completedLessonsCount}/39</div>
                <div className="text-[10px] text-slate-300">Sonowal</div>
              </div>
              <div className="rounded-xl bg-white/[0.08] py-1.5 px-1">
                <div className="font-mono text-[11px] font-bold text-amber-200">{uxMastered}/102</div>
                <div className="text-[10px] text-slate-300">101 UX</div>
              </div>
              <div className="rounded-xl bg-white/[0.08] py-1.5 px-1">
                <div className="font-mono text-[11px] font-bold text-emerald-200">{figmaChDone}/20</div>
                <div className="text-[10px] text-slate-300">Figma</div>
              </div>
              <div className="rounded-xl bg-white/[0.08] py-1.5 px-1">
                <div className="font-mono text-[11px] font-bold text-cyan-200">{dbChDone}/13</div>
                <div className="text-[10px] text-slate-300">DB Design</div>
              </div>
              <div className="rounded-xl bg-white/[0.08] py-1.5 px-1">
                <div className="font-mono text-[11px] font-bold text-violet-200">{beChDone}/12</div>
                <div className="text-[10px] text-slate-300">Backend</div>
              </div>
              <div className="rounded-xl bg-white/[0.08] py-1.5 px-1">
                <div className="font-mono text-[11px] font-bold text-rose-200">{apiChDone}/13</div>
                <div className="text-[10px] text-slate-300">REST API</div>
              </div>
            </div>

            <div className="mt-2.5 flex items-center justify-between rounded-xl bg-white/[0.08] px-3 py-1.5 text-xs">
              <span className="text-slate-300">Phòng Lab &amp; Simulators</span>
              <span className="font-mono font-bold text-emerald-300">
                {totalLabsDoneAll}/{totalLabsAll}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Quick-Win Mission Strip ("Học Gì Hôm Nay?") */}
      <section className="studio-card rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
              <Flame className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Gợi Ý Học Nhanh Hôm Nay (10–15 Phút Mỗi Mục)
              </h2>
            </div>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Bấm đồng hồ <strong className="text-slate-700 dark:text-slate-200">25:00</strong> trên thanh trên để vào chế độ tập trung
          </span>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          <button
            type="button"
            onClick={() => onNavigate(`#/backend/chapter/${nextBeChapter.id}`)}
            className="group flex items-start justify-between gap-3 rounded-xl border border-violet-200/70 dark:border-violet-900/60 bg-violet-50/40 dark:bg-violet-950/25 p-3.5 text-left hover:border-violet-400 hover:bg-violet-50/80 dark:hover:bg-violet-950/40 transition-all"
          >
            <div className="min-w-0">
              <div className="text-[10px] font-bold uppercase tracking-wider text-violet-700 dark:text-violet-400">
                Bước tiếp • Track 5 Backend
              </div>
              <div className="mt-1 text-xs font-bold text-slate-900 dark:text-white line-clamp-2">
                Ch.{nextBeChapter.id}: {nextBeChapter.vietnameseTitle}
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-violet-500 mt-1 group-hover:translate-x-0.5 transition-transform" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate(`#/restapi/chapter/${nextApiChapter.id}`)}
            className="group flex items-start justify-between gap-3 rounded-xl border border-rose-200/70 dark:border-rose-900/60 bg-rose-50/40 dark:bg-rose-950/25 p-3.5 text-left hover:border-rose-400 hover:bg-rose-50/80 dark:hover:bg-rose-950/40 transition-all"
          >
            <div className="min-w-0">
              <div className="text-[10px] font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400">
                Bước tiếp • Track 6 REST API
              </div>
              <div className="mt-1 text-xs font-bold text-slate-900 dark:text-white line-clamp-2">
                Ch.{nextApiChapter.id}: {nextApiChapter.vietnameseTitle}
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-rose-500 mt-1 group-hover:translate-x-0.5 transition-transform" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('#/restapi/lab/5')}
            className="group flex items-start justify-between gap-3 rounded-xl border border-emerald-200/70 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-emerald-950/25 p-3.5 text-left hover:border-emerald-400 hover:bg-emerald-50/80 dark:hover:bg-emerald-950/40 transition-all"
          >
            <div className="min-w-0">
              <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                Thực hành tương tác nổi bật
              </div>
              <div className="mt-1 text-xs font-bold text-slate-900 dark:text-white line-clamp-2">
                OpenAPI 3.1 Studio &amp; 4-Gate Shift-Left CI/CD Runner
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-emerald-600 mt-1 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </section>

      {/* 6 Mastery Track Cards */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
              6 Lộ Trình Thành Thạo (Full-Stack Mastery Tracks)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Mỗi lộ trình có màu sắc riêng giúp não dễ phân tách ngữ cảnh khi học
            </p>
          </div>
          <span className="text-xs text-slate-500">Mọi chương & Lab đều mở tự do</span>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {/* Track 1 Card */}
          <div className="studio-card studio-card-hover relative overflow-hidden flex flex-col justify-between rounded-2xl p-6">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 to-violet-500" />
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/70 px-3 py-1 text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                  <BookOpen className="h-3.5 w-3.5" /> TRACK 1 • NỀN TẢNG UI/UX
                </span>
                <span className="font-mono text-sm font-extrabold text-indigo-600 dark:text-indigo-400">
                  {track1Pct}%
                </span>
              </div>
              <h3 className="mt-3.5 text-lg font-extrabold text-slate-900 dark:text-white">
                UI/UX Foundational Principles
              </h3>
              <p className="text-xs font-medium text-slate-400">Gunikhan Sonowal • CRC Press (190 trang)</p>
              <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                7 chương nền tảng khoa học: Quy trình 10 bước, Hick/Fitts/Gestalt, IA & Card Sorting, 5D IxD, Hệ màu 60-30-10 và WCAG 2.2.
              </p>
              <div className="mt-4 h-2 w-full rounded-full bg-stone-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full transition-all duration-500"
                  style={{ width: `${track1Pct}%` }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>📖 {completedLessonsCount}/39 bài</span>
                <span>🧪 {completedLabsCount}/7 Labs</span>
                <span>🏆 {progress.capstoneCompletedStages.length}/5 Capstone</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate(`#/chapter/${nextT1Lesson.chapterId}/lesson/${nextT1Lesson.id}`)}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-indigo-700 transition-colors shadow-xs"
            >
              <BookOpen className="h-4 w-4" /> Vào Track 1 (Sonowal)
            </button>
          </div>

          {/* Track 2 Card */}
          <div className="studio-card studio-card-hover relative overflow-hidden flex flex-col justify-between rounded-2xl p-6">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 to-orange-500" />
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 dark:bg-amber-950/70 px-3 py-1 text-[11px] font-bold text-amber-800 dark:text-amber-300">
                  <Sparkles className="h-3.5 w-3.5" /> TRACK 2 • THỰC CHIẾN UX
                </span>
                <span className="font-mono text-sm font-extrabold text-amber-600 dark:text-amber-400">
                  {track2Pct}%
                </span>
              </div>
              <h3 className="mt-3.5 text-lg font-extrabold text-slate-900 dark:text-white">
                101 UX Principles (2nd Ed.)
              </h3>
              <p className="text-xs font-medium text-slate-400">Will Grant • Packt (326 trang)</p>
              <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                15 nhóm • Trọn bộ 102 nguyên tắc sửa lỗi Form, Controls, Navigation, Copywriting, Accessibility & chống Dark Patterns + 8 Labs.
              </p>
              <div className="mt-4 h-2 w-full rounded-full bg-stone-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full transition-all duration-500"
                  style={{ width: `${track2Pct}%` }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>✨ {uxMastered}/102 nguyên tắc</span>
                <span>🧪 {uxLabsDone}/8 Labs</span>
                <span>
                  ✅ Quiz: {progress.ux101QuizResult ? `${progress.ux101QuizResult.bestScore}/${progress.ux101QuizResult.total}` : '30 câu'}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('#/ux101')}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-amber-700 transition-colors shadow-xs"
            >
              <Sparkles className="h-4 w-4" /> Vào Track 2 (101 UX)
            </button>
          </div>

          {/* Track 3 Card */}
          <div className="studio-card studio-card-hover relative overflow-hidden flex flex-col justify-between rounded-2xl p-6">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-500" />
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/70 px-3 py-1 text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                  <PenTool className="h-3.5 w-3.5" /> TRACK 3 • CÔNG CỤ FIGMA
                </span>
                <span className="font-mono text-sm font-extrabold text-emerald-600 dark:text-emerald-400">
                  {track3Pct}%
                </span>
              </div>
              <h3 className="mt-3.5 text-lg font-extrabold text-slate-900 dark:text-white">
                Figma Mastery: A–Z Studio
              </h3>
              <p className="text-xs font-medium text-slate-400">TechMastery Hub • 2026 (192 trang)</p>
              <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                20 chương thực hành + 7 Live Figma Simulators (Auto Layout, Constraints, Boolean, Variables, Smart Animate) + 4 Dự án Portfolio.
              </p>
              <div className="mt-4 h-2 w-full rounded-full bg-stone-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-500"
                  style={{ width: `${track3Pct}%` }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>📐 {figmaChDone}/20 chương</span>
                <span>🎛 {figmaLabsDone}/7 Simulators</span>
                <span>📁 {doneProjectSteps}/{totalProjectSteps} bước</span>
              </div>
            </div>
            <div className="mt-5 flex gap-2">
              <button
                type="button"
                onClick={() => onNavigate('#/figma')}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 transition-colors shadow-xs"
              >
                <PenTool className="h-4 w-4" /> Vào Track 3
              </button>
              <button
                type="button"
                onClick={() => onNavigate('#/figma/projects')}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-200 dark:border-emerald-800 px-3.5 py-2.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-colors"
              >
                <FolderKanban className="h-4 w-4" /> 4 Dự án
              </button>
            </div>
          </div>

          {/* Track 4 Card */}
          <div className="studio-card studio-card-hover relative overflow-hidden flex flex-col justify-between rounded-2xl p-6">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-sky-500" />
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-50 dark:bg-cyan-950/70 px-3 py-1 text-[11px] font-bold text-cyan-800 dark:text-cyan-300">
                  <Database className="h-3.5 w-3.5" /> TRACK 4 • DATABASE DESIGN
                </span>
                <span className="font-mono text-sm font-extrabold text-cyan-600 dark:text-cyan-400">
                  {track4Pct}%
                </span>
              </div>
              <h3 className="mt-3.5 text-lg font-extrabold text-slate-900 dark:text-white">
                Beginning Database Design
              </h3>
              <p className="text-xs font-medium text-slate-400">Gavin Powell • Wiley/Wrox (496 trang)</p>
              <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                4 Phần • 13 Chương (70 tiết mục): Crow’s Foot ERD, 1NF→5NF/DKNF, SQL Live Runner, Star/Snowflake DW, 7 ERD mẫu & DB Capstone.
              </p>
              <div className="mt-4 h-2 w-full rounded-full bg-stone-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-sky-500 rounded-full transition-all duration-500"
                  style={{ width: `${track4Pct}%` }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>🗄 {dbChDone}/13 chương</span>
                <span>🧪 {dbLabsDone}/8 Labs</span>
                <span>
                  ✅ Quiz: {progress.dbQuizResult ? `${progress.dbQuizResult.bestScore}/${progress.dbQuizResult.total}` : '40 câu'}
                </span>
              </div>
            </div>
            <div className="mt-5 flex gap-2">
              <button
                type="button"
                onClick={() => onNavigate('#/db')}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-cyan-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-cyan-700 transition-colors shadow-xs"
              >
                <Database className="h-4 w-4" /> Vào Track 4
              </button>
              <button
                type="button"
                onClick={() => onNavigate('#/db/lab/4')}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-cyan-200 dark:border-cyan-800 px-3.5 py-2.5 text-xs font-semibold text-cyan-700 dark:text-cyan-300 hover:bg-cyan-50 dark:hover:bg-cyan-950/40 transition-colors"
              >
                <FlaskConical className="h-4 w-4" /> SQL Runner
              </button>
            </div>
          </div>

          {/* Track 5 Card: Backend Engineering */}
          <div className="studio-card studio-card-hover relative overflow-hidden flex flex-col justify-between rounded-2xl p-6">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-600 to-indigo-500" />
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 dark:bg-violet-950/70 px-3 py-1 text-[11px] font-bold text-violet-800 dark:text-violet-300">
                  <Server className="h-3.5 w-3.5" /> TRACK 5 • BACKEND ENGINEERING
                </span>
                <span className="font-mono text-sm font-extrabold text-violet-600 dark:text-violet-400">
                  {track5Pct}%
                </span>
              </div>
              <h3 className="mt-3.5 text-lg font-extrabold text-slate-900 dark:text-white">
                Backend Developer in 30 Days
              </h3>
              <p className="text-xs font-medium text-slate-400">Pedro Marquez-Soto • BPB (539 trang)</p>
              <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                3 Phần • 12 Chương (48 tiết mục): HTTP/Threads, gRPC/REST, SQL/Redis, TDD, NIST/OAuth2/OWASP, ELK, Docker+Nginx, Pizza v2 Capstone &amp; Career.
              </p>
              <div className="mt-4 h-2 w-full rounded-full bg-stone-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-violet-600 to-indigo-500 rounded-full transition-all duration-500"
                  style={{ width: `${track5Pct}%` }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>🖥 {beChDone}/12 chương</span>
                <span>🧪 {beLabsDone}/8 Labs</span>
                <span>
                  ✅ Quiz: {progress.beQuizResult ? `${progress.beQuizResult.bestScore}/${progress.beQuizResult.total}` : '40 câu'}
                </span>
              </div>
            </div>
            <div className="mt-5 flex gap-2">
              <button
                type="button"
                onClick={() => onNavigate('#/backend')}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-violet-700 transition-colors shadow-xs"
              >
                <Server className="h-4 w-4" /> Vào Track 5
              </button>
              <button
                type="button"
                onClick={() => onNavigate('#/backend/capstone')}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-violet-200 dark:border-violet-800 px-3.5 py-2.5 text-xs font-semibold text-violet-700 dark:text-violet-300 hover:bg-violet-50 dark:hover:bg-violet-950/40 transition-colors"
              >
                <Trophy className="h-4 w-4" /> Capstone
              </button>
            </div>
          </div>

          {/* Track 6 Card: RESTful API Design Patterns */}
          <div className="studio-card studio-card-hover relative overflow-hidden flex flex-col justify-between rounded-2xl p-6">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-rose-600 to-pink-500" />
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 dark:bg-rose-950/70 px-3 py-1 text-[11px] font-bold text-rose-800 dark:text-rose-300">
                  <Waypoints className="h-3.5 w-3.5" /> TRACK 6 • RESTFUL API 2025
                </span>
                <span className="font-mono text-sm font-extrabold text-rose-600 dark:text-rose-400">
                  {track6Pct}%
                </span>
              </div>
              <h3 className="mt-3.5 text-lg font-extrabold text-slate-900 dark:text-white">
                RESTful API Design Patterns &amp; Best Practices
              </h3>
              <p className="text-xs font-medium text-slate-400">Andrzej Jarzyna &amp; Samir Amzani • Packt 9/2025 (529 trang)</p>
              <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                3 Phần • 13 Chương: API-as-a-Product, DDD Experience APIs, OpenAPI 3.1, 4-Gate CI/CD, RFC 9457/8594/6902, JSON Schema &amp; AI Hypermedia HAL-FORMS.
              </p>
              <div className="mt-4 h-2 w-full rounded-full bg-stone-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-rose-600 to-pink-500 rounded-full transition-all duration-500"
                  style={{ width: `${track6Pct}%` }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>🔗 {apiChDone}/13 chương</span>
                <span>🧪 {apiLabsDone}/8 Labs</span>
                <span>
                  ✅ Quiz: {progress.apiQuizResult ? `${progress.apiQuizResult.bestScore}/${progress.apiQuizResult.total}` : '40 câu'}
                </span>
              </div>
            </div>
            <div className="mt-5 flex gap-2">
              <button
                type="button"
                onClick={() => onNavigate('#/restapi')}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-rose-700 transition-colors shadow-xs"
              >
                <Waypoints className="h-4 w-4" /> Vào Track 6
              </button>
              <button
                type="button"
                onClick={() => onNavigate('#/restapi/specs')}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-200 dark:border-rose-800 px-3.5 py-2.5 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
              >
                <FileCode2 className="h-4 w-4" /> 7 Specs
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Study Toolkit Quick Strip (4 Shared Power Tools) */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <button
          type="button"
          onClick={() => onNavigate('#/review')}
          className="studio-card studio-card-hover rounded-2xl p-5 text-left"
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 dark:bg-violet-950/70 text-violet-600 dark:text-violet-400">
            <Layers className="h-5 w-5" />
          </span>
          <h3 className="mt-3 text-sm font-extrabold text-slate-900 dark:text-white">
            Flashcards (116) &amp; Cheat Sheet 6 Sách
          </h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Lật thẻ ôn nhanh kiến thức cốt lõi &amp; 12 bảng tra cứu 1 trang.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('#/glossary')}
          className="studio-card studio-card-hover rounded-2xl p-5 text-left"
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 dark:bg-sky-950/70 text-sky-600 dark:text-sky-400">
            <BookA className="h-5 w-5" />
          </span>
          <h3 className="mt-3 text-sm font-extrabold text-slate-900 dark:text-white">
            Từ Điển 6 Giáo Trình (247 Thuật Ngữ)
          </h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Tra cứu nhanh Song ngữ Anh–Việt kèm ví dụ thực tế từng môn.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('#/capstone')}
          className="studio-card studio-card-hover rounded-2xl p-5 text-left"
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-950/70 text-amber-600 dark:text-amber-400">
            <Trophy className="h-5 w-5" />
          </span>
          <h3 className="mt-3 text-sm font-extrabold text-slate-900 dark:text-white">
            Capstone UI/UX (5 Chặng)
          </h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Tái thiết kế sản phẩm thật từ đầu đến cuối & xuất báo cáo `.md`.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('#/checklist')}
          className="studio-card studio-card-hover rounded-2xl p-5 text-left"
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400">
            <ClipboardCheck className="h-5 w-5" />
          </span>
          <h3 className="mt-3 text-sm font-extrabold text-slate-900 dark:text-white">
            UI/UX Audit Checklist (35)
          </h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Tick kiểm định chất lượng sản phẩm trước khi bàn giao hoặc launch.
          </p>
        </button>
      </section>

      {/* Organized Track 1 Explorer (Tabbed to prevent wall-of-cards overload) */}
      <section className="studio-card rounded-3xl p-5 sm:p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200/80 dark:border-slate-800 pb-4">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
              Không Gian Track 1 — Nền Tảng Khoa Học UI/UX (Sonowal)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Chọn lộ trình ưu tiên hoặc xem chi tiết năng lực 7 chương nền tảng
            </p>
          </div>
          <div className="inline-flex rounded-xl bg-stone-100 dark:bg-slate-800 p-1">
            <button
              type="button"
              onClick={() => setLowerTab('chapters')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                lowerTab === 'chapters'
                  ? 'bg-white dark:bg-slate-900 text-indigo-700 dark:text-indigo-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <Compass className="h-3.5 w-3.5" /> 7 Chương & Lộ trình
            </button>
            <button
              type="button"
              onClick={() => setLowerTab('competency')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                lowerTab === 'competency'
                  ? 'bg-white dark:bg-slate-900 text-indigo-700 dark:text-indigo-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <BarChart3 className="h-3.5 w-3.5" /> Bản đồ Năng lực
            </button>
          </div>
        </div>

        {lowerTab === 'chapters' ? (
          <div className="space-y-6">
            {/* Compact Learning Path Pills */}
            <div className="grid gap-3 md:grid-cols-3">
              {LEARNING_PATHS.map((path) => {
                const active = progress.selectedPath === path.id;
                return (
                  <button
                    key={path.id}
                    type="button"
                    onClick={() => onSelectPath(path.id)}
                    className={`rounded-2xl border p-4 text-left transition-all ${
                      active
                        ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/40 ring-1 ring-indigo-500'
                        : 'border-stone-200 dark:border-slate-800 bg-stone-50/50 dark:bg-slate-900/50 hover:border-indigo-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-slate-900 dark:text-white">{path.title}</span>
                      {active && <CheckCircle2 className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />}
                    </div>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{path.subtitle}</p>
                    <div className="mt-2.5 text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
                      ⏱ {path.duration} • Ưu tiên: Ch.{path.recommendedChapters.join(', ')}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* 7 Chapters Grid */}
            <div className="grid gap-4 md:grid-cols-2">
              {chapterScores.map(({ chapter, score, lDone, labDone, quizBest }) => {
                const isRecommended = selectedPathObj?.recommendedChapters.includes(chapter.id);
                return (
                  <div
                    key={chapter.id}
                    className="flex flex-col justify-between rounded-2xl border border-stone-200/90 dark:border-slate-800 bg-stone-50/40 dark:bg-slate-900/60 p-5 hover:border-indigo-300 dark:hover:border-indigo-700 hover:bg-white dark:hover:bg-slate-900 transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center rounded-lg bg-indigo-100/80 dark:bg-indigo-950/70 px-2.5 py-0.5 text-xs font-mono font-bold text-indigo-700 dark:text-indigo-300">
                          {chapter.code}
                        </span>
                        <div className="flex items-center gap-2">
                          {isRecommended && (
                            <span className="rounded-full bg-amber-100 dark:bg-amber-900/40 px-2 py-0.5 text-[10px] font-bold text-amber-800 dark:text-amber-300">
                              Ưu tiên lộ trình
                            </span>
                          )}
                          <span className="font-mono text-xs font-bold text-slate-500">{score}%</span>
                        </div>
                      </div>
                      <h3 className="mt-2.5 text-base font-bold text-slate-900 dark:text-white">
                        {chapter.vietnameseTitle}
                      </h3>
                      <p className="text-xs text-slate-400">{chapter.title}</p>
                      <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {chapter.tagline}
                      </p>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-stone-200/70 dark:border-slate-800">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 mb-3">
                        <span>📖 {lDone}/{chapter.lessons.length} bài</span>
                        <span>🧪 Lab: {labDone ? 'Đã xong' : 'Sẵn sàng'}</span>
                        <span>✅ Quiz: {quizBest}</span>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => onNavigate(`#/chapter/${chapter.id}/lesson/${chapter.lessons[0].id}`)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-700 transition-colors"
                        >
                          <BookOpen className="h-3.5 w-3.5" /> Học lý thuyết
                        </button>
                        <button
                          type="button"
                          onClick={() => onNavigate(`#/chapter/${chapter.id}/lab`)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/40 px-3 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors"
                        >
                          <FlaskConical className="h-3.5 w-3.5" /> Thực hành Lab
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Điểm từng chương tính tự động từ <strong>40% Bài học</strong> + <strong>30% Phòng Lab</strong> +{' '}
              <strong>30% Điểm Quiz cao nhất</strong>.
            </p>
            <div className="space-y-3.5">
              {chapterScores.map(({ chapter, score }) => (
                <div key={chapter.id}>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-semibold text-slate-700 dark:text-slate-200 truncate pr-2">
                      {chapter.code} — {chapter.vietnameseTitle}
                    </span>
                    <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{score}%</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-stone-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-500"
                      style={{ width: `${score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
