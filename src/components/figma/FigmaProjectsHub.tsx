import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Circle,
  Copy,
  Download,
  FileText,
  FolderKanban,
} from 'lucide-react';
import { FIGMA_PROJECTS } from '../../data/figma';
import { downloadTextFile } from '../../utils/exportMarkdown';
import type { LearningProgressState } from '../../types/curriculum';

interface FigmaProjectsHubProps {
  selectedProjectId?: string;
  progress: LearningProgressState;
  onToggleStep: (projectId: string, stepId: string) => void;
  onSaveCaseStudy: (draft: CaseStudyDraft) => void;
  onNavigate: (hash: string) => void;
}

export interface CaseStudyDraft {
  projectName: string;
  problem: string;
  constraints: string;
  process: string;
  finalSolution: string;
  outcome: string;
}

const DEFAULT_CASE_STUDY: CaseStudyDraft = {
  projectName: 'Finio — Mobile Personal Finance App',
  problem: 'Người dùng trẻ thường ngại mở app quản lý tài chính vì bảng số liệu rối mắt, gây lo âu khi xem chi tiêu cuối tháng.',
  constraints: 'Thiết kế mobile-first trên khung iPhone 16 Pro (393×852), hệ lưới 4 cột 16px, chuẩn tương phản WCAG AA trên nền Dark Mode.',
  process: 'Phác thảo Wireframe 5 khối dọc -> kiểm tra Zoom-out 2 giây -> xây dựng 7 Color Styles + 3 Text Styles -> tạo Auto Layout Components.',
  finalSolution: 'Màn hình Home phân tầng thị giác rõ: Balance Card nổi bật ở trên, 3 Quick Actions dưới tầm ngón cái, biểu đồ tuần & danh sách giao dịch mã màu xanh/trắng.',
  outcome: 'Rút gọn thời gian kiểm tra số dư xuống dưới 2 giây và tạo nền tảng Design System sẵn sàng bàn giao cho Dev Mode.',
};

