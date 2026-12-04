import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertOctagon,
  ArrowRight,
  BellRing,
  CheckCircle2,
  Clock,
  Download,
  ListOrdered,
  PlusCircle,
  RefreshCw,
  Send,
  Sparkles,
} from 'lucide-react';
import { LabShell } from '../../labs/LabShell';
import { downloadTextFile } from '../../../utils/exportMarkdown';

interface ApiLabProps {
  isCompleted: boolean;
  onComplete: () => void;
}

type ProblemCode = '400' | '403' | '404' | '409' | '429';

interface ProblemPreset {
  code: ProblemCode;
  status: number;
  label: string;
  type: string;
  title: string;
  defaultDetail: string;
  defaultInstance: string;
  extraHeaders?: Record<string, string>;
  buildExtensions: (customArg: string) => Record<string, unknown>;
  customArgLabel: string;
  customArgDefault: string;
}

const PROBLEM_PRESETS: Record<ProblemCode, ProblemPreset> = {
  '400': {
    code: '400',
    status: 400,
    label: '400 Bad Request',
    type: 'https://api.magicitems.dev/problems/validation-failed',
    title: 'Request Validation Failed',
    defaultDetail: 'Trường quantity phải là số nguyên dương lớn hơn 0.',
    defaultInstance: '/orders/draft-882',
    customArgLabel: 'Tên trường lỗi (invalid_params[0].name)',
    customArgDefault: 'quantity',
    buildExtensions: (field) => ({
      invalid_params: [
        { name: field || 'quantity', reason: 'must be >= 1', received: -3 },
      ],
    }),
  },
  '403': {
    code: '403',
    status: 403,
    label: '403 Forbidden',
    type: 'https://api.magicitems.dev/problems/insufficient-scope',
    title: 'Insufficient Guild Permissions',
    defaultDetail: 'Token hiện tại không có quyền duyệt giao dịch cổ vật cấp Legendary.',
    defaultInstance: '/vault/artifacts/dragon-orb',
    customArgLabel: 'Scope yêu cầu (required_scope)',
    customArgDefault: 'vault:legendary:write',
    buildExtensions: (scope) => ({
      required_scope: scope || 'vault:legendary:write',
      current_scopes: ['items:read', 'cart:write'],
    }),
  },
  '404': {
    code: '404',
    status: 404,
    label: '404 Not Found',
    type: 'https://api.magicitems.dev/problems/resource-not-found',
    title: 'Magic Item Not Found',
    defaultDetail: 'Không tìm thấy vật phẩm với mã định danh đã cung cấp trong kho.',
    defaultInstance: '/items/itm_9999',
    customArgLabel: 'Mã tài nguyên (resource_id)',
    customArgDefault: 'itm_9999',
    buildExtensions: (resId) => ({
      resource_type: 'MagicItem',
      resource_id: resId || 'itm_9999',
    }),
  },
  '409': {
    code: '409',
    status: 409,
    label: '409 OutOfStock',
    type: 'https://api.magicitems.dev/problems/out-of-stock',
    title: 'Item Out of Stock',
    defaultDetail: 'Kho chỉ còn 1 lọ Phoenix Elixir nhưng đơn hàng yêu cầu 3 lọ.',
    defaultInstance: '/orders/ord_4092',
    customArgLabel: 'Số lượng yêu cầu (requested_qty)',
    customArgDefault: '3',
    buildExtensions: (qty) => ({
      item_id: 'itm_phoenix_elixir',
      requested_qty: Number(qty) || 3,
      available_qty: 1,
      restock_eta: '2026-12-06T09:00:00Z',
    }),
  },
  '429': {
    code: '429',
    status: 429,
    label: '429 Rate Limited',
    type: 'https://api.magicitems.dev/problems/rate-limit-exceeded',
    title: 'Too Many Requests',
    defaultDetail: 'Bạn đã vượt quá hạn mức 100 requests/phút của gói Apprentice.',
    defaultInstance: '/potions/search',
    extraHeaders: { 'Retry-After': '45', 'X-RateLimit-Remaining': '0' },
    customArgLabel: 'Số giây chờ (retry_after_seconds)',
    customArgDefault: '45',
    buildExtensions: (sec) => ({
      quota_limit: 100,
      quota_remaining: 0,
      retry_after_seconds: Number(sec) || 45,
    }),
  },
};

