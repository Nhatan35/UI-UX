import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Flame,
  Gauge,
  ListOrdered,
  RotateCcw,
  Scissors,
  ShieldAlert,
  Sparkles,
  Zap,
} from 'lucide-react';
import { LabShell } from '../../labs/LabShell';

interface ApiLabProps {
  isCompleted: boolean;
  onComplete: () => void;
}

// --- SECTION 1: Adidas YAGNI Payload Trimmer ---
interface PayloadField {
  key: string;
  label: string;
  sampleValue: unknown;
  essential: boolean;
  riskTag: string;
  reason: string;
}

const PAYLOAD_FIELDS: PayloadField[] = [
  {
    key: 'id',
    label: 'id',
    sampleValue: 'adi-ultraboost-24',
    essential: true,
    riskTag: 'Thiết yếu',
    reason: 'Định danh duy nhất của sản phẩm cho client định tuyến & cache.',
  },
  {
    key: 'name',
    label: 'name',
    sampleValue: 'Ultraboost Light 24',
    essential: true,
    riskTag: 'Thiết yếu',
    reason: 'Tên hiển thị bắt buộc trên giao diện Product Card.',
  },
  {
    key: 'price',
    label: 'price',
    sampleValue: { amount: 190, currency: 'USD' },
    essential: true,
    riskTag: 'Thiết yếu',
    reason: 'Giá bán công khai kèm đơn vị tiền tệ chuẩn ISO-4217.',
  },
  {
    key: 'inStock',
    label: 'inStock',
    sampleValue: true,
    essential: true,
    riskTag: 'Thiết yếu',
    reason: 'Cờ boolean tối giản cho biết còn hàng mà không lộ tồn kho chính xác.',
  },
  {
    key: 'supplier_cost',
    label: 'supplier_cost',
    sampleValue: 42.5,
    essential: false,
    riskTag: 'Nhạy cảm (Lộ giá vốn)',
    reason: 'Excessive Data Exposure! Không bao giờ trả giá nhập nhà cung cấp ra Public API.',
  },
  {
    key: 'internal_margin',
    label: 'internal_margin',
    sampleValue: 0.776,
    essential: false,
    riskTag: 'Bí mật kinh doanh',
    reason: 'Lộ biên lợi nhuận nội bộ cho đối thủ cạnh tranh.',
  },
  {
    key: 'raw_stock_bin',
    label: 'raw_stock_bin',
    sampleValue: 'WH-EU-04-AISLE-12-BIN-99',
    essential: false,
    riskTag: 'Rò rỉ hạ tầng kho',
    reason: 'Coupling chặt vào sơ đồ kho vật lý nội bộ — YAGNI!',
  },
  {
    key: 'related_full_objects',
    label: 'related_full_objects',
    sampleValue: [
      { id: 'adi-samba', name: 'Samba OG', specs: 'Full 400-char description...', reviews: [5, 5, 4] },
      { id: 'adi-gazelle', name: 'Gazelle Indoor', specs: 'Full 400-char description...', reviews: [5, 4, 5] },
    ],
    essential: false,
    riskTag: 'Phình Payload 4x',
    reason: 'Over-engineering! Chỉ nên cung cấp link/endpoint riêng /products/{id}/related khi thực sự cần.',
  },
  {
    key: 'legacy_erp_sync_flag',
    label: 'legacy_erp_sync_flag',
    sampleValue: 'SAP_Z9_OK_2026',
    essential: false,
    riskTag: 'Rác hệ thống cũ',
    reason: 'Rò rỉ chi tiết cài đặt ERP cũ — rất khó gỡ bỏ về sau vì gây breaking change.',
  },
];

// --- SECTION 2: 6-Step DDD Domain Modeling (Magic Items Store) ---
interface ModelingStep {
  order: number;
  id: string;
  title: string;
  detail: string;
}

