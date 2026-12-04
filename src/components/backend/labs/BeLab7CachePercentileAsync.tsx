import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Gauge,
  Play,
  Timer,
  Zap,
} from 'lucide-react';
import { LabMission, LabShell } from '../../labs/LabShell';

interface Props {
  isCompleted: boolean;
  onComplete: () => void;
}

type CachePattern = 'cache-aside' | 'read-through' | 'write-through' | 'write-behind';
type EvictionPolicy = 'LRU' | 'LFU' | 'FIFO';

interface CacheEntry {
  key: string;
  price: number;
  hits: number;
  insertedAt: number;
  lastUsedAt: number;
  dirty: boolean;
}

const CACHE_CAPACITY = 3;

const MENU_ITEMS = [
  { key: 'pizza:margherita', label: 'Margherita', basePrice: 12 },
  { key: 'pizza:pepperoni', label: 'Pepperoni', basePrice: 15 },
  { key: 'pizza:truffle', label: 'Truffle', basePrice: 22 },
  { key: 'pizza:hawaii', label: 'Hawaii', basePrice: 14 },
];

const PATTERN_META: Record<
  CachePattern,
  {
    name: string;
    readFlow: string;
    writeFlow: string;
    pros: string;
    cons: string;
  }
> = {
  'cache-aside': {
    name: 'Cache-aside (Lazy Loading)',
    readFlow: 'App → Cache (Miss) → App đọc DB → App nạp vào Cache',
    writeFlow: 'App ghi DB → App xóa/invalidate key khỏi Cache',
    pros: 'Chỉ cache dữ liệu thực sự được đọc; cache sập app vẫn đọc được DB.',
    cons: 'Lần đọc đầu tiên luôn Cache Miss; cần quản lý TTL/invalidation.',
  },
  'read-through': {
    name: 'Read-through',
    readFlow: 'App → Cache Provider (Miss → Cache tự tải từ DB và trả về App)',
    writeFlow: 'App ghi DB (thường kết hợp Write-through để giữ đồng bộ)',
    pros: 'Code tầng App rất gọn, tách biệt logic nạp DB vào Cache library.',
    cons: 'Lần đọc đầu vẫn chậm; đòi hỏi Cache hỗ trợ loader plugin.',
  },
  'write-through': {
    name: 'Write-through',
    readFlow: 'App → Cache (Hit nhanh vì dữ liệu vừa ghi luôn có sẵn)',
    writeFlow: 'App → Cache → ghi ĐỒNG BỘ ngay xuống DB rồi mới trả OK',
    pros: 'Độ nhất quán (Consistency) cao, không mất dữ liệu khi cache restart.',
    cons: 'Độ trễ ghi cao hơn (~78 ms) vì phải đợi cả Cache + DB cùng xong.',
  },
  'write-behind': {
    name: 'Write-behind (Write-back)',
    readFlow: 'App → Cache (Hit 3 ms, kể cả dữ liệu dirty vừa cập nhật)',
    writeFlow: 'App → Cache trả OK ngay (4 ms) → Flush bất đồng bộ xuống DB theo batch',
    pros: 'Tốc độ ghi cực nhanh, gom batch giảm tải cho DB khi ghi dồn dập.',
    cons: 'Rủi ro mất dữ liệu dirty nếu node Cache sập trước khi kịp flush xuống DB.',
  },
};

const BASE_LATENCIES_MS: number[] = Array.from({ length: 100 }, (_, i) => {
  if (i < 60) return 24 + (i % 16);
  if (i < 90) return 42 + ((i - 60) % 18);
  if (i < 97) return 62 + (i - 90) * 6;
  return 105 + (i - 97) * 15;
});

function percentile(sorted: number[], p: number): number {
  const idx = Math.min(sorted.length - 1, Math.max(0, Math.ceil((p / 100) * sorted.length) - 1));
  return sorted[idx];
}

