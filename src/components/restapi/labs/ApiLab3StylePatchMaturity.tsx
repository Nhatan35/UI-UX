import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Code2,
  GitBranch,
  Play,
  RefreshCw,
  Repeat,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { LabShell } from '../../labs/LabShell';

interface ApiLabProps {
  isCompleted: boolean;
  onComplete: () => void;
}

type ApiStyleChoice = 'REST' | 'GraphQL' | 'gRPC' | 'Webhooks+AsyncAPI';

interface StyleScenario {
  id: string;
  title: string;
  requirement: string;
  correct: ApiStyleChoice;
  rationale: string;
}

const STYLE_SCENARIOS: StyleScenario[] = [
  {
    id: 's1',
    title: 'Public E-Commerce Partner Catalog API',
    requirement:
      'Hàng nghìn đối tác bên ngoài tích hợp CRUD danh mục sản phẩm, cần tận dụng HTTP CDN Caching (ETag/Cache-Control) và chuẩn OpenAPI phổ biến.',
    correct: 'REST',
    rationale: 'REST khai thác triệt để HTTP caching, stateless uniform interface và OpenAPI tooling cho public developer.',
  },
  {
    id: 's2',
    title: 'Super-App Mobile (iOS / Android / Web) Feed',
    requirement:
      '12 màn hình khác nhau cần gom dữ liệu từ 5 microservices trong 1 round-trip, mỗi màn hình chỉ lấy đúng vài trường cần thiết để tiết kiệm 4G.',
    correct: 'GraphQL',
    rationale: 'GraphQL (làm tầng BFF) loại bỏ over-fetching & under-fetching cho nhiều loại client UI khác nhau.',
  },
  {
    id: 's3',
    title: 'Order Service ↔ Fraud ML Scoring Engine',
    requirement:
      'Giao tiếp nội bộ độ trễ siêu thấp (< 5ms), băng thông lớn, cần hợp đồng nhị phân chặt chẽ & bidirectional streaming.',
    correct: 'gRPC',
    rationale: 'gRPC chạy trên HTTP/2 + Protobuf nhị phân nhanh gấp nhiều lần JSON, tối ưu cho internal service-to-service.',
  },
  {
    id: 's4',
    title: 'Thông báo Thanh toán & Vận chuyển cho Đối tác',
    requirement:
      'Khi đơn hàng đổi trạng thái thanh toán/giao hàng, đẩy sự kiện bất đồng bộ theo thời gian thực tới server đối tác thay vì bắt họ polling liên tục.',
    correct: 'Webhooks+AsyncAPI',
    rationale: 'Webhooks kết hợp hợp đồng AsyncAPI 3.0 mô tả rõ event channels, payload & retry policy cho kiến trúc hướng sự kiện.',
  },
];

// --- LIVE PATCH RFC ENGINE (RFC 6902 & RFC 7396) ---
type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };
type JsonObject = { [key: string]: JsonValue };

const INITIAL_DOC: JsonObject = {
  id: 'ord_2026',
  status: 'draft',
  price: 100,
  discount: { code: 'WELCOME10', amount: 10 },
  tags: ['vip', 'express'],
  notes: 'Giao giờ hành chính',
};

interface PatchOp {
  op: 'add' | 'replace' | 'remove' | 'test';
  path: string;
  value?: JsonValue;
}

function deepClone<T>(v: T): T {
  return JSON.parse(JSON.stringify(v));
}

function decodePointerToken(token: string): string {
  return token.replace(/~1/g, '/').replace(/~0/g, '~');
}