const DDD_STEPS_CORRECT: ModelingStep[] = [
  {
    order: 1,
    id: 'm1',
    title: 'Xác định Ubiquitous Language (Ngôn ngữ chung)',
    detail: 'Thống nhất thuật ngữ Spell, Artifact, Enchantment, Mana Quota giữa Domain Expert & Dev.',
  },
  {
    order: 2,
    id: 'm2',
    title: 'Phân tách Bounded Contexts & Subdomains',
    detail: 'Vẽ ranh giới rõ giữa Inventory Context, Enchanting Context và Order Context.',
  },
  {
    order: 3,
    id: 'm3',
    title: 'Nhận diện Entities & Value Objects',
    detail: 'MagicItem (có artifactId) là Entity; ManaCost(amount, element) bất biến là Value Object.',
  },
  {
    order: 4,
    id: 'm4',
    title: 'Thiết kế Aggregates & Aggregate Roots',
    detail: 'Order làm Aggregate Root bảo vệ bất biến: tối đa 2 cổ vật huyền thoại trong 1 đơn.',
  },
  {
    order: 5,
    id: 'm5',
    title: 'Mô hình hóa Commands & Domain Events',
    detail: 'Command ReserveArtifact → phát sự kiện ArtifactReserved hoặc ManaQuotaExceeded.',
  },
  {
    order: 6,
    id: 'm6',
    title: 'Ánh xạ sang Minimal Resource Endpoints & OpenAPI',
    detail: 'Thiết kế /artifacts, /orders tối giản theo đúng contract mà không phản chiếu bảng DB.',
  },
];

// Deterministic shuffled display order so it's a real puzzle
const SHUFFLED_STEP_IDS = ['m4', 'm1', 'm6', 'm2', 'm5', 'm3'];

// --- SECTION 3: SLA4OAI 1.0 Burst Tester ---
type SlaPlanId = 'free' | 'pro';

const SLA_PLANS: Record<
  SlaPlanId,
  { name: string; rpm: number; monthlyQuota: string; price: string; badge: string }
> = {
  free: {
    name: 'free',
    rpm: 3,
    monthlyQuota: '1,000 req/tháng',
    price: '$0 / tháng',
    badge: 'Sandbox / Indie',
  },
  pro: {
    name: 'pro',
    rpm: 20,
    monthlyQuota: '100,000 req/tháng',
    price: '$49 / tháng',
    badge: 'Production SLA',
  },
};

interface BurstLog {
  id: number;
  plan: SlaPlanId;
  status: 200 | 429;
  remaining: number;
  retryAfter?: number;
  time: string;
}

