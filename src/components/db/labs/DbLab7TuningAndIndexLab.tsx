import React, { useState } from 'react';
import { CheckCircle2, Gauge, KeyRound, Sparkles } from 'lucide-react';
import { LabShell, LabMission } from '../../labs/LabShell';

interface Props {
  isCompleted: boolean;
  onComplete: () => void;
}

const INDEX_SCENARIOS = [
  {
    id: 'auction-pk',
    col: 'AUCTION.auction_id (High Cardinality OLTP)',
    best: 'btree',
    explain: 'Số lượng giá trị duy nhất gần 100%, tần suất ghi cao → B-Tree chuẩn O(log n).',
  },
  {
    id: 'dw-region',
    col: 'DW_SALES.region_code (4 giá trị, chỉ Read OLAP)',
    best: 'bitmap',
    explain: 'Cardinality cực thấp trên Data Warehouse ít ghi → Bitmap nén bit và AND/OR cực nhanh.',
  },
  {
    id: 'oltp-status',
    col: 'AUCTION.status (3 giá trị, nhưng Update liên tục)',
    best: 'avoid-bitmap',
    explain: 'Tuy cardinality thấp nhưng OLTP update liên tục: Bitmap sẽ khóa cả dải hàng loạt dòng → dùng Partial B-Tree hoặc không Bitmap.',
  },
] as const;

const COMPOSITE_QUERIES = [
  {
    id: 'q1',
    sql: "WHERE category_id = 5 AND status = 'OPEN'",
    plan: 'INDEX RANGE SCAN (Dùng được cả category_id + status)',
    good: true,
  },
  {
    id: 'q2',
    sql: "WHERE status = 'OPEN' AND close_date >= '2026-06-01'",
    plan: 'FULL TABLE SCAN (Thiếu cột dẫn đầu category_id trong Left-Prefix!)',
    good: false,
  },
  {
    id: 'q3',
    sql: "WHERE UPPER(title) = 'IPHONE 16'",
    plan: 'FULL TABLE SCAN (Bọc hàm UPPER() lên cột làm vô hiệu B-Tree thường, cần Function-Based Index)',
    good: false,
  },
];

const REWRITES = [
  {
    id: 'rw-1',
    bad: 'SELECT * FROM BID WHERE YEAR(bid_time) = 2026;',
    good: "SELECT bid_id, amount, bid_time FROM BID WHERE bid_time >= '2026-01-01' AND bid_time < '2027-01-01';",
    why: 'Tránh bọc hàm YEAR() quanh cột index và tránh SELECT * để dùng Covering Index.',
  },
  {
    id: 'rw-2',
    bad: 'SELECT item_id FROM ITEM WHERE seller_id = 10 OR category_id = 3;',
    good: 'SELECT item_id FROM ITEM WHERE seller_id = 10 UNION ALL SELECT item_id FROM ITEM WHERE category_id = 3 AND seller_id <> 10;',
    why: 'OR trên 2 cột khác nhau thường ép optimizer chạy Full Scan; UNION ALL cho phép dùng cả 2 Index.',
  },
  {
    id: 'rw-3',
    bad: 'SELECT user_id FROM USERS WHERE user_id NOT IN (SELECT buyer_id FROM BID);',
    good: 'SELECT u.user_id FROM USERS u WHERE NOT EXISTS (SELECT 1 FROM BID b WHERE b.buyer_id = u.user_id);',
    why: 'NOT IN trả về 0 dòng nếu subquery có dù chỉ 1 giá trị NULL; NOT EXISTS an toàn NULL và chạy Semi-Join nhanh hơn.',
  },
];