function resolveParent(root: JsonObject, path: string): { parent: JsonObject | JsonValue[]; key: string } {
  if (!path.startsWith('/')) {
    throw new Error(`JSON Pointer không hợp lệ "${path}" (phải bắt đầu bằng "/")`);
  }
  const tokens = path.slice(1).split('/').map(decodePointerToken);
  let curr: JsonValue = root;
  for (let i = 0; i < tokens.length - 1; i++) {
    const t = tokens[i];
    if (Array.isArray(curr)) {
      const idx = Number(t);
      if (!Number.isInteger(idx) || idx < 0 || idx >= curr.length) {
        throw new Error(`Không tìm thấy chỉ mục mảng "${t}" trong path "${path}"`);
      }
      curr = curr[idx];
    } else if (curr && typeof curr === 'object') {
      if (!(t in curr)) {
        throw new Error(`Không tìm thấy khóa "${t}" trong path "${path}"`);
      }
      curr = curr[t];
    } else {
      throw new Error(`Không thể duyệt qua giá trị nguyên thủy tại "${t}"`);
    }
  }
  if (!curr || typeof curr !== 'object') {
    throw new Error(`Đích cha của "${path}" không phải object/array`);
  }
  return { parent: curr, key: tokens[tokens.length - 1] };
}

function applyRfc6902(
  doc: JsonObject,
  ops: PatchOp[]
): { ok: true; nextDoc: JsonObject; status: number; message: string } | { ok: false; nextDoc: JsonObject; status: number; message: string } {
  const draft = deepClone(doc);
  try {
    for (let i = 0; i < ops.length; i++) {
      const op = ops[i];
      const { parent, key } = resolveParent(draft, op.path);

      if (op.op === 'test') {
        const currentVal = Array.isArray(parent) ? parent[Number(key)] : parent[key];
        if (JSON.stringify(currentVal) !== JSON.stringify(op.value)) {
          return {
            ok: false,
            nextDoc: doc,
            status: 409,
            message: `409 Conflict (Atomic Rollback): op[${i}] "test" thất bại tại ${op.path} — kỳ vọng ${JSON.stringify(op.value)}, thực tế là ${JSON.stringify(currentVal)}. Toàn bộ patch bị hủy!`,
          };
        }
      } else if (op.op === 'add') {
        if (op.value === undefined) throw new Error(`op[${i}] "add" thiếu "value"`);
        if (Array.isArray(parent)) {
          if (key === '-') {
            parent.push(deepClone(op.value));
          } else {
            const idx = Number(key);
            if (!Number.isInteger(idx) || idx < 0 || idx > parent.length) {
              throw new Error(`Chỉ mục thêm mảng không hợp lệ: ${key}`);
            }
            parent.splice(idx, 0, deepClone(op.value));
          }
        } else {
          parent[key] = deepClone(op.value);
        }
      } else if (op.op === 'replace') {
        if (op.value === undefined) throw new Error(`op[${i}] "replace" thiếu "value"`);
        if (Array.isArray(parent)) {
          const idx = Number(key);
          if (!Number.isInteger(idx) || idx < 0 || idx >= parent.length) {
            throw new Error(`Chỉ mục replace không tồn tại: ${key}`);
          }
          parent[idx] = deepClone(op.value);
        } else {
          if (!(key in parent)) throw new Error(`Khóa "${op.path}" không tồn tại để replace`);
          parent[key] = deepClone(op.value);
        }
      } else if (op.op === 'remove') {
        if (Array.isArray(parent)) {
          const idx = Number(key);
          if (!Number.isInteger(idx) || idx < 0 || idx >= parent.length) {
            throw new Error(`Chỉ mục remove không tồn tại: ${key}`);
          }
          parent.splice(idx, 1);
        } else {
          if (!(key in parent)) throw new Error(`Khóa "${op.path}" không tồn tại để remove`);
          delete parent[key];
        }
      } else {
        throw new Error(`Thao tác op không được hỗ trợ: ${String((op as { op: unknown }).op)}`);
      }
    }
    return {
      ok: true,
      nextDoc: draft,
      status: 200,
      message: `200 OK — Đã áp dụng thành công ${ops.length} thao tác RFC 6902 JSON Patch.`,
    };
  } catch (err) {
    return {
      ok: false,
      nextDoc: doc,
      status: 422,
      message: `422 Unprocessable Entity (Rollback): ${err instanceof Error ? err.message : 'Lỗi cú pháp patch'}`,
    };
  }
}