const API_CALLS = [
  { id: 'user', name: '1. User Profile API', durationMs: 1000, color: 'bg-indigo-500' },
  { id: 'menu', name: '2. Pizza Menu API', durationMs: 1000, color: 'bg-emerald-500' },
  { id: 'promo', name: '3. Promo Voucher API', durationMs: 1000, color: 'bg-amber-500' },
];

export const BeLab7CachePercentileAsync: React.FC<Props> = ({ isCompleted, onComplete }) => {
  // Section 1: Cache Simulator
  const [pattern, setPattern] = useState<CachePattern>('cache-aside');
  const [eviction, setEviction] = useState<EvictionPolicy>('LRU');
  const [cache, setCache] = useState<CacheEntry[]>([]);
  const [dbPrices, setDbPrices] = useState<Record<string, number>>({
    'pizza:margherita': 12,
    'pizza:pepperoni': 15,
    'pizza:truffle': 22,
    'pizza:hawaii': 14,
  });
  const [tick, setTick] = useState(1);
  const [stats, setStats] = useState({ hits: 0, misses: 0, writes: 0, evictions: 0 });
  const [lastOp, setLastOp] = useState<{
    action: 'READ' | 'WRITE';
    key: string;
    hit?: boolean;
    latencyMs: number;
    flow: string;
    evictedKey?: string;
  } | null>(null);
  const [testedPatterns, setTestedPatterns] = useState<CachePattern[]>([]);

  // Section 2: Average vs Percentiles
  const [outlierCount, setOutlierCount] = useState<number>(0);
  const [outlierLatency, setOutlierLatency] = useState<number>(2500);

  // Section 3: Async Concurrency Race
  const [seqElapsed, setSeqElapsed] = useState<number>(0);
  const [parElapsed, setParElapsed] = useState<number>(0);
  const [seqRunning, setSeqRunning] = useState<boolean>(false);
  const [parRunning, setParRunning] = useState<boolean>(false);
  const [ranSeqOnce, setRanSeqOnce] = useState<boolean>(false);
  const [ranParOnce, setRanParOnce] = useState<boolean>(false);

  const seqRafRef = useRef<number | null>(null);
  const parRafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (seqRafRef.current !== null) cancelAnimationFrame(seqRafRef.current);
      if (parRafRef.current !== null) cancelAnimationFrame(parRafRef.current);
    };
  }, []);

  const latencies = useMemo(() => {
    const arr = [...BASE_LATENCIES_MS];
    for (let i = 0; i < outlierCount; i++) {
      arr[arr.length - 1 - i] = outlierLatency;
    }
    return arr.sort((a, b) => a - b);
  }, [outlierCount, outlierLatency]);

  const metrics = useMemo(() => {
    const sum = latencies.reduce((acc, v) => acc + v, 0);
    const avg = sum / latencies.length;
    const p50 = percentile(latencies, 50);
    const p90 = percentile(latencies, 90);
    const p99 = percentile(latencies, 99);
    return { avg, p50, p90, p99 };
  }, [latencies]);

  const missions: LabMission[] = [
    {
      id: 'cache-patterns',
      label: 'Thử nghiệm ≥ 3 Cache Patterns (chạy cả Read và Write) và quan sát độ trễ / Hit Ratio',
      done: testedPatterns.length >= 3 && stats.writes >= 1 && stats.hits + stats.misses >= 3,
    },
    {
      id: 'p99-outlier',
      label: 'Thêm outlier ≥ 2000ms để thấy Average chỉ tăng nhẹ trong khi p99 báo động đỏ',
      done: outlierCount >= 1 && metrics.p99 >= 2000,
    },
    {
      id: 'async-race',
      label: 'Chạy mô phỏng so sánh cả Tuần tự (3.0s) và Song song Promise.all (1.0s)',
      done: ranSeqOnce && ranParOnce,
    },
  ];

  const allDone = missions.every((m) => m.done);

  useEffect(() => {
    if (allDone && !isCompleted) {
      onComplete();
    }
  }, [allDone, isCompleted, onComplete]);

  const evictIfNeeded = (entries: CacheEntry[]): { kept: CacheEntry[]; evictedKey?: string } => {
    if (entries.length < CACHE_CAPACITY) return { kept: entries };
    const sorted = [...entries].sort((a, b) => {
      if (eviction === 'LRU') return a.lastUsedAt - b.lastUsedAt;
      if (eviction === 'LFU') return a.hits - b.hits || a.lastUsedAt - b.lastUsedAt;
      return a.insertedAt - b.insertedAt; // FIFO
    });
    const victim = sorted[0];
    return {
      kept: entries.filter((e) => e.key !== victim.key),
      evictedKey: victim.key,
    };
  };

  const markPatternTested = (p: CachePattern) => {
    setTestedPatterns((prev) => (prev.includes(p) ? prev : [...prev, p]));
  };

  const handleCacheRead = (key: string) => {
    markPatternTested(pattern);
    const nextTick = tick + 1;
    setTick(nextTick);

    const existing = cache.find((e) => e.key === key);
    if (existing) {
      setCache((prev) =>
        prev.map((e) =>
          e.key === key ? { ...e, hits: e.hits + 1, lastUsedAt: nextTick } : e
        )
      );
      setStats((s) => ({ ...s, hits: s.hits + 1 }));
      setLastOp({
        action: 'READ',
        key,
        hit: true,
        latencyMs: 3,
        flow: `CACHE HIT (${pattern}): App → Redis (${key} = $${existing.price}) — 3 ms`,
      });
      return;
    }

    // Cache Miss
    const dbVal = dbPrices[key] ?? 15;
    const { kept, evictedKey } = evictIfNeeded(cache);
    const newEntry: CacheEntry = {
      key,
      price: dbVal,
      hits: 1,
      insertedAt: nextTick,
      lastUsedAt: nextTick,
      dirty: false,
    };
    setCache([...kept, newEntry]);
    setStats((s) => ({
      ...s,
      misses: s.misses + 1,
      evictions: s.evictions + (evictedKey ? 1 : 0),
    }));
    setLastOp({
      action: 'READ',
      key,
      hit: false,
      latencyMs: pattern === 'read-through' ? 58 : 65,
      evictedKey,
      flow:
        pattern === 'read-through'
          ? `CACHE MISS (Read-through): App → Cache → tự đọc DB ($${dbVal}) → nạp Cache${
              evictedKey ? ` (Evict ${evictedKey} theo ${eviction})` : ''
            }`
          : `CACHE MISS (${pattern}): App → Cache (Miss) → App đọc DB ($${dbVal}) → App ghi Cache${
              evictedKey ? ` (Evict ${evictedKey} theo ${eviction})` : ''
            }`,
    });
  };

  const handleCacheWrite = (key: string) => {
    markPatternTested(pattern);
    const nextTick = tick + 1;
    setTick(nextTick);
    const newPrice = (dbPrices[key] ?? 12) + 1;

    if (pattern === 'cache-aside' || pattern === 'read-through') {
      setDbPrices((prev) => ({ ...prev, [key]: newPrice }));
      setCache((prev) => prev.filter((e) => e.key !== key));
      setStats((s) => ({ ...s, writes: s.writes + 1 }));
      setLastOp({
        action: 'WRITE',
        key,
        latencyMs: 52,
        flow: `WRITE (${pattern}): App ghi DB (${key} = $${newPrice}) → Invalidate key khỏi Cache để tránh stale data (52 ms).`,
      });
      return;
    }

    if (pattern === 'write-through') {
      setDbPrices((prev) => ({ ...prev, [key]: newPrice }));
      const exists = cache.some((e) => e.key === key);
      let evictedKey: string | undefined;
      if (exists) {
        setCache((prev) =>
          prev.map((e) =>
            e.key === key ? { ...e, price: newPrice, lastUsedAt: nextTick, dirty: false } : e
          )
        );
      } else {
        const res = evictIfNeeded(cache);
        evictedKey = res.evictedKey;
        setCache([
          ...res.kept,
          { key, price: newPrice, hits: 1, insertedAt: nextTick, lastUsedAt: nextTick, dirty: false },
        ]);
      }
      setStats((s) => ({
        ...s,
        writes: s.writes + 1,
        evictions: s.evictions + (evictedKey ? 1 : 0),
      }));
      setLastOp({
        action: 'WRITE',
        key,
        latencyMs: 78,
        evictedKey,
        flow: `WRITE-THROUGH: App → Cache ($${newPrice}) → ghi ĐỒNG BỘ DB xong mới phản hồi (78 ms, nhất quán cao).`,
      });
      return;
    }

    // write-behind
    const exists = cache.some((e) => e.key === key);
    let evictedKey: string | undefined;
    if (exists) {
      setCache((prev) =>
        prev.map((e) =>
          e.key === key ? { ...e, price: newPrice, lastUsedAt: nextTick, dirty: true } : e
        )
      );
    } else {
      const res = evictIfNeeded(cache);
      evictedKey = res.evictedKey;
      setCache([
        ...res.kept,
        { key, price: newPrice, hits: 1, insertedAt: nextTick, lastUsedAt: nextTick, dirty: true },
      ]);
    }
    setDbPrices((prev) => ({ ...prev, [key]: newPrice }));
    setStats((s) => ({
      ...s,
      writes: s.writes + 1,
      evictions: s.evictions + (evictedKey ? 1 : 0),
    }));
    setLastOp({
      action: 'WRITE',
      key,
      latencyMs: 4,
      evictedKey,
      flow: `WRITE-BEHIND: Ghi vào Cache (dirty=true) & trả OK ngay trong 4 ms → Worker flush xuống DB bất đồng bộ!`,
    });
  };

  const runSequential = () => {
    if (seqRafRef.current !== null) cancelAnimationFrame(seqRafRef.current);
    setSeqRunning(true);
    setSeqElapsed(0);
    const start = performance.now();
    const totalMs = 3000;
    const step = (now: number) => {
      const elapsed = Math.min(totalMs, now - start);
      setSeqElapsed(elapsed);
      if (elapsed < totalMs) {
        seqRafRef.current = requestAnimationFrame(step);
      } else {
        setSeqRunning(false);
        setRanSeqOnce(true);
      }
    };
    seqRafRef.current = requestAnimationFrame(step);
  };

  const runParallel = () => {
    if (parRafRef.current !== null) cancelAnimationFrame(parRafRef.current);
    setParRunning(true);
    setParElapsed(0);
    const start = performance.now();
    const totalMs = 1000;
    const step = (now: number) => {
      const elapsed = Math.min(totalMs, now - start);
      setParElapsed(elapsed);
      if (elapsed < totalMs) {
        parRafRef.current = requestAnimationFrame(step);
      } else {
        setParRunning(false);
        setRanParOnce(true);
      }
    };
    parRafRef.current = requestAnimationFrame(step);
  };

  const runBothRace = () => {
    runSequential();
    runParallel();
  };

  const handleReset = () => {
    if (seqRafRef.current !== null) cancelAnimationFrame(seqRafRef.current);
    if (parRafRef.current !== null) cancelAnimationFrame(parRafRef.current);
    setPattern('cache-aside');
    setEviction('LRU');
    setCache([]);
    setDbPrices({
      'pizza:margherita': 12,
      'pizza:pepperoni': 15,
      'pizza:truffle': 22,
      'pizza:hawaii': 14,
    });
    setTick(1);
    setStats({ hits: 0, misses: 0, writes: 0, evictions: 0 });
    setLastOp(null);
    setTestedPatterns([]);
    setOutlierCount(0);
    setOutlierLatency(2500);
    setSeqElapsed(0);
    setParElapsed(0);
    setSeqRunning(false);
    setParRunning(false);
    setRanSeqOnce(false);
    setRanParOnce(false);
  };

  const totalReads = stats.hits + stats.misses;
  const hitRatio = totalReads > 0 ? Math.round((stats.hits / totalReads) * 100) : 0;
  const p99Danger = metrics.p99 >= 1000;

  const getExportMarkdown = () => `# BE Lab 7 — Caching Patterns, p99 Latency & Async Promise.all

## 1. Cache Simulator Summary
- Patterns đã thử: ${testedPatterns.join(', ') || 'Chưa thử'}
- Eviction Policy hiện tại: **${eviction}** (Capacity: ${CACHE_CAPACITY} slots)
- Hit Ratio: **${hitRatio}%** (${stats.hits} Hits / ${stats.misses} Misses / ${stats.evictions} Evictions / ${stats.writes} Writes)

## 2. Average vs. Percentiles (100 requests, ${outlierCount} outliers @ ${outlierLatency} ms)
- **Average (Mean):** ${metrics.avg.toFixed(1)} ms
- **p50 (Median):** ${metrics.p50} ms
- **p90:** ${metrics.p90} ms
- **p99:** ${metrics.p99} ms ${p99Danger ? '(BÁO ĐỘNG ĐỎ SLA BREACH!)' : '(Ổn định)'}

## 3. Async Concurrency Race (3 API Calls × 1.0s)
- **Tuần tự (Sequential await):** 3.00s
- **Song song (Promise.all / CompletableFuture):** 1.00s (nhanh hơn 3x)
`;

  return (
    <LabShell
      title="BE Lab 7: Caching Patterns, p99 Latency & Async Promise.all Lab"
      subtitle="Chương 10 — Mô phỏng 4 chiến lược Cache + Eviction (LRU/LFU/FIFO), bóc tách bẫy Average vs. p99 Latency và so sánh tốc độ Tuần tự vs. Song song."
      missions={missions}
      hints={[
        'Phần 1: Đổi qua ít nhất 3 chế độ (Cache-aside, Read-through, Write-through, Write-behind), bấm Read & Write nhiều món để thấy Cache Hit và Eviction khi đầy 3 slot.',
        'Phần 2: Bấm nút "Thêm Outlier 2500ms" hoặc kéo slider Số lượng Outlier >= 1 và Độ trễ >= 2000ms.',
        'Phần 3: Bấm "Chạy Đua Cả Hai Cùng Lúc!" để quan sát Tuần tự (3.0s) vs Song song Promise.all (1.0s).',
      ]}
      isCompleted={isCompleted}
      onReset={handleReset}
      exportFilename="be_lab7_cache_percentile_async.md"
      getExportMarkdown={getExportMarkdown}
    >
      <div className="space-y-6">
        {/* Section 1: 4 Cache Patterns + Eviction */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Cpu className="w-5 h-5 text-indigo-500" />
              <h3 className="font-bold text-slate-900 dark:text-white">
                1. 4 Cache Patterns &amp; Eviction Simulator ({testedPatterns.length}/4 patterns đã thử)
              </h3>
            </div>
            <div className="flex items-center gap-1.5 text-xs">
              <span className="font-semibold text-slate-500">Eviction (3 slots):</span>
              {(['LRU', 'LFU', 'FIFO'] as EvictionPolicy[]).map((pol) => (
                <button
                  key={pol}
                  type="button"
                  onClick={() => setEviction(pol)}
                  className={`px-2.5 py-1 rounded-lg font-bold border ${
                    eviction === pol
                      ? 'bg-amber-500 text-white border-amber-500'
                      : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {pol}
                </button>
              ))}
            </div>
          </div>

          {/* Pattern Tabs */}
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {(Object.keys(PATTERN_META) as CachePattern[]).map((p) => {
              const active = pattern === p;
              const tested = testedPatterns.includes(p);
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPattern(p)}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    active
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  <div className="text-xs font-bold flex items-center justify-between">
                    {PATTERN_META[p].name}
                    {tested && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Pattern Description */}
          <div className="rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 p-3.5 text-xs space-y-1">
            <div>
              <span className="font-bold text-indigo-600 dark:text-indigo-400">Read Flow:</span>{' '}
              <span className="text-slate-700 dark:text-slate-300">{PATTERN_META[pattern].readFlow}</span>
            </div>
            <div>
              <span className="font-bold text-amber-600 dark:text-amber-400">Write Flow:</span>{' '}
              <span className="text-slate-700 dark:text-slate-300">{PATTERN_META[pattern].writeFlow}</span>
            </div>
            <div className="text-slate-500 pt-0.5">
              ✓ {PATTERN_META[pattern].pros} | ⚠ {PATTERN_META[pattern].cons}
            </div>
          </div>

          {/* Interactive Read / Write Keys */}
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {MENU_ITEMS.map((item) => (
              <div
                key={item.key}
                className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/40 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">{item.label}</span>
                  <span className="text-[11px] font-mono text-slate-500">DB: ${dbPrices[item.key]}</span>
                </div>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleCacheRead(item.key)}
                    className="flex-1 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold"
                  >
                    Read
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCacheWrite(item.key)}
                    className="flex-1 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-[11px] font-bold"
                  >
                    Write +$1
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Cache Slots + Metrics */}
          <div className="grid gap-4 lg:grid-cols-3">
            <div className="lg:col-span-2 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/40 space-y-2">
              <div className="text-[11px] font-bold uppercase text-slate-500">
                Redis Cache Slots ({cache.length}/{CACHE_CAPACITY} — Policy: {eviction})
              </div>
              <div className="grid grid-cols-3 gap-2">
                {Array.from({ length: CACHE_CAPACITY }, (_, i) => {
                  const slot = cache[i];
                  return (
                    <div
                      key={i}
                      className={`p-2.5 rounded-lg border text-xs ${
                        slot
                          ? 'bg-indigo-50 dark:bg-indigo-950/40 border-indigo-200 dark:border-indigo-800'
                          : 'bg-white dark:bg-slate-800 border-dashed border-slate-300 dark:border-slate-700 text-slate-400'
                      }`}
                    >
                      {slot ? (
                        <>
                          <div className="font-mono font-bold text-indigo-700 dark:text-indigo-300 truncate">
                            {slot.key}
                          </div>
                          <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                            ${slot.price} • hits: {slot.hits}
                            {slot.dirty && (
                              <span className="ml-1 px-1 rounded bg-amber-200 dark:bg-amber-900 text-amber-900 dark:text-amber-200 text-[10px]">
                                DIRTY
                              </span>
                            )}
                          </div>
                        </>
                      ) : (
                        <div className="text-center py-2 text-[11px]">Slot trống</div>
                      )}
                    </div>
                  );
                })}
              </div>
              {lastOp && (
                <div className="rounded-lg bg-slate-900 text-emerald-300 p-2.5 text-[11px] font-mono">
                  [{lastOp.latencyMs} ms] {lastOp.flow}
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700">
                <div className="text-[10px] font-bold uppercase text-slate-500">Hit Ratio</div>
                <div className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
                  {hitRatio}%
                </div>
                <div className="text-[10px] text-slate-500">
                  {stats.hits}H / {stats.misses}M
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700">
                <div className="text-[10px] font-bold uppercase text-slate-500">Last Latency</div>
                <div className="text-xl font-extrabold text-indigo-600 dark:text-indigo-400 mt-1">
                  {lastOp ? `${lastOp.latencyMs}ms` : '—'}
                </div>
                <div className="text-[10px] text-slate-500">Evictions: {stats.evictions}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Average vs Percentiles */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Gauge className="w-5 h-5 text-rose-500" />
              <h3 className="font-bold text-slate-900 dark:text-white">
                2. Bẫy Average vs. Percentiles (p50 / p90 / p99 trên 100 Requests)
              </h3>
            </div>
            <button
              type="button"
              onClick={() => {
                setOutlierCount(2);
                setOutlierLatency(2500);
              }}
              className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-1"
            >
              <AlertTriangle className="w-3.5 h-3.5" /> Thêm Outlier 2500ms
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-slate-700 dark:text-slate-300">Số request Outlier chậm (/100 req)</span>
                <span className="text-rose-600 dark:text-rose-400">{outlierCount} req</span>
              </div>
              <input
                type="range"
                min={0}
                max={5}
                step={1}
                value={outlierCount}
                onChange={(e) => setOutlierCount(Number(e.target.value))}
                className="w-full accent-rose-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-slate-700 dark:text-slate-300">Độ trễ mỗi Outlier</span>
                <span className="text-rose-600 dark:text-rose-400">{outlierLatency} ms</span>
              </div>
              <input
                type="range"
                min={200}
                max={3000}
                step={100}
                value={outlierLatency}
                onChange={(e) => setOutlierLatency(Number(e.target.value))}
                className="w-full accent-rose-600"
              />
            </div>
          </div>

          {/* 4 Metric Cards */}
          <div className="grid gap-3 sm:grid-cols-4">
            <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50">
              <div className="text-[11px] font-bold uppercase text-slate-500">Average (Mean)</div>
              <div className="text-2xl font-extrabold text-amber-600 dark:text-amber-400 mt-1">
                {metrics.avg.toFixed(1)} ms
              </div>
              <div className="text-[11px] text-slate-500">Che giấu đuôi chậm!</div>
            </div>

            <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50">
              <div className="text-[11px] font-bold uppercase text-slate-500">p50 (Median)</div>
              <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
                {metrics.p50} ms
              </div>
              <div className="text-[11px] text-slate-500">50% user nhanh hơn mức này</div>
            </div>

            <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50">
              <div className="text-[11px] font-bold uppercase text-slate-500">p90</div>
              <div className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400 mt-1">
                {metrics.p90} ms
              </div>
              <div className="text-[11px] text-slate-500">90% user dưới mức này</div>
            </div>

            <div
              className={`p-3.5 rounded-xl border-2 transition-all ${
                p99Danger
                  ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/50'
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50'
              }`}
            >
              <div className="text-[11px] font-bold uppercase text-slate-500 flex items-center justify-between">
                <span>p99 (Tail)</span>
                {p99Danger && (
                  <span className="px-1.5 py-0.5 rounded bg-rose-600 text-white text-[9px]">ALARM</span>
                )}
              </div>
              <div
                className={`text-2xl font-extrabold mt-1 ${
                  p99Danger ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'
                }`}
              >
                {metrics.p99} ms
              </div>
              <div className="text-[11px] text-slate-500">
                {p99Danger ? 'Vượt ngưỡng SLA 500ms!' : 'Trong ngưỡng SLA < 500ms'}
              </div>
            </div>
          </div>

          {/* Mini Sorted Distribution Bar Chart */}
          <div className="rounded-xl bg-slate-900 p-3.5 space-y-2">
            <div className="flex justify-between text-[11px] text-slate-400 font-semibold">
              <span className="flex items-center gap-1">
                <Activity className="w-3.5 h-3.5 text-emerald-400" /> Phân phối độ trễ 100 requests (đã sắp xếp tăng dần)
              </span>
              <span>Max: {latencies[latencies.length - 1]} ms</span>
            </div>
            <div className="h-24 flex items-end gap-[2px]">
              {latencies.map((val, idx) => {
                const maxScale = Math.max(500, ...latencies);
                const pct = Math.max(4, (val / maxScale) * 100);
                const isTail = idx >= 98;
                return (
                  <div
                    key={idx}
                    title={`Req #${idx + 1}: ${val}ms`}
                    className={`flex-1 rounded-t transition-all duration-300 ${
                      val >= 1000
                        ? 'bg-rose-500'
                        : isTail
                          ? 'bg-amber-400'
                          : 'bg-emerald-500/80'
                    }`}
                    style={{ height: `${pct}%` }}
                  />
                );
              })}
            </div>
            <div className="text-[11px] text-slate-300">
              {p99Danger
                ? `Nhìn xem! Dù chỉ có ${outlierCount}/100 request chậm ${outlierLatency}ms, Average chỉ nhích lên ${metrics.avg.toFixed(1)}ms (dễ bị bỏ qua), trong khi p99 vọt lên ${metrics.p99}ms — ở quy mô 1 triệu request/ngày, đó là ${(outlierCount * 10000).toLocaleString('vi-VN')} trải nghiệm cực tệ!`
                : 'Kéo slider thêm 1–2 outlier ≥ 2000ms để quan sát sự tương phản giữa Average và p99.'}
            </div>
          </div>
        </div>

        {/* Section 3: Async Concurrency Race */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-500" />
              <h3 className="font-bold text-slate-900 dark:text-white">
                3. Async Concurrency Race: Tuần tự (3.0s) vs. Song song Promise.all (1.0s)
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={runSequential}
                disabled={seqRunning}
                className="px-3 py-1.5 rounded-xl bg-slate-700 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1 disabled:opacity-50"
              >
                <Play className="w-3.5 h-3.5" /> Chạy Tuần tự
              </button>
              <button
                type="button"
                onClick={runParallel}
                disabled={parRunning}
                className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1 disabled:opacity-50"
              >
                <Play className="w-3.5 h-3.5" /> Chạy Promise.all
              </button>
              <button
                type="button"
                onClick={runBothRace}
                disabled={seqRunning || parRunning}
                className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1 disabled:opacity-50"
              >
                <Timer className="w-3.5 h-3.5" /> Đua Cả Hai Cùng Lúc!
              </button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {/* Sequential Lane */}
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  Tuần tự (Sequential await)
                </div>
                <span className="text-sm font-mono font-extrabold text-rose-600 dark:text-rose-400">
                  {(seqElapsed / 1000).toFixed(2)}s / 3.00s
                </span>
              </div>
              <div className="space-y-2.5">
                {API_CALLS.map((call, idx) => {
                  const startMs = idx * 1000;
                  const pct = Math.max(0, Math.min(100, ((seqElapsed - startMs) / 1000) * 100));
                  return (
                    <div key={call.id} className="space-y-1">
                      <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-400">
                        <span>{call.name}</span>
                        <span>{Math.round(pct)}%</span>
                      </div>
                      <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                        <div
                          className={`h-full ${call.color}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              <pre className="rounded-lg bg-slate-900 text-rose-200 p-2.5 text-[11px] font-mono overflow-x-auto">
                <code>{`const user  = await fetchUser();  // 1.0s\nconst menu  = await fetchMenu();  // +1.0s\nconst promo = await fetchPromo(); // +1.0s = 3.0s`}</code>
              </pre>
            </div>

            {/* Parallel Lane */}
            <div className="p-4 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/20 space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-emerald-800 dark:text-emerald-200">
                  Song song (Promise.all / CompletableFuture)
                </div>
                <span className="text-sm font-mono font-extrabold text-emerald-600 dark:text-emerald-400">
                  {(parElapsed / 1000).toFixed(2)}s / 1.00s
                </span>
              </div>
              <div className="space-y-2.5">
                {API_CALLS.map((call) => {
                  const pct = Math.max(0, Math.min(100, (parElapsed / 1000) * 100));
                  return (
                    <div key={call.id} className="space-y-1">
                      <div className="flex justify-between text-[11px] text-slate-600 dark:text-slate-400">
                        <span>{call.name}</span>
                        <span>{Math.round(pct)}%</span>
                      </div>
                      <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                        <div
                          className={`h-full ${call.color}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              <pre className="rounded-lg bg-slate-900 text-emerald-200 p-2.5 text-[11px] font-mono overflow-x-auto">
                <code>{`// Bắn đồng thời cả 3 I/O độc lập -> chỉ mất max(1s, 1s, 1s) = 1.0s!\nconst [user, menu, promo] = await Promise.all([\n  fetchUser(), fetchMenu(), fetchPromo()\n]);`}</code>
              </pre>
            </div>
          </div>

          {allDone && (
            <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 p-3.5 flex items-center gap-2 text-xs font-bold text-emerald-800 dark:text-emerald-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              Xuất sắc! Bạn đã hoàn thành BE Lab 7 — Caching Patterns, p99 Latency &amp; Async Promise.all.
            </div>
          )}
        </div>
      </div>
    </LabShell>
  );
};
