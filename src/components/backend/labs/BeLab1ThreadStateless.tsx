import React, { useEffect, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Database,
  Lock,
  Play,
  RefreshCw,
  Server,
  ShieldCheck,
  ShoppingCart,
  Unlock,
  Zap,
} from 'lucide-react';
import { LabShell } from '../../labs/LabShell';

interface BeLabProps {
  isCompleted: boolean;
  onComplete: () => void;
}

type ConcurrencyMode = 'single' | 'pool';
type SessionMode = 'sticky' | 'stateless';
type LogicPlacement = 'Server' | 'Client';

interface SimRequest {
  id: string;
  endpoint: string;
  label: string;
  durationSec: number;
  heavy?: boolean;
}

const REQUESTS: SimRequest[] = [
  { id: 'r1', endpoint: 'POST /orders/report-pdf', label: 'Xuất báo cáo PDF lớn (Blocking)', durationSec: 10, heavy: true },
  { id: 'r2', endpoint: 'GET /menu/pizzas', label: 'Tải thực đơn Pizza', durationSec: 1 },
  { id: 'r3', endpoint: 'GET /cart/items', label: 'Đọc giỏ hàng khách', durationSec: 1 },
  { id: 'r4', endpoint: 'POST /orders/status', label: 'Kiểm tra trạng thái bếp', durationSec: 2 },
];

const PIZZA_TASKS: {
  id: string;
  task: string;
  correct: LogicPlacement;
  why: string;
}[] = [
  {
    id: 'p1',
    task: 'Tính tổng tiền đơn hàng, áp mã giảm giá VIP & kiểm tra tồn kho nguyên liệu',
    correct: 'Server',
    why: 'Không bao giờ tin giá tiền từ Client gửi lên — kẻ tấn công có thể mở DevTools sửa giá thành 0đ.',
  },
  {
    id: 'p2',
    task: 'Hiệu ứng animation mở giỏ hàng, lọc hiển thị Pizza cay / không cay trên giao diện',
    correct: 'Client',
    why: 'Tác vụ trình bày UI nên chạy trực tiếp trên trình duyệt để phản hồi tức thì, không tốn băng thông server.',
  },
  {
    id: 'p3',
    task: 'Gọi cổng thanh toán bằng API Secret Key, ghi đơn hàng vào CSDL & đẩy lệnh xuống bếp',
    correct: 'Server',
    why: 'Bí mật (Secret Key) và giao dịch dữ liệu ACID bắt buộc phải thực thi an toàn trong Backend.',
  },
  {
    id: 'p4',
    task: 'Kiểm tra nhanh định dạng số điện thoại & báo đỏ ô trống ngay khi khách đang gõ form',
    correct: 'Client',
    why: 'Client-side validation cải thiện trải nghiệm UX ngay lập tức (nhưng Server vẫn luôn phải validate lại!).',
  },
];

