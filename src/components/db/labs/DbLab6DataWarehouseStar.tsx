import React, { useState } from 'react';
import { BarChart3, CheckCircle2, Database, RefreshCw } from 'lucide-react';
import { LabShell, LabMission } from '../../labs/LabShell';

interface Props {
  isCompleted: boolean;
  onComplete: () => void;
}

export const DbLab6DataWarehouseStar: React.FC<Props> = ({ isCompleted, onComplete }) => {
  const [modelType, setModelType] = useState<'oltp' | 'star' | 'snowflake'>('star');
  const [scaleExp, setScaleExp] = useState<6 | 9 | 12 | 15>(12);
  const [scdType, setScdType] = useState<'type1' | 'type2' | 'type3'>('type2');
  const [mvMode, setMvMode] = useState<'fast-demand' | 'complete-commit' | 'fast-commit'>('fast-demand');
  const [exploredModels, setExploredModels] = useState<string[]>(['star']);

  const selectModel = (m: 'oltp' | 'star' | 'snowflake') => {
    setModelType(m);
    setExploredModels((prev) => (prev.includes(m) ? prev : [...prev, m]));
  };

  const joinCost =
    modelType === 'oltp'
      ? Math.round(Math.pow(10, Math.min(scaleExp - 6, 6)) * 18)
      : modelType === 'snowflake'
      ? Math.round(Math.pow(10, Math.min(scaleExp - 7, 5)) * 4.5)
      : Math.round(Math.pow(10, Math.min(scaleExp - 7, 5)) * 1.2);

  const storageScore = modelType === 'star' ? 'Trung bình (Dim phi chuẩn hóa)' : modelType === 'snowflake' ? 'Thấp nhất (Chuẩn hóa Dim phụ)' : 'Thấp (OLTP 3NF)';

  const missions: LabMission[] = [
    {
      id: 'compare-dw',
      label: 'So sánh cả 3 kiến trúc: OLTP 3NF, Star Schema & Snowflake Schema',
      done: exploredModels.length === 3,
    },
    {
      id: 'scale-10-15',
      label: 'Kiểm thử quy mô Fact Table 10^15 dòng với Star Schema',
      done: scaleExp === 15 && modelType === 'star',
    },
    {
      id: 'scd-mv',
      label: 'Chọn SCD Type 2 giữ lịch sử & Fast Refresh On Demand cho MV_LISTINGS',
      done: scdType === 'type2' && mvMode === 'fast-demand',
    },
  ];

  const handleReset = () => {
    setModelType('star');
    setScaleExp(12);
    setScdType('type2');
    setMvMode('fast-demand');
    setExploredModels(['star']);
  };

  return (
    <LabShell
      title="DB Lab 6: Data Warehouse — Star vs Snowflake & Materialized Views"
      subtitle="Chương 9 & 10 — Mô hình Fact & Dimension quy mô 10^12–10^15 dòng, xử lý Slowly Changing Dimension (SCD) và làm mới Materialized View MV_LISTINGS."
      missions={missions}
      hints={[
        'Bấm lần lượt vào OLTP 3NF, Star Schema và Snowflake Schema để quan sát số bảng phải JOIN và thời gian phản hồi khi dữ liệu tăng.',
        'Kéo thanh quy mô lên 10^15 rows ở chế độ Star Schema để thấy vì sao DW bắt buộc phải bỏ qua 3NF.',
        'SCD Type 2 thêm dòng mới với effective_date/expiry_date để bảo toàn doanh thu lịch sử theo thành phố cũ. Materialized View MV_LISTINGS nên dùng FAST REFRESH + ON DEMAND (hoặc lịch định kỳ) để tránh khóa giao dịch OLTP.',
      ]}
      isCompleted={isCompleted}
      onReset={handleReset}
      exportFilename="db_lab6_dw_star_mv.sql"
      getExportMarkdown={() => `-- DB Lab 6: Data Warehouse & Materialized View\nCREATE TABLE FACT_AUCTION_SALES (\n  sale_sk BIGINT PRIMARY KEY,\n  time_sk INT NOT NULL,\n  buyer_sk INT NOT NULL,\n  item_sk INT NOT NULL,\n  hammer_price DECIMAL(12,2)\n);\n-- SCD Type 2 Dimension\n-- effective_from DATE, effective_to DATE, is_current BOOLEAN\n\n-- Materialized View Refresh Strategy: ${mvMode}\nCREATE MATERIALIZED VIEW MV_LISTINGS AS\nSELECT a.auction_id, i.title, c.category_name, a.current_bid\nFROM AUCTION a JOIN ITEM i ON a.item_id = i.item_id JOIN CATEGORY c ON i.category_id = c.category_id;\n`}
    >
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <Database className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
              <h3 className="font-bold text-slate-900 dark:text-white">1. OLTP 3NF vs Star vs Snowflake Scale Simulator</h3>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold">
              <span>Quy mô Fact Table:</span>
              {([6, 9, 12, 15] as const).map((exp) => (
                <button
                  key={exp}
                  onClick={() => setScaleExp(exp)}
                  className={`px-2.5 py-1 rounded-lg border ${
                    scaleExp === exp
                      ? 'bg-cyan-600 text-white border-cyan-600'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  10^{exp}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
            {[
              { id: 'oltp', name: 'OLTP 3NF (12+ bảng)', joins: '11 JOINs sâu', note: 'Chuẩn cho ghi giao dịch nhỏ lẻ, thảm họa khi quét BI toàn bảng.' },
              { id: 'star', name: 'Star Schema (1 Fact + 4 Dim)', joins: 'Chỉ 1-hop JOIN', note: 'Nhanh nhất cho BI/OLAP nhờ Dimension phi chuẩn hóa phẳng.' },
              { id: 'snowflake', name: 'Snowflake Schema (Dim tách nhánh)', joins: '2–3 hop JOIN', note: 'Tiết kiệm dung lượng Dimension khổng lồ nhưng truy vấn chậm hơn Star.' },
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => selectModel(m.id as 'oltp' | 'star' | 'snowflake')}
                className={`text-left p-4 rounded-xl border-2 transition ${
                  modelType === m.id
                    ? 'border-cyan-500 bg-cyan-50/70 dark:bg-cyan-950/30'
                    : 'border-slate-200 dark:border-slate-700 hover:border-cyan-300'
                }`}
              >
                <div className="text-sm font-bold text-slate-900 dark:text-white mb-1">{m.name}</div>
                <div className="text-xs font-bold text-cyan-600 dark:text-cyan-400 mb-1.5">{m.joins}</div>
                <p className="text-xs text-slate-600 dark:text-slate-400">{m.note}</p>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/70 text-xs">
            <div>
              <span className="text-slate-500 block">Ước tính thời gian truy vấn:</span>
              <span className="text-base font-extrabold text-slate-900 dark:text-white">
                {joinCost > 3600 ? `${Math.round(joinCost / 3600)} giờ (Timeout!)` : `${joinCost} giây`}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block">Khóa khuyên dùng:</span>
              <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
                {modelType === 'oltp' ? 'Natural / UUID / PK 3NF' : 'Surrogate Key (INT/BIGINT tuần tự)'}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block">Dung lượng lưu trữ:</span>
              <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{storageScore}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* SCD */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5">
            <div className="flex items-center gap-2 mb-3">
              <BarChart3 className="w-5 h-5 text-indigo-500" />
              <h3 className="font-bold text-slate-900 dark:text-white">2. Slowly Changing Dimension (Khách đổi TP)</h3>
            </div>
            <div className="space-y-2">
              {[
                { id: 'type1', title: 'SCD Type 1: Ghi đè CITY mới', desc: 'Đơn giản nhưng làm sai lệch toàn bộ báo cáo doanh thu quá khứ theo thành phố.' },
                { id: 'type2', title: 'SCD Type 2: Tạo dòng Dimension mới (Khuyên dùng)', desc: 'Giữ nguyên lịch sử cũ với effective_from / expiry_date / is_current.' },
                { id: 'type3', title: 'SCD Type 3: Thêm cột prev_city', desc: 'Chỉ nhớ được 1 lần đổi gần nhất, không giữ chuỗi lịch sử dài hạn.' },
              ].map((s) => (
                <button
                  key={s.id}
                  onClick={() => setScdType(s.id as 'type1' | 'type2' | 'type3')}
                  className={`w-full text-left p-3 rounded-xl border ${
                    scdType === s.id
                      ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/30'
                      : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <div className="text-xs font-bold text-slate-900 dark:text-white">{s.title}</div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{s.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Materialized View */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5">
            <div className="flex items-center gap-2 mb-3">
              <RefreshCw className="w-5 h-5 text-emerald-500" />
              <h3 className="font-bold text-slate-900 dark:text-white">3. Materialized View: MV_LISTINGS Refresh</h3>
            </div>
            <div className="space-y-2">
              {[
                { id: 'fast-demand', title: 'FAST REFRESH + ON DEMAND (Incremental Log)', desc: 'Chỉ cập nhật phần delta mới đổi theo lịch 5 phút/lần, không làm chậm giao dịch OLTP.' },
                { id: 'complete-commit', title: 'COMPLETE REFRESH + ON COMMIT', desc: 'Tính lại toàn bộ 10 triệu dòng mỗi lần có 1 giao dịch commit → sập hệ thống.' },
                { id: 'fast-commit', title: 'FAST REFRESH + ON COMMIT', desc: 'Phù hợp dữ liệu ít ghi, nhưng gây áp lực lock nếu bảng gốc có lượng ghi lớn.' },
              ].map((mv) => (
                <button
                  key={mv.id}
                  onClick={() => setMvMode(mv.id as 'fast-demand' | 'complete-commit' | 'fast-commit')}
                  className={`w-full text-left p-3 rounded-xl border ${
                    mvMode === mv.id
                      ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30'
                      : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <div className="text-xs font-bold text-slate-900 dark:text-white">{mv.title}</div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{mv.desc}</div>
                </button>
              ))}
            </div>

            {missions.every((m) => m.done) && !isCompleted && (
              <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
                <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Đã tối ưu Star Schema & MV!
                </span>
                <button
                  onClick={onComplete}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                >
                  Đánh dấu hoàn thành Lab 6
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </LabShell>
  );
};
