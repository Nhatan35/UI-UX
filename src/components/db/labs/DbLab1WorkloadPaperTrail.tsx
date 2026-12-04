import React, { useEffect, useState } from 'react';
import { CheckCircle2, FileText } from 'lucide-react';
import { LabShell } from '../../labs/LabShell';

interface DbLabProps {
  isCompleted: boolean;
  onComplete: () => void;
}

type ArchType = 'OLTP' | 'Client-Server' | 'Data Warehouse' | 'Object';

const WORKLOADS: { id: string; text: string; correct: ArchType }[] = [
  { id: 'w1', text: 'Sàn đấu giá Internet 24/7 với >1.000 lượt trả giá/giây', correct: 'OLTP' },
  { id: 'w2', text: 'Phần mềm kế toán nội bộ 35 nhân viên dùng giờ hành chính', correct: 'Client-Server' },
  { id: 'w3', text: 'Hệ thống dự báo doanh số đọc 5 năm dữ liệu lịch sử hàng tỷ dòng', correct: 'Data Warehouse' },
  { id: 'w4', text: 'Truy xuất cực nhanh 1 đối tượng 3D phức hợp kèm kế thừa Class (không cần báo cáo SQL)', correct: 'Object' },
];

const INVOICE_ZONES = [
  { id: 'z1', label: 'INVOICE # z0061843', extract: 'Bảng ORDER / INVOICE: cần Surrogate/Sequence PK cho số chứng từ giao dịch.' },
  { id: 'z2', label: 'BILL TO & SHIP TO', extract: 'Tách riêng người mua và địa chỉ giao hàng (6 trường Địa chỉ / Shipper ở Ch.11).' },
  { id: 'z3', label: 'QTY • ITEM • PRICE (Nhiều dòng)', extract: 'Quan hệ 1:N từ ORDER sang ORDER_ITEM (không được lặp cột item_1..n theo 1NF!).' },
  { id: 'z4', label: 'TAX & POSTAGE (Nội địa/Quốc tế)', extract: 'Business Rule thuế suất % & phí ship lưu ở tỷ lệ thay vì hardcode tổng tiền (3NF).' },
];

const RULE_CHOICES: { id: string; rule: string; correct: 'FK' | 'CHECK' | 'APP'; why: string }[] = [
  { id: 'r1', rule: 'Mọi cuốn sách xuất bản bắt buộc phải gắn với ít nhất 1 Tác giả', correct: 'FK', why: 'Thực thi ngay bằng Foreign Key + NOT NULL (Ch.2, p. 25).' },
  { id: 'r2', rule: 'Giới tính khách hàng chỉ được là M hoặc F', correct: 'CHECK', why: 'Ràng buộc miền giá trị tĩnh gọn nhẹ qua CHECK constraint (Ch.3, p. 47).' },
  { id: 'r3', rule: 'Thuật toán tính khấu hao khoản vay nhiều kỳ & tích điểm khuyến mãi phức tạp', correct: 'APP', why: 'Cảnh báo Ch.2 & 12: Tránh nhồi tính toán nặng vào Triggers/SP làm tụt hiệu năng RDBMS — đẩy ra App SDK!' },
];

