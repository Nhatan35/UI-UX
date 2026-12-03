import React from 'react';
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
} from 'lucide-react';
import { ALL_LESSONS, CHAPTERS } from '../../data/chapters';
import { LEARNING_PATHS } from '../../data/preface';
import { ALL_UX101_PRINCIPLES, UX101_LABS } from '../../data/ux101';
import { FIGMA_CHAPTERS, FIGMA_LABS, FIGMA_PROJECTS } from '../../data/figma';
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
  const uxTotal = ALL_UX101_PRINCIPLES.length; // 102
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

  const totalMasteryPct = Math.round((track1Pct + track2Pct + track3Pct) / 3);
  const totalLabsDoneAll = completedLabsCount + uxLabsDone + figmaLabsDone;
  const totalLabsAll = CHAPTERS.length + UX101_LABS.length + FIGMA_LABS.length; // 22

  // Per-chapter competency score for Track 1 (0-100): 40% lessons + 30% lab + 30% quiz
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
    figmaChDone === 0;
  const selectedPathObj = LEARNING_PATHS.find((p) => p.id === progress.selectedPath);

  return (
    <div className="mx-auto max-w-6xl space-y-8 pb-12">
      {/* Unified 3-Track Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 p-6 sm:p-8 text-white shadow-lg">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-xs">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              <span>3 Giáo Trình Chuẩn Quốc Tế • 22 Phòng Lab & Simulators • 92 Câu Quiz</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              UI/UX & Figma Master Studio — Từ Nền Tảng Khoa Học Đến Thực Chiến Sản Phẩm
            </h1>
            <p className="text-sm sm:text-base text-indigo-100 leading-relaxed">
              Một không gian duy nhất kết hợp trọn vẹn 3 cuốn sách kinh điển: Nền tảng Khoa học UI/UX (Sonowal), 101+1 Nguyên tắc Thực chiến (Will Grant) và Làm chủ Figma từ A–Z kèm 7 Simulator sống & 4 Dự án Portfolio.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate(isBrandNew ? '#/preface' : progress.lastVisitedHash)}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-indigo-700 shadow-sm hover:bg-indigo-50 transition-colors"
              >
                <span>{isBrandNew ? 'Bắt đầu học ngay' : 'Tiếp tục bài gần nhất'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('#/ux101')}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400/20 border border-amber-300/30 px-4 py-2.5 text-sm font-semibold text-white hover:bg-amber-400/30 transition-colors"
              >
                <Flame className="h-4 w-4 text-amber-300" />
                <span>101 UX Principles</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('#/figma')}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-400/20 border border-emerald-300/30 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-400/30 transition-colors"
              >
                <PenTool className="h-4 w-4 text-emerald-300" />
                <span>Figma Mastery</span>
              </button>
            </div>
          </div>

          {/* Unified Mastery Ring Card */}
          <div className="shrink-0 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-5 w-full lg:w-76">
            <div className="flex items-center justify-between text-xs font-semibold text-indigo-100">
              <span>Tổng điểm Master (3 Tracks)</span>
              <span className="font-mono text-base font-bold text-white">{totalMasteryPct}%</span>
            </div>
            <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-emerald-400 transition-all duration-500"
                style={{ width: `${totalMasteryPct}%` }}
              />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-white/10 p-2">
                <div className="font-mono text-sm font-bold">{completedLessonsCount}/39</div>
                <div className="text-[10px] text-indigo-100">Sonowal</div>
              </div>
              <div className="rounded-xl bg-white/10 p-2">
                <div className="font-mono text-sm font-bold">{uxMastered}/102</div>
                <div className="text-[10px] text-indigo-100">101 UX</div>
              </div>
              <div className="rounded-xl bg-white/10 p-2">
                <div className="font-mono text-sm font-bold">{figmaChDone}/20</div>
                <div className="text-[10px] text-indigo-100">Figma Ch.</div>
              </div>
            </div>
            <div className="mt-2.5 flex items-center justify-between rounded-xl bg-white/10 px-3 py-1.5 text-xs">
              <span className="text-indigo-100">Phòng Lab & Simulators</span>
              <span className="font-mono font-bold text-emerald-300">
                {totalLabsDoneAll}/{totalLabsAll}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Tracks Entry Cards */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            3 Lộ Trình Thành Thạo (Mastery Tracks)
          </h2>
          <span className="text-xs text-slate-500">Chuyển đổi linh hoạt mọi lúc trên Sidebar</span>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {/* Track 1 Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-indigo-200 dark:border-indigo-900/60 bg-white dark:bg-slate-900 p-5 shadow-xs hover:shadow-md transition-all">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-lg bg-indigo-100 dark:bg-indigo-950 px-2.5 py-1 text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                  TRACK 1 • NỀN TẢNG
                </span>
                <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
                  {track1Pct}%
                </span>
              </div>
              <h3 className="mt-3 text-base font-extrabold text-slate-900 dark:text-white">
                UI/UX Foundational Principles
              </h3>
              <p className="text-xs text-slate-400">Gunikhan Sonowal (CRC Press • 190 trang)</p>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                7 chương nền tảng khoa học: Quy trình thiết kế, Hick/Fitts/Gestalt, IA & Card Sorting, 5D IxD, Hệ màu 60-30-10 và WCAG 2.2.
              </p>
              <div className="mt-3 h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${track1Pct}%` }} />
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500">
                <span>📖 {completedLessonsCount}/39 bài</span>
                <span>🧪 {completedLabsCount}/7 Labs</span>
                <span>🏆 {progress.capstoneCompletedStages.length}/5 Capstone</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('#/chapter/1/lesson/1.1')}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-bold text-white hover:bg-indigo-700 transition-colors"
            >
              <BookOpen className="h-3.5 w-3.5" /> Vào Track 1 (Sonowal)
            </button>
          </div>

          {/* Track 2 Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-amber-200 dark:border-amber-900/60 bg-white dark:bg-slate-900 p-5 shadow-xs hover:shadow-md transition-all">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-lg bg-amber-100 dark:bg-amber-950 px-2.5 py-1 text-[11px] font-bold text-amber-800 dark:text-amber-300">
                  TRACK 2 • THỰC CHIẾN UX
                </span>
                <span className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400">
                  {track2Pct}%
                </span>
              </div>
              <h3 className="mt-3 text-base font-extrabold text-slate-900 dark:text-white">
                101 UX Principles (2nd Ed.)
              </h3>
              <p className="text-xs text-slate-400">Will Grant (Packt • 326 trang)</p>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                15 nhóm • Trọn bộ 101+1 nguyên tắc xử lý Form, Controls, Navigation, Copywriting, Accessibility và chống Dark Patterns + 8 Labs tương tác.
              </p>
              <div className="mt-3 h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full" style={{ width: `${track2Pct}%` }} />
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500">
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
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-600 px-3 py-2 text-xs font-bold text-white hover:bg-amber-700 transition-colors"
            >
              <Sparkles className="h-3.5 w-3.5" /> Vào Track 2 (101 UX)
            </button>
          </div>

          {/* Track 3 Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-white dark:bg-slate-900 p-5 shadow-xs hover:shadow-md transition-all">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-lg bg-emerald-100 dark:bg-emerald-950 px-2.5 py-1 text-[11px] font-bold text-emerald-800 dark:text-emerald-300">
                  TRACK 3 • CÔNG CỤ FIGMA
                </span>
                <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  {track3Pct}%
                </span>
              </div>
              <h3 className="mt-3 text-base font-extrabold text-slate-900 dark:text-white">
                Figma Mastery: A–Z Studio
              </h3>
              <p className="text-xs text-slate-400">TechMastery Hub (2026 • 192 trang)</p>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                20 chương thực hành + 7 Live Figma Simulators (Auto Layout, Constraints, Boolean, Variables, Smart Animate, Shortcut Trainer) & 4 Dự án Portfolio.
              </p>
              <div className="mt-3 h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${track3Pct}%` }} />
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500">
                <span>📘 {figmaChDone}/20 chương</span>
                <span>🎛 {figmaLabsDone}/7 Simulators</span>
                <span>📁 {doneProjectSteps}/{totalProjectSteps} bước</span>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => onNavigate('#/figma')}
                className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-700 transition-colors"
              >
                <PenTool className="h-3.5 w-3.5" /> Vào Track 3
              </button>
              <button
                type="button"
                onClick={() => onNavigate('#/figma/projects')}
                className="inline-flex items-center justify-center gap-1 rounded-xl border border-emerald-200 dark:border-emerald-800 px-3 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-colors"
              >
                <FolderKanban className="h-3.5 w-3.5" /> 4 Dự án
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Path selector (Track 1) */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <Compass className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Chọn Lộ Trình Học Phù Hợp (Track 1: Nền tảng Sonowal)
            </h2>
          </div>
          <span className="text-xs text-slate-500">Mọi chương & Lab đều mở tự do — không bị khóa</span>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {LEARNING_PATHS.map((path) => {
            const active = progress.selectedPath === path.id;
            return (
              <button
                key={path.id}
                type="button"
                onClick={() => onSelectPath(path.id)}
                className={`rounded-xl border p-4 text-left transition-all ${
                  active
                    ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/40 ring-1 ring-indigo-500'
                    : 'border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900 dark:text-white">{path.title}</span>
                  {active && <CheckCircle2 className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />}
                </div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{path.subtitle}</p>
                <div className="mt-3 text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
                  ⏱ {path.duration} • Ưu tiên: Ch.{path.recommendedChapters.join(', ')}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Track 1: 7 Chapters Grid */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            Track 1 — 7 Chương Nền Tảng & Phòng Lab Thực Hành
          </h2>
          {selectedPathObj && (
            <span className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
              Đang theo: {selectedPathObj.title}
            </span>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {chapterScores.map(({ chapter, score, lDone, labDone, quizBest }) => {
            const isRecommended = selectedPathObj?.recommendedChapters.includes(chapter.id);
            return (
              <div
                key={chapter.id}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-md transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-1 text-xs font-mono font-bold text-indigo-700 dark:text-indigo-300">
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

                  <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                    {chapter.vietnameseTitle}
                  </h3>
                  <p className="text-xs font-medium text-slate-400">{chapter.title}</p>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {chapter.tagline}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 mb-3">
                    <span>📖 {lDone}/{chapter.lessons.length} bài</span>
                    <span>🧪 Lab: {labDone ? 'Đã xong' : 'Sẵn sàng'}</span>
                    <span>✅ Quiz: {quizBest}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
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
      </section>

      {/* Skill Competency Breakdown & Practical Tools */}
      <section className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Bản Đồ Năng Lực Nền Tảng 7 Chương (Skill Competency)
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Tính tự động từ 40% Bài học + 30% Phòng Lab + 30% Điểm Quiz cao nhất.
          </p>
          <div className="mt-4 space-y-3">
            {chapterScores.map(({ chapter, score }) => (
              <div key={chapter.id}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-medium text-slate-700 dark:text-slate-300 truncate pr-2">
                    {chapter.code} — {chapter.vietnameseTitle}
                  </span>
                  <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{score}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-indigo-600 dark:bg-indigo-400 transition-all duration-500"
                    style={{ width: `${score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => onNavigate('#/capstone')}
            className="flex-1 rounded-2xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 p-5 text-left hover:border-amber-400 transition-colors"
          >
            <Trophy className="h-6 w-6 text-amber-600 dark:text-amber-400" />
            <h3 className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
              Dự Án Thực Chiến Capstone (5 Chặng)
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Xâu chuỗi toàn bộ Ch.1 → Ch.7 để tái thiết kế một sản phẩm thực tế & xuất báo cáo tổng kết.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('#/checklist')}
            className="flex-1 rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/30 p-5 text-left hover:border-emerald-400 transition-colors"
          >
            <ClipboardCheck className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
            <h3 className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
              UI/UX Production Checklist (35 Tiêu chí)
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Tick kiểm định trực tiếp website/app thật bạn đang làm và xuất báo cáo Audit (.md).
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('#/review')}
            className="flex-1 rounded-2xl border border-violet-200 dark:border-violet-900/60 bg-violet-50/70 dark:bg-violet-950/30 p-5 text-left hover:border-violet-400 transition-colors"
          >
            <Layers className="h-6 w-6 text-violet-600 dark:text-violet-400" />
            <h3 className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
              Flashcards (62) & Cheat Sheet 3 Sách
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
              Ôn nhanh 62 thẻ kiến thức cốt lõi & bảng tra cứu định luật UX + phím tắt Figma.
            </p>
          </button>
        </div>
      </section>
    </div>
  );
};
