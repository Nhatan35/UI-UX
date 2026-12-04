import React, { useState } from 'react';
import { ArrowLeft, Check, Copy, Download, FileCode2, Sparkles } from 'lucide-react';
import { RESTAPI_SPEC_DOCS } from '../../data/restapi';
import { downloadTextFile } from '../../utils/exportMarkdown';

interface RestApiSpecsGalleryProps {
  selectedSpecId?: string;
  onNavigate: (hash: string) => void;
}

export const RestApiSpecsGallery: React.FC<RestApiSpecsGalleryProps> = ({
  selectedSpecId,
  onNavigate,
}) => {
  const activeSpec =
    RESTAPI_SPEC_DOCS.find((s) => s.id === selectedSpecId) ?? RESTAPI_SPEC_DOCS[0];
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(activeSpec.content);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleDownload = () => {
    downloadTextFile(
      activeSpec.filename,
      activeSpec.content,
      activeSpec.language === 'json'
        ? 'application/json;charset=utf-8'
        : 'text/yaml;charset=utf-8',
    );
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-16">
      <div className="studio-card relative overflow-hidden rounded-3xl p-6 space-y-3">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-rose-600 via-pink-500 to-orange-500" />
        <button
          type="button"
          onClick={() => onNavigate('#/restapi')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700 dark:text-rose-400 hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Quay lại Tổng quan REST API
        </button>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2.5">
          <FileCode2 className="h-7 w-7 text-rose-600" /> Thư Viện {RESTAPI_SPEC_DOCS.length} Đặc Tả Chuẩn Công Nghiệp (2025)
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl">
          Bộ đặc tả hoàn chỉnh từ sách <em>RESTful API Design Patterns</em>: OpenAPI 3.1, AsyncAPI 3.0,
          SLA4OAI 1.0, RFC 9457 Problem Details, AI-Navigable HAL-FORMS, 4-Gate Shift-Left CI/CD và Arazzo 2024 —
          có thể sao chép hoặc tải trực tiếp về máy chạy với Spectral, Prism và AJV CLI.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-4 space-y-2">
          {RESTAPI_SPEC_DOCS.map((spec) => {
            const active = spec.id === activeSpec.id;
            return (
              <button
                key={spec.id}
                type="button"
                onClick={() => onNavigate(`#/restapi/specs/${spec.id}`)}
                className={`w-full rounded-2xl border p-4 text-left transition-all space-y-1 ${
                  active
                    ? 'border-rose-500 bg-rose-50/80 dark:bg-rose-950/50 shadow-xs'
                    : 'border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-rose-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[10px] font-mono font-bold text-rose-700 dark:text-rose-300">
                  <span>{spec.standard}</span>
                  <span>{spec.chapterRef}</span>
                </div>
                <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {spec.title}
                </div>
                <div className="text-[11px] font-mono text-slate-500 truncate">{spec.filename}</div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-8 space-y-4">
          <div className="studio-card rounded-3xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="rounded-md bg-rose-100 dark:bg-rose-950/70 px-2 py-0.5 text-[11px] font-mono font-bold text-rose-800 dark:text-rose-300">
                  {activeSpec.standard} • {activeSpec.chapterRef}
                </span>
                <h2 className="mt-1.5 text-lg font-extrabold text-slate-900 dark:text-white">
                  {activeSpec.title}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  {activeSpec.summary}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-stone-50"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'Đã copy' : 'Copy'}
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-rose-700"
                >
                  <Download className="h-3.5 w-3.5" /> Tải {activeSpec.filename}
                </button>
              </div>
            </div>

            <div className="rounded-2xl bg-stone-50 dark:bg-slate-800/50 border border-stone-200/80 dark:border-slate-700 p-3.5 space-y-1.5">
              <div className="text-[11px] font-extrabold text-rose-700 dark:text-rose-300 flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5" /> Điểm sáng kỹ thuật trong đặc tả này:
              </div>
              <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                {activeSpec.highlights.map((h, i) => (
                  <li key={i}>• {h}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 text-slate-100">
              <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 text-[11px] font-mono text-rose-300 flex justify-between">
                <span>{activeSpec.filename}</span>
                <span className="uppercase text-slate-400">{activeSpec.language}</span>
              </div>
              <pre className="p-4 text-xs font-mono leading-relaxed overflow-x-auto max-h-[540px]">
                <code>{activeSpec.content}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
