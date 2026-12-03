import React, { useMemo, useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Award, Sparkles, ArrowLeft } from 'lucide-react';
import type { QuizQuestion, QuizRecord } from '../../types/curriculum';

interface TrackQuizRunnerProps {
  title: string;
  subtitle: string;
  backHash: string;
  backLabel: string;
  questions: QuizQuestion[];
  previousRecord?: QuizRecord;
  enableQuick10?: boolean;
  onComplete: (score: number, total: number, wrongIds: string[]) => void;
  onNavigate: (hash: string) => void;
}

export const TrackQuizRunner: React.FC<TrackQuizRunnerProps> = ({
  title,
  subtitle,
  backHash,
  backLabel,
  questions,
  previousRecord,
  enableQuick10 = false,
  onComplete,
  onNavigate,
}) => {
  const [mode, setMode] = useState<'all' | 'quick10' | 'wrong'>('all');
  const [seed, setSeed] = useState(0);
  const [answers, setAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});
  const [submitted, setSubmitted] = useState(false);

  const activeQuestions = useMemo(() => {
    if (mode === 'wrong' && previousRecord && previousRecord.wrongQuestionIds.length > 0) {
      return questions.filter((q) => previousRecord.wrongQuestionIds.includes(q.id));
    }
    if (mode === 'quick10' && questions.length > 10) {
      const copy = [...questions];
      // Deterministic shuffle using seed
      for (let i = copy.length - 1; i > 0; i--) {
        const j = (i * 7 + seed * 13 + 3) % (i + 1);
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy.slice(0, 10);
    }
    return questions;
  }, [questions, mode, seed, previousRecord]);

  const answeredCount = activeQuestions.filter((q) => answers[q.id]).length;
  const score = submitted
    ? activeQuestions.filter((q) => answers[q.id] === q.correctId).length
    : 0;

  const handleSubmit = () => {
    const wrongIds = activeQuestions
      .filter((q) => answers[q.id] !== q.correctId)
      .map((q) => q.id);
    const sc = activeQuestions.length - wrongIds.length;
    setSubmitted(true);
    onComplete(sc, activeQuestions.length, wrongIds);
  };

  const resetWithMode = (nextMode: 'all' | 'quick10' | 'wrong') => {
    setMode(nextMode);
    setSeed((s) => s + 1);
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-14">
      <div className="rounded-3xl border border-indigo-200 dark:border-indigo-900/60 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onNavigate(backHash)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> {backLabel}
          </button>
          {previousRecord && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 px-3 py-1 text-xs font-bold text-indigo-700 dark:text-indigo-300">
              <Award className="h-3.5 w-3.5" /> Kỷ lục: {previousRecord.bestScore}/{previousRecord.total} ({previousRecord.attempts} lượt)
            </span>
          )}
        </div>

        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">{title}</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{subtitle}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => resetWithMode('all')}
            className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
              mode === 'all'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            Trọn bộ ({questions.length} câu)
          </button>
          {enableQuick10 && (
            <button
              type="button"
              onClick={() => resetWithMode('quick10')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                mode === 'quick10'
                  ? 'bg-amber-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" /> Làm nhanh 10 câu ngẫu nhiên
            </button>
          )}
          {previousRecord && previousRecord.wrongQuestionIds.length > 0 && (
            <button
              type="button"
              onClick={() => resetWithMode('wrong')}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                mode === 'wrong'
                  ? 'bg-rose-600 text-white'
                  : 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300'
              }`}
            >
              Ôn lại câu sai ({previousRecord.wrongQuestionIds.length})
            </button>
          )}
        </div>
      </div>

      {submitted && (
        <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/30 p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-lg font-extrabold text-emerald-800 dark:text-emerald-300">
              Kết quả: {score}/{activeQuestions.length} câu đúng ({Math.round((score / activeQuestions.length) * 100)}%)
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
              Đọc kỹ giải thích chi tiết bên dưới từng đáp án để biến nguyên tắc thành phản xạ.
            </p>
          </div>
          <button
            type="button"
            onClick={() => resetWithMode(mode)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Làm lại
          </button>
        </div>
      )}

      <div className="space-y-4">
        {activeQuestions.map((q, idx) => {
          const picked = answers[q.id];
          return (
            <div
              key={q.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="font-bold text-sm text-slate-900 dark:text-white leading-relaxed">
                  <span className="font-mono text-indigo-600 dark:text-indigo-400 mr-2">
                    Câu {idx + 1}.
                  </span>
                  {q.question}
                </div>
                <span className="shrink-0 rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
                  {q.conceptTag}
                </span>
              </div>

              <div className="grid gap-2">
                {q.options.map((opt) => {
                  const isPicked = picked === opt.id;
                  const isCorrect = opt.id === q.correctId;
                  let style =
                    'border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700';
                  if (!submitted && isPicked) {
                    style =
                      'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/40 ring-1 ring-indigo-500';
                  } else if (submitted && isCorrect) {
                    style =
                      'border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/40';
                  } else if (submitted && isPicked && !isCorrect) {
                    style = 'border-rose-500 bg-rose-50/80 dark:bg-rose-950/40';
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={submitted}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                      className={`w-full rounded-xl border p-3 text-left transition-all ${style}`}
                    >
                      <div className="flex items-start gap-2.5 text-xs sm:text-sm">
                        <span className="font-mono font-bold text-slate-500">{opt.id}.</span>
                        <span className="flex-1 text-slate-800 dark:text-slate-100">{opt.text}</span>
                        {submitted && isCorrect && (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        )}
                        {submitted && isPicked && !isCorrect && (
                          <XCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                        )}
                      </div>
                      {submitted && (isCorrect || isPicked) && (
                        <p className="mt-2 ml-5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          {opt.explanation}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {!submitted && (
        <div className="sticky bottom-4 flex items-center justify-between rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-4 shadow-lg">
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            Đã trả lời: <strong className="font-mono">{answeredCount}/{activeQuestions.length}</strong>
          </span>
          <button
            type="button"
            disabled={answeredCount < activeQuestions.length}
            onClick={handleSubmit}
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Nộp bài & Chấm điểm
          </button>
        </div>
      )}
    </div>
  );
};
