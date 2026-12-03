import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Award,
  AlertCircle,
  Briefcase,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import type { Chapter, QuizRecord } from '../../types/curriculum';

interface QuizRunnerProps {
  chapter: Chapter;
  record?: QuizRecord;
  onRecordResult: (chapterId: number, score: number, total: number, wrongIds: string[]) => void;
}

export const QuizRunner: React.FC<QuizRunnerProps> = ({ chapter, record, onRecordResult }) => {
  const [reviewWrongOnly, setReviewWrongOnly] = useState(false);
  const [answers, setAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const questions =
    reviewWrongOnly && record && record.wrongQuestionIds.length > 0
      ? chapter.quiz.filter((q) => record.wrongQuestionIds.includes(q.id))
      : chapter.quiz;

  const answeredCount = questions.filter((q) => answers[q.id]).length;

  const handleSubmit = () => {
    let score = 0;
    const wrongIds: string[] = [];
    for (const q of questions) {
      if (answers[q.id] === q.correctId) score++;
      else wrongIds.push(q.id);
    }
    setSubmitted(true);
    if (!reviewWrongOnly) {
      onRecordResult(chapter.id, score, questions.length, wrongIds);
    }
  };

  const handleReset = (onlyWrong = false) => {
    setReviewWrongOnly(onlyWrong);
    setAnswers({});
    setSubmitted(false);
  };

  const currentScore = submitted
    ? questions.filter((q) => answers[q.id] === q.correctId).length
    : 0;

  return (
    <div className="max-w-4xl space-y-8 pb-12">
      {/* Quiz summary header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <div>
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            Kiểm Tra Kiến Thức {chapter.code} ({questions.length} câu hỏi)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Mỗi đáp án đều có giải thích chi tiết lý do đúng/sai sau khi nộp bài.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {record && (
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 px-3 py-1.5 text-xs font-bold text-indigo-700 dark:text-indigo-300">
              <Award className="h-4 w-4" /> Điểm cao nhất: {record.bestScore}/{record.total}
            </span>
          )}
          {record && record.wrongQuestionIds.length > 0 && !reviewWrongOnly && (
            <button
              type="button"
              onClick={() => handleReset(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 px-3 py-1.5 text-xs font-bold text-amber-800 dark:text-amber-300 hover:bg-amber-100"
            >
              <AlertCircle className="h-3.5 w-3.5" /> Ôn lại {record.wrongQuestionIds.length} câu sai
            </button>
          )}
          {reviewWrongOnly && (
            <button
              type="button"
              onClick={() => handleReset(false)}
              className="rounded-xl border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300"
            >
              Làm đủ {chapter.quiz.length} câu
            </button>
          )}
        </div>
      </div>

      {/* Questions */}
      <div className="space-y-5">
        {questions.map((q, idx) => {
          const picked = answers[q.id];
          const isCorrect = submitted && picked === q.correctId;

          return (
            <div
              key={q.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
                  <span className="font-mono text-indigo-600 dark:text-indigo-400 mr-2">
                    Câu {idx + 1}.
                  </span>
                  {q.question}
                </h3>
                <span className="shrink-0 rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[11px] font-medium text-slate-500">
                  {q.conceptTag}
                </span>
              </div>

              <div className="space-y-2">
                {q.options.map((opt) => {
                  const selected = picked === opt.id;
                  const isRightOpt = opt.id === q.correctId;

                  let style =
                    'border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700';
                  if (submitted) {
                    if (isRightOpt) {
                      style =
                        'border-emerald-400 bg-emerald-50/70 dark:border-emerald-700 dark:bg-emerald-950/40';
                    } else if (selected && !isRightOpt) {
                      style = 'border-rose-400 bg-rose-50/70 dark:border-rose-700 dark:bg-rose-950/40';
                    }
                  } else if (selected) {
                    style = 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/40 ring-1 ring-indigo-500';
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={submitted}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                      className={`w-full rounded-xl border p-3.5 text-left transition-all ${style}`}
                    >
                      <div className="flex items-start gap-2.5 text-sm">
                        <span className="font-mono font-bold text-slate-500 dark:text-slate-400">
                          {opt.id}.
                        </span>
                        <span className="flex-1 text-slate-800 dark:text-slate-200">{opt.text}</span>
                        {submitted && isRightOpt && (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        )}
                        {submitted && selected && !isRightOpt && (
                          <XCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                        )}
                      </div>
                      {submitted && (
                        <p className="mt-2 pl-6 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          {opt.explanation}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div
                  className={`text-xs font-semibold ${
                    isCorrect ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {isCorrect ? '✓ Chính xác!' : `✗ Chưa đúng — Đáp án đúng là ${q.correctId}.`}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Submit / Result Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        {submitted ? (
          <div className="text-sm font-bold text-slate-900 dark:text-white">
            Kết quả lượt này:{' '}
            <span className="text-indigo-600 dark:text-indigo-400 font-mono text-base">
              {currentScore}/{questions.length}
            </span>{' '}
            ({Math.round((currentScore / questions.length) * 100)}%)
          </div>
        ) : (
          <div className="text-xs text-slate-500">
            Đã chọn {answeredCount}/{questions.length} câu
          </div>
        )}

        <div className="flex gap-2">
          {submitted ? (
            <button
              type="button"
              onClick={() => handleReset(false)}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-bold text-white hover:bg-indigo-700"
            >
              <RotateCcw className="h-4 w-4" /> Làm lại Quiz
            </button>
          ) : (
            <button
              type="button"
              disabled={answeredCount < questions.length}
              onClick={handleSubmit}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Nộp bài & Xem giải thích chi tiết
            </button>
          )}
        </div>
      </div>

      {/* Real-world Case Study */}
      <section className="rounded-3xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/40 dark:bg-indigo-950/20 p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
          <Briefcase className="h-4 w-4" /> TÌNH HUỐNG THỰC TẾ (REAL-WORLD CASE STUDY)
        </div>
        <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
          {chapter.caseStudy.title}
        </h3>
        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <strong>Bối cảnh:</strong> {chapter.caseStudy.scenario}
        </p>
        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <strong>Bài toán:</strong> {chapter.caseStudy.challenge}
        </p>

        <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
          <div className="text-xs font-bold text-slate-500 mb-2">Câu hỏi tự suy ngẫm trước khi mở đáp án:</div>
          <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700 dark:text-slate-300">
            {chapter.caseStudy.guidingQuestions.map((gq, i) => (
              <li key={i}>{gq}</li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          onClick={() => setShowSolution((s) => !s)}
          className="inline-flex items-center gap-2 rounded-xl bg-slate-900 dark:bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:opacity-90"
        >
          {showSolution ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          <span>{showSolution ? 'Ẩn phân tích chuyên gia' : 'Xem phân tích & lời giải chuyên gia'}</span>
        </button>

        {showSolution && (
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-900/60 p-5 space-y-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-2">
                Phân tích & Giải pháp chuẩn UX
              </div>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                {chapter.caseStudy.expertSolution.map((sol, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 text-emerald-500 shrink-0" />
                    <span>{sol}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Chỉ số đo lường thành công (Metrics)
              </div>
              <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600 dark:text-slate-400">
                {chapter.caseStudy.metricsToTrack.map((m, idx) => (
                  <li key={idx}>{m}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