export const BeLab1ThreadStateless: React.FC<BeLabProps> = ({ isCompleted, onComplete }) => {
  // Section 1: Thread Pool Simulator
  const [concMode, setConcMode] = useState<ConcurrencyMode>('single');
  const [isSimulating, setIsSimulating] = useState(false);
  const [simElapsed, setSimElapsed] = useState(0);
  const [testedSingle, setTestedSingle] = useState(false);
  const [testedPool, setTestedPool] = useState(false);
  const timerRef = useRef<number | null>(null);

  // Section 2: Sticky Session vs Stateless + Redis
  const [sessionMode, setSessionMode] = useState<SessionMode>('sticky');
  const [node2Crashed, setNode2Crashed] = useState(false);
  const [crashedSticky, setCrashedSticky] = useState(false);
  const [crashedStateless, setCrashedStateless] = useState(false);

  // Section 3: Pizza Place Server vs Client Logic + HTTPS/TLS
  const [pickedTasks, setPickedTasks] = useState<Record<string, LogicPlacement>>({});
  const [httpsEnabled, setHttpsEnabled] = useState(false);
  const [tlsVerified, setTlsVerified] = useState(false);

  // Compute schedule for requests under current mode
  const schedule = REQUESTS.map((req, idx) => {
    if (concMode === 'pool') {
      return {
        ...req,
        startSec: 0,
        endSec: req.durationSec,
        waitSec: 0,
        threadName: `Worker-${idx + 1}`,
      };
    }
    const startSec = REQUESTS.slice(0, idx).reduce((acc, item) => acc + item.durationSec, 0);
    return {
      ...req,
      startSec,
      endSec: startSec + req.durationSec,
      waitSec: startSec,
      threadName: 'MainThread-1',
    };
  });

  const totalSimDuration = concMode === 'single' ? 14 : 10;

  const stopTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    return () => stopTimer();
  }, []);

  const runSimulation = () => {
    stopTimer();
    setSimElapsed(0);
    setIsSimulating(true);
    const maxSec = concMode === 'single' ? 14 : 10;
    const modeAtStart = concMode;

    // 1 simulated second = 160ms real time (smooth visual execution)
    let current = 0;
    timerRef.current = window.setInterval(() => {
      current = Number((current + 0.25).toFixed(2));
      if (current >= maxSec) {
        setSimElapsed(maxSec);
        setIsSimulating(false);
        stopTimer();
        if (modeAtStart === 'single') setTestedSingle(true);
        else setTestedPool(true);
      } else {
        setSimElapsed(current);
      }
    }, 40);
  };

  const handleModeSwitch = (mode: ConcurrencyMode) => {
    stopTimer();
    setIsSimulating(false);
    setSimElapsed(0);
    setConcMode(mode);
  };

  const handleSessionModeSwitch = (mode: SessionMode) => {
    setSessionMode(mode);
    setNode2Crashed(false);
  };

  const handleCrashNode2 = () => {
    setNode2Crashed(true);
    if (sessionMode === 'sticky') setCrashedSticky(true);
    else setCrashedStateless(true);
  };

  const handleToggleHttps = () => {
    const next = !httpsEnabled;
    setHttpsEnabled(next);
    if (next) setTlsVerified(true);
  };

  const correctTasks = PIZZA_TASKS.filter((t) => pickedTasks[t.id] === t.correct).length;
  const mission1Done = testedSingle && testedPool;
  const mission2Done = crashedSticky && crashedStateless;
  const mission3Done = correctTasks === 4 && tlsVerified;
  const allDone = mission1Done && mission2Done && mission3Done;

  useEffect(() => {
    if (allDone && !isCompleted) onComplete();
  }, [allDone, isCompleted, onComplete]);

  const reset = () => {
    stopTimer();
    setConcMode('single');
    setIsSimulating(false);
    setSimElapsed(0);
    setTestedSingle(false);
    setTestedPool(false);
    setSessionMode('sticky');
    setNode2Crashed(false);
    setCrashedSticky(false);
    setCrashedStateless(false);
    setPickedTasks({});
    setHttpsEnabled(false);
    setTlsVerified(false);
  };

  const cartLost = node2Crashed && sessionMode === 'sticky';

  return (
    <LabShell
      title="BE Lab 1: Thread Pool, HTTPS & Stateless Session Simulator"
      subtitle="Ch.1–2: Mô phỏng hàng đợi Single-Thread vs ThreadPoolExecutor (4 threads), kiểm chứng độ chịu lỗi khi Crash Node #2 giữa Sticky Session và Stateless + Redis Cluster, và phân tách Server vs Client Logic + HTTPS/TLS."
      isCompleted={isCompleted}
      onReset={reset}
      exportFilename="be-lab1-architecture.md"
      getExportMarkdown={() =>
        [
          '# BE Lab 1 — Architecture & Concurrency Report',
          '',
          '## 1. Concurrency Benchmark (4 Simultaneous Requests, 1 Heavy 10s)',
          `- Single-Thread tested: ${testedSingle ? 'Yes (Total 14s, Req #2 waits 10s, Req #3 waits 11s, Req #4 waits 12s)' : 'No'}`,
          `- ThreadPoolExecutor (4 threads) tested: ${testedPool ? 'Yes (Total 10s, 0s queue wait for all 4 requests)' : 'No'}`,
          '',
          '## 2. High Availability & Session Architecture ("Crash Node #2")',
          `- Sticky Session (RAM) crash verified: ${crashedSticky ? 'Yes — Cart lost on failover' : 'No'}`,
          `- Stateless + Redis Cluster crash verified: ${crashedStateless ? 'Yes — Cart preserved seamlessly on Node #1' : 'No'}`,
          '',
          '## 3. Pizza Place Logic Split & HTTPS/TLS',
          `- Tasks classified correctly: ${correctTasks}/4`,
          `- HTTPS/TLS 1.3 encryption verified: ${tlsVerified ? 'Yes' : 'No'}`,
        ].join('\n')
      }
      hints={[
        'Ở phần 1, hãy bấm "Gửi đồng thời 4 Requests" ở chế độ Single-Thread, sau đó chuyển sang ThreadPoolExecutor (4 threads) và chạy lại để thấy sự khác biệt về thời gian chờ hàng đợi.',
        'Ở phần 2, bấm "Crash Node #2" khi đang chọn Sticky Session (RAM), rồi chuyển sang Stateless + Redis Cluster và bấm "Crash Node #2" lần nữa.',
        'Ở phần 3, giá tiền/thanh toán/tồn kho bắt buộc đặt ở Server; hiệu ứng UI & kiểm tra nhanh form đặt ở Client; đừng quên bật công tắc HTTPS/TLS 1.3 để kiểm chứng mã hóa gói tin.',
      ]}
      missions={[
        {
          id: 'be1-1',
          label: `Chạy so sánh Single-Thread (${testedSingle ? 'xong' : 'chưa'}) & ThreadPoolExecutor (${testedPool ? 'xong' : 'chưa'})`,
          done: mission1Done,
        },
        {
          id: 'be1-2',
          label: `Thử Crash Node #2 ở cả Sticky Session (${crashedSticky ? 'xong' : 'chưa'}) & Stateless Redis (${crashedStateless ? 'xong' : 'chưa'})`,
          done: mission2Done,
        },
        {
          id: 'be1-3',
          label: `Phân bổ đúng 4/4 tác vụ Pizza Place (${correctTasks}/4) & bật kiểm tra HTTPS/TLS`,
          done: mission3Done,
        },
      ]}
    >
      <div className="space-y-6">
        {/* SECTION 1: Thread Pool Simulator */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <Cpu className="h-4 w-4 text-indigo-600" /> 1. Mô phỏng Hàng đợi Request: Single-Thread vs ThreadPoolExecutor (4 threads)
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                4 người dùng cùng lúc gửi request — trong đó Req #1 là tác vụ nặng 10 giây. Quan sát thời gian chờ hàng đợi (Queue Wait).
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => handleModeSwitch('single')}
                  className={`rounded-lg px-3 py-1.5 transition-all ${
                    concMode === 'single'
                      ? 'bg-white dark:bg-slate-900 text-rose-700 dark:text-rose-300 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Single-Thread (1)
                </button>
                <button
                  type="button"
                  onClick={() => handleModeSwitch('pool')}
                  className={`rounded-lg px-3 py-1.5 transition-all ${
                    concMode === 'pool'
                      ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-300 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  ThreadPoolExecutor (4)
                </button>
              </div>

              <button
                type="button"
                onClick={runSimulation}
                disabled={isSimulating}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-700 disabled:opacity-50"
              >
                <Play className="h-3.5 w-3.5" />
                {isSimulating ? `Đang chạy (${simElapsed.toFixed(1)}s)...` : 'Gửi đồng thời 4 Requests'}
              </button>
            </div>
          </div>

          {/* Live timeline bars */}
          <div className="space-y-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 p-4">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
              <span>Đồng hồ mô phỏng: <strong className="text-slate-800 dark:text-slate-200">{simElapsed.toFixed(1)}s / {totalSimDuration}s</strong></span>
              <span>Chế độ: <strong className={concMode === 'single' ? 'text-rose-600' : 'text-emerald-600'}>
                {concMode === 'single' ? '1 Luồng tuần tự (Head-of-Line Blocking)' : '4 Luồng song song (Thread Pool)'}
              </strong></span>
            </div>

            {schedule.map((item) => {
              const waitProgress = Math.min(Math.max(simElapsed, 0), item.waitSec);
              const execProgress = Math.min(Math.max(simElapsed - item.startSec, 0), item.durationSec);
              const done = simElapsed >= item.endSec && simElapsed > 0;
              const waiting = simElapsed > 0 && simElapsed < item.startSec;
              const running = simElapsed >= item.startSec && simElapsed < item.endSec && simElapsed > 0;

              const waitWidthPct = (waitProgress / 14) * 100;
              const execWidthPct = (execProgress / 14) * 100;

              return (
                <div key={item.id} className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-3 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold ${
                        item.heavy
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                          : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}>
                        {item.threadName}
                      </span>
                      <span className="font-mono font-bold text-slate-800 dark:text-slate-100">{item.endpoint}</span>
                      <span className="text-slate-500 hidden sm:inline">— {item.label}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[11px] font-mono">
                      <span className={item.waitSec > 0 ? 'text-rose-600 font-bold' : 'text-emerald-600 font-bold'}>
                        Chờ: {item.waitSec}s
                      </span>
                      <span className="text-slate-400">|</span>
                      <span className="text-slate-600 dark:text-slate-300">Xử lý: {item.durationSec}s</span>
                      <span className="text-slate-400">|</span>
                      <span className="font-bold text-indigo-600 dark:text-indigo-400">
                        Xong tại: {item.endSec}s
                      </span>
                      {done && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />}
                      {waiting && <span className="text-[10px] font-bold text-amber-600">ĐANG CHỜ...</span>}
                      {running && <span className="text-[10px] font-bold text-indigo-600 animate-pulse">ĐANG CHẠY</span>}
                    </div>
                  </div>

                  {/* Progress Track (scale 0..14s) */}
                  <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800 flex">
                    {waitWidthPct > 0 && (
                      <div
                        style={{ width: `${waitWidthPct}%` }}
                        className="h-full bg-amber-300 dark:bg-amber-600/80 transition-all duration-75"
                        title={`Thời gian chờ hàng đợi: ${item.waitSec}s`}
                      />
                    )}
                    {execWidthPct > 0 && (
                      <div
                        style={{ width: `${execWidthPct}%` }}
                        className={`h-full transition-all duration-75 ${
                          item.heavy ? 'bg-rose-500' : 'bg-emerald-500'
                        }`}
                        title={`Thời gian xử lý: ${item.durationSec}s`}
                      />
                    )}
                  </div>
                </div>
              );
            })}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px]">
              <div className="flex items-center gap-4 text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" /> Thời gian chờ hàng đợi (Queue Wait)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500" /> Tác vụ nặng (10s)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Tác vụ nhẹ (1–2s)
                </span>
              </div>
              <div className="font-semibold text-slate-700 dark:text-slate-200">
                {concMode === 'single'
                  ? 'Hệ quả: Khách mở menu (1s) bị kẹt 10s vì đứng sau báo cáo PDF!'
                  : 'Hệ quả: Khách mở menu xong ngay sau 1s (0s chờ), không bị nghẽn cổ chai!'}
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2: Sticky Session vs Stateless + Redis Cluster */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <Server className="h-4 w-4 text-emerald-600" /> 2. Kiểm chứng Độ chịu lỗi: Sticky Session (RAM) vs Stateless + Redis Cluster
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Khách hàng đang kết nối vào <strong>Node #2</strong> với giỏ hàng 3 món ($34). Hãy bấm "Crash Node #2" ở cả 2 kiến trúc.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => handleSessionModeSwitch('sticky')}
                  className={`rounded-lg px-3 py-1.5 transition-all ${
                    sessionMode === 'sticky'
                      ? 'bg-white dark:bg-slate-900 text-amber-700 dark:text-amber-300 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Sticky Session (RAM)
                </button>
                <button
                  type="button"
                  onClick={() => handleSessionModeSwitch('stateless')}
                  className={`rounded-lg px-3 py-1.5 transition-all ${
                    sessionMode === 'stateless'
                      ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-300 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Stateless + Redis Cluster
                </button>
              </div>

              {!node2Crashed ? (
                <button
                  type="button"
                  onClick={handleCrashNode2}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-rose-700"
                >
                  <Zap className="h-3.5 w-3.5" /> Crash Node #2
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setNode2Crashed(false)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <RefreshCw className="h-3.5 w-3.5" /> Khôi phục Node #2
                </button>
              )}
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {/* Cluster Nodes */}
            <div className="lg:col-span-2 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 p-4 space-y-3">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <span>Load Balancer → Web Server Cluster</span>
                <span className="font-mono text-indigo-600 dark:text-indigo-400">
                  Active Route: {node2Crashed ? 'Failover → Node #1' : 'Node #2'}
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {[1, 2, 3].map((nodeId) => {
                  const isCrashed = nodeId === 2 && node2Crashed;
                  const isServingUser = (!node2Crashed && nodeId === 2) || (node2Crashed && nodeId === 1);
                  return (
                    <div
                      key={nodeId}
                      className={`rounded-xl border p-3 transition-all ${
                        isCrashed
                          ? 'border-rose-400 bg-rose-50 dark:bg-rose-950/30'
                          : isServingUser
                          ? 'border-emerald-400 bg-white dark:bg-slate-900 shadow-sm'
                          : 'border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-900/70'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className={isCrashed ? 'text-rose-700 dark:text-rose-300' : 'text-slate-800 dark:text-slate-100'}>
                          Node #{nodeId}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            isCrashed
                              ? 'bg-rose-600 text-white'
                              : isServingUser
                              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                              : 'bg-slate-100 text-slate-500 dark:bg-slate-800'
                          }`}
                        >
                          {isCrashed ? 'CRASHED' : isServingUser ? 'SERVING' : 'STANDBY'}
                        </span>
                      </div>

                      <div className="mt-2 text-[11px] text-slate-600 dark:text-slate-400">
                        {sessionMode === 'sticky' ? (
                          nodeId === 2 ? (
                            isCrashed ? (
                              <span className="text-rose-600 font-semibold">RAM đã bay hơi! Session #u89 biến mất.</span>
                            ) : (
                              <span>RAM Local: lưu Session #u89 (Cart: 3 món)</span>
                            )
                          ) : (
                            <span>RAM Local: không có Session #u89</span>
                          )
                        ) : (
                          <span>Stateless: không lưu state trong RAM, đọc qua Redis</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {sessionMode === 'stateless' && (
                <div className="flex items-center justify-between rounded-xl border border-indigo-200 dark:border-indigo-900 bg-indigo-50/70 dark:bg-indigo-950/30 p-3 text-xs">
                  <div className="flex items-center gap-2 font-bold text-indigo-800 dark:text-indigo-200">
                    <Database className="h-4 w-4 text-indigo-600" />
                    Shared Redis Cluster (External Session Store)
                  </div>
                  <span className="font-mono text-[11px] text-emerald-700 dark:text-emerald-300 font-bold">
                    session:u89 → 2x Pepperoni, 1x Cola ($34) [INTACT]
                  </span>
                </div>
              )}
            </div>

            {/* User Browser Cart Status */}
            <div
              className={`rounded-xl border p-4 flex flex-col justify-between space-y-3 ${
                cartLost
                  ? 'border-rose-300 bg-rose-50/70 dark:border-rose-900 dark:bg-rose-950/30'
                  : 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-900 dark:bg-emerald-950/20'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                    <ShoppingCart className="h-4 w-4 text-indigo-600" /> Trạng thái Khách hàng
                  </span>
                  {cartLost ? (
                    <AlertTriangle className="h-4 w-4 text-rose-600" />
                  ) : (
                    <Activity className="h-4 w-4 text-emerald-600" />
                  )}
                </div>

                {cartLost ? (
                  <div className="space-y-1.5 text-xs text-rose-800 dark:text-rose-200">
                    <div className="font-extrabold text-sm">MẤT GIỎ HÀNG & BỊ ĐĂNG XUẤT!</div>
                    <p>
                      Load Balancer chuyển khách sang Node #1, nhưng session nằm trong RAM của Node #2 đã chết. Khách mất sạch 3 món Pizza và phải đăng nhập lại.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                    <div className="font-extrabold text-sm text-emerald-700 dark:text-emerald-300">
                      {node2Crashed ? 'FAILOVER MƯỢT MÀ — GIỎ HÀNG CÒN NGUYÊN!' : 'Đang mua sắm bình thường'}
                    </div>
                    <ul className="list-disc pl-4 space-y-0.5 font-mono text-[11px]">
                      <li>2x Pepperoni Large — $30</li>
                      <li>1x Cold Cola — $4</li>
                    </ul>
                    {node2Crashed && (
                      <p className="text-emerald-800 dark:text-emerald-200">
                        Node #1 nhận request kèm JWT/Session ID, đọc giỏ hàng từ Redis Cluster trong &lt;2ms. Khách không hề hay biết Node #2 vừa sập!
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className="text-[11px] font-semibold text-slate-500 border-t border-slate-200/70 dark:border-slate-700/70 pt-2">
                {sessionMode === 'sticky'
                  ? 'Sticky Session khó Scale ngang & dễ mất dữ liệu khi node gặp sự cố.'
                  : 'Stateless Server cho phép Auto-scaling và Zero-downtime Failover.'}
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 3: Pizza Place Server vs Client Logic + HTTPS/TLS */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              3A. Phân bổ Tác vụ Pizza Place: Server Logic vs Client Logic — Đúng {correctTasks}/4
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {PIZZA_TASKS.map((item) => {
                const picked = pickedTasks[item.id];
                return (
                  <div key={item.id} className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 space-y-2.5 flex flex-col justify-between">
                    <div className="text-xs font-semibold text-slate-800 dark:text-slate-100">{item.task}</div>
                    <div className="space-y-2">
                      <div className="flex gap-2">
                        {(['Server', 'Client'] as LogicPlacement[]).map((side) => (
                          <button
                            key={side}
                            type="button"
                            onClick={() => setPickedTasks((prev) => ({ ...prev, [item.id]: side }))}
                            className={`flex-1 rounded-lg py-1.5 text-xs font-bold transition-all ${
                              picked === side
                                ? side === item.correct
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-rose-600 text-white'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                            }`}
                          >
                            {side} Logic
                          </button>
                        ))}
                      </div>
                      {picked && (
                        <div className={`text-[11px] ${picked === item.correct ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-600 dark:text-rose-400'}`}>
                          {item.why}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3B: HTTPS/TLS Inspector */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" /> 3B. Kiểm tra HTTPS / TLS
                </h3>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                    httpsEnabled
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                  }`}
                >
                  {httpsEnabled ? 'TLS 1.3 ON' : 'HTTP PLAINTEXT'}
                </span>
              </div>

              <p className="text-xs text-slate-500">
                Quan sát gói tin khách thanh toán Pizza khi đi qua Wi-Fi công cộng dưới góc nhìn kẻ nghe lén (MITM):
              </p>

              <div
                className={`rounded-xl border p-3 font-mono text-[11px] space-y-1.5 ${
                  httpsEnabled
                    ? 'border-emerald-300 bg-emerald-50/50 dark:border-emerald-800 dark:bg-emerald-950/20 text-emerald-900 dark:text-emerald-200'
                    : 'border-rose-300 bg-rose-50/50 dark:border-rose-800 dark:bg-rose-950/20 text-rose-900 dark:text-rose-200'
                }`}
              >
                <div className="font-bold">
                  {httpsEnabled ? 'https://api.pizzaplace.vn/checkout' : 'http://api.pizzaplace.vn/checkout'}
                </div>
                {httpsEnabled ? (
                  <>
                    <div>TLS Handshake: X.509 Cert Verified ✓</div>
                    <div className="break-all text-[10px] opacity-85">
                      Payload: 9f4c2a8e1b7d0e6a3c55f8b2d1a09e44c7... (AES-256-GCM)
                    </div>
                  </>
                ) : (
                  <>
                    <div className="text-rose-600 font-bold">CẢNH BÁO: Kẻ nghe lén đọc nguyên văn!</div>
                    <div className="break-all text-[10px]">
                      {`{"user":"khach01","card":"4532-xxxx-9912","total":34}`}
                    </div>
                  </>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={handleToggleHttps}
              className={`w-full inline-flex items-center justify-center gap-2 rounded-xl py-2.5 px-3 text-xs font-bold transition-all ${
                httpsEnabled
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }`}
            >
              {httpsEnabled ? (
                <>
                  <Lock className="h-3.5 w-3.5" /> HTTPS/TLS 1.3 Đã Bật (Bấm để so sánh HTTP)
                </>
              ) : (
                <>
                  <Unlock className="h-3.5 w-3.5" /> Bật HTTPS / TLS 1.3 để Mã hóa Đường truyền
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </LabShell>
  );
};
