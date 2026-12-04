import React, { useState } from 'react';
import { ArrowLeft, Check, Copy, Network } from 'lucide-react';
import { DB_REFERENCE_ERDS } from '../../data/db';

interface DbErdGalleryViewProps {
  selectedErdId?: string;
  onNavigate: (hash: string) => void;
}

export const DbErdGalleryView: React.FC<DbErdGalleryViewProps> = ({
  selectedErdId,
  onNavigate,
}) => {
  const activeErd = DB_REFERENCE_ERDS.find((e) => e.id === selectedErdId) ?? DB_REFERENCE_ERDS[0];
  const [selectedTableName, setSelectedTableName] = useState<string>(activeErd.tables[0].name);
  const [copiedDdl, setCopiedDdl] = useState(false);

  const selectedTable =
    activeErd.tables.find((t) => t.name === selectedTableName) ?? activeErd.tables[0];

  const copyDdl = () => {
    navigator.clipboard?.writeText(activeErd.ddlPreview).catch(() => {});
    setCopiedDdl(true);
    setTimeout(() => setCopiedDdl(false), 1600);
  };

  const roleColor = (role: string) => {
    if (role === 'fact') return { fill: '#fef3c7', stroke: '#d97706', text: '#92400e' };
    if (role === 'dimension') return { fill: '#e0f2fe', stroke: '#0284c7', text: '#075985' };
    if (role === 'join') return { fill: '#ede9fe', stroke: '#7c3aed', text: '#5b21b6' };
    return { fill: '#f0fdf4', stroke: '#16a34a', text: '#166534' };
  };

  const getTableCenter = (name: string) => {
    const t = activeErd.tables.find((x) => x.name === name);
    if (!t) return { x: 100, y: 100 };
    const w = t.w ?? 170;
    const h = 34 + Math.min(t.columns.length, 4) * 16;
    return { x: t.x + w / 2, y: t.y + h / 2 };
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-14">
      {/* Header & 7 ERD Selector */}
      <div className="rounded-3xl border border-indigo-200 dark:border-indigo-900/60 bg-white dark:bg-slate-900 p-6 space-y-4">
        <button
          type="button"
          onClick={() => onNavigate('#/db')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-700 dark:text-cyan-400 hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Quay lại Tổng quan Database Design
        </button>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400">
              <Network className="h-4 w-4" /> APPENDIX B (BOOK PP. 435–442) • 7 MẪU CSDL CHUẨN
            </div>
            <h1 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
              Thư Viện Sơ Đồ ERD Crow’s Foot Tương Tác (Figures B-1 → B-7)
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {DB_REFERENCE_ERDS.map((erd) => {
            const active = erd.id === activeErd.id;
            return (
              <button
                key={erd.id}
                type="button"
                onClick={() => {
                  onNavigate(`#/db/erd/${erd.id}`);
                  setSelectedTableName(erd.tables[0].name);
                }}
                className={`rounded-xl px-3 py-2 text-xs font-bold transition-colors ${
                  active
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-indigo-50'
                }`}
              >
                {erd.figureRef.split(' ')[0]} {erd.figureRef.split(' ')[1]} • {erd.domain} ({erd.modelType})
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: SVG Canvas + Inspector */}
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">{activeErd.title}</h2>
              <p className="text-xs text-slate-500">{activeErd.summary}</p>
            </div>
            <span className="rounded-md bg-cyan-100 dark:bg-cyan-950 px-2.5 py-0.5 font-mono text-[11px] font-bold text-cyan-800 dark:text-cyan-300">
              {activeErd.tables.length} bảng
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2">
            <svg viewBox="0 0 690 540" className="w-full min-w-[540px] h-auto">
              {/* Relations */}
              {activeErd.relations.map((rel, i) => {
                const a = getTableCenter(rel.from);
                const b = getTableCenter(rel.to);
                if (rel.type === 'self') {
                  return (
                    <g key={i}>
                      <path
                        d={`M ${a.x + 40} ${a.y - 20} C ${a.x + 80} ${a.y - 55}, ${a.x + 95} ${a.y + 15}, ${a.x + 45} ${a.y + 10}`}
                        fill="none"
                        stroke="#6366f1"
                        strokeWidth="1.5"
                        strokeDasharray="4 3"
                      />
                    </g>
                  );
                }
                const mx = (a.x + b.x) / 2;
                const my = (a.y + b.y) / 2;
                return (
                  <g key={i}>
                    <line
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke={rel.identifying ? '#4f46e5' : '#64748b'}
                      strokeWidth="1.6"
                      strokeDasharray={rel.identifying ? undefined : '5 3'}
                    />
                    <rect x={mx - 18} y={my - 9} width="36" height="16" rx="4" fill="#0f172a" fillOpacity="0.82" />
                    <text x={mx} y={my + 2} textAnchor="middle" fontSize="9" fill="#f8fafc" fontWeight="bold">
                      {rel.label}
                    </text>
                  </g>
                );
              })}

              {/* Interactive Table Nodes */}
              {activeErd.tables.map((tbl) => {
                const w = tbl.w ?? 175;
                const previewCols = tbl.columns.slice(0, 4);
                const h = 30 + previewCols.length * 16 + 8;
                const colors = roleColor(tbl.role);
                const isSel = selectedTable.name === tbl.name;

                return (
                  <g
                    key={tbl.name}
                    className="cursor-pointer"
                    onClick={() => setSelectedTableName(tbl.name)}
                  >
                    <rect
                      x={tbl.x}
                      y={tbl.y}
                      width={w}
                      height={h}
                      rx={tbl.role === 'join' ? 10 : 4}
                      fill={colors.fill}
                      stroke={isSel ? '#0f172a' : colors.stroke}
                      strokeWidth={isSel ? 2.8 : 1.5}
                    />
                    <rect x={tbl.x} y={tbl.y} width={w} height={24} rx={3} fill={colors.stroke} />
                    <text x={tbl.x + 8} y={tbl.y + 15} fontSize="10.5" fontWeight="bold" fill="#ffffff">
                      {tbl.name}
                    </text>
                    {previewCols.map((c, idxC) => (
                      <text
                        key={c.name}
                        x={tbl.x + 8}
                        y={tbl.y + 39 + idxC * 15}
                        fontSize="9.5"
                        fill={colors.text}
                        fontFamily="monospace"
                      >
                        {c.key ? `[${c.key}] ` : ''}
                        {c.name}
                      </text>
                    ))}
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="flex flex-wrap gap-3 text-[11px] text-slate-500">
            <span>🟢 Entity (OLTP)</span>
            <span>🟣 Join / Dependent (Nét liền = Identifying)</span>
            <span>🔵 Dimension (DW)</span>
            <span>🟡 Fact Table (DW)</span>
          </div>
        </div>

        {/* Right: Table Inspector & DDL Copy */}
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Soi chi tiết bảng (Click trên sơ đồ)
              </span>
              <span className="rounded bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-500">
                {selectedTable.role}
              </span>
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">{selectedTable.name}</h3>

            <div className="space-y-2">
              {selectedTable.columns.map((c) => (
                <div
                  key={c.name}
                  className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70 px-3 py-2 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-bold text-slate-900 dark:text-white">{c.name}</span>
                    <div className="flex items-center gap-1">
                      {c.key && (
                        <span className="rounded bg-indigo-600 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                          {c.key}
                        </span>
                      )}
                      <span className="text-[10px] text-slate-500">
                        {c.nullable ? 'NULL' : 'NOT NULL'}
                      </span>
                    </div>
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] text-emerald-700 dark:text-emerald-300">
                    Sách: {c.datatype}
                    {c.modernType ? ` • Modern: ${c.modernType}` : ''}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                DDL Script Tiêu Biểu
              </h3>
              <button
                type="button"
                onClick={copyDdl}
                className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-indigo-700"
              >
                {copiedDdl ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copiedDdl ? 'Đã copy DDL!' : 'Copy DDL'}</span>
              </button>
            </div>
            <pre className="rounded-xl bg-slate-950 text-emerald-300 p-3.5 font-mono text-[11px] overflow-x-auto leading-relaxed">
              {activeErd.ddlPreview}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