function applyRfc7396(target: JsonValue, patch: JsonValue): JsonValue {
  if (patch === null || typeof patch !== 'object' || Array.isArray(patch)) {
    return deepClone(patch);
  }
  const base: JsonObject =
    target !== null && typeof target === 'object' && !Array.isArray(target)
      ? deepClone(target)
      : {};
  for (const [k, v] of Object.entries(patch)) {
    if (v === null) {
      delete base[k];
    } else {
      base[k] = applyRfc7396(base[k] ?? null, v);
    }
  }
  return base;
}

const PRESET_6902_NO_TEST = JSON.stringify(
  [
    { op: 'replace', path: '/price', value: 80 },
    { op: 'add', path: '/tags/-', value: 'audited' },
  ],
  null,
  2
);

const PRESET_6902_WITH_TEST = JSON.stringify(
  [
    { op: 'test', path: '/price', value: 100 },
    { op: 'replace', path: '/price', value: 80 },
    { op: 'add', path: '/tags/-', value: 'audited' },
  ],
  null,
  2
);

const PRESET_6902_REMOVE = JSON.stringify(
  [{ op: 'remove', path: '/notes' }],
  null,
  2
);

const PRESET_7396_NULL = JSON.stringify(
  {
    discount: null,
    notes: 'Đã gỡ khuyến mãi bằng Merge Patch',
  },
  null,
  2
);

const PRESET_7396_ARRAY = JSON.stringify(
  {
    tags: ['flash-sale'],
  },
  null,
  2
);

// --- RMM + WADMM GRADER ---
interface MaturityStep {
  from: string;
  to: string;
  goal: string;
  options: { id: string; label: string; isCorrect: boolean }[];
  requestPreview: string;
  responsePreview: string;
  wadmmNote: string;
}

const MATURITY_STEPS: MaturityStep[] = [
  {
    from: 'L0 (Swamp of POX)',
    to: 'L1 (Resources)',
    goal: 'Tách endpoint RPC duy nhất POST /api/endpoint thành URI định danh tài nguyên cụ thể:',
    options: [
      { id: 'a', label: 'Giữ nguyên POST /api/endpoint?v=2 và thêm field "resource":"order"', isCorrect: false },
      { id: 'b', label: 'Định danh tài nguyên bằng URI riêng: POST /v1/orders/42', isCorrect: true },
    ],
    requestPreview: `POST /v1/orders/42 HTTP/1.1\nContent-Type: application/json\n\n{ "action": "cancel" }`,
    responsePreview: `HTTP/1.1 200 OK\n{ "orderId": 42, "error": "Already shipped" }`,
    wadmmNote: 'WADMM: Đã có Resource Modeling, nhưng vẫn lạm dụng POST & trả lỗi bằng 200 OK.',
  },
  {
    from: 'L1 (Resources)',
    to: 'L2 (HTTP Verbs & Status Codes)',
    goal: 'Chuẩn hóa động từ HTTP & mã trạng thái ngữ nghĩa (không trả lỗi dưới vỏ bọc 200 OK):',
    options: [
      { id: 'a', label: 'Dùng DELETE /v1/orders/42 (hoặc POST /orders/42/cancellations) và trả 409 Conflict + Problem Details khi đã giao hàng', isCorrect: true },
      { id: 'b', label: 'Dùng GET /v1/orders/42/delete và luôn trả 200 OK { "success": false }', isCorrect: false },
    ],
    requestPreview: `DELETE /v1/orders/42 HTTP/1.1\nAccept: application/json`,
    responsePreview: `HTTP/1.1 409 Conflict\nContent-Type: application/problem+json\n{\n  "title": "Order already shipped",\n  "detail": "Không thể hủy đơn sau khi bàn giao vận chuyển."\n}`,
    wadmmNote: 'WADMM: Đạt chuẩn HTTP Semantics, an toàn với Proxy/Cache & lỗi rõ ràng RFC 9457.',
  },
  {
    from: 'L2 (HTTP Verbs)',
    to: 'L3 (HATEOAS / Hypermedia Affordances)',
    goal: 'Thêm Hypermedia Controls (_links) để Client biết hành động hợp lệ tiếp theo mà không hardcode business rule:',
    options: [
      { id: 'a', label: 'Trả kèm _links động theo trạng thái (khi status="shipped": bỏ link "cancel", chỉ cung cấp "self", "tracking", "request-return")', isCorrect: true },
      { id: 'b', label: 'Gắn link trang chủ công ty vào footer của mọi response', isCorrect: false },
    ],
    requestPreview: `GET /v1/orders/42 HTTP/1.1\nAccept: application/hal+json`,
    responsePreview: `HTTP/1.1 200 OK\n{\n  "id": 42,\n  "status": "shipped",\n  "_links": {\n    "self": { "href": "/v1/orders/42" },\n    "tracking": { "href": "/v1/shipments/SHP-99" },\n    "request-return": { "href": "/v1/orders/42/returns", "method": "POST" }\n  }\n}`,
    wadmmNote: 'WADMM Level 3 (Affordance & Evolvability): Client tự thích nghi luồng trạng thái, giảm chặt chẽ coupling!',
  },
];

