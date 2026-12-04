import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Database,
  Gauge,
  HardDrive,
  Network,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { LabShell } from '../../labs/LabShell';

interface BeLabProps {
  isCompleted: boolean;
  onComplete: () => void;
}

type ProtocolType = 'gRPC' | 'REST' | 'GraphQL' | 'SOAP';
type DbType = 'SQL' | 'MongoDB' | 'Neo4j' | 'S3';
type BackupType = 'FileCopy' | 'ActivityLog' | 'Replication' | 'Hybrid';

interface PolyglotCase {
  id: string;
  title: string;
  scenario: string;
  correctProtocol: ProtocolType;
  correctDb: DbType;
  why: string;
}

const POLYGLOT_CASES: PolyglotCase[] = [
  {
    id: 'c1',
    title: 'Microservices Thanh toán Nội bộ',
    scenario: 'Giao tiếp service-to-service tốc độ siêu cao (nhị phân HTTP/2), cần giao dịch ACID chặt chẽ giữa số dư tài khoản và sổ cái.',
    correctProtocol: 'gRPC',
    correctDb: 'SQL',
    why: 'gRPC dùng Protobuf + HTTP/2 cho độ trễ cực thấp giữa microservices; SQL (PostgreSQL) đảm bảo toàn vẹn giao dịch ACID.',
  },
  {
    id: 'c2',
    title: 'Mobile App Thương mại Điện tử',
    scenario: 'Ứng dụng di động cần gom thông tin sản phẩm + đánh giá + khuyến mãi trong 1 lần gọi tránh Over-fetching; mỗi ngành hàng có thuộc tính khác nhau.',
    correctProtocol: 'GraphQL',
    correctDb: 'MongoDB',
    why: 'GraphQL cho client chỉ định đúng trường cần lấy trong 1 request; MongoDB (Document DB) lưu catalog linh hoạt không cứng schema.',
  },
  {
    id: 'c3',
    title: 'Public API & Kho Ảnh/Video',
    scenario: 'Mở API chuẩn HTTP dễ cache cho đối tác tích hợp, lưu trữ hàng triệu tệp ảnh và video dung lượng lớn chi phí thấp.',
    correctProtocol: 'REST',
    correctDb: 'S3',
    why: 'REST là chuẩn mở thân thiện nhất cho Public API và HTTP caching; Object Storage (S3) sinh ra để lưu tệp nhị phân/media quy mô lớn.',
  },
  {
    id: 'c4',
    title: 'Ngân hàng Kế thừa & Chống Gian lận',
    scenario: 'Tích hợp đối tác ngân hàng cũ bắt buộc hợp đồng XML/WSDL nghiêm ngặt; đồng thời dò mạng lưới tài khoản liên kết nhiều tầng để phát hiện rửa tiền.',
    correctProtocol: 'SOAP',
    correctDb: 'Neo4j',
    why: 'SOAP hỗ trợ hợp đồng WSDL và WS-Security của hệ thống doanh nghiệp kế thừa; Neo4j (Graph DB) duyệt quan hệ nhiều bước cực nhanh.',
  },
];

const BACKUP_OPTIONS: {
  id: BackupType;
  name: string;
  rpo: string;
  verdict: string;
  detail: string;
}[] = [
  {
    id: 'FileCopy',
    name: 'File Copy (Snapshot 02:00)',
    rpo: 'Mất tới 12.5 giờ dữ liệu',
    verdict: 'Không giải được bài toán khoảng gap',
    detail: 'Sao chép file định kỳ đơn giản nhưng toàn bộ đơn hàng phát sinh từ 02:00 đến 14:30 sẽ mất vĩnh viễn khi ổ cứng hỏng.',
  },
  {
    id: 'ActivityLog',
    name: 'Chỉ dùng Activity Log (WAL)',
    rpo: 'RPO gần 0 nhưng RTO cực chậm',
    verdict: 'Phục hồi quá chậm, dễ gãy chuỗi log',
    detail: 'Nếu không có bản Snapshot nền, phải chạy lại hàng triệu dòng log từ ngày đầu tiên hệ thống vận hành — mất hàng giờ đến hàng ngày.',
  },
  {
    id: 'Replication',
    name: 'Chỉ dùng Replication đồng bộ',
    rpo: 'Failover nhanh nhưng không chống lỗi logic',
    verdict: 'Không phải Backup thật sự!',
    detail: 'Nếu dev lỡ tay chạy nhầm DELETE không có WHERE lúc 14:25, lệnh xóa lập tức nhân bản sang Replica — cả 2 bản đều mất dữ liệu.',
  },
  {
    id: 'Hybrid',
    name: 'Hybrid (Snapshot + Continuous Activity Log / PITR)',
    rpo: 'Gần bằng 0 (Point-in-Time Recovery)',
    verdict: 'Giải quyết triệt để bài toán khoảng gap!',
    detail: 'Khôi phục bản Snapshot 02:00 rồi replay Activity Log (WAL/Binlog) đến đúng 14:29:59 (ngay trước sự cố hoặc trước lệnh xóa nhầm).',
  },
];

