import React, { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { LabShell } from '../../labs/LabShell';

interface DbLabProps {
  isCompleted: boolean;
  onComplete: () => void;
}

const NF5_PE = [
  { p: 'Alpha', e: 'An' },
  { p: 'Alpha', e: 'Bình' },
  { p: 'Beta', e: 'An' },
];
const NF5_PM = [
  { p: 'Alpha', m: 'Minh' },
  { p: 'Beta', m: 'Lan' },
];
const NF5_ME = [
  { m: 'Minh', e: 'An' },
  { m: 'Minh', e: 'Bình' },
  { m: 'Lan', e: 'An' },
];

export const DbLab3NormalizationWorkbench: React.FC<DbLabProps> = ({ isCompleted, onComplete }) => {
  const [stage, setStage] = useState<0 | 1 | 2 | 3>(0);
  const [anomalyMsg, setAnomalyMsg] = useState<string>('');
  const [testedAnomaly, setTestedAnomaly] = useState(false);
  const [verified5nf, setVerified5nf] = useState(false);

  const reached3nf = stage === 3;
  const allDone = testedAnomaly && reached3nf && verified5nf;

  useEffect(() => {
    if (allDone && !isCompleted) onComplete();
  }, [allDone, isCompleted, onComplete]);

  // 5NF Natural Join verification
  const joined5nf: { p: string; m: string; e: string }[] = [];
  if (verified5nf) {
    NF5_PE.forEach((pe) => {
      NF5_PM.filter((pm) => pm.p === pe.p).forEach((pm) => {
        if (NF5_ME.some((me) => me.m === pm.m && me.e === pe.e)) {
          joined5nf.push({ p: pe.p, m: pm.m, e: pe.e });
        }
      });
    });
  }

  const reset = () => {
    setStage(0);
    setAnomalyMsg('');
    setTestedAnomaly(false);
    setVerified5nf(false);
  };

  return (
    <LabShell
      title="DB Lab 3: Normalization Workbench (0NF → 1NF → 2NF → 3NF & 5NF)"
      subtitle="Chapter 4: Tự tay biến đổi bài toán Sales Order từ 0NF đầy lỗi bất thường (Anomalies) lên chuẩn 3NF và kiểm chứng phép chiếu nối 5NF."
      isCompleted={isCompleted}
      onReset={reset}
      exportFilename="db-lab3-normalization.md"
      getExportMarkdown={() =>
        `# DB Lab 3 Normalization Progress\n- Current Normal Form Stage: ${stage}NF\n- 0NF Anomaly simulated: ${testedAnomaly}\n- 5NF Join Verified (${joined5nf.length} rows): ${verified5nf}\n`
      }
      hints={[
        'Ở mức 0NF, thử bấm "Thử Insert/Delete Anomaly" để thấy hậu quả khi nhồi khách hàng, hàng hóa và cột lặp stock_1..n vào 1 bảng.',
        'Lần lượt nâng cấp 0NF → 1NF (tách dòng hàng) → 2NF (tách Customer & Stock_Item) → 3NF (tách Stock_Source_Department & bỏ cột tính total_price).',
        'Bấm "Chạy Natural Join 3 bảng 5NF" ở phía dưới để thấy 3 bảng 2 cột ghép lại ra đúng dữ liệu gốc.',
      ]}
      missions={[
        { id: 'nf-1', label: 'Trải nghiệm lỗi Insert/Delete Anomaly ở bảng 0NF', done: testedAnomaly },
        { id: 'nf-2', label: 'Chuẩn hóa hoàn chỉnh Sales Order lên 3NF (Fig. 4-29)', done: reached3nf },
        { id: 'nf-3', label: 'Kiểm chứng phép chiếu nối 5NF (Project–Manager–Employee)', done: verified5nf },
      ]}
    >
      <div className="space-y-6">
        {/* Stepper */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              Phần 1: Chuẩn hóa Từng Bước Bài Toán Sales Order (Ch.4 Try It Out, pp. 87–103)
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {([0, 1, 2, 3] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStage(s)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold ${
                    stage === s
                      ? s === 0
                        ? 'bg-rose-600 text-white'
                        : 'bg-emerald-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {s === 0 ? '0NF (Bảng phẳng lỗi)' : `${s}NF`}
                </button>
              ))}
            </div>
          </div>

          {stage === 0 && (
            <div className="space-y-3 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/60 dark:bg-rose-950/20 p-4">
              <div className="text-xs font-bold text-rose-700 dark:text-rose-300">
                ❌ 0NF Table: SALE (order#, date, cust_name, cust_addr, stock#_1, desc_1, qty_1, stock#_2, desc_2, qty_2, total_price)
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Cột lặp ngang (stock#_1, stock#_2...) gây lãng phí NULL và không thể mua món thứ 3! Thông tin khách & phòng ban nguồn hàng bị lặp lại hàng nghìn lần.
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setTestedAnomaly(true);
                    setAnomalyMsg('❌ Delete Anomaly: Xóa đơn #101 duy nhất của khách "Công ty ABC" → MẤT LUÔN số điện thoại & địa chỉ Công ty ABC! / Insert Anomaly: Không thể lưu mặt hàng mới nếu chưa ai mua!');
                  }}
                  className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white"
                >
                  Thử Insert / Delete Anomaly ở 0NF
                </button>
                <button
                  type="button"
                  onClick={() => setStage(1)}
                  className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white"
                >
                  Tách nhóm lặp lên 1NF →
                </button>
              </div>
              {anomalyMsg && <div className="rounded-lg bg-slate-950 text-amber-300 p-3 text-xs">{anomalyMsg}</div>}
            </div>
          )}

          {stage === 1 && (
            <div className="space-y-3 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/50 dark:bg-amber-950/20 p-4 text-xs">
              <div className="font-bold text-amber-800 dark:text-amber-300">
                1NF (Fig. 4-14): Tách nhóm lặp ngang thành quan hệ Master–Detail (2 bảng)
              </div>
              <div className="grid gap-3 md:grid-cols-2 font-mono">
                <div className="rounded-lg bg-white dark:bg-slate-900 p-3 border">
                  <strong>SALE_ORDER</strong> (<u>order#</u>, date, customer_name, customer_addr, total_price, sales_tax, total_amount)
                </div>
                <div className="rounded-lg bg-white dark:bg-slate-900 p-3 border">
                  <strong>SALE_ORDER_ITEM</strong> (<u>order# FK, stock#</u>, stock_desc, qty, unit_price, source_dept, source_city)
                </div>
              </div>
              <button
                type="button"
                onClick={() => setStage(2)}
                className="rounded-lg bg-indigo-600 px-3.5 py-1.5 font-bold text-white"
              >
                Tách dữ liệu tĩnh lên 2NF →
              </button>
            </div>
          )}

          {stage === 2 && (
            <div className="space-y-3 rounded-xl border border-sky-200 dark:border-sky-900/60 bg-sky-50/50 dark:bg-sky-950/20 p-4 text-xs">
              <div className="font-bold text-sky-800 dark:text-sky-300">
                2NF (Fig. 4-22): Tách dữ liệu tĩnh khỏi giao dịch động (4 bảng)
              </div>
              <div className="grid gap-2 md:grid-cols-2 font-mono">
                <div className="rounded-lg bg-white dark:bg-slate-900 p-2.5 border"><strong>CUSTOMER</strong> (<u>customer_name</u>, addr, phone)</div>
                <div className="rounded-lg bg-white dark:bg-slate-900 p-2.5 border"><strong>STOCK_ITEM</strong> (<u>stock#</u>, desc, unit_price, source_dept, source_city)</div>
                <div className="rounded-lg bg-white dark:bg-slate-900 p-2.5 border"><strong>SALE_ORDER</strong> (<u>order#</u>, customer_name FK, date, total_price, tax, total_amt)</div>
                <div className="rounded-lg bg-white dark:bg-slate-900 p-2.5 border"><strong>SALE_ORDER_ITEM</strong> (<u>order# FK, stock# FK</u>, qty)</div>
              </div>
              <button
                type="button"
                onClick={() => setStage(3)}
                className="rounded-lg bg-emerald-600 px-3.5 py-1.5 font-bold text-white"
              >
                Xóa phụ thuộc bắc cầu & cột tính toán lên 3NF →
              </button>
            </div>
          )}

          {stage === 3 && (
            <div className="space-y-3 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50/60 dark:bg-emerald-950/25 p-4 text-xs">
              <div className="flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4" /> 3NF Hoàn Chỉnh (Fig. 4-29 — 5 bảng sạch):
              </div>
              <div className="grid gap-2 md:grid-cols-2 font-mono">
                <div className="rounded-lg bg-white dark:bg-slate-900 p-2.5 border"><strong>STOCK_SOURCE_DEPARTMENT</strong> (<u>source_dept</u>, source_city) ← Mới (Xóa bắc cầu!)</div>
                <div className="rounded-lg bg-white dark:bg-slate-900 p-2.5 border"><strong>STOCK_ITEM</strong> (<u>stock#</u>, source_dept FK, desc, unit_price)</div>
                <div className="rounded-lg bg-white dark:bg-slate-900 p-2.5 border"><strong>SALE_ORDER</strong> (<u>order#</u>, customer_name FK, date, <strong>sales_tax_percentage</strong>) ← Đã xóa total_price & total_amount!</div>
                <div className="rounded-lg bg-white dark:bg-slate-900 p-2.5 border"><strong>SALE_ORDER_ITEM</strong> (<u>order# FK, stock# FK</u>, qty) & <strong>CUSTOMER</strong></div>
              </div>
            </div>
          )}
        </div>

        {/* 5NF Verifier */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Phần 2: Kiểm chứng 5th Normal Form (PJNF — Figure 4-44)
              </h3>
              <p className="text-xs text-slate-500">
                Bảng composite PK 3 cột (Project, Manager, Employee) tách thành 3 bảng 2 cột: nối lại phải trả về đúng tập gốc!
              </p>
            </div>
            <button
              type="button"
              onClick={() => setVerified5nf(true)}
              className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
            >
              Chạy NATURAL JOIN 3 bảng 5NF
            </button>
          </div>

          {verified5nf && (
            <div className="grid gap-2 sm:grid-cols-3 text-xs font-mono">
              {joined5nf.map((r, i) => (
                <div key={i} className="rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 px-3 py-2">
                  Project: <strong>{r.p}</strong> • Mgr: <strong>{r.m}</strong> • Emp: <strong>{r.e}</strong>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </LabShell>
  );
};