export const DbLab7TuningAndIndexLab: React.FC<Props> = ({ isCompleted, onComplete }) => {
  const [indexAnswers, setIndexAnswers] = useState<Record<string, string>>({});
  const [testedQueries, setTestedQueries] = useState<string[]>([]);
  const [appliedRewrites, setAppliedRewrites] = useState<string[]>([]);

  const indexCorrectCount = INDEX_SCENARIOS.filter((s) => indexAnswers[s.id] === s.best).length;

  const missions: LabMission[] = [
    {
      id: 'idx-match',
      label: 'Chọn đúng loại Index cho 3 kịch bản B-Tree vs Bitmap vs Tránh Bitmap',
      done: indexCorrectCount === INDEX_SCENARIOS.length,
    },
    {
      id: 'left-prefix',
      label: 'Kiểm tra tất cả 3 câu WHERE trên Composite Index (category_id, status, close_date)',
      done: testedQueries.length === COMPOSITE_QUERIES.length,
    },
    {
      id: 'sql-rewrites',
      label: 'Áp dụng đủ 3 bản viết lại SQL tối ưu (SARGable, UNION ALL, NOT EXISTS)',
      done: appliedRewrites.length === REWRITES.length,
    },
  ];

  const handleReset = () => {
    setIndexAnswers({});
    setTestedQueries([]);
    setAppliedRewrites([]);
  };

  return (
    <LabShell
      title="DB Lab 7: Performance Tuning & Index Lab (B-Tree, Bitmap, SARGable)"
      subtitle="Chương 11 — Chọn đúng cấu trúc Index, hiểu quy tắc Left-Prefix của Composite Index và viết lại câu SQL chống Full Table Scan."
      missions={missions}
      hints={[
        'Phần 1: AUCTION.auction_id → B-Tree; DW_SALES.region_code → Bitmap; AUCTION.status OLTP hay update → Tránh Bitmap.',
        'Phần 2: Bấm kiểm tra đủ 3 truy vấn trên Index (category_id, status, close_date).',
        'Phần 3: Bấm "Tối ưu SQL" cho cả 3 anti-pattern (YEAR(), OR, NOT IN).',
      ]}
      isCompleted={isCompleted}
      onReset={handleReset}
      exportFilename="db_lab7_indexes_and_tuning.sql"
      getExportMarkdown={() => `-- DB Lab 7: Recommended Indexes & Tuned SQL\nCREATE INDEX idx_auction_cat_status_close ON AUCTION(category_id, status, close_date);\nCREATE INDEX idx_item_title_upper ON ITEM(UPPER(title));\n\n${REWRITES.map((r) => `-- ${r.why}\n${r.good}`).join('\n\n')}\n`}
    >
      <div className="space-y-6">
        {/* Part 1 */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5">
          <div className="flex items-center gap-2 mb-4">
            <KeyRound className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
            <h3 className="font-bold text-slate-900 dark:text-white">
              1. B-Tree vs Bitmap vs Avoid Bitmap ({indexCorrectCount}/{INDEX_SCENARIOS.length} đúng)
            </h3>
          </div>
          <div className="space-y-3">
            {INDEX_SCENARIOS.map((sc) => {
              const picked = indexAnswers[sc.id];
              const ok = picked === sc.best;
              return (
                <div key={sc.id} className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/40">
                  <div className="text-sm font-bold text-slate-900 dark:text-white mb-2">{sc.col}</div>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {[
                      { id: 'btree', label: 'B-Tree Index' },
                      { id: 'bitmap', label: 'Bitmap Index' },
                      { id: 'avoid-bitmap', label: 'Tránh Bitmap (Dùng Partial B-Tree)' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setIndexAnswers((p) => ({ ...p, [sc.id]: opt.id }))}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                          picked === opt.id
                            ? opt.id === sc.best
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : 'bg-rose-600 text-white border-rose-600'
                            : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  {picked && (
                    <div className={`text-xs ${ok ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                      {ok ? 'Chuẩn xác: ' : 'Chưa tối ưu: '}
                      {sc.explain}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Part 2: Composite Left-Prefix */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5">
          <div className="flex items-center gap-2 mb-3">
            <Gauge className="w-5 h-5 text-indigo-500" />
            <h3 className="font-bold text-slate-900 dark:text-white">
              2. Composite Index Left-Prefix Simulator: <code className="text-cyan-600">INDEX (category_id, status, close_date)</code>
            </h3>
          </div>
          <div className="space-y-2.5">
            {COMPOSITE_QUERIES.map((q) => {
              const tested = testedQueries.includes(q.id);
              return (
                <div key={q.id} className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <code className="text-xs font-mono font-bold text-slate-900 dark:text-white">{q.sql}</code>
                    {tested && (
                      <div className={`text-xs font-semibold mt-1 ${q.good ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
                        EXPLAIN: {q.plan}
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => setTestedQueries((p) => (p.includes(q.id) ? p : [...p, q.id]))}
                    className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
                  >
                    {tested ? 'Đã Explain' : 'Chạy EXPLAIN'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Part 3: Rewrites */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-emerald-500" />
            <h3 className="font-bold text-slate-900 dark:text-white">3. Tối ưu 3 Anti-Pattern SQL Kinh điển</h3>
          </div>
          <div className="space-y-3">
            {REWRITES.map((rw) => {
              const fixed = appliedRewrites.includes(rw.id);
              return (
                <div key={rw.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50">
                  <div className="text-xs font-mono text-rose-600 dark:text-rose-400 line-through mb-2">{rw.bad}</div>
                  {fixed ? (
                    <div className="space-y-1">
                      <div className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">{rw.good}</div>
                      <div className="text-xs text-slate-600 dark:text-slate-400">{rw.why}</div>
                    </div>
                  ) : (
                    <button
                      onClick={() => setAppliedRewrites((p) => [...p, rw.id])}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                    >
                      Áp dụng SQL SARGable
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {missions.every((m) => m.done) && !isCompleted && (
            <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Hoàn tất bài thực hành Index & SQL Tuning!
              </span>
              <button
                onClick={onComplete}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
              >
                Đánh dấu hoàn thành Lab 7
              </button>
            </div>
          )}
        </div>
      </div>
    </LabShell>
  );
};