export const FigmaProjectsHub: React.FC<FigmaProjectsHubProps> = ({
  selectedProjectId,
  progress,
  onToggleStep,
  onSaveCaseStudy,
  onNavigate,
}) => {
  const activeProj =
    FIGMA_PROJECTS.find((p) => p.id === selectedProjectId) ?? FIGMA_PROJECTS[0];
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  const savedDraft = (progress.labDrafts['figma_portfolio_casestudy'] as CaseStudyDraft | undefined) ?? DEFAULT_CASE_STUDY;
  const [draft, setDraft] = useState<CaseStudyDraft>(savedDraft);

  const checkedSteps = progress.figmaProjectSteps[activeProj.id] ?? [];

  const copyValue = (val: string) => {
    navigator.clipboard?.writeText(val).catch(() => {});
    setCopiedToken(val);
    setTimeout(() => setCopiedToken(null), 1500);
  };

  const updateDraft = (key: keyof CaseStudyDraft, value: string) => {
    const next = { ...draft, [key]: value };
    setDraft(next);
    onSaveCaseStudy(next);
  };

  const exportProjectSpec = () => {
    const lines = [
      `# ${activeProj.name}`,
      `> ${activeProj.tagline} (${activeProj.chapterRef})\n`,
      `## Brief\n${activeProj.brief}\n`,
      `## Specs`,
      ...activeProj.specs.map((s) => `- ${s}`),
      `\n## Color & Design Tokens`,
      ...activeProj.tokens.map((t) => `- **${t.name}**: \`${t.value}\` — ${t.usage}`),
      `\n## Text Styles`,
      ...activeProj.textStyles.map((ts) => `- **${ts.name}**: ${ts.spec}`),
      `\n## Build Checklist (${checkedSteps.length}/${activeProj.steps.length})`,
      ...activeProj.steps.map(
        (st) => `- [${checkedSteps.includes(st.id) ? 'x' : ' '}] **${st.phase}**: ${st.task}`,
      ),
    ];
    downloadTextFile(`figma-project-${activeProj.id}.md`, lines.join('\n'));
  };

  const exportCaseStudy = () => {
    const md = `# Portfolio Case Study: ${draft.projectName}\n\n## 1. Problem\n${draft.problem}\n\n## 2. Constraints\n${draft.constraints}\n\n## 3. Process & Iterations\n${draft.process}\n\n## 4. Final Design Solution\n${draft.finalSolution}\n\n## 5. Outcome & Reflection\n${draft.outcome}\n`;
    downloadTextFile('figma-portfolio-case-study.md', md);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8 pb-14">
      {/* Header & Project Tabs */}
      <div className="rounded-3xl border border-violet-200 dark:border-violet-900/60 bg-white dark:bg-slate-900 p-6 space-y-4">
        <button
          type="button"
          onClick={() => onNavigate('#/figma')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Quay lại Tổng quan Figma
        </button>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 dark:text-violet-300">
              <FolderKanban className="h-4 w-4" /> PART 6 • 4 DỰ ÁN PORTFOLIO THỰC TẾ (CH.15–18)
            </div>
            <h1 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
              Không Gian Thực Hành 4 Dự Án Figma + Portfolio Case Study Builder
            </h1>
          </div>
          <button
            type="button"
            onClick={exportProjectSpec}
            className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-bold text-white hover:bg-violet-700"
          >
            <Download className="h-4 w-4" /> Xuất Spec Dự Án (.md)
          </button>
        </div>

        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4 pt-1">
          {FIGMA_PROJECTS.map((proj) => {
            const active = proj.id === activeProj.id;
            const doneCnt = (progress.figmaProjectSteps[proj.id] ?? []).length;
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => onNavigate(`#/figma/projects/${proj.id}`)}
                className={`rounded-2xl border p-3.5 text-left transition-all ${
                  active
                    ? 'border-violet-500 bg-violet-50/80 dark:bg-violet-950/40 ring-1 ring-violet-500'
                    : 'border-slate-200 dark:border-slate-800 hover:border-violet-300'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-violet-600 dark:text-violet-400 font-bold">{proj.chapterRef.split(' ')[0]} {proj.chapterRef.split(' ')[1]}</span>
                  <span className="text-slate-500">{doneCnt}/{proj.steps.length}</span>
                </div>
                <div className="mt-1 text-xs font-extrabold text-slate-900 dark:text-white line-clamp-1">
                  {proj.name.replace(/^Project \d+:\s*/, '')}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Project Workspace */}
      <div className="grid gap-6 lg:grid-cols-5">
        {/* Left: Brief, Specs, Tokens (1-click copy), Text Styles */}
        <div className="lg:col-span-3 space-y-5">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <span className="rounded-md bg-violet-100 dark:bg-violet-950/60 px-2.5 py-0.5 text-[11px] font-mono font-bold text-violet-700 dark:text-violet-300">
              {activeProj.chapterRef}
            </span>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">{activeProj.name}</h2>
            <p className="text-xs font-semibold text-slate-500">{activeProj.tagline}</p>
            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">{activeProj.brief}</p>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Thông số kỹ thuật (File & Grid Specs)
              </div>
              <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-disc pl-5">
                {activeProj.specs.map((sp) => (
                  <li key={sp}>{sp}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* 1-Click Copy Color/Design Tokens */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Bảng Màu & Design Tokens (Bấm để Copy mã HEX sang Figma)
              </h3>
              {copiedToken && (
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  ✓ Đã copy {copiedToken}
                </span>
              )}
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {activeProj.tokens.map((tk) => (
                <button
                  key={tk.name}
                  type="button"
                  onClick={() => copyValue(tk.value)}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-800 p-2.5 text-left hover:border-indigo-400 transition-colors group"
                >
                  {tk.isColor ? (
                    <span
                      className="h-9 w-9 shrink-0 rounded-lg border border-slate-300 dark:border-slate-700 shadow-xs"
                      style={{ backgroundColor: tk.value }}
                    />
                  ) : (
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 font-mono text-[10px] font-bold">
                      TK
                    </span>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold text-slate-900 dark:text-white truncate">{tk.name}</span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                        {tk.value}
                        {copiedToken === tk.value ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3 opacity-50 group-hover:opacity-100" />}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 truncate">{tk.usage}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Text Styles */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Hệ Thống Text Styles Chuẩn Của Dự Án
            </h3>
            <div className="space-y-2">
              {activeProj.textStyles.map((ts) => (
                <div
                  key={ts.name}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 px-3.5 py-2.5 text-xs"
                >
                  <span className="font-bold text-slate-900 dark:text-white">{ts.name}</span>
                  <span className="font-mono text-emerald-700 dark:text-emerald-300">{ts.spec}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Step-by-step Build Checklist */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4 h-fit">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Checklist Thực Hành Từng Bước
            </h3>
            <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400">
              {checkedSteps.length}/{activeProj.steps.length}
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-emerald-500 transition-all"
              style={{ width: `${Math.round((checkedSteps.length / activeProj.steps.length) * 100)}%` }}
            />
          </div>
          <div className="space-y-2.5">
            {activeProj.steps.map((st) => {
              const checked = checkedSteps.includes(st.id);
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => onToggleStep(activeProj.id, st.id)}
                  className={`flex w-full items-start gap-2.5 rounded-xl border p-3 text-left transition-all ${
                    checked
                      ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30'
                      : 'border-slate-200 dark:border-slate-800 hover:border-indigo-300'
                  }`}
                >
                  {checked ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="h-4 w-4 text-slate-300 shrink-0 mt-0.5" />
                  )}
                  <div className="text-xs">
                    <span className="font-extrabold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                      {st.phase}:{' '}
                    </span>
                    <span className={checked ? 'line-through text-slate-500' : 'text-slate-800 dark:text-slate-100'}>
                      {st.task}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Portfolio Case Study Outline Builder (Ch.20.1) */}
      <section className="rounded-3xl border border-indigo-200 dark:border-indigo-900/60 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400">
              <FileText className="h-4 w-4" /> CHAPTER 20.1 • PORTFOLIO CASE STUDY BUILDER
            </div>
            <h2 className="mt-1 text-lg font-extrabold text-slate-900 dark:text-white">
              Trình Soạn Dàn Ý Case Study Chuẩn 5 Phần (Tự động lưu)
            </h2>
            <p className="text-xs text-slate-500">
              Nhà tuyển dụng không chỉ xem ảnh UI đẹp — họ xem Problem, Constraints, Process, Final Design và Outcome của bạn.
            </p>
          </div>
          <button
            type="button"
            onClick={exportCaseStudy}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
          >
            <Download className="h-4 w-4" /> Xuất Case Study (.md)
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Tên Dự Án Portfolio
            </label>
            <input
              type="text"
              value={draft.projectName}
              onChange={(e) => updateDraft('projectName', e.target.value)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-sm"
            />
          </div>
          {(
            [
              ['problem', '1. Problem (Bài toán & Nỗi đau người dùng)'],
              ['constraints', '2. Constraints (Ràng buộc kỹ thuật, thiết bị, thời gian)'],
              ['process', '3. Process & Iterations (Wireframe -> Feedback -> Điều chỉnh)'],
              ['finalSolution', '4. Final Design (Giải pháp UI, Tokens & Components)'],
              ['outcome', '5. Outcome & Reflection (Kết quả đo lường & Bài học)'],
            ] as const
          ).map(([key, label]) => (
            <div key={key} className={key === 'outcome' ? 'md:col-span-2' : ''}>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                {label}
              </label>
              <textarea
                rows={3}
                value={draft[key]}
                onChange={(e) => updateDraft(key, e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-3 text-xs leading-relaxed"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
