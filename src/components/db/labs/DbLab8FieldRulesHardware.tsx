import React, { useState } from 'react';
import { CheckCircle2, Cpu, Gavel, HardDrive, Lock } from 'lucide-react';
import { LabShell, LabMission } from '../../labs/LabShell';

interface Props {
  isCompleted: boolean;
  onComplete: () => void;
}

export const DbLab8FieldRulesHardware: React.FC<Props> = ({ isCompleted, onComplete }) => {
  const [moneyType, setMoneyType] = useState<'float' | 'decimal'>('float');
  const [proxyLogs, setProxyLogs] = useState<string[]>([
    'Khởi tạo phiên: Giá khởi điểm = $100, Max Proxy hiện tại = $150 (User A), Giá hiện tại = $100',
  ]);
  const [currentBid, setCurrentBid] = useState(100);
  const [leaderMax, setLeaderMax] = useState(150);
  const [leaderName, setLeaderName] = useState('User A');
  const [fixedTriggerBug, setFixedTriggerBug] = useState(false);
  const [enabledSecurityView, setEnabledSecurityView] = useState(false);
  const [partitionDate, setPartitionDate] = useState('2026-05-14');
  const [partitionRegion, setPartitionRegion] = useState('VN');
  const [raidChoice, setRaidChoice] = useState<'raid0' | 'raid5' | 'raid10'>('raid5');

  const placeProxyBid = (bidder: string, maxAmount: number) => {
    if (maxAmount <= currentBid) {
      setProxyLogs((l) => [...l, `VERIFY_BID REJECT: ${bidder} đặt $${maxAmount} <= giá hiện tại $${currentBid}.`]);
      return;
    }
    if (maxAmount <= leaderMax) {
      const nextCurrent = Math.min(leaderMax, maxAmount + 5);
      setCurrentBid(nextCurrent);
      setProxyLogs((l) => [
        ...l,
        `PROXY_BID: ${bidder} đặt max $${maxAmount}. ${leaderName} tự động nâng giá hiện tại lên $${nextCurrent} (vẫn dẫn đầu với max $${leaderMax}).`,
      ]);
    } else {
      const nextCurrent = Math.min(maxAmount, leaderMax + 5);
      const prevLeader = leaderName;
      setLeaderName(bidder);
      setLeaderMax(maxAmount);
      setCurrentBid(nextCurrent);
      setProxyLogs((l) => [
        ...l,
        `PROXY_BID WINNER SHIFT: ${bidder} vượt qua ${prevLeader} (max cũ $${leaderMax}) → Giá hiện tại mới: $${nextCurrent} (${bidder} max $${maxAmount}).`,
      ]);
    }
  };

  const targetDatePartition = partitionDate < '2026-04-01' ? 'P_2026_Q1' : partitionDate < '2026-07-01' ? 'P_2026_Q2' : 'P_2026_H2';
  const targetRegionPartition = partitionRegion === 'VN' ? 'P_LIST_VN' : partitionRegion === 'US' ? 'P_LIST_US' : 'P_LIST_OTHER';

  const missions: LabMission[] = [
    {
      id: 'money-decimal',
      label: 'Chọn DECIMAL(12,2) sửa sai số tiền tệ FLOAT & chạy thử Proxy Bid',
      done: moneyType === 'decimal' && proxyLogs.length >= 2,
    },
    {
      id: 'trigger-view',
      label: 'Sửa lỗi COMMIT trong Trigger & bật Security View che cột nhạy cảm',
      done: fixedTriggerBug && enabledSecurityView,
    },
    {
      id: 'partition-raid',
      label: 'Định tuyến Partition Q2/VN & chọn RAID 10 cho OLTP High-Write',
      done: targetDatePartition === 'P_2026_Q2' && raidChoice === 'raid10',
    },
  ];

  const handleReset = () => {
    setMoneyType('float');
    setProxyLogs(['Khởi tạo phiên: Giá khởi điểm = $100, Max Proxy hiện tại = $150 (User A), Giá hiện tại = $100']);
    setCurrentBid(100);
    setLeaderMax(150);
    setLeaderName('User A');
    setFixedTriggerBug(false);
    setEnabledSecurityView(false);
    setPartitionDate('2026-05-14');
    setPartitionRegion('VN');
    setRaidChoice('raid5');
  };

  return (
    <LabShell
      title="DB Lab 8: Field Rules, Proxy Bid Triggers, Security Views & Hardware Partitioning"
      subtitle="Chương 12 & 13 — Kiểu tiền tệ chuẩn DECIMAL(12,2), logic VERIFY_BID / PROXY_BID, bẫy COMMIT trong Trigger, View bảo mật và RAID/Partition."
      missions={missions}
      hints={[
        'Phần 1: Đổi từ FLOAT sang DECIMAL(12,2) để tránh 0.1 + 0.2 = 0.30000000000000004, sau đó bấm 1 nút đấu giá Proxy Bid.',
        'Phần 2: Bấm sửa Trigger (bỏ COMMIT bên trong BEFORE/AFTER trigger) và bật Security View ẩn RESERVE_PRICE.',
        'Phần 3: Chọn ngày trong Q2 (tháng 4–6/2026), chọn Region VN và chọn RAID 10 cho OLTP.',
      ]}
      isCompleted={isCompleted}
      onReset={handleReset}
      exportFilename="db_lab8_rules_security_partition.sql"
      getExportMarkdown={() => `-- DB Lab 8: Production Safety Rules\nALTER TABLE BID ALTER COLUMN amount TYPE NUMERIC(12,2);\n\nCREATE VIEW V_PUBLIC_AUCTIONS AS\nSELECT auction_id, title, current_bid, close_date\nFROM AUCTION; -- reserve_price & seller_email hidden!\n\n-- OLTP Storage: RAID 10 (Mirror + Stripe, fast random write + fault tolerance)\n`}
    >
      <div className="space-y-6">
        {/* 1. Money type & Proxy bid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5">
            <div className="flex items-center gap-2 mb-3">
              <Cpu className="w-5 h-5 text-cyan-600" />
              <h3 className="font-bold text-slate-900 dark:text-white">1. Kiểu tiền tệ: FLOAT vs DECIMAL(12,2)</h3>
            </div>
            <div className="flex gap-2 mb-3">
              <button
                onClick={() => setMoneyType('float')}
                className={`flex-1 py-2 rounded-lg text-xs font-bold border ${
                  moneyType === 'float' ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-400 text-rose-700' : 'border-slate-200 dark:border-slate-700'
                }`}
              >
                FLOAT (IEEE-754)
              </button>
              <button
                onClick={() => setMoneyType('decimal')}
                className={`flex-1 py-2 rounded-lg text-xs font-bold border ${
                  moneyType === 'decimal' ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 text-emerald-700' : 'border-slate-200 dark:border-slate-700'
                }`}
              >
                DECIMAL(12,2) / NUMERIC
              </button>
            </div>
            <div className="p-3 rounded-xl bg-slate-950 text-xs font-mono">
              {moneyType === 'float' ? (
                <span className="text-rose-400">SELECT 0.1::float + 0.2::float → 0.30000000000000004 (Lệch xu kế toán!)</span>
              ) : (
                <span className="text-emerald-400">SELECT 0.10::numeric + 0.20::numeric → 0.30 (Chính xác tuyệt đối!)</span>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5">
            <div className="flex items-center gap-2 mb-3">
              <Gavel className="w-5 h-5 text-indigo-500" />
              <h3 className="font-bold text-slate-900 dark:text-white">2. Mô phỏng VERIFY_BID & PROXY_BID</h3>
            </div>
            <div className="flex flex-wrap gap-2 mb-3">
              <button
                onClick={() => placeProxyBid('User B', 130)}
                className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold"
              >
                User B đặt Max $130
              </button>
              <button
                onClick={() => placeProxyBid('User C', 180)}
                className="px-3 py-1.5 rounded-lg bg-cyan-600 text-white text-xs font-bold"
              >
                User C đặt Max $180
              </button>
              <button
                onClick={() => placeProxyBid('User D', 90)}
                className="px-3 py-1.5 rounded-lg bg-slate-600 text-white text-xs font-bold"
              >
                User D đặt $90 (Lỗi)
              </button>
            </div>
            <div className="p-3 rounded-xl bg-slate-950 text-xs font-mono text-slate-200 max-h-28 overflow-y-auto space-y-1">
              {proxyLogs.map((log, i) => (
                <div key={i}>{log}</div>
              ))}
            </div>
          </div>
        </div>

        {/* 2. Trigger COMMIT Bug & Security View */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5">
            <h3 className="font-bold text-slate-900 dark:text-white mb-2">3. Trigger COMMIT Bug Spotter (p.354)</h3>
            <pre className="p-3 rounded-xl bg-slate-950 text-xs font-mono text-slate-200 overflow-x-auto mb-3">
              {fixedTriggerBug
                ? `CREATE TRIGGER trg_verify_bid BEFORE INSERT ON BID\nFOR EACH ROW BEGIN\n  IF NEW.amount <= 0 THEN SIGNAL SQLSTATE '45000'; END IF;\n  -- Không gọi COMMIT/ROLLBACK trong Trigger!\nEND;`
                : `CREATE TRIGGER trg_verify_bid BEFORE INSERT ON BID\nFOR EACH ROW BEGIN\n  INSERT INTO AUDIT_LOG VALUES (...);\n  COMMIT; -- ❌ LỖI ORA-04092 / Explicit COMMIT không được phép!\nEND;`}
            </pre>
            <button
              onClick={() => setFixedTriggerBug(true)}
              className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
            >
              {fixedTriggerBug ? 'Đã sửa: Gỡ bỏ COMMIT khỏi Trigger' : 'Sửa lỗi Trigger COMMIT'}
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5">
            <div className="flex items-center gap-2 mb-2">
              <Lock className="w-5 h-5 text-emerald-500" />
              <h3 className="font-bold text-slate-900 dark:text-white">4. Security View: Ẩn cột nhạy cảm</h3>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-3">
              {enabledSecurityView
                ? 'V_PUBLIC_AUCTIONS đang bật: Chỉ trả về [auction_id, title, current_bid], ẩn hoàn toàn reserve_price và seller_email khỏi API công khai.'
                : 'Cảnh báo: SELECT * FROM AUCTION đang làm lộ reserve_price (giá sàn bí mật) và email người bán!'}
            </p>
            <button
              onClick={() => setEnabledSecurityView((v) => !v)}
              className="px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold"
            >
              {enabledSecurityView ? 'Security View Đang Bật' : 'Tạo Security View che cột nhạy cảm'}
            </button>
          </div>
        </div>

        {/* 3. Partition Router & RAID */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5">
          <div className="flex items-center gap-2 mb-3">
            <HardDrive className="w-5 h-5 text-amber-500" />
            <h3 className="font-bold text-slate-900 dark:text-white">5. Range/List Partition Router & RAID/HA Planner</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                Ngày đóng phiên (Range Partition):
              </label>
              <input
                type="date"
                value={partitionDate}
                onChange={(e) => setPartitionDate(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-xs"
              />
              <div className="text-xs font-bold text-cyan-600 mt-1">→ Route vào: {targetDatePartition}</div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                Khu vực (List Partition):
              </label>
              <select
                value={partitionRegion}
                onChange={(e) => setPartitionRegion(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-xs"
              >
                <option value="VN">VN (Việt Nam)</option>
                <option value="US">US (Hoa Kỳ)</option>
                <option value="EU">EU (Châu Âu)</option>
              </select>
              <div className="text-xs font-bold text-indigo-600 mt-1">→ Route vào: {targetRegionPartition}</div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                Kiến trúc RAID cho hệ OLTP High-Write:
              </label>
              <div className="flex gap-2">
                {(['raid0', 'raid5', 'raid10'] as const).map((r) => (
                  <button
                    key={r}
                    onClick={() => setRaidChoice(r)}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold border uppercase ${
                      raidChoice === r
                        ? r === 'raid10'
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-rose-600 text-white border-rose-600'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <div className="text-xs text-slate-500 mt-1">
                {raidChoice === 'raid10'
                  ? 'RAID 10 (1+0): Chịu lỗi + ghi nhanh, chuẩn vàng cho OLTP!'
                  : raidChoice === 'raid5'
                  ? 'RAID 5: Write penalty parity cao → chậm khi nhiều transaction ghi.'
                  : 'RAID 0: Không dự phòng lỗi ổ đĩa — mất sạch DB nếu hỏng 1 ổ!'}
              </div>
            </div>
          </div>

          {missions.every((m) => m.done) && !isCompleted && (
            <div className="pt-3 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Đã làm chủ toàn bộ 8 Labs Database Design!
              </span>
              <button
                onClick={onComplete}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
              >
                Đánh dấu hoàn thành Lab 8
              </button>
            </div>
          )}
        </div>
      </div>
    </LabShell>
  );
};
