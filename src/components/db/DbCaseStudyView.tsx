import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Download,
  AlertTriangle,
  ShieldCheck,
  Wrench,
  ClipboardCheck,
  BookOpen,
} from 'lucide-react';
import {
  DB_CAPSTONE_TEMPLATES,
  DB_CASESTUDY_STAGES,
  DB_PRODUCTION_CHECKLIST,
} from '../../data/db';
import { downloadTextFile } from '../../utils/exportMarkdown';
import type { LearningProgressState } from '../../types/curriculum';

interface DbCaseStudyViewProps {
  progress: LearningProgressState;
  onToggleCaseStage: (stage: number) => void;
  onToggleChecklist: (itemId: string) => void;
  onNavigate: (hash: string) => void;
}

export const DbCaseStudyView: React.FC<DbCaseStudyViewProps> = ({
  progress,
  onToggleCaseStage,
  onToggleChecklist,
  onNavigate,
}) => {
  const [tab, setTab] = useState<'book' | 'capstone' | 'checklist'>('book');

  // Capstone Architect State
  const [templateIdx, setTemplateIdx] = useState(0);
  const template = DB_CAPSTONE_TEMPLATES[templateIdx];
  const [tables, setTables] = useState(template.starterTables);
  const [separateDw, setSeparateDw] = useState(false);

  const selectTemplate = (idx: number) => {
    setTemplateIdx(idx);
    setTables(DB_CAPSTONE_TEMPLATES[idx].starterTables);
    setSeparateDw(false);
  };

  const updateTable = (i: number, patch: Partial<(typeof tables)[0]>) => {
    setTables((prev) => prev.map((t, idx) => (idx === i ? { ...t, ...patch } : t)));
  };

  // Auto-Audit according to Gavin Powell rules
  const auditIssues: string[] = [];
  tables.forEach((t) => {
    if (t.pkType === 'natural_text')
      auditIssues.push(`⚠️ ${t.name}: Đang dùng chuỗi làm PK — hãy chuyển sang Surrogate INT + giữ UNIQUE nghiệp vụ (Ch.3, 10).`);
    if (!t.hasFkIndex)
      auditIssues.push(`⚠️ ${t.name}: Thiếu Index cho Foreign Key — dễ gây Full Scan & khóa bảng khi tải cao (Ch.3, 11).`);
    if (t.moneyType === 'float')
      auditIssues.push(`🚨 ${t.name}: Dùng FLOAT cho tiền tệ — dễ sai số làm tròn! Phải đổi sang NUMERIC(12,2) / DECIMAL (Ch.3).`);
    if (t.hasNullFkBug)
      auditIssues.push(`⚠️ ${t.name}: Cân nhắc xem FK bắt buộc có đang để NULL sai Business Rule không (Ch.10).`);
    if (t.joinDepthEstimate >= 6)
      auditIssues.push(`⚠️ ${t.name}: Độ sâu JOIN ≥ 6 bảng — có dấu hiệu Over-normalization gây chậm web > 7s (Ch.8, 10).`);
  });
  if (!separateDw) {
    auditIssues.push('💡 Kiến trúc: Nên tách riêng bản sao Star Schema (Data Warehouse) cho báo cáo thay vì chạy thẳng lên OLTP (Ch.1, 7).');
  }

  const auditScore = Math.max(20, 100 - auditIssues.length * 14);

  const generateSqlDdl = () => {
    const lines = [
      `-- Production PostgreSQL / ANSI DDL for ${template.name}`,
      `-- Audit Score: ${auditScore}/100 (Gavin Powell Principles)\n`,
    ];
    tables.forEach((t) => {
      lines.push(`CREATE TABLE ${t.name.split(' ')[0]} (`);
      lines.push(
        `  id ${t.pkType === 'surrogate_int' ? 'INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY' : 'VARCHAR(64) PRIMARY KEY'},`,
      );
      if (t.moneyType !== 'none') {
        lines.push(
          `  amount ${t.moneyType === 'numeric_decimal' ? 'NUMERIC(12,2)' : 'FLOAT'} NOT NULL,`,
        );
      }
      lines.push(`  parent_ref_id INT ${t.hasNullFkBug ? 'NULL' : 'NOT NULL'}`);
      lines.push(`);`);
      if (t.hasFkIndex) {
        lines.push(`CREATE INDEX idx_${t.name.split(' ')[0].toLowerCase()}_parent ON ${t.name.split(' ')[0]}(parent_ref_id);`);
      }
      lines.push('');
    });
    if (separateDw) {
      lines.push(`-- Data Warehouse Star Schema (Ch.7 & Ch.13)`);
      lines.push(`CREATE TABLE FACT_ANALYTICS (fact_id BIGINT PRIMARY KEY, time_id INT, entity_id INT, total_amount NUMERIC(14,2));`);
    }
    return lines.join('\n');
  };

  const exportChecklist = () => {
    const checked = progress.dbChecklistCheckedIds;
    const lines = [
      `# Production Database Design Audit Report (${checked.length}/${DB_PRODUCTION_CHECKLIST.length})\n`,
      ...DB_PRODUCTION_CHECKLIST.map(
        (c) => `- [${checked.includes(c.id) ? 'x' : ' '}] **[${c.priority}]** ${c.title} — ${c.description}`,
      ),
    ];
    downloadTextFile('db-production-audit.md', lines.join('\n'));
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-14">
      <div className="rounded-3xl border border-violet-200 dark:border-violet-900/60 bg-white dark:bg-slate-900 p-6 space-y-4">
        <button
          type="button"
          onClick={() => onNavigate('#/db')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Quay lại Tổng quan Database Design
        </button>

        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Case Study (Ch.9–12), DB Capstone Architect & 20-Item Production Checklist
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Vừa học tiến hóa 4 giai đoạn dự án thật trong sách (Online Auction House & Musicians), vừa tự tay thiết kế & kiểm định Schema `.sql` cho Finio, Focusly và E-Commerce.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            ['book', `Case Study Sách 4 Chặng (${progress.dbCaseStudyCompletedStages.length}/4)`, BookOpen],
            ['capstone', 'DB Capstone Architect (Xuất .sql)', Wrench],
            ['checklist', `DB Production Checklist (${progress.dbChecklistCheckedIds.length}/20)`, ClipboardCheck],
          ].map(([id, label, Icon]) => {
            const Comp = Icon as React.FC<{ className?: string }>;
            return (
              <button
                key={id as string}
                type="button"
                onClick={() => setTab(id as typeof tab)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                  tab === id
                    ? 'bg-violet-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                <Comp className="h-4 w-4" /> {label as string}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: BOOK CASE STUDY 4 STAGES */}
      {tab === 'book' && (
        <div className="space-y-4">
          {DB_CASESTUDY_STAGES.map((st) => {
            const done = progress.dbCaseStudyCompletedStages.includes(st.stage);
            return (
              <div
                key={st.stage}
                className={`rounded-2xl border p-5 sm:p-6 bg-white dark:bg-slate-900 space-y-4 ${
                  done ? 'border-emerald-300 dark:border-emerald-800' : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="font-mono text-xs font-bold text-violet-600 dark:text-violet-400">
                      {st.chapterRef}
                    </span>
                    <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">{st.title}</h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleCaseStage(st.stage)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold ${
                      done
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {done ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
                    {done ? 'Đã hoàn thành chặng' : 'Đánh dấu xong chặng'}
                  </button>
                </div>

                <div className="grid gap-3 md:grid-cols-3 text-xs">
                  <div className="rounded-xl bg-cyan-50/70 dark:bg-cyan-950/30 border border-cyan-200 dark:border-cyan-900/50 p-3.5 space-y-1">
                    <div className="font-extrabold text-cyan-800 dark:text-cyan-300">Auction House — OLTP</div>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{st.auctionOltp}</p>
                  </div>
                  <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 p-3.5 space-y-1">
                    <div className="font-extrabold text-amber-800 dark:text-amber-300">Auction House — Data Warehouse</div>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{st.auctionDw}</p>
                  </div>
                  <div className="rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900/50 p-3.5 space-y-1">
                    <div className="font-extrabold text-indigo-800 dark:text-indigo-300">Try It Out Song song — Musicians</div>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{st.musiciansComparison}</p>
                  </div>
                </div>

                <div className="rounded-xl bg-slate-100 dark:bg-slate-800/70 px-4 py-2.5 text-xs font-medium text-slate-800 dark:text-slate-200">
                  <strong>💡 Bài học cốt lõi:</strong> {st.keyLesson}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 2: REAL-WORLD DB CAPSTONE ARCHITECT */}
      {tab === 'capstone' && (
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3 space-y-4">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <div className="text-xs font-bold uppercase text-slate-400">1. Chọn Dự Án Thực Tế</div>
              <div className="flex flex-wrap gap-2">
                {DB_CAPSTONE_TEMPLATES.map((tp, idx) => (
                  <button
                    key={tp.id}
                    type="button"
                    onClick={() => selectTemplate(idx)}
                    className={`rounded-xl px-3 py-2 text-xs font-bold ${
                      templateIdx === idx
                        ? 'bg-cyan-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {tp.name.split('—')[0]}
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">{template.brief}</p>
            </div>

            {/* Table Configurators */}
            {tables.map((tbl, i) => (
              <div
                key={tbl.name}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3"
              >
                <div className="font-mono text-sm font-extrabold text-slate-900 dark:text-white">{tbl.name}</div>
                <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
                  <label className="block">
                    <span className="font-semibold text-slate-500">Loại Primary Key</span>
                    <select
                      value={tbl.pkType}
                      onChange={(e) => updateTable(i, { pkType: e.target.value as 'surrogate_int' | 'natural_text' })}
                      className="mt-1 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-1.5"
                    >
                      <option value="surrogate_int">Surrogate INT (Nhanh ✅)</option>
                      <option value="natural_text">Natural Text String (Chậm ⚠️)</option>
                    </select>
                  </label>

                  {tbl.moneyType !== 'none' && (
                    <label className="block">
                      <span className="font-semibold text-slate-500">Kiểu Tiền tệ</span>
                      <select
                        value={tbl.moneyType}
                        onChange={(e) => updateTable(i, { moneyType: e.target.value as 'numeric_decimal' | 'float' })}
                        className="mt-1 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-1.5"
                      >
                        <option value="float">FLOAT (Rủi ro sai số 🚨)</option>
                        <option value="numeric_decimal">NUMERIC(12,2) / DECIMAL (Chuẩn ✅)</option>
                      </select>
                    </label>
                  )}

                  <label className="flex items-center gap-2 font-semibold cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={tbl.hasFkIndex}
                      onChange={(e) => updateTable(i, { hasFkIndex: e.target.checked })}
                      className="accent-emerald-600"
                    />
                    Tạo Index thủ công cho Foreign Key
                  </label>

                  <label className="flex items-center gap-2 font-semibold cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={!tbl.hasNullFkBug}
                      onChange={(e) => updateTable(i, { hasNullFkBug: !e.target.checked })}
                      className="accent-emerald-600"
                    />
                    Khóa ngoại bắt buộc đặt NOT NULL
                  </label>
                </div>
              </div>
            ))}

            <label className="flex items-center gap-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 text-xs font-bold cursor-pointer">
              <input
                type="checkbox"
                checked={separateDw}
                onChange={(e) => setSeparateDw(e.target.checked)}
                className="accent-cyan-600 h-4 w-4"
              />
              <span>Tách Star Schema Data Warehouse riêng cho báo cáo nặng (không chạy Ad-hoc lên OLTP)</span>
            </label>
          </div>

          {/* Right: Live Auto-Audit & Export .sql */}
          <div className="lg:col-span-2 space-y-4">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase text-slate-400">Auto-Audit Chuẩn Powell</span>
                <span
                  className={`font-mono text-lg font-black ${
                    auditScore >= 90 ? 'text-emerald-600' : auditScore >= 70 ? 'text-amber-600' : 'text-rose-600'
                  }`}
                >
                  {auditScore}/100
                </span>
              </div>

              {auditIssues.length === 0 ? (
                <div className="flex items-center gap-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 p-3 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  <ShieldCheck className="h-5 w-5 shrink-0" />
                  <span>Thiết kế đạt chuẩn Production 100/100 theo Gavin Powell!</span>
                </div>
              ) : (
                <div className="space-y-2">
                  {auditIssues.map((msg, i) => (
                    <div key={i} className="flex items-start gap-2 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 p-2.5 text-xs text-slate-700 dark:text-slate-200">
                      <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                      <span>{msg}</span>
                    </div>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={() => downloadTextFile(`${template.id}-schema.sql`, generateSqlDdl())}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-600 py-2.5 text-xs font-bold text-white hover:bg-cyan-700"
              >
                <Download className="h-4 w-4" /> Xuất File Production (.sql)
              </button>
            </div>

            <pre className="rounded-2xl bg-slate-950 text-emerald-300 p-4 font-mono text-[11px] overflow-x-auto leading-relaxed">
              {generateSqlDdl()}
            </pre>
          </div>
        </div>
      )}

      {/* TAB 3: 20-ITEM DB PRODUCTION CHECKLIST */}
      {tab === 'checklist' && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                20 Tiêu Chí Kiểm Định DB Trước Khi Ship Production
              </h2>
              <p className="text-xs text-slate-500">
                Đã hoàn thành: {progress.dbChecklistCheckedIds.length}/{DB_PRODUCTION_CHECKLIST.length}
              </p>
            </div>
            <button
              type="button"
              onClick={exportChecklist}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
            >
              <Download className="h-4 w-4" /> Xuất Audit Report (.md)
            </button>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {DB_PRODUCTION_CHECKLIST.map((item) => {
              const checked = progress.dbChecklistCheckedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onToggleChecklist(item.id)}
                  className={`flex items-start gap-3 rounded-xl border p-3.5 text-left transition-all ${
                    checked
                      ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/60 dark:bg-emerald-950/30'
                      : 'border-slate-200 dark:border-slate-800 hover:border-cyan-300'
                  }`}
                >
                  {checked ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="h-4 w-4 text-slate-300 shrink-0 mt-0.5" />
                  )}
                  <div className="text-xs space-y-0.5">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                          item.priority === 'P0'
                            ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                            : 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                        }`}
                      >
                        {item.priority}
                      </span>
                      <span className="font-bold text-slate-900 dark:text-white">{item.title}</span>
                    </div>
                    <p className="text-slate-500">{item.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