export const BeLab2ProtocolDbIndex: React.FC<BeLabProps> = ({ isCompleted, onComplete }) => {
  // Section 1: Protocol & DB Picker
  const [pickedProto, setPickedProto] = useState<Record<string, ProtocolType>>({});
  const [pickedDb, setPickedDb] = useState<Record<string, DbType>>({});

  // Section 2: SQLite Index Benchmark Simulator
  const [rowCount, setRowCount] = useState<number>(20000);
  const [indexEnabled, setIndexEnabled] = useState<boolean>(false);
  const [maxRowsTested, setMaxRowsTested] = useState<number>(20000);
  const [testedIndexOff, setTestedIndexOff] = useState<boolean>(true);
  const [testedIndexOn, setTestedIndexOn] = useState<boolean>(false);

  // Section 3: Backup & Recovery
  const [selectedBackup, setSelectedBackup] = useState<BackupType | null>(null);

  const handleRowChange = (val: number) => {
    setRowCount(val);
    setMaxRowsTested((prev) => Math.max(prev, val));
  };

  const handleToggleIndex = (enabled: boolean) => {
    setIndexEnabled(enabled);
    if (enabled) setTestedIndexOn(true);
    else setTestedIndexOff(true);
  };

  // Calculations for SQLite Benchmark
  const linearAvgOps = Math.round(rowCount / 2);
  const btreeOps = Math.ceil(Math.log2(rowCount));
  const linearMs = Number(((rowCount / 1000) * 0.48).toFixed(2)); // 10k -> 4.8ms, 100k -> 48.0ms
  const btreeMs = Number((0.06 + Math.log2(rowCount) * 0.011).toFixed(2)); // ~0.21ms -> ~0.24ms
  const speedup = Math.round(linearMs / btreeMs);

  const activeOps = indexEnabled ? btreeOps : linearAvgOps;
  const activeMs = indexEnabled ? btreeMs : linearMs;

  const correctCases = POLYGLOT_CASES.filter(
    (c) => pickedProto[c.id] === c.correctProtocol && pickedDb[c.id] === c.correctDb
  ).length;

  const mission1Done = correctCases === 4;
  const mission2Done = maxRowsTested >= 80000 && testedIndexOff && testedIndexOn;
  const mission3Done = selectedBackup === 'Hybrid';
  const allDone = mission1Done && mission2Done && mission3Done;

  useEffect(() => {
    if (allDone && !isCompleted) onComplete();
  }, [allDone, isCompleted, onComplete]);

  const reset = () => {
    setPickedProto({});
    setPickedDb({});
    setRowCount(20000);
    setIndexEnabled(false);
    setMaxRowsTested(20000);
    setTestedIndexOff(true);
    setTestedIndexOn(false);
    setSelectedBackup(null);
  };

  // SVG chart helper (x: 10k..100k -> 36..288, y: 0..50ms -> 110..16)
  const mapX = (n: number) => 36 + ((n - 10000) / 90000) * 252;
  const mapY = (ms: number) => 110 - (Math.min(ms, 50) / 50) * 94;
  const linearPoints = [10000, 25000, 50000, 75000, 100000]
    .map((n) => `${mapX(n)},${mapY((n / 1000) * 0.48)}`)
    .join(' ');
  const btreePoints = [10000, 25000, 50000, 75000, 100000]
    .map((n) => `${mapX(n)},${mapY(0.06 + Math.log2(n) * 0.011)}`)
    .join(' ');

  return (
    <LabShell
      title="BE Lab 2: Remote API Picker, Polyglot DB & SQLite O(logN) Benchmark"
      subtitle="Ch.3–4: Chọn đúng giao thức API & CSDL cho từng bài toán, trực quan hóa tốc độ Linear Scan O(n) vs B-Tree Index O(logN) từ 10.000 đến 100.000 dòng, và thiết kế Backup chống khoảng gap."
      isCompleted={isCompleted}
      onReset={reset}
      exportFilename="be-lab2-data-benchmark.md"
      getExportMarkdown={() =>
        [
          '# BE Lab 2 — Protocol, Polyglot DB & Index Benchmark Report',
          '',
          '## 1. Remote API & Polyglot Persistence Matching',
          `- Correctly matched scenarios: ${correctCases}/4`,
          '',
          '## 2. SQLite B-Tree Index Benchmark',
          `- Current row scale: ${rowCount.toLocaleString()} rows`,
          `- Linear Scan O(n): ~${linearAvgOps.toLocaleString()} avg comparisons | ${linearMs} ms`,
          `- B-Tree Index Seek O(logN): ${btreeOps} comparisons | ${btreeMs} ms (~${speedup}x faster)`,
          '',
          '## 3. Backup & Recovery Strategy (Gap Problem)',
          `- Selected strategy: ${selectedBackup ?? 'None'} (${mission3Done ? 'Optimal — Point-in-Time Recovery' : 'Incomplete'})`,
        ].join('\n')
      }
      hints={[
        'gRPC + SQL cho microservices tài chính nội bộ; GraphQL + MongoDB cho mobile e-commerce linh hoạt; REST + S3 cho public media API; SOAP + Neo4j cho ngân hàng kế thừa & đồ thị gian lận.',
        'Kéo thanh trượt số dòng lên ít nhất 80.000 dòng và bấm bật B-Tree Index để thấy sự chênh lệch hàng trăm lần giữa O(n) và O(logN).',
        'Để giải quyết khoảng gap giữa hai lần backup định kỳ mà vẫn chống được lỗi xóa nhầm, cần chiến lược Hybrid (Snapshot + Continuous Activity Log).',
      ]}
      missions={[
        {
          id: 'be2-1',
          label: `Chọn đúng Giao thức & CSDL cho 4/4 bài toán thực tế (${correctCases}/4)`,
          done: mission1Done,
        },
        {
          id: 'be2-2',
          label: `Thử benchmark SQLite ≥ 80.000 dòng (${maxRowsTested.toLocaleString()}) và bật/tắt B-Tree Index`,
          done: mission2Done,
        },
        {
          id: 'be2-3',
          label: 'Chọn đúng chiến lược Backup & Recovery giải bài toán khoảng gap',
          done: mission3Done,
        },
      ]}
    >
      <div className="space-y-6">
        {/* SECTION 1: Remote API & Polyglot DB Picker */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <Network className="h-4 w-4 text-indigo-600" /> 1. Chọn Giao thức API & CSDL Đa mô hình (Polyglot Persistence) — Đúng {correctCases}/4
            </h3>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {POLYGLOT_CASES.map((c) => {
              const p = pickedProto[c.id];
              const d = pickedDb[c.id];
              const bothCorrect = p === c.correctProtocol && d === c.correctDb;
              return (
                <div
                  key={c.id}
                  className={`rounded-xl border p-4 space-y-3 transition-all ${
                    bothCorrect
                      ? 'border-emerald-300 bg-emerald-50/30 dark:border-emerald-800 dark:bg-emerald-950/10'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white">{c.title}</div>
                      <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">{c.scenario}</p>
                    </div>
                    {bothCorrect && <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />}
                  </div>

                  <div className="space-y-2">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Giao thức Remote API</div>
                      <div className="flex flex-wrap gap-1.5">
                        {(['gRPC', 'REST', 'GraphQL', 'SOAP'] as ProtocolType[]).map((proto) => (
                          <button
                            key={proto}
                            type="button"
                            onClick={() => setPickedProto((prev) => ({ ...prev, [c.id]: proto }))}
                            className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition-all ${
                              p === proto
                                ? proto === c.correctProtocol
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-rose-600 text-white'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            {proto}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Hệ CSDL (Storage)</div>
                      <div className="flex flex-wrap gap-1.5">
                        {(['SQL', 'MongoDB', 'Neo4j', 'S3'] as DbType[]).map((db) => (
                          <button
                            key={db}
                            type="button"
                            onClick={() => setPickedDb((prev) => ({ ...prev, [c.id]: db }))}
                            className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition-all ${
                              d === db
                                ? db === c.correctDb
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-rose-600 text-white'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            {db}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {(p || d) && (
                    <div className="text-[11px] text-slate-600 dark:text-slate-400 border-t border-slate-200/70 dark:border-slate-800 pt-2">
                      {c.why}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* SECTION 2: SQLite Index Benchmark Simulator */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <Gauge className="h-4 w-4 text-emerald-600" /> 2. SQLite Index Benchmark Simulator (10.000 → 100.000 dòng)
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Truy vấn <code className="font-mono text-indigo-600 dark:text-indigo-400">SELECT * FROM orders WHERE email = 'linh@pizza.vn';</code>
              </p>
            </div>

            <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-bold">
              <button
                type="button"
                onClick={() => handleToggleIndex(false)}
                className={`rounded-lg px-3 py-1.5 transition-all ${
                  !indexEnabled
                    ? 'bg-white dark:bg-slate-900 text-rose-700 dark:text-rose-300 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Tắt Index — Linear Scan O(n)
              </button>
              <button
                type="button"
                onClick={() => handleToggleIndex(true)}
                className={`rounded-lg px-3 py-1.5 transition-all ${
                  indexEnabled
                    ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-300 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Bật B-Tree Index — O(logN)
              </button>
            </div>
          </div>

          {/* Slider */}
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <label htmlFor="be2-rows-slider" className="font-bold text-slate-700 dark:text-slate-200">
                Quy mô bảng <code className="font-mono">orders</code>:
              </label>
              <span className="rounded-lg bg-indigo-100 dark:bg-indigo-950 px-2.5 py-1 font-mono font-extrabold text-indigo-700 dark:text-indigo-300">
                {rowCount.toLocaleString()} dòng
              </span>
            </div>
            <input
              id="be2-rows-slider"
              type="range"
              min={10000}
              max={100000}
              step={5000}
              value={rowCount}
              onChange={(e) => handleRowChange(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400">
              <span>10,000</span>
              <span>40,000</span>
              <span>70,000</span>
              <span>100,000 dòng</span>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {/* Live metrics & comparison bars */}
            <div className="space-y-3 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-2.5">
                  <div className="text-[10px] font-bold uppercase text-slate-500">Phép so sánh</div>
                  <div className={`mt-0.5 font-mono text-base font-extrabold ${indexEnabled ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {activeOps.toLocaleString()}
                  </div>
                </div>
                <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-2.5">
                  <div className="text-[10px] font-bold uppercase text-slate-500">Độ trễ ước tính</div>
                  <div className={`mt-0.5 font-mono text-base font-extrabold ${indexEnabled ? 'text-emerald-600' : 'text-rose-600'}`}>
                    {activeMs} ms
                  </div>
                </div>
                <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 p-2.5">
                  <div className="text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-300">Tăng tốc</div>
                  <div className="mt-0.5 font-mono text-base font-extrabold text-emerald-700 dark:text-emerald-300">
                    {speedup}x
                  </div>
                </div>
              </div>

              {/* Comparison Bars */}
              <div className="space-y-2.5 pt-1">
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-semibold">
                    <span className="text-rose-700 dark:text-rose-300">Full Table Scan O(n) — không Index</span>
                    <span className="font-mono text-rose-600">{linearAvgOps.toLocaleString()} ops · {linearMs} ms</span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      style={{ width: `${Math.min((linearMs / 48) * 100, 100)}%` }}
                      className={`h-full rounded-full transition-all ${!indexEnabled ? 'bg-rose-500' : 'bg-rose-300 dark:bg-rose-900'}`}
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-semibold">
                    <span className="text-emerald-700 dark:text-emerald-300">B-Tree Index Seek O(log₂N)</span>
                    <span className="font-mono text-emerald-600">{btreeOps} ops · {btreeMs} ms</span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      style={{ width: `${Math.max((btreeMs / 48) * 100, 3)}%` }}
                      className={`h-full rounded-full transition-all ${indexEnabled ? 'bg-emerald-500' : 'bg-emerald-300 dark:bg-emerald-900'}`}
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-lg bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/50 p-2.5 text-[11px] text-amber-900 dark:text-amber-200 flex items-start gap-2">
                <Sparkles className="h-3.5 w-3.5 shrink-0 mt-0.5 text-amber-600" />
                <span>
                  <strong>Trade-off thực tế:</strong> B-Tree Index làm lệnh <code className="font-mono">SELECT</code> nhanh gấp {speedup} lần, nhưng tốn thêm dung lượng đĩa và làm chậm nhẹ <code className="font-mono">INSERT/UPDATE</code> do phải cập nhật cây chỉ mục.
                </span>
              </div>
            </div>

            {/* SVG Curve Chart */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                <span>Đồ thị Độ trễ (ms) theo Số dòng dữ liệu</span>
                <span className="font-mono text-[10px] text-slate-500">N = {rowCount.toLocaleString()}</span>
              </div>
              <svg viewBox="0 0 310 130" className="w-full h-36">
                {/* Grid lines */}
                <line x1="36" y1="16" x2="36" y2="110" stroke="currentColor" className="text-slate-300 dark:text-slate-700" strokeWidth="1" />
                <line x1="36" y1="110" x2="294" y2="110" stroke="currentColor" className="text-slate-300 dark:text-slate-700" strokeWidth="1" />
                <line x1="36" y1="63" x2="294" y2="63" stroke="currentColor" className="text-slate-200 dark:text-slate-800" strokeDasharray="3 3" strokeWidth="1" />

                {/* Axis labels */}
                <text x="6" y="20" className="fill-slate-400 text-[9px] font-mono">50ms</text>
                <text x="6" y="66" className="fill-slate-400 text-[9px] font-mono">25ms</text>
                <text x="14" y="112" className="fill-slate-400 text-[9px] font-mono">0</text>
                <text x="36" y="124" className="fill-slate-400 text-[9px] font-mono">10k</text>
                <text x="155" y="124" className="fill-slate-400 text-[9px] font-mono">55k</text>
                <text x="270" y="124" className="fill-slate-400 text-[9px] font-mono">100k</text>

                {/* O(n) Line */}
                <polyline fill="none" stroke="#f43f5e" strokeWidth="2.5" points={linearPoints} />
                {/* O(logN) Line */}
                <polyline fill="none" stroke="#10b981" strokeWidth="2.5" points={btreePoints} />

                {/* Vertical marker at current rowCount */}
                <line
                  x1={mapX(rowCount)}
                  y1="16"
                  x2={mapX(rowCount)}
                  y2="110"
                  stroke="#6366f1"
                  strokeWidth="1.2"
                  strokeDasharray="3 2"
                />
                {/* Active points */}
                <circle cx={mapX(rowCount)} cy={mapY(linearMs)} r={indexEnabled ? 3.5 : 5} fill="#f43f5e" />
                <circle cx={mapX(rowCount)} cy={mapY(btreeMs)} r={indexEnabled ? 5 : 3.5} fill="#10b981" />
              </svg>
              <div className="flex items-center justify-center gap-4 text-[11px] font-semibold">
                <span className="inline-flex items-center gap-1.5 text-rose-600">
                  <span className="h-2 w-4 rounded-full bg-rose-500" /> Linear Scan O(n)
                </span>
                <span className="inline-flex items-center gap-1.5 text-emerald-600">
                  <span className="h-2 w-4 rounded-full bg-emerald-500" /> B-Tree Index O(logN)
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 3: Backup & Recovery Strategy (Gap Problem) */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <HardDrive className="h-4 w-4 text-amber-600" /> 3. Giải bài toán Khoảng Gap trong Backup & Recovery
              </h3>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                Tình huống: Hệ thống Pizza Place chụp Full Backup lúc <strong>02:00 sáng</strong>. Đến <strong>14:30 chiều</strong>, ổ cứng máy chủ chính hỏng hoàn toàn (hoặc nhân viên chạy nhầm lệnh xóa bảng). Hãy chọn chiến lược giải quyết triệt để khoảng gap 12.5 giờ này:
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 px-3 py-1.5 text-[11px] font-bold text-amber-800 dark:text-amber-200">
              <ShieldAlert className="h-3.5 w-3.5" /> Gap: 02:00 → 14:30
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {BACKUP_OPTIONS.map((opt) => {
              const active = selectedBackup === opt.id;
              const isCorrect = opt.id === 'Hybrid';
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedBackup(opt.id)}
                  className={`rounded-xl border p-4 text-left transition-all space-y-2 ${
                    active
                      ? isCorrect
                        ? 'border-emerald-500 bg-emerald-50/60 dark:bg-emerald-950/30 ring-1 ring-emerald-500'
                        : 'border-rose-400 bg-rose-50/60 dark:bg-rose-950/30'
                      : 'border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                      <Database className="h-3.5 w-3.5 text-indigo-600" /> {opt.name}
                    </span>
                    {active && isCorrect && <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />}
                  </div>
                  <div className="text-[11px] font-mono font-semibold text-slate-500">RPO/Đặc điểm: {opt.rpo}</div>
                  {active && (
                    <div
                      className={`text-xs pt-1 border-t border-slate-200/70 dark:border-slate-700/70 ${
                        isCorrect ? 'text-emerald-800 dark:text-emerald-200' : 'text-rose-700 dark:text-rose-300'
                      }`}
                    >
                      <strong>{opt.verdict}:</strong> {opt.detail}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </LabShell>
  );
};