export const DbLab1WorkloadPaperTrail: React.FC<DbLabProps> = ({ isCompleted, onComplete }) => {
  const [pickedArch, setPickedArch] = useState<Record<string, ArchType>>({});
  const [clickedZones, setClickedZones] = useState<string[]>([]);
  const [pickedRules, setPickedRules] = useState<Record<string, 'FK' | 'CHECK' | 'APP'>>({});

  const correctArch = WORKLOADS.filter((w) => pickedArch[w.id] === w.correct).length;
  const correctRules = RULE_CHOICES.filter((r) => pickedRules[r.id] === r.correct).length;
  const allDone = correctArch === 4 && clickedZones.length === 4 && correctRules === 3;

  useEffect(() => {
    if (allDone && !isCompleted) onComplete();
  }, [allDone, isCompleted, onComplete]);

  const reset = () => {
    setPickedArch({});
    setClickedZones([]);
    setPickedRules({});
  };

  return (
    <LabShell
      title="DB Lab 1: Workload Classifier & Paper Trail Extractor"
      subtitle="Chapter 1, 2 & 9: Phân loại đúng 4 kiến trúc CSDL, khám nghiệm hóa đơn Invoice z0061843 (Fig. 9-1) và đặt Business Rules đúng chỗ (DB vs. Application)."
      isCompleted={isCompleted}
      onReset={reset}
      exportFilename="db-lab1-analysis.md"
      getExportMarkdown={() =>
        `# DB Lab 1 Analysis Report\n- Workload classification: ${correctArch}/4\n- Invoice zones extracted: ${clickedZones.length}/4\n- Business rules placed: ${correctRules}/3\n`
      }
      hints={[
        'OLTP phục vụ Internet 24/7 concurrency cao; Client-Server phục vụ nội bộ ít người; Data Warehouse đọc lịch sử lớn; Object truy xuất 1 đối tượng qua kế thừa.',
        'Bấm vào cả 4 vùng trên tờ hóa đơn Invoice z0061843 để xem nhà phân tích rút ra thực thể nào.',
        'Gavin Powell cảnh báo: Logic tính toán nặng đẩy ra Application SDK, chỉ giữ RI/FK và CHECK đơn giản trong RDBMS.',
      ]}
      missions={[
        { id: 'l1-1', label: `Phân loại đúng 4/4 hệ thống CSDL (${correctArch}/4)`, done: correctArch === 4 },
        { id: 'l1-2', label: `Khám nghiệm đủ 4 vùng trên hóa đơn Paper Trail (${clickedZones.length}/4)`, done: clickedZones.length === 4 },
        { id: 'l1-3', label: `Đặt đúng chỗ 3/3 Business Rules (${correctRules}/3)`, done: correctRules === 3 },
      ]}
    >
      <div className="space-y-6">
        {/* 1. Workload Classifier */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            1. Phân loại Kiến trúc CSDL Theo Ứng dụng (Ch.1) — Đúng {correctArch}/4
          </h3>
          <div className="grid gap-3 md:grid-cols-2">
            {WORKLOADS.map((w) => {
              const p = pickedArch[w.id];
              return (
                <div key={w.id} className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 space-y-2">
                  <div className="text-xs font-semibold text-slate-800 dark:text-slate-100">{w.text}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {(['OLTP', 'Client-Server', 'Data Warehouse', 'Object'] as ArchType[]).map((a) => (
                      <button
                        key={a}
                        type="button"
                        onClick={() => setPickedArch((prev) => ({ ...prev, [w.id]: a }))}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                          p === a
                            ? a === w.correct
                              ? 'bg-emerald-600 text-white'
                              : 'bg-rose-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800'
                        }`}
                      >
                        {a}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Paper Trail Invoice + 3. Business Rules Placement */}
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <FileText className="h-4 w-4 text-amber-600" /> 2. Khám nghiệm Hóa đơn Paper Trail (Ch.9, Fig. 9-1)
            </div>
            <p className="text-xs text-slate-500">Bấm lần lượt vào 4 vùng trên hóa đơn giấy để rút trích bảng & quy tắc ẩn:</p>
            <div className="space-y-2 rounded-xl border-2 border-dashed border-amber-300 dark:border-amber-800 bg-amber-50/40 dark:bg-amber-950/20 p-4">
              {INVOICE_ZONES.map((z) => {
                const opened = clickedZones.includes(z.id);
                return (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() =>
                      setClickedZones((prev) => (prev.includes(z.id) ? prev : [...prev, z.id]))
                    }
                    className={`w-full rounded-xl border p-3 text-left text-xs transition-all ${
                      opened
                        ? 'border-emerald-400 bg-white dark:bg-slate-900'
                        : 'border-amber-200 bg-white/80 dark:bg-slate-900/80 hover:border-indigo-400'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono font-bold text-indigo-700 dark:text-indigo-300">
                      <span>{z.label}</span>
                      {opened && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
                    </div>
                    {opened && <p className="mt-1 text-slate-700 dark:text-slate-300">{z.extract}</p>}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              3. Đặt Business Rules Đúng Nơi (Ch.2 & 12) — {correctRules}/3
            </h3>
            <div className="space-y-2.5">
              {RULE_CHOICES.map((r) => {
                const picked = pickedRules[r.id];
                return (
                  <div key={r.id} className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 space-y-2">
                    <div className="text-xs font-semibold text-slate-800 dark:text-slate-100">{r.rule}</div>
                    <div className="flex gap-1.5">
                      {(
                        [
                          ['FK', 'Foreign Key / NOT NULL'],
                          ['CHECK', 'CHECK Constraint'],
                          ['APP', 'Application SDK'],
                        ] as const
                      ).map(([code, lbl]) => (
                        <button
                          key={code}
                          type="button"
                          onClick={() => setPickedRules((p) => ({ ...p, [r.id]: code }))}
                          className={`flex-1 rounded-lg py-1.5 px-2 text-[11px] font-bold ${
                            picked === code
                              ? code === r.correct
                                ? 'bg-emerald-600 text-white'
                                : 'bg-rose-600 text-white'
                              : 'bg-slate-100 dark:bg-slate-800'
                          }`}
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>
                    {picked && <div className="text-[11px] text-slate-500">{r.why}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </LabShell>
  );
};