interface MagicItemRow {
  id: number;
  name: string;
  rarity: string;
  isNew?: boolean;
}

const INITIAL_CATALOG: MagicItemRow[] = [
  { id: 108, name: 'Starlight Compass', rarity: 'Epic' },
  { id: 107, name: 'Frostbite Dagger', rarity: 'Rare' },
  { id: 106, name: 'Phoenix Feather Quill', rarity: 'Legendary' },
  { id: 105, name: 'Shadow Cloak', rarity: 'Epic' },
  { id: 104, name: 'Mana Crystal Vial', rarity: 'Common' },
  { id: 103, name: 'Runed Oak Staff', rarity: 'Rare' },
  { id: 102, name: 'Amulet of Focus', rarity: 'Rare' },
  { id: 101, name: 'Healing Herb Pouch', rarity: 'Common' },
];

const PAGE_SIZE = 3;

function encodeCursor(id: number): string {
  return btoa(JSON.stringify({ id }));
}

type AsyncStage = 'idle' | 'accepted' | 'brewing' | 'redirect_303' | 'completed';

interface TraceEntry {
  step: string;
  method: string;
  url: string;
  status: string;
  headers: string;
  body: string;
}

export const ApiLab6ProblemCursorAsync: React.FC<ApiLabProps> = ({ isCompleted, onComplete }) => {
  const [activeTab, setActiveTab] = useState<'rfc9457' | 'pagination' | 'async'>('rfc9457');

  // Section 1: RFC 9457 Problem Details
  const [selectedCode, setSelectedCode] = useState<ProblemCode>('409');
  const [customDetail, setCustomDetail] = useState(PROBLEM_PRESETS['409'].defaultDetail);
  const [customInstance, setCustomInstance] = useState(PROBLEM_PRESETS['409'].defaultInstance);
  const [customArg, setCustomArg] = useState(PROBLEM_PRESETS['409'].customArgDefault);
  const [triedCodes, setTriedCodes] = useState<string[]>(['409']);

  // Section 2: Offset vs Cursor Live Race
  const [items, setItems] = useState<MagicItemRow[]>(INITIAL_CATALOG);
  const [insertedNew, setInsertedNew] = useState(false);
  const [offsetPageIndex, setOffsetPageIndex] = useState(0);
  const [offsetHistory, setOffsetHistory] = useState<MagicItemRow[][]>(() => [
    INITIAL_CATALOG.slice(0, PAGE_SIZE),
  ]);
  const [cursorAnchorId, setCursorAnchorId] = useState<number | null>(
    INITIAL_CATALOG[PAGE_SIZE - 1].id
  );
  const [cursorHistory, setCursorHistory] = useState<MagicItemRow[][]>(() => [
    INITIAL_CATALOG.slice(0, PAGE_SIZE),
  ]);
  const [witnessedOffsetDup, setWitnessedOffsetDup] = useState(false);

  // Section 3: Long-Running Async 202/303 & Webhook Callback
  const [asyncMode, setAsyncMode] = useState<'polling' | 'webhook'>('polling');
  const [callbackUrl, setCallbackUrl] = useState('https://client.guild.dev/webhooks/potions');
  const [asyncStage, setAsyncStage] = useState<AsyncStage>('idle');
  const [traces, setTraces] = useState<TraceEntry[]>([]);
  const [completedAsyncFlow, setCompletedAsyncFlow] = useState(false);

  const preset = PROBLEM_PRESETS[selectedCode];

  const problemPayload = useMemo(() => {
    return {
      type: preset.type,
      title: preset.title,
      status: preset.status,
      detail: customDetail,
      instance: customInstance,
      ...preset.buildExtensions(customArg),
    };
  }, [preset, customDetail, customInstance, customArg]);

  const selectProblemCode = (code: ProblemCode) => {
    setSelectedCode(code);
    setCustomDetail(PROBLEM_PRESETS[code].defaultDetail);
    setCustomInstance(PROBLEM_PRESETS[code].defaultInstance);
    setCustomArg(PROBLEM_PRESETS[code].customArgDefault);
    setTriedCodes((prev) => (prev.includes(code) ? prev : [...prev, code]));
  };

  // Pagination handlers
  const handleInsertTwoNew = () => {
    if (insertedNew) return;
    const newItems: MagicItemRow[] = [
      { id: 110, name: 'Celestial Elixir (NEW)', rarity: 'Legendary', isNew: true },
      { id: 109, name: 'Dragon Scale Shield (NEW)', rarity: 'Epic', isNew: true },
    ];
    setItems((prev) => [...newItems, ...prev]);
    setInsertedNew(true);
  };

  const handleNextPageBoth = () => {
    // 1. Offset next page: slices current array at (pageIndex + 1) * PAGE_SIZE
    const nextIdx = offsetPageIndex + 1;
    const nextOffsetSlice = items.slice(nextIdx * PAGE_SIZE, (nextIdx + 1) * PAGE_SIZE);
    setOffsetPageIndex(nextIdx);
    setOffsetHistory((prev) => [...prev, nextOffsetSlice]);

    const prevOffsetIds = new Set(offsetHistory.flat().map((i) => i.id));
    if (nextOffsetSlice.some((item) => prevOffsetIds.has(item.id))) {
      setWitnessedOffsetDup(true);
    }

    // 2. Cursor next page: strictly items with id < cursorAnchorId
    if (cursorAnchorId !== null) {
      const anchorPos = items.findIndex((x) => x.id === cursorAnchorId);
      const nextCursorSlice =
        anchorPos >= 0 ? items.slice(anchorPos + 1, anchorPos + 1 + PAGE_SIZE) : [];
      setCursorHistory((prev) => [...prev, nextCursorSlice]);
      setCursorAnchorId(
        nextCursorSlice.length > 0 ? nextCursorSlice[nextCursorSlice.length - 1].id : null
      );
    }
  };

  const resetPaginationOnly = () => {
    setItems(INITIAL_CATALOG);
    setInsertedNew(false);
    setOffsetPageIndex(0);
    setOffsetHistory([INITIAL_CATALOG.slice(0, PAGE_SIZE)]);
    setCursorAnchorId(INITIAL_CATALOG[PAGE_SIZE - 1].id);
    setCursorHistory([INITIAL_CATALOG.slice(0, PAGE_SIZE)]);
  };

  // Async 202/303 & Webhook handlers
  const handleStartBrew = () => {
    setAsyncStage('accepted');
    const isWebhook = asyncMode === 'webhook';
    setTraces([
      {
        step: '1. Submit Job',
        method: 'POST',
        url: '/potions/brew',
        status: '202 Accepted',
        headers: isWebhook
          ? 'Location: /jobs/42\nContent-Type: application/json'
          : 'Location: /jobs/42\nRetry-After: 2\nContent-Type: application/json',
        body: JSON.stringify(
          isWebhook
            ? {
                job_id: '42',
                status: 'queued',
                mode: 'webhook_callback',
                callback_url: callbackUrl,
              }
            : {
                job_id: '42',
                status: 'queued',
                progress: 10,
                poll_url: '/jobs/42',
              },
          null,
          2
        ),
      },
    ]);
  };

  const handlePollOrWebhook = () => {
    if (asyncMode === 'webhook') {
      setAsyncStage('completed');
      setCompletedAsyncFlow(true);
      setTraces((prev) => [
        ...prev,
        {
          step: '2. Server Webhook Push',
          method: 'POST',
          url: callbackUrl,
          status: '200 OK (Client ACK)',
          headers: 'X-Event-Type: potion.brew.completed\nX-Idempotency-Key: job-42-done',
          body: JSON.stringify(
            {
              job_id: '42',
              status: 'completed',
              result_url: '/potions/potion-99',
              potion: { id: 'potion-99', name: 'Elixir of Eternity', potency: 99 },
            },
            null,
            2
          ),
        },
      ]);
      return;
    }

    if (asyncStage === 'accepted') {
      setAsyncStage('brewing');
      setTraces((prev) => [
        ...prev,
        {
          step: '2. Poll Job (In Progress)',
          method: 'GET',
          url: '/jobs/42',
          status: '200 OK',
          headers: 'Retry-After: 2\nCache-Control: no-cache',
          body: JSON.stringify(
            { job_id: '42', status: 'brewing', progress: 65, eta_seconds: 2 },
            null,
            2
          ),
        },
      ]);
    } else if (asyncStage === 'brewing') {
      setAsyncStage('redirect_303');
      setTraces((prev) => [
        ...prev,
        {
          step: '3. Poll Job (Done -> 303)',
          method: 'GET',
          url: '/jobs/42',
          status: '303 See Other',
          headers: 'Location: /potions/potion-99',
          body: JSON.stringify(
            {
              job_id: '42',
              status: 'completed',
              message: 'Brewing complete. Follow Location header to fetch created resource.',
            },
            null,
            2
          ),
        },
      ]);
    } else if (asyncStage === 'redirect_303') {
      setAsyncStage('completed');
      setCompletedAsyncFlow(true);
      setTraces((prev) => [
        ...prev,
        {
          step: '4. Follow Redirect',
          method: 'GET',
          url: '/potions/potion-99',
          status: '200 OK',
          headers: 'Content-Type: application/json\nETag: "pot-99-v1"',
          body: JSON.stringify(
            {
              id: 'potion-99',
              name: 'Elixir of Eternity',
              rarity: 'legendary',
              potency: 99,
              brewed_from_job: '42',
            },
            null,
            2
          ),
        },
      ]);
    }
  };

  // Compute duplicate IDs in offsetHistory for visual highlight
  const offsetSeenBeforeLast = useMemo(() => {
    const seen = new Set<number>();
    offsetHistory.slice(0, -1).forEach((page) => page.forEach((it) => seen.add(it.id)));
    return seen;
  }, [offsetHistory]);

  const latestOffsetPage = offsetHistory[offsetHistory.length - 1] ?? [];
  const latestCursorPage = cursorHistory[cursorHistory.length - 1] ?? [];
  const offsetDupCount = latestOffsetPage.filter((it) => offsetSeenBeforeLast.has(it.id)).length;

  const rfcMissionDone = triedCodes.length >= 2 && triedCodes.includes('409');
  const allDone = rfcMissionDone && witnessedOffsetDup && completedAsyncFlow;

  useEffect(() => {
    if (allDone && !isCompleted) {
      onComplete();
    }
  }, [allDone, isCompleted, onComplete]);

  const reset = () => {
    setActiveTab('rfc9457');
    selectProblemCode('409');
    setTriedCodes(['409']);
    resetPaginationOnly();
    setWitnessedOffsetDup(false);
    setAsyncMode('polling');
    setCallbackUrl('https://client.guild.dev/webhooks/potions');
    setAsyncStage('idle');
    setTraces([]);
    setCompletedAsyncFlow(false);
  };

  return (
    <LabShell
      title="API Lab 6 — RFC 9457 Errors, Cursor Pagination & Async 202/303 Lab (Ch.10)"
      subtitle="Thực hành 3 mẫu thiết kế REST sản xuất cốt lõi: chuẩn lỗi RFC 9457 application/problem+json, cuộc đua Offset vs. Cursor khi dữ liệu mới chèn vào đầu, và luồng bất đồng bộ 202 Accepted → 303 See Other / Webhook Callback."
      isCompleted={isCompleted}
      onReset={reset}
      exportFilename="api-lab6-rfc9457-cursor-async.md"
      getExportMarkdown={() =>
        `# API Lab 6 — RFC 9457, Cursor Pagination & Async 202/303\n\n` +
        `## 1. RFC 9457 Problem Details (${selectedCode})\n\`\`\`json\n${JSON.stringify(problemPayload, null, 2)}\n\`\`\`\n\n` +
        `## 2. Offset vs Cursor Race\n- Chèn 2 vật phẩm mới: ${insertedNew}\n- Phát hiện trùng lặp ở Offset mode: ${witnessedOffsetDup}\n\n` +
        `## 3. Async 202/303 Flow (${asyncMode})\n- Số bước HTTP đã chạy: ${traces.length}\n- Hoàn tất tài nguyên /potions/potion-99: ${completedAsyncFlow}\n`
      }
      hints={[
        'Khu 1 (RFC 9457): Chọn thử ít nhất 2 mã lỗi (như 409 OutOfStock và 429 Rate Limited) rồi sửa nội dung detail/extension để xem JSON chuẩn application/problem+json.',
        'Khu 2 (Offset vs Cursor): Bấm "Chèn 2 vật phẩm mới vào đầu", sau đó bấm "Next Page (Cả 2 chế độ)" để thấy Offset trả về item bị TRÙNG lặp trong khi Cursor chuẩn xác 100%.',
        'Khu 3 (Async 202/303): Bấm "POST /potions/brew" → bấm Poll liên tiếp qua 200 (brewing) → 303 See Other → Follow Redirect tới /potions/potion-99 (hoặc thử Webhook Callback).',
      ]}
      missions={[
        {
          id: 'm1',
          label: 'Kiểm thử ít nhất 2 mã lỗi RFC 9457 (gồm 409 OutOfStock)',
          done: rfcMissionDone,
        },
        {
          id: 'm2',
          label: 'Chèn 2 vật phẩm mới & bấm Next Page thấy trùng lặp ở Offset vs chuẩn xác ở Cursor',
          done: witnessedOffsetDup,
        },
        {
          id: 'm3',
          label: 'Hoàn tất luồng Async 202 Accepted → 303 See Other / Webhook tới /potions/potion-99',
          done: completedAsyncFlow,
        },
      ]}
    >
      <div className="space-y-5">
        {/* 3-Tab Switcher */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('rfc9457')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold border transition ${
              activeTab === 'rfc9457'
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-50'
            }`}
          >
            <AlertOctagon className="h-4 w-4" />
            1. RFC 9457 Problem Details
            {rfcMissionDone && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('pagination')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold border transition ${
              activeTab === 'pagination'
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-50'
            }`}
          >
            <ListOrdered className="h-4 w-4" />
            2. Offset vs. Cursor Race
            {witnessedOffsetDup && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('async')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold border transition ${
              activeTab === 'async'
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-50'
            }`}
          >
            <Clock className="h-4 w-4" />
            3. Async 202/303 & Callback
            {completedAsyncFlow && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />}
          </button>
        </div>

        {/* SECTION 1: RFC 9457 */}
        {activeTab === 'rfc9457' && (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  RFC 9457 Problem Details Generator (`application/problem+json`)
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Chọn mã lỗi HTTP và tùy chỉnh các trường chuẩn (`type, title, status, detail, instance`) cùng extension members.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  downloadTextFile(
                    `problem-${selectedCode}.json`,
                    JSON.stringify(problemPayload, null, 2),
                    'application/problem+json;charset=utf-8'
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <Download className="h-3.5 w-3.5" /> Tải JSON
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {(Object.keys(PROBLEM_PRESETS) as ProblemCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => selectProblemCode(code)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    selectedCode === code
                      ? 'bg-rose-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-rose-100 dark:hover:bg-rose-950/50'
                  }`}
                >
                  {PROBLEM_PRESETS[code].label}
                </button>
              ))}
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <div className="space-y-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    detail (Mô tả lỗi cụ thể cho occurrence này)
                  </label>
                  <input
                    type="text"
                    value={customDetail}
                    onChange={(e) => setCustomDetail(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    instance (URI định danh sự cố cụ thể)
                  </label>
                  <input
                    type="text"
                    value={customInstance}
                    onChange={(e) => setCustomInstance(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-mono text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                    Extension Member: {preset.customArgLabel}
                  </label>
                  <input
                    type="text"
                    value={customArg}
                    onChange={(e) => setCustomArg(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-mono text-slate-900 dark:text-white"
                  />
                </div>
                <div className="text-[11px] text-slate-500 pt-1">
                  Đã kiểm thử: <strong>{triedCodes.join(', ')}</strong> ({triedCodes.length}/2 tối thiểu)
                </div>
              </div>

              <div className="rounded-xl bg-slate-950 p-4 font-mono text-xs text-slate-200 space-y-2 overflow-x-auto">
                <div className="text-rose-400 font-bold">
                  HTTP/1.1 {preset.status} {preset.title}
                </div>
                <div className="text-amber-300 text-[11px] space-y-0.5 border-b border-slate-800 pb-2">
                  <div>Content-Type: application/problem+json</div>
                  <div>Cache-Control: no-store</div>
                  {preset.extraHeaders &&
                    Object.entries(preset.extraHeaders).map(([k, v]) => (
                      <div key={k}>
                        {k}: {v}
                      </div>
                    ))}
                </div>
                <pre className="text-emerald-300 text-[11px] leading-relaxed">
                  {JSON.stringify(problemPayload, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* SECTION 2: OFFSET VS CURSOR LIVE RACE */}
        {activeTab === 'pagination' && (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  Cuộc Đua Trực Tiếp: Offset Pagination vs. Cursor Pagination
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Kho có {items.length} vật phẩm (page size = {PAGE_SIZE}). Hãy chèn 2 vật phẩm mới vào đầu danh sách rồi bấm Next Page để so sánh!
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleInsertTwoNew}
                  disabled={insertedNew}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-amber-700 disabled:opacity-40"
                >
                  <PlusCircle className="h-3.5 w-3.5" />
                  {insertedNew ? 'Đã chèn 2 vật phẩm mới (#110, #109)' : 'Chèn 2 vật phẩm mới vào đầu'}
                </button>
                <button
                  type="button"
                  onClick={handleNextPageBoth}
                  disabled={offsetPageIndex >= 3}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-40"
                >
                  <ArrowRight className="h-3.5 w-3.5" /> Next Page (Cả 2 chế độ)
                </button>
                <button
                  type="button"
                  onClick={resetPaginationOnly}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300"
                >
                  <RefreshCw className="h-3.5 w-3.5" /> Chạy lại
                </button>
              </div>
            </div>

            {/* Live Database Stream */}
            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 p-3">
              <div className="text-[11px] font-bold uppercase text-slate-500 mb-2">
                Live Database Order (`ORDER BY id DESC` — tổng {items.length} bản ghi):
              </div>
              <div className="flex flex-wrap gap-1.5">
                {items.map((item, idx) => (
                  <span
                    key={item.id}
                    className={`rounded-lg px-2 py-1 text-[11px] font-mono border ${
                      item.isNew
                        ? 'bg-amber-100 dark:bg-amber-950/60 border-amber-400 text-amber-900 dark:text-amber-200 font-bold'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    [{idx}] #{item.id} {item.name.replace(' (NEW)', '')}
                  </span>
                ))}
              </div>
            </div>

            {/* Side-by-side Race Comparison */}
            <div className="grid gap-4 md:grid-cols-2">
              {/* Offset Column */}
              <div className="rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/30 dark:bg-rose-950/10 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-extrabold text-rose-700 dark:text-rose-300">
                      OFFSET MODE (Dễ trùng / sót item)
                    </div>
                    <code className="text-[11px] font-mono text-slate-500">
                      GET /items?offset={offsetPageIndex * PAGE_SIZE}&limit={PAGE_SIZE}
                    </code>
                  </div>
                  {offsetDupCount > 0 && (
                    <span className="rounded-full bg-rose-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                      TRÙNG {offsetDupCount} ITEM!
                    </span>
                  )}
                </div>

                <div className="space-y-2">
                  {offsetHistory.map((page, pIdx) => (
                    <div
                      key={pIdx}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2.5 space-y-1.5"
                    >
                      <div className="text-[11px] font-bold text-slate-500">
                        Page {pIdx + 1} (offset={pIdx * PAGE_SIZE})
                      </div>
                      {page.map((it) => {
                        const isDup =
                          pIdx === offsetHistory.length - 1 &&
                          pIdx > 0 &&
                          offsetSeenBeforeLast.has(it.id);
                        return (
                          <div
                            key={`${pIdx}-${it.id}`}
                            className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-mono ${
                              isDup
                                ? 'bg-rose-100 dark:bg-rose-950/70 text-rose-800 dark:text-rose-200 border border-rose-400 font-bold'
                                : 'bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-200'
                            }`}
                          >
                            <span>
                              #{it.id} {it.name}
                            </span>
                            {isDup && (
                              <span className="text-[10px] uppercase bg-rose-600 text-white px-1.5 py-0.5 rounded">
                                TRÙNG LẶP!
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>

              {/* Cursor Column */}
              <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/30 dark:bg-emerald-950/10 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-extrabold text-emerald-700 dark:text-emerald-300">
                      CURSOR / KEYSET MODE (Chuẩn xác 100%)
                    </div>
                    <code className="text-[11px] font-mono text-slate-500">
                      {cursorHistory.length === 1
                        ? `GET /items?limit=${PAGE_SIZE}`
                        : `GET /items?after=${encodeCursor(
                            cursorHistory[cursorHistory.length - 2]?.[PAGE_SIZE - 1]?.id ?? 106
                          )}&limit=${PAGE_SIZE}`}
                    </code>
                  </div>
                  {cursorHistory.length > 1 && (
                    <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                      0 TRÙNG · 0 SÓT
                    </span>
                  )}
                </div>

                <div className="space-y-2">
                  {cursorHistory.map((page, pIdx) => (
                    <div
                      key={pIdx}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-2.5 space-y-1.5"
                    >
                      <div className="text-[11px] font-bold text-slate-500">
                        Page {pIdx + 1}{' '}
                        {pIdx > 0
                          ? `(sau neo #${cursorHistory[pIdx - 1]?.[PAGE_SIZE - 1]?.id})`
                          : '(trang đầu)'}
                      </div>
                      {page.length === 0 ? (
                        <div className="text-xs italic text-slate-400">Hết dữ liệu.</div>
                      ) : (
                        page.map((it) => (
                          <div
                            key={`${pIdx}-${it.id}`}
                            className="flex items-center justify-between rounded-lg bg-emerald-50/70 dark:bg-emerald-950/30 px-2.5 py-1.5 text-xs font-mono text-slate-800 dark:text-slate-200"
                          >
                            <span>
                              #{it.id} {it.name}
                            </span>
                            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold">
                              OK
                            </span>
                          </div>
                        ))
                      )}
                    </div>
                  ))}
                </div>
                {latestCursorPage.length > 0 && (
                  <div className="text-[11px] font-mono text-slate-500">
                    next_cursor: <code>{encodeCursor(latestCursorPage[latestCursorPage.length - 1].id)}</code>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* SECTION 3: ASYNC 202 / 303 & WEBHOOK CALLBACK */}
        {activeTab === 'async' && (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  Long-Running Async `202 Accepted` → `303 See Other` & Webhook Callback
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Pha chế thuốc phép thuật mất nhiều giây: không giữ kết nối HTTP treo mà trả ngay `202 Accepted` kèm `Location: /jobs/42`.
                </p>
              </div>
              <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-700 p-1 bg-slate-50 dark:bg-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setAsyncMode('polling');
                    setAsyncStage('idle');
                    setTraces([]);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                    asyncMode === 'polling'
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Polling (202 → 303)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAsyncMode('webhook');
                    setAsyncStage('idle');
                    setTraces([]);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                    asyncMode === 'webhook'
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Webhook Callback
                </button>
              </div>
            </div>

            {asyncMode === 'webhook' && (
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 p-3 flex flex-wrap items-center gap-2">
                <BellRing className="h-4 w-4 text-amber-500 shrink-0" />
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  callback_url:
                </span>
                <input
                  type="text"
                  value={callbackUrl}
                  onChange={(e) => setCallbackUrl(e.target.value)}
                  className="flex-1 min-w-[220px] rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-mono"
                />
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleStartBrew}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700"
              >
                <Send className="h-3.5 w-3.5" /> 1. POST /potions/brew
              </button>

              {asyncMode === 'polling' ? (
                <button
                  type="button"
                  onClick={handlePollOrWebhook}
                  disabled={asyncStage === 'idle' || asyncStage === 'completed'}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-40"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {asyncStage === 'accepted'
                    ? '2. Poll GET /jobs/42 (đang pha chế...)'
                    : asyncStage === 'brewing'
                    ? '3. Poll GET /jobs/42 (nhận 303 See Other)'
                    : asyncStage === 'redirect_303'
                    ? '4. Follow Location → GET /potions/potion-99'
                    : '2. Poll /jobs/42'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handlePollOrWebhook}
                  disabled={asyncStage !== 'accepted'}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-40"
                >
                  <BellRing className="h-3.5 w-3.5" /> 2. Nhận Webhook Callback từ Server
                </button>
              )}
            </div>

            {/* HTTP Trace Timeline */}
            <div className="space-y-3">
              {traces.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-6 text-center text-xs text-slate-500">
                  Bấm <strong>"1. POST /potions/brew"</strong> để khởi động tác vụ pha chế bất đồng bộ.
                </div>
              ) : (
                traces.map((t, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 p-3.5 font-mono text-xs space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                      <span className="text-slate-200 font-bold">
                        {t.step}: <span className="text-cyan-400">{t.method}</span> {t.url}
                      </span>
                      <span
                        className={`rounded-lg px-2 py-0.5 text-[11px] font-bold ${
                          t.status.startsWith('202')
                            ? 'bg-amber-500/20 text-amber-300'
                            : t.status.startsWith('303')
                            ? 'bg-purple-500/20 text-purple-300'
                            : 'bg-emerald-500/20 text-emerald-300'
                        }`}
                      >
                        {t.status}
                      </span>
                    </div>
                    <pre className="text-[11px] text-amber-300 whitespace-pre-wrap">{t.headers}</pre>
                    <pre className="text-[11px] text-emerald-300 overflow-x-auto">{t.body}</pre>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </LabShell>
  );
};