export const ApiLab4MinimalSla: React.FC<ApiLabProps> = ({ isCompleted, onComplete }) => {
  // Section 1 state: initially all 9 fields are INCLUDED (bloated API)
  const [includedFields, setIncludedFields] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(PAYLOAD_FIELDS.map((f) => [f.key, true]))
  );

  // Section 2 state: array of placed step IDs (max 6)
  const [placedSteps, setPlacedSteps] = useState<string[]>([]);

  // Section 3 state: SLA4OAI Burst Tester
  const [plan, setPlan] = useState<SlaPlanId>('free');
  const [usedInWindow, setUsedInWindow] = useState<number>(0);
  const [windowSecondsLeft, setWindowSecondsLeft] = useState<number>(60);
  const [burstLogs, setBurstLogs] = useState<BurstLog[]>([]);
  const [hit429OnFree, setHit429OnFree] = useState<boolean>(false);
  const [proOkCount, setProOkCount] = useState<number>(0);

  // Countdown timer for active SLA window
  useEffect(() => {
    if (usedInWindow === 0) return;
    const timer = window.setInterval(() => {
      setWindowSecondsLeft((sec) => {
        if (sec <= 1) {
          setUsedInWindow(0);
          return 60;
        }
        return sec - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [usedInWindow]);

  // Compute Section 1 metrics
  const trimmedBloatCount = PAYLOAD_FIELDS.filter((f) => !f.essential && !includedFields[f.key]).length;
  const totalBloatCount = PAYLOAD_FIELDS.filter((f) => !f.essential).length;
  const missingEssentialFields = PAYLOAD_FIELDS.filter((f) => f.essential && !includedFields[f.key]);

  const fullJsonObj = Object.fromEntries(PAYLOAD_FIELDS.map((f) => [f.key, f.sampleValue]));
  const currentJsonObj = Object.fromEntries(
    PAYLOAD_FIELDS.filter((f) => includedFields[f.key]).map((f) => [f.key, f.sampleValue])
  );
  const fullBytes = new TextEncoder().encode(JSON.stringify(fullJsonObj)).length;
  const currentBytes = new TextEncoder().encode(JSON.stringify(currentJsonObj)).length;
  const savedPct = Math.round(((fullBytes - currentBytes) / fullBytes) * 100);

  const remainingSensitive = PAYLOAD_FIELDS.filter((f) => !f.essential && includedFields[f.key]).length;
  const exposureRisk =
    remainingSensitive === 0
      ? 'AN TOÀN (Minimal Surface)'
      : remainingSensitive <= 2
      ? 'TRUNG BÌNH'
      : 'NGUY HIỂM (Excessive Data Exposure)';

  // Compute Section 2 metrics
  const correctStepPositions = placedSteps.filter(
    (stepId, idx) => DDD_STEPS_CORRECT[idx]?.id === stepId
  ).length;

  // Missions
  const mission1Done = trimmedBloatCount === totalBloatCount && missingEssentialFields.length === 0;
  const mission2Done = placedSteps.length === 6 && correctStepPositions === 6;
  const mission3Done = hit429OnFree && proOkCount >= 4;
  const allDone = mission1Done && mission2Done && mission3Done;

  useEffect(() => {
    if (allDone && !isCompleted) onComplete();
  }, [allDone, isCompleted, onComplete]);

  const toggleField = (key: string) => {
    setIncludedFields((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handlePlaceStep = (id: string) => {
    if (placedSteps.includes(id) || placedSteps.length >= 6) return;
    setPlacedSteps((prev) => [...prev, id]);
  };

  const handleRemovePlacedStep = (id: string) => {
    setPlacedSteps((prev) => prev.filter((x) => x !== id));
  };

  const switchPlan = (nextPlan: SlaPlanId) => {
    setPlan(nextPlan);
    setUsedInWindow(0);
    setWindowSecondsLeft(60);
  };

  const fireRequests = (count: number) => {
    const limit = SLA_PLANS[plan].rpm;
    let currentUsed = usedInWindow;
    const newLogs: BurstLog[] = [];
    let triggered429Free = false;
    let addedProOk = 0;

    for (let i = 0; i < count; i++) {
      const nextId = burstLogs.length + newLogs.length + 1;
      const nowStr = new Date().toLocaleTimeString('vi-VN', { hour12: false });
      if (currentUsed < limit) {
        currentUsed += 1;
        if (plan === 'pro') addedProOk += 1;
        newLogs.unshift({
          id: nextId,
          plan,
          status: 200,
          remaining: Math.max(0, limit - currentUsed),
          time: nowStr,
        });
      } else {
        if (plan === 'free') triggered429Free = true;
        newLogs.unshift({
          id: nextId,
          plan,
          status: 429,
          remaining: 0,
          retryAfter: windowSecondsLeft,
          time: nowStr,
        });
      }
    }

    setUsedInWindow(currentUsed);
    if (triggered429Free) setHit429OnFree(true);
    if (addedProOk > 0) setProOkCount((c) => c + addedProOk);
    setBurstLogs((prev) => [...newLogs, ...prev].slice(0, 8));
  };

  const reset = () => {
    setIncludedFields(Object.fromEntries(PAYLOAD_FIELDS.map((f) => [f.key, true])));
    setPlacedSteps([]);
    setPlan('free');
    setUsedInWindow(0);
    setWindowSecondsLeft(60);
    setBurstLogs([]);
    setHit429OnFree(false);
    setProOkCount(0);
  };

  const currentLimit = SLA_PLANS[plan].rpm;
  const remainingQuota = Math.max(0, currentLimit - usedInWindow);
  const latestLog = burstLogs[0];

  return (
    <LabShell
      title="API Lab 4: Minimal API Surface Auditor & SLA4OAI Plan Builder (Ch.7–8)"
      subtitle="Cắt tỉa Payload theo triết lý Adidas YAGNI để giảm rủi ro Excessive Data Exposure, ghép 6 bước DDD Modeling Magic Items Store và bắn burst test SLA4OAI 1.0 tới ngưỡng 429 Too Many Requests."
      isCompleted={isCompleted}
      onReset={reset}
      exportFilename="api-lab4-minimal-sla.md"
      getExportMarkdown={() =>
        `# API Lab 4 Report — Minimal API Surface & SLA4OAI 1.0\n\n` +
        `## 1. Adidas YAGNI Payload Trimmer\n` +
        `- Trường thừa/nhạy cảm đã loại bỏ: ${trimmedBloatCount}/${totalBloatCount}\n` +
        `- Kích thước Payload: ${fullBytes}B → ${currentBytes}B (Tiết kiệm ${savedPct}%)\n` +
        `- Trạng thái rủi ro: ${exposureRisk}\n\n` +
        `## 2. 6-Step DDD Domain Modeling (Magic Items Store)\n` +
        `- Đúng thứ tự: ${correctStepPositions}/6 bước\n\n` +
        `## 3. SLA4OAI 1.0 Burst Tester\n` +
        `- Kích hoạt 429 Too Many Requests + Retry-After ở gói free (3 req/phút): ${hit429OnFree ? 'Đã kiểm chứng' : 'Chưa'}\n` +
        `- Kiểm chứng thông lượng gói pro (20 req/phút): ${proOkCount} requests 200 OK\n`
      }
      hints={[
        'Phần 1: Bỏ tích cả 5 trường thừa/nhạy cảm (supplier_cost, internal_margin, raw_stock_bin, related_full_objects, legacy_erp_sync_flag) và giữ nguyên 4 trường thiết yếu (id, name, price, inStock).',
        'Phần 2: Thứ tự chuẩn DDD: 1. Ubiquitous Language → 2. Bounded Contexts → 3. Entities & Value Objects → 4. Aggregates & Roots → 5. Commands & Domain Events → 6. Minimal Resource Endpoints & OpenAPI.',
        'Phần 3: Ở gói free (3 req/phút), bấm "Bắn 1 Request" 4 lần (hoặc Burst x5) để kích hoạt 429 Too Many Requests kèm Retry-After. Sau đó chuyển sang gói pro (20 req/phút) và bấm Burst x5 để kiểm chứng ≥ 4 request đi qua 200 OK!',
      ]}
      missions={[
        {
          id: 'api4-m1',
          label: `Adidas YAGNI Trimmer: bỏ 5/5 trường thừa (${trimmedBloatCount}/5) & giữ 4/4 thiết yếu`,
          done: mission1Done,
        },
        {
          id: 'api4-m2',
          label: `Ghép đúng thứ tự 6/6 bước DDD Modeling Magic Items Store (${correctStepPositions}/6)`,
          done: mission2Done,
        },
        {
          id: 'api4-m3',
          label: `SLA4OAI Burst: chạm 429 gói free (${hit429OnFree ? '✓' : '○'}) & ≥4 req OK gói pro (${Math.min(4, proOkCount)}/4)`,
          done: mission3Done,
        },
      ]}
    >
      <div className="space-y-6">
        {/* SECTION 1: Adidas YAGNI Payload Trimmer */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Scissors className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                1. Adidas YAGNI Payload Trimmer — Đạt Minimal API Surface
              </h3>
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="rounded-xl bg-slate-100 dark:bg-slate-800 px-3 py-1 font-mono font-bold text-slate-800 dark:text-slate-200">
                {currentBytes} B <span className="text-emerald-600">(-{savedPct}%)</span>
              </span>
              <span
                className={`rounded-xl px-3 py-1 font-bold ${
                  remainingSensitive === 0
                    ? 'bg-emerald-600 text-white'
                    : remainingSensitive <= 2
                    ? 'bg-amber-500 text-white'
                    : 'bg-rose-600 text-white'
                }`}
              >
                {exposureRisk}
              </span>
            </div>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            Nguyên tắc <strong>Adidas API Guidelines (YAGNI)</strong>: Thêm trường mới là thay đổi tương thích ngược, nhưng xóa một trường đã lỡ phơi bày là <em>breaking change</em>. Hãy tích bỏ các trường thừa/nhạy cảm khỏi <code>GET /v1/products/adi-ultraboost-24</code>:
          </p>

          <div className="grid gap-4 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-2">
              {PAYLOAD_FIELDS.map((f) => {
                const checked = includedFields[f.key];
                const isBadKept = !f.essential && checked;
                const isEssentialDropped = f.essential && !checked;
                return (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => toggleField(f.key)}
                    className={`w-full rounded-xl border p-2.5 text-left transition-colors flex items-start justify-between gap-3 ${
                      isEssentialDropped
                        ? 'border-amber-400 bg-amber-50/70 dark:bg-amber-950/30'
                        : isBadKept
                        ? 'border-rose-300 dark:border-rose-800 bg-rose-50/40 dark:bg-rose-950/20'
                        : 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/30 dark:bg-emerald-950/15'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className={`font-mono text-xs font-bold ${checked ? 'text-slate-900 dark:text-white' : 'line-through text-slate-400'}`}>
                          {f.label}
                        </span>
                        <span
                          className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                            f.essential
                              ? 'bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                              : 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300'
                          }`}
                        >
                          {f.riskTag}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">{f.reason}</div>
                    </div>
                    <span
                      className={`shrink-0 rounded-lg px-2 py-1 text-[10px] font-bold ${
                        checked
                          ? 'bg-slate-900 dark:bg-slate-700 text-white'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                      }`}
                    >
                      {checked ? 'Đang trả' : 'Đã cắt bỏ'}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-6 space-y-3">
              <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Live Response JSON ({currentBytes} / {fullBytes} bytes):
              </div>
              <pre className="max-h-[380px] overflow-auto rounded-xl bg-slate-900 text-emerald-300 p-3.5 text-[11px] font-mono leading-relaxed">
                {JSON.stringify(currentJsonObj, null, 2)}
              </pre>
              {missingEssentialFields.length > 0 && (
                <div className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-3 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
                  <span>
                    <strong>Breaking Consumer Contract!</strong> Bạn đang cắt nhầm trường thiết yếu:{' '}
                    <code>{missingEssentialFields.map((x) => x.key).join(', ')}</code>. Hãy bật lại!
                  </span>
                </div>
              )}
              {mission1Done && (
                <div className="rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/30 p-3 text-xs text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>Tuyệt vời! Payload giảm <strong>{savedPct}%</strong> băng thông và sạch 100% rủi ro Excessive Data Exposure.</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* SECTION 2: 6-Step DDD Domain Modeling Magic Items Store */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ListOrdered className="h-4 w-4 text-amber-600" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                2. Ghép đúng thứ tự 6 bước DDD Domain Modeling — Magic Items Store ({correctStepPositions}/6 đúng vị trí)
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setPlacedSteps([])}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300"
            >
              <RotateCcw className="h-3 w-3" /> Xếp lại
            </button>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {/* Available Pool */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-600 dark:text-slate-300">
                Kho bước (Bấm theo thứ tự từ Bước 1 → Bước 6):
              </div>
              <div className="space-y-2">
                {SHUFFLED_STEP_IDS.map((id) => {
                  const step = DDD_STEPS_CORRECT.find((s) => s.id === id)!;
                  const alreadyPlaced = placedSteps.includes(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      disabled={alreadyPlaced}
                      onClick={() => handlePlaceStep(id)}
                      className={`w-full rounded-xl border p-3 text-left transition-all ${
                        alreadyPlaced
                          ? 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/30 opacity-45 cursor-not-allowed'
                          : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-indigo-500'
                      }`}
                    >
                      <div className="text-xs font-bold text-slate-900 dark:text-white">{step.title}</div>
                      <div className="text-[11px] text-slate-500 mt-0.5">{step.detail}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Ordered Slots 1..6 */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-600 dark:text-slate-300">
                Quy trình của bạn (Bấm vào ô đã chọn để gỡ ra):
              </div>
              <div className="space-y-2">
                {[0, 1, 2, 3, 4, 5].map((slotIdx) => {
                  const placedId = placedSteps[slotIdx];
                  const stepObj = placedId ? DDD_STEPS_CORRECT.find((s) => s.id === placedId) : null;
                  const isCorrectSlot = stepObj && stepObj.order === slotIdx + 1;
                  return (
                    <button
                      key={slotIdx}
                      type="button"
                      disabled={!stepObj}
                      onClick={() => stepObj && handleRemovePlacedStep(stepObj.id)}
                      className={`w-full rounded-xl border p-3 text-left flex items-center justify-between gap-2 transition-colors ${
                        !stepObj
                          ? 'border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/20 text-slate-400'
                          : isCorrectSlot
                          ? 'border-emerald-400 dark:border-emerald-700 bg-emerald-50/50 dark:bg-emerald-950/25'
                          : 'border-rose-400 dark:border-rose-700 bg-rose-50/50 dark:bg-rose-950/25'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                            isCorrectSlot
                              ? 'bg-emerald-600 text-white'
                              : stepObj
                              ? 'bg-rose-600 text-white'
                              : 'bg-slate-200 dark:bg-slate-700 text-slate-500'
                          }`}
                        >
                          {slotIdx + 1}
                        </span>
                        <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                          {stepObj ? stepObj.title : `Chọn Bước ${slotIdx + 1} từ cột bên trái...`}
                        </div>
                      </div>
                      {isCorrectSlot && <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 3: SLA4OAI 1.0 Burst Tester */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Gauge className="h-4 w-4 text-rose-600" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                3. SLA4OAI 1.0 Burst Tester — Kích hoạt 429 Too Many Requests &amp; Retry-After
              </h3>
            </div>
            <div className="flex gap-2">
              {(['free', 'pro'] as SlaPlanId[]).map((pId) => (
                <button
                  key={pId}
                  type="button"
                  onClick={() => switchPlan(pId)}
                  className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    plan === pId
                      ? pId === 'free'
                        ? 'bg-amber-600 text-white'
                        : 'bg-indigo-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  Gói {pId} ({SLA_PLANS[pId].rpm} req/phút)
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-12">
            {/* SLA4OAI 1.0 YAML Spec */}
            <div className="lg:col-span-5 space-y-2">
              <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Đặc tả SLA4OAI 1.0 (OpenAPI Extension):
              </div>
              <pre className="overflow-x-auto rounded-xl bg-slate-900 text-amber-300 p-3.5 text-[11px] font-mono leading-relaxed">
{`sla: 1.0.0
context:
  id: magic-items-api-sla
plans:
  free:                  # ${plan === 'free' ? '◀ ĐANG CHỌN' : ''}
    pricing: { cost: 0, currency: USD }
    rates:
      /v1/magic-items:
        get:
          requests: [{ max: 3, period: minute }]
    quotas:
      /v1/magic-items:
        get:
          requests: [{ max: 1000, period: month }]
  pro:                   # ${plan === 'pro' ? '◀ ĐANG CHỌN' : ''}
    pricing: { cost: 49, currency: USD }
    rates:
      /v1/magic-items:
        get:
          requests: [{ max: 20, period: minute }]`}
              </pre>
            </div>

            {/* Live Burst Console */}
            <div className="lg:col-span-7 space-y-3">
              {/* Gauge */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-3.5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-slate-800 dark:text-slate-100">
                    Cửa sổ hiện tại ({plan.toUpperCase()}): {usedInWindow} / {currentLimit} req
                  </span>
                  <span className="font-mono text-slate-500">
                    X-RateLimit-Remaining: <strong>{remainingQuota}</strong> • Reset sau <strong>{windowSecondsLeft}s</strong>
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                  <div
                    className={`h-full transition-all ${
                      usedInWindow >= currentLimit ? 'bg-rose-600' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${Math.min(100, Math.round((usedInWindow / currentLimit) * 100))}%` }}
                  />
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => fireRequests(1)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-3.5 py-2 text-xs font-bold text-white"
                  >
                    <Zap className="h-3.5 w-3.5" /> Bắn 1 Request (GET /v1/magic-items)
                  </button>
                  <button
                    type="button"
                    onClick={() => fireRequests(5)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 px-3.5 py-2 text-xs font-bold text-white"
                  >
                    <Flame className="h-3.5 w-3.5" /> Bắn Burst x5 Requests!
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setUsedInWindow(0);
                      setWindowSecondsLeft(60);
                    }}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Reset Window
                  </button>
                </div>
              </div>

              {/* Latest Response Inspector */}
              {latestLog && (
                <div
                  className={`rounded-xl border p-3 font-mono text-[11px] space-y-1 ${
                    latestLog.status === 429
                      ? 'border-rose-400 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200'
                      : 'border-emerald-300 bg-emerald-50/50 dark:bg-emerald-950/25 text-emerald-900 dark:text-emerald-200'
                  }`}
                >
                  <div className="flex items-center justify-between font-extrabold">
                    <span>
                      {latestLog.status === 429
                        ? 'HTTP/1.1 429 Too Many Requests'
                        : 'HTTP/1.1 200 OK'}
                    </span>
                    <span>Plan: {latestLog.plan}</span>
                  </div>
                  <div>X-RateLimit-Limit: {SLA_PLANS[latestLog.plan].rpm}</div>
                  <div>X-RateLimit-Remaining: {latestLog.remaining}</div>
                  {latestLog.status === 429 && (
                    <div className="font-bold text-rose-700 dark:text-rose-300 flex items-center gap-1 pt-0.5">
                      <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                      Retry-After: {latestLog.retryAfter} (Giây cần chờ trước khi gọi lại theo chuẩn RFC 9110)
                    </div>
                  )}
                </div>
              )}

              {/* Mini Log Stream */}
              <div className="space-y-1">
                <div className="text-[11px] font-bold text-slate-500">Nhật ký Request gần nhất:</div>
                <div className="flex flex-wrap gap-1.5">
                  {burstLogs.length === 0 ? (
                    <span className="text-xs text-slate-400">Chưa có request nào — bấm nút bắn thử ở trên!</span>
                  ) : (
                    burstLogs.map((l) => (
                      <span
                        key={l.id}
                        className={`rounded-lg px-2 py-1 font-mono text-[10px] font-bold ${
                          l.status === 429
                            ? 'bg-rose-600 text-white'
                            : 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                        }`}
                      >
                        #{l.id} [{l.plan}] {l.status} {l.status === 429 ? `(Retry-After: ${l.retryAfter}s)` : `(rem:${l.remaining})`}
                      </span>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </LabShell>
  );
};
