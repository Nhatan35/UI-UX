import React, { useMemo, useState } from 'react';
import { Flame, GitMerge, Layers, ShieldAlert } from 'lucide-react';
import { LabShell, LabMission } from '../../labs/LabShell';

interface Props {
  isCompleted: boolean;
  onComplete: () => void;
}

const MUSIC_MERGES = [
  {
    id: 'band-country',
    label: 'Gộp COUNTRY + CITY vào BAND',
    eliminatedTables: 2,
    latencyDropMs: 42,
    anomalyRisk: 'Cần cập nhật hàng loạt nếu đổi tên quốc gia (rất hiếm khi xảy ra)',
  },
  {
    id: 'album-tracks',
    label: 'Gộp LABEL + GENRE + PRODUCER vào ALBUM',
    eliminatedTables: 3,
    latencyDropMs: 68,
    anomalyRisk: 'Tên hãng đĩa/nhà sản xuất lặp lại trên mỗi album (acceptable read bias)',
  },
  {
    id: 'track-artist',
    label: 'Gộp INSTRUMENT + ROLE + FORMAT vào TRACK',
    eliminatedTables: 2,
    latencyDropMs: 55,
    anomalyRisk: '2NF có chủ đích: giảm từ 10 bảng 3NF xuống còn 3 bảng (BAND, ALBUM, TRACK)',
  },
] as const;