export const ApiLab3StylePatchMaturity: React.FC<ApiLabProps> = ({ isCompleted, onComplete }) => {
  // Section 1: Style Matrix
  const [stylePicks, setStylePicks] = useState<Record<string, ApiStyleChoice>>({});

  // Section 2: LIVE PATCH RFC Sandbox
  const [patchTab, setPatchTab] = useState<'6902' | '7396'>('6902');
  const [liveDoc, setLiveDoc] = useState<JsonObject>(() => deepClone(INITIAL_DOC));
  const [patchInput, setPatchInput] = useState<string>(PRESET_6902_NO_TEST);
  const [lastRunPayload, setLastRunPayload] = useState<string>('');
  const [patchLogs, setPatchLogs] = useState<{ status: number; mode: string; msg: string }[]>([]);

  const [rfc6902ReplayDone, setRfc6902ReplayDone] = useState(false);
  const [rfc7396NullDone, setRfc7396NullDone] = useState(false);
  const [rfc7396ArrayDone, setRfc7396ArrayDone] = useState(false);

  // Section 3: RMM + WADMM Grader
  const [maturityLevel, setMaturityLevel] = useState<number>(0); // 0..3
  const [maturityFeedback, setMaturityFeedback] = useState<string>('');

  const correctStyles = STYLE_SCENARIOS.filter((s) => stylePicks[s.id] === s.correct).length;
  const mission1Done = correctStyles === STYLE_SCENARIOS.length;
  const mission2Done = rfc6902ReplayDone && rfc7396NullDone && rfc7396ArrayDone;
  const mission3Done = maturityLevel === 3;
  const allDone = mission1Done && mission2Done && mission3Done;

  useEffect(() => {
    if (allDone && !isCompleted) onComplete();
  }, [allDone, isCompleted, onComplete]);

  const switchPatchTab = (tab: '6902' | '7396') => {
    setPatchTab(tab);
    setLastRunPayload('');
    setPatchInput(tab === '6902' ? PRESET_6902_NO_TEST : PRESET_7396_NULL);
  };

  const resetSandboxDoc = () => {
    setLiveDoc(deepClone(INITIAL_DOC));
    setLastRunPayload('');
    setPatchLogs((prev) => [{ status: 200, mode: 'RESET', msg: 'Đã khôi phục tài nguyên gốc ord_2026.' }, ...prev.slice(0, 5)]);
  };

  const executePatch = (isReplayButton: boolean) => {
    try {
      const parsed = JSON.parse(patchInput);
      if (patchTab === '6902') {
        if (!Array.isArray(parsed)) {
          setPatchLogs((prev) => [
            { status: 400, mode: 'RFC 6902', msg: '400 Bad Request: RFC 6902 bắt buộc phải là mảng JSON chứa các op!' },
            ...prev.slice(0, 5),
          ]);
          return;
        }
        const res = applyRfc6902(liveDoc, parsed as PatchOp[]);
        setLiveDoc(res.nextDoc);
        const isSecondRun = isReplayButton || lastRunPayload === `6902:${patchInput}`;
        if (isSecondRun) {
          setRfc6902ReplayDone(true);
        }
        setLastRunPayload(`6902:${patchInput}`);
        setPatchLogs((prev) => [
          {
            status: res.status,
            mode: isReplayButton ? 'RFC 6902 (Lần 2)' : 'RFC 6902',
            msg:
              res.ok && isSecondRun && JSON.stringify(parsed).includes('/tags/-')
                ? `${res.message} ⚠️ Chú ý: mảng "tags" vừa bị thêm trùng phần tử vì không có op "test" bảo vệ idempotency!`
                : res.message,
          },
          ...prev.slice(0, 5),
        ]);
      } else {
        if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
          setPatchLogs((prev) => [
            { status: 400, mode: 'RFC 7396', msg: '400 Bad Request: RFC 7396 Merge Patch phải là một JSON Object.' },
            ...prev.slice(0, 5),
          ]);
          return;
        }
        const entries = Object.entries(parsed as Record<string, JsonValue>);
        const hasNullDelete = entries.some(([k, v]) => v === null && k in liveDoc);
        const hasArrayOverwrite = entries.some(([k, v]) => Array.isArray(v) && Array.isArray(liveDoc[k]));

        const merged = applyRfc7396(liveDoc, parsed) as JsonObject;
        setLiveDoc(merged);
        if (hasNullDelete) setRfc7396NullDone(true);
        if (hasArrayOverwrite) setRfc7396ArrayDone(true);
        setLastRunPayload(`7396:${patchInput}`);

        const notes: string[] = [];
        if (hasNullDelete) notes.push('Trường có giá trị null đã bị XÓA SẠCH khỏi JSON!');
        if (hasArrayOverwrite) notes.push('Mảng cũ đã bị GHI ĐÈ TOÀN BỘ (không merge từng phần tử)!');

        setPatchLogs((prev) => [
          {
            status: 200,
            mode: 'RFC 7396',
            msg: `200 OK — Đã trộn RFC 7396 Merge Patch.${notes.length ? ' ' + notes.join(' ') : ''}`,
          },
          ...prev.slice(0, 5),
        ]);
      }
    } catch {
      setPatchLogs((prev) => [
        { status: 400, mode: 'JSON Error', msg: '400 Bad Request: JSON nhập vào sai cú pháp.' },
        ...prev.slice(0, 5),
      ]);
    }
  };

  const handleMaturityPick = (isCorrect: boolean) => {
    if (isCorrect) {
      setMaturityLevel((lvl) => Math.min(3, lvl + 1));
      setMaturityFeedback('Chính xác! API đã được nâng cấp lên cấp độ trưởng thành tiếp theo.');
    } else {
      setMaturityFeedback('Chưa đạt chuẩn mức tiếp theo — hãy chọn phương án tuân thủ tài nguyên/HTTP/Hypermedia.');
    }
  };

  const reset = () => {
    setStylePicks({});
    setPatchTab('6902');
    setLiveDoc(deepClone(INITIAL_DOC));
    setPatchInput(PRESET_6902_NO_TEST);
    setLastRunPayload('');
    setPatchLogs([]);
    setRfc6902ReplayDone(false);
    setRfc7396NullDone(false);
    setRfc7396ArrayDone(false);
    setMaturityLevel(0);
    setMaturityFeedback('');
  };

  return (
    <LabShell
      title="API Lab 3: API Style Matrix, Live PATCH RFCs & Maturity Grader (Ch.5–6)"
      subtitle="Phối hợp Hybrid Style (REST/GraphQL/gRPC/Webhooks+AsyncAPI), chạy thật RFC 6902 JSON Patch vs. RFC 7396 Merge Patch bằng JS và nâng cấp API từ L0 POX → L3 HATEOAS."
      isCompleted={isCompleted}
      onReset={reset}
      exportFilename="api-lab3-style-patch-maturity.md"
      getExportMarkdown={() =>
        `# API Lab 3 Report — API Styles, PATCH RFCs & Maturity\n\n` +
        `- Hybrid Style Picker đúng: ${correctStyles}/${STYLE_SCENARIOS.length}\n` +
        `- LIVE PATCH RFC Sandbox:\n` +
        `  - RFC 6902 Replay Idempotency Test: ${rfc6902ReplayDone ? 'Hoàn thành' : 'Chưa'}\n` +
        `  - RFC 7396 Xóa trường bằng null: ${rfc7396NullDone ? 'Hoàn thành' : 'Chưa'}\n` +
        `  - RFC 7396 Ghi đè toàn bộ mảng: ${rfc7396ArrayDone ? 'Hoàn thành' : 'Chưa'}\n` +
        `- RMM + WADMM Maturity Level đạt được: Level ${maturityLevel}/3\n`
      }
      hints={[
        'Phần 1: Public caching → REST; Mobile multi-screen BFF → GraphQL; Internal low-latency binary → gRPC; Push event cho đối tác → Webhooks + AsyncAPI 3.0.',
        'Phần 2: Ở tab RFC 6902, bấm "Áp dụng PATCH" rồi bấm "Chạy lại lần 2" (thử cả preset Không có test & Có test để thấy sự khác biệt giữa trùng tag và 409 Conflict rollback!). Sau đó sang tab RFC 7396, bấm thử cả 2 preset: Xóa trường bằng null & Ghi đè mảng.',
        'Phần 3: Nâng cấp lần lượt L0 → L1 (URI /orders/42) → L2 (DELETE + 409 Conflict) → L3 (thêm _links động theo trạng thái).',
      ]}
      missions={[
        {
          id: 'api3-m1',
          label: `Chọn đúng API Style cho 4/4 bài toán (${correctStyles}/4)`,
          done: mission1Done,
        },
        {
          id: 'api3-m2',
          label: `LIVE PATCH Sandbox: Replay 6902 (${rfc6902ReplayDone ? '✓' : '○'}), 7396 null (${rfc7396NullDone ? '✓' : '○'}), 7396 mảng (${rfc7396ArrayDone ? '✓' : '○'})`,
          done: mission2Done,
        },
        {
          id: 'api3-m3',
          label: `Nâng cấp API qua RMM + WADMM lên Level 3 (Hiện tại: L${maturityLevel})`,
          done: mission3Done,
        },
      ]}
    >
      <div className="space-y-6">
        {/* SECTION 1: Hybrid Style Picker */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex items-center gap-2">
            <GitBranch className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              1. Hybrid Style Picker (REST / GraphQL / gRPC / Webhooks + AsyncAPI 3.0) — Đúng {correctStyles}/4
            </h3>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {STYLE_SCENARIOS.map((sc) => {
              const picked = stylePicks[sc.id];
              const isRight = picked === sc.correct;
              return (
                <div
                  key={sc.id}
                  className={`rounded-xl border p-3.5 space-y-2.5 ${
                    isRight
                      ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/30 dark:bg-emerald-950/15'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-xs font-bold text-slate-900 dark:text-white">{sc.title}</div>
                    {isRight && <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />}
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">{sc.requirement}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {(['REST', 'GraphQL', 'gRPC', 'Webhooks+AsyncAPI'] as ApiStyleChoice[]).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStylePicks((prev) => ({ ...prev, [sc.id]: st }))}
                        className={`rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition-colors ${
                          picked === st
                            ? st === sc.correct
                              ? 'bg-emerald-600 text-white'
                              : 'bg-rose-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                  {picked && (
                    <div
                      className={`text-[11px] rounded-lg px-2.5 py-1.5 ${
                        isRight
                          ? 'bg-emerald-100/70 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200'
                          : 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300'
                      }`}
                    >
                      {isRight ? sc.rationale : 'Kiểu API này chưa tối ưu cho ràng buộc trên — cân nhắc caching, payload & tính đồng bộ!'}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* SECTION 2: LIVE PATCH RFC SANDBOX */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Code2 className="h-4 w-4 text-emerald-600" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                2. LIVE PATCH RFC Sandbox (Chạy thật bằng JS trên trình duyệt)
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => switchPatchTab('6902')}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold ${
                  patchTab === '6902'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                RFC 6902 JSON Patch {rfc6902ReplayDone && '✓'}
              </button>
              <button
                type="button"
                onClick={() => switchPatchTab('7396')}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold ${
                  patchTab === '7396'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                RFC 7396 Merge Patch {rfc7396NullDone && rfc7396ArrayDone && '✓'}
              </button>
              <button
                type="button"
                onClick={resetSandboxDoc}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Khôi phục JSON gốc
              </button>
            </div>
          </div>

          {/* Presets */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-semibold text-slate-500">Nạp mẫu thử:</span>
            {patchTab === '6902' ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setLiveDoc(deepClone(INITIAL_DOC));
                    setLastRunPayload('');
                    setPatchInput(PRESET_6902_NO_TEST);
                  }}
                  className="rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 px-2.5 py-1 text-[11px] font-bold text-amber-800 dark:text-amber-200"
                >
                  1) Không có &quot;test&quot; (Dễ trùng mảng khi chạy lại!)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLiveDoc(deepClone(INITIAL_DOC));
                    setLastRunPayload('');
                    setPatchInput(PRESET_6902_WITH_TEST);
                  }}
                  className="rounded-lg border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 text-[11px] font-bold text-emerald-800 dark:text-emerald-200"
                >
                  2) Có op &quot;test&quot; (Chặn replay an toàn 409!)
                </button>
                <button
                  type="button"
                  onClick={() => setPatchInput(PRESET_6902_REMOVE)}
                  className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-1 text-[11px] font-bold text-slate-700 dark:text-slate-300"
                >
                  3) Op &quot;remove&quot; /notes
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setLiveDoc(deepClone(INITIAL_DOC));
                    setPatchInput(PRESET_7396_NULL);
                  }}
                  className="rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 px-2.5 py-1 text-[11px] font-bold text-rose-800 dark:text-rose-200"
                >
                  1) Gửi {`{"discount": null}`} (Xóa sạch trường!)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLiveDoc(deepClone(INITIAL_DOC));
                    setPatchInput(PRESET_7396_ARRAY);
                  }}
                  className="rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 px-2.5 py-1 text-[11px] font-bold text-amber-800 dark:text-amber-200"
                >
                  2) Gửi {`{"tags": ["flash-sale"]}`} (Ghi đè toàn bộ mảng!)
                </button>
              </>
            )}
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {/* Request Editor */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                  PATCH /v1/orders/ord_2026
                </span>
                <span className="rounded bg-slate-100 dark:bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:text-slate-300">
                  Content-Type: {patchTab === '6902' ? 'application/json-patch+json' : 'application/merge-patch+json'}
                </span>
              </div>
              <textarea
                rows={9}
                value={patchInput}
                onChange={(e) => setPatchInput(e.target.value)}
                spellCheck={false}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-950 text-sky-300 font-mono text-xs p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => executePatch(false)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-3.5 py-2 text-xs font-bold text-white"
                >
                  <Play className="h-3.5 w-3.5" /> Áp dụng PATCH
                </button>
                {patchTab === '6902' && (
                  <button
                    type="button"
                    onClick={() => executePatch(true)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 px-3.5 py-2 text-xs font-bold text-white"
                  >
                    <Repeat className="h-3.5 w-3.5" /> Chạy lại lần 2 (Test Idempotency!)
                  </button>
                )}
              </div>
            </div>

            {/* Live Resource State */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  Trạng thái Resource hiện tại trên Server (Live JSON)
                </span>
                <span className="text-[11px] text-slate-500">
                  {Array.isArray(liveDoc.tags) ? `tags.length = ${liveDoc.tags.length}` : ''}
                </span>
              </div>
              <pre className="h-[196px] overflow-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-900 text-emerald-300 font-mono text-xs p-3 leading-relaxed">
                {JSON.stringify(liveDoc, null, 2)}
              </pre>
              <div className="space-y-1.5">
                {patchLogs.slice(0, 2).map((log, i) => (
                  <div
                    key={i}
                    className={`rounded-lg px-2.5 py-1.5 text-[11px] font-medium flex items-start gap-1.5 ${
                      log.status >= 400
                        ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200 border border-rose-200 dark:border-rose-800'
                        : 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-900'
                    }`}
                  >
                    {log.status >= 400 ? (
                      <XCircle className="h-3.5 w-3.5 shrink-0 mt-0.5 text-rose-600" />
                    ) : (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 mt-0.5 text-emerald-600" />
                    )}
                    <span>
                      <strong>[{log.mode}]</strong> {log.msg}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 3: RMM + WADMM Maturity Grader */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-amber-500" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                3. RMM + WADMM Grader: Nâng cấp API từ L0 POX → L1 → L2 → L3 HATEOAS
              </h3>
            </div>
            <button
              type="button"
              onClick={() => {
                setMaturityLevel(0);
                setMaturityFeedback('');
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300"
            >
              <RefreshCw className="h-3 w-3" /> Chạy lại từ L0
            </button>
          </div>

          {/* Progress Steps Bar */}
          <div className="grid grid-cols-4 gap-2">
            {['L0: POX RPC', 'L1: Resources', 'L2: HTTP Verbs', 'L3: HATEOAS'].map((lbl, idx) => (
              <div
                key={lbl}
                className={`rounded-xl border px-3 py-2 text-center text-xs font-bold transition-colors ${
                  maturityLevel >= idx
                    ? 'border-emerald-500 bg-emerald-600 text-white'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-slate-400'
                }`}
              >
                {lbl}
              </div>
            ))}
          </div>

          <div className="grid gap-4 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-3">
              {maturityLevel < 3 ? (
                <div className="rounded-xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/40 dark:bg-indigo-950/20 p-4 space-y-3">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-indigo-700 dark:text-indigo-300">
                    <span>{MATURITY_STEPS[maturityLevel].from}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                    <span>{MATURITY_STEPS[maturityLevel].to}</span>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300">
                    {MATURITY_STEPS[maturityLevel].goal}
                  </p>
                  <div className="space-y-2">
                    {MATURITY_STEPS[maturityLevel].options.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleMaturityPick(opt.isCorrect)}
                        className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-indigo-500 p-3 text-left text-xs font-semibold text-slate-800 dark:text-slate-100 transition-colors"
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  {maturityFeedback && (
                    <div className="text-[11px] font-medium text-amber-700 dark:text-amber-300">{maturityFeedback}</div>
                  )}
                </div>
              ) : (
                <div className="rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/25 p-4 space-y-2">
                  <div className="flex items-center gap-1.5 text-sm font-extrabold text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" /> Đạt đỉnh RMM Level 3 &amp; WADMM Affordance!
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300">
                    {MATURITY_STEPS[2].wadmmNote}
                  </p>
                </div>
              )}
            </div>

            <div className="lg:col-span-6 space-y-2">
              <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Mẫu HTTP Request / Response ở cấp độ hiện tại (Level {maturityLevel}):
              </div>
              <pre className="overflow-x-auto rounded-xl bg-slate-900 text-sky-300 p-3 text-[11px] font-mono leading-relaxed">
                {maturityLevel === 0
                  ? `POST /api/endpoint HTTP/1.1\nContent-Type: application/json\n\n{ "action": "cancelOrder", "orderId": 42 }\n\n---\nHTTP/1.1 200 OK\n{ "ok": false, "err": "Already shipped" }`
                  : `${MATURITY_STEPS[maturityLevel - 1].requestPreview}\n\n---\n${MATURITY_STEPS[maturityLevel - 1].responsePreview}`}
              </pre>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {maturityLevel === 0
                  ? 'WADMM L0: 1 URL duy nhất cho mọi hành động, không tận dụng HTTP method hay status code.'
                  : MATURITY_STEPS[maturityLevel - 1].wadmmNote}
              </div>
            </div>
          </div>
        </div>
      </div>
    </LabShell>
  );
};