export const DbLab5DenormalizationBench: React.FC<Props> = ({ isCompleted, onComplete }) => {
  const [selectedMerges, setSelectedMerges] = useState<string[]>([]);
  const [auctionSchema, setAuctionSchema] = useState<'bcnf' | '3nf'>('bcnf');
  const [categoryStrategy, setCategoryStrategy] = useState<'self-join' | 'copy-subject'>('self-join');
  const [counterMode, setCounterMode] = useState<'hot-block' | 'async-mv'>('hot-block');
  const [visitedAuction, setVisitedAuction] = useState(false);
  const [visitedCounter, setVisitedCounter] = useState(false);

  const toggleMerge = (id: string) => {
    setSelectedMerges((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const musicStats = useMemo(() => {
    const eliminated = MUSIC_MERGES.filter((m) => selectedMerges.includes(m.id)).reduce(
      (s, m) => s + m.eliminatedTables,
      0
    );
    const savedMs = MUSIC_MERGES.filter((m) => selectedMerges.includes(m.id)).reduce(
      (s, m) => s + m.latencyDropMs,
      0
    );
    const tableCount = 10 - eliminated;
    const latencyMs = Math.max(12, 185 - savedMs);
    return { tableCount, latencyMs };
  }, [selectedMerges]);

  const missions: LabMission[] = [
    {
      id: 'music-3',
      label: 'Thử gộp Music Band từ 10 bảng (3NF) xuống 3 bảng (2NF)',
      done: musicStats.tableCount === 3,
    },
    {
      id: 'auction-3nf',
      label: 'So sánh Auction House BCNF (8-table JOIN) vs 3NF (3-table JOIN) + Copy SUBJECT_ID',
      done: visitedAuction && auctionSchema === '3nf' && categoryStrategy === 'copy-subject',
    },
    {
      id: 'hot-block',
      label: 'Khắc phục lỗi Parent Counter Hot Block (giảm 30s xuống 0.3s)',
      done: visitedCounter && counterMode === 'async-mv',
    },
  ];

  const handleReset = () => {
    setSelectedMerges([]);
    setAuctionSchema('bcnf');
    setCategoryStrategy('self-join');
    setCounterMode('hot-block');
    setVisitedAuction(false);
    setVisitedCounter(false);
  };

  return (
    <LabShell
      title="DB Lab 5: Denormalization Workbench & Hot Block Tuning"
      subtitle="Chương 8 — Cân bằng giữa tốc độ đọc và Update Anomaly: Music Band 10 → 3 bảng, BCNF vs 3NF, Self-Join vs Copy Subject, và Parent Counter Hot Block."
      missions={missions}
      hints={[
        'Music Band (Try It Out p.214): Bật cả 3 phép gộp lookup tĩnh (Country/City, Label/Genre/Producer, Instrument/Role/Format) để rút 10 bảng 3NF về 3 bảng cốt lõi (BAND, ALBUM, TRACK).',
        'Auction House: BCNF chia quá nhỏ thành 8 bảng nối nhau. Chuyển sang 3NF thực dụng (3 bảng) và copy SUBJECT_ID xuống ITEM giúp bỏ qua cây đệ quy self-join CATEGORY.',
        'Parent Counter Hot Block: Khi 500 user cùng bid vào 1 phiên đấu giá, UPDATE AUCTIONS.BID_COUNT khóa chặt 1 block gây nghẽn 30s. Chuyển sang Materialized/Async Summary chỉ mất ~0.3s.',
      ]}
      isCompleted={isCompleted}
      onReset={handleReset}
      exportFilename="db_lab5_denormalization.sql"
      getExportMarkdown={() => `-- DB Lab 5: Denormalization Decisions\n-- Music Band tables: ${musicStats.tableCount} (${musicStats.latencyMs}ms)\n-- Auction schema: ${auctionSchema.toUpperCase()} | Category: ${categoryStrategy}\n-- Counter mode: ${counterMode}\nALTER TABLE ITEM ADD COLUMN subject_id INT REFERENCES SUBJECT(subject_id);\n-- Avoid synchronous parent row counter lock on hot auctions!\n`}
    >
      <div className="space-y-6">
        {/* Section 1: Music Band 10 -> 3 */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <GitMerge className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
              <h3 className="font-bold text-slate-900 dark:text-white">
                1. Music Band Schema (Try It Out): 10 bảng 3NF → 3 bảng 2NF
              </h3>
            </div>
            <div className="flex items-center gap-3 text-xs font-bold">
              <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300">
                Số bảng: <span className="text-cyan-600 dark:text-cyan-400">{musicStats.tableCount}</span> / 10
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300">
                Query time: ~{musicStats.latencyMs}ms
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {MUSIC_MERGES.map((m) => {
              const active = selectedMerges.includes(m.id);
              return (
                <button
                  key={m.id}
                  onClick={() => toggleMerge(m.id)}
                  className={`text-left p-4 rounded-xl border-2 transition ${
                    active
                      ? 'border-cyan-500 bg-cyan-50/70 dark:bg-cyan-950/30'
                      : 'border-slate-200 dark:border-slate-700 hover:border-cyan-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold uppercase text-cyan-600 dark:text-cyan-400">
                      -{m.eliminatedTables} bảng • -{m.latencyDropMs}ms
                    </span>
                    <span className={`text-xs font-bold ${active ? 'text-emerald-600' : 'text-slate-400'}`}>
                      {active ? 'Đã gộp' : 'Bấm để gộp'}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white mb-1">{m.label}</div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{m.anomalyRisk}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Section 2: BCNF vs 3NF & Self-Joining Category */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5">
            <div className="flex items-center gap-2 mb-3">
              <Layers className="w-5 h-5 text-indigo-500" />
              <h3 className="font-bold text-slate-900 dark:text-white">2. Auction House: BCNF (8-join) vs 3NF (3-join)</h3>
            </div>
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => {
                  setAuctionSchema('bcnf');
                  setVisitedAuction(true);
                }}
                className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold border ${
                  auctionSchema === 'bcnf'
                    ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-400 text-rose-700 dark:text-rose-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                BCNF Học thuật (8 bảng JOIN)
              </button>
              <button
                onClick={() => {
                  setAuctionSchema('3nf');
                  setVisitedAuction(true);
                }}
                className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold border ${
                  auctionSchema === '3nf'
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 text-emerald-700 dark:text-emerald-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                3NF Thực dụng (3 bảng JOIN)
              </button>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/70 text-xs text-slate-700 dark:text-slate-300 mb-4 font-mono">
              {auctionSchema === 'bcnf'
                ? 'COST: 8 Nested Loop JOINs • I/O Pages: 1,420 • Latency: 210ms (Over-normalized!)'
                : 'COST: 2 Hash JOINs (AUCTION + ITEM + USER) • I/O Pages: 185 • Latency: 19ms'}
            </div>

            <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
              Xử lý cây phân cấp Category → Subject:
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setCategoryStrategy('self-join');
                  setVisitedAuction(true);
                }}
                className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold border ${
                  categoryStrategy === 'self-join'
                    ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-400 text-amber-800 dark:text-amber-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                Self-Join Đệ quy 4 tầng (~95ms)
              </button>
              <button
                onClick={() => {
                  setCategoryStrategy('copy-subject');
                  setVisitedAuction(true);
                }}
                className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold border ${
                  categoryStrategy === 'copy-subject'
                    ? 'bg-cyan-50 dark:bg-cyan-950/40 border-cyan-400 text-cyan-800 dark:text-cyan-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                Copy SUBJECT_ID xuống ITEM (~8ms)
              </button>
            </div>
          </div>

          {/* Section 3: Hot Block Counter */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5">
            <div className="flex items-center gap-2 mb-3">
              <Flame className="w-5 h-5 text-amber-500" />
              <h3 className="font-bold text-slate-900 dark:text-white">3. Bẫy Parent Counter Hot Block (p.224)</h3>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
              Có 500 người đang đặt giá đồng thời vào 1 phiên iPhone hiếm. Bạn lưu tổng <code className="text-cyan-600">BID_COUNT</code> & <code className="text-cyan-600">HIGHEST_BID</code> như thế nào?
            </p>
            <div className="space-y-2.5">
              <button
                onClick={() => {
                  setCounterMode('hot-block');
                  setVisitedCounter(true);
                }}
                className={`w-full text-left p-3.5 rounded-xl border-2 transition ${
                  counterMode === 'hot-block'
                    ? 'border-rose-400 bg-rose-50/70 dark:bg-rose-950/30'
                    : 'border-slate-200 dark:border-slate-700'
                }`}
              >
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-rose-700 dark:text-rose-300">Lưu cột đếm trực tiếp trên AUCTION + Trigger UPDATE</span>
                  <span className="text-rose-600">30.0s (Nghẽn Lock!)</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Mỗi INSERT vào BID đều buộc UPDATE 1 dòng duy nhất ở bảng cha AUCTION → hàng đợi Row Lock (Hot Block).
                </p>
              </button>

              <button
                onClick={() => {
                  setCounterMode('async-mv');
                  setVisitedCounter(true);
                }}
                className={`w-full text-left p-3.5 rounded-xl border-2 transition ${
                  counterMode === 'async-mv'
                    ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30'
                    : 'border-slate-200 dark:border-slate-700'
                }`}
              >
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-emerald-700 dark:text-emerald-300">Append-only BID + Async Counter / Materialized Summary</span>
                  <span className="text-emerald-600">0.3s (100x nhanh hơn!)</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Không khóa bảng cha khi Insert Bid. Tổng hợp theo batch hoặc Redis/CQRS read model.
                </p>
              </button>
            </div>

            {missions.every((m) => m.done) && !isCompleted && (
              <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4" /> Đã hoàn thành cả 3 thí nghiệm Denormalization!
                </span>
                <button
                  onClick={onComplete}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                >
                  Đánh dấu hoàn thành Lab 5
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </LabShell>
  );
};
