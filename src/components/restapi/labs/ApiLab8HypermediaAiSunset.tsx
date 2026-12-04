import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bot,
  CalendarClock,
  CheckCircle2,
  GitBranch,
  KeyRound,
  Layers,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { LabShell } from '../../labs/LabShell';

interface ApiLabProps {
  isCompleted: boolean;
  onComplete: () => void;
}

// Pure TypeScript RFC 3174 SHA-1 & RFC 2104 HMAC-SHA1 (zero external deps, synchronous)
function sha1Bytes(message: Uint8Array): Uint8Array {
  const msgLen = message.length;
  const totalLen = (((msgLen + 9 + 63) >> 6) << 6);
  const padded = new Uint8Array(totalLen);
  padded.set(message);
  padded[msgLen] = 0x80;

  const bitLenHi = Math.floor((msgLen * 8) / 0x100000000);
  const bitLenLo = (msgLen * 8) >>> 0;
  const view = new DataView(padded.buffer);
  view.setUint32(totalLen - 8, bitLenHi, false);
  view.setUint32(totalLen - 4, bitLenLo, false);

  let h0 = 0x67452301;
  let h1 = 0xefcdab89;
  let h2 = 0x98badcfe;
  let h3 = 0x10325476;
  let h4 = 0xc3d2e1f0;

  const w = new Uint32Array(80);
  const rotl = (n: number, s: number) => ((n << s) | (n >>> (32 - s))) >>> 0;

  for (let offset = 0; offset < totalLen; offset += 64) {
    for (let i = 0; i < 16; i++) {
      w[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 80; i++) {
      w[i] = rotl(w[i - 3] ^ w[i - 8] ^ w[i - 14] ^ w[i - 16], 1);
    }

    let a = h0;
    let b = h1;
    let c = h2;
    let d = h3;
    let e = h4;

    for (let i = 0; i < 80; i++) {
      let f = 0;
      let k = 0;
      if (i < 20) {
        f = (b & c) | (~b & d);
        k = 0x5a827999;
      } else if (i < 40) {
        f = b ^ c ^ d;
        k = 0x6ed9eba1;
      } else if (i < 60) {
        f = (b & c) | (b & d) | (c & d);
        k = 0x8f1bbcdc;
      } else {
        f = b ^ c ^ d;
        k = 0xca62c1d6;
      }
      const temp = (rotl(a, 5) + f + e + k + w[i]) >>> 0;
      e = d;
      d = c;
      c = rotl(b, 30);
      b = a;
      a = temp;
    }

    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0;
  }

  const out = new Uint8Array(20);
  const outView = new DataView(out.buffer);
  outView.setUint32(0, h0, false);
  outView.setUint32(4, h1, false);
  outView.setUint32(8, h2, false);
  outView.setUint32(12, h3, false);
  outView.setUint32(16, h4, false);
  return out;
}

function hmacSha1Hex(secret: string, message: string): string {
  const enc = new TextEncoder();
  let keyBytes = enc.encode(secret);
  const msgBytes = enc.encode(message);

  if (keyBytes.length > 64) {
    keyBytes = sha1Bytes(keyBytes);
  }
  const blockKey = new Uint8Array(64);
  blockKey.set(keyBytes);

  const oKeyPad = new Uint8Array(64);
  const iKeyPad = new Uint8Array(64);
  for (let i = 0; i < 64; i++) {
    oKeyPad[i] = blockKey[i] ^ 0x5c;
    iKeyPad[i] = blockKey[i] ^ 0x36;
  }

  const inner = new Uint8Array(64 + msgBytes.length);
  inner.set(iKeyPad, 0);
  inner.set(msgBytes, 64);
  const innerHash = sha1Bytes(inner);

  const outer = new Uint8Array(64 + 20);
  outer.set(oKeyPad, 0);
  outer.set(innerHash, 64);
  const finalHash = sha1Bytes(outer);

  return Array.from(finalHash)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

type HypermediaFormat = 'HAL' | 'JSON-LD' | 'Siren' | 'JSON:API' | 'Arazzo';

const HYPERMEDIA_SAMPLES: Record<
  HypermediaFormat,
  { mediaType: string; tagline: string; body: string }
> = {
  HAL: {
    mediaType: 'application/prs.hal-forms+json',
    tagline: 'Gọn nhẹ nhất cho REST thực chiến: `_links` cho điều hướng + `_templates` (HAL-FORMS) cho hành động.',
    body: JSON.stringify(
      {
        order_id: '42',
        item: 'Phoenix Elixir',
        state: 'ready',
        _links: {
          self: { href: '/orders/42' },
          shop: { href: '/' },
        },
        _templates: {
          pickup: {
            title: 'Nhận lọ thuốc đã pha xong',
            method: 'POST',
            target: '/orders/42/pickup',
            properties: [{ name: 'collector_badge', required: true, prompt: 'Mã thẻ nhận hàng' }],
          },
        },
      },
      null,
      2
    ),
  },
  'JSON-LD': {
    mediaType: 'application/ld+json',
    tagline: 'Chuẩn W3C Semantic Web & Schema.org: gắn ngữ nghĩa `@context` / `@type` giúp AI & Knowledge Graph hiểu dữ liệu.',
    body: JSON.stringify(
      {
        '@context': 'https://schema.org',
        '@type': 'Order',
        '@id': 'https://api.magic.dev/orders/42',
        orderNumber: '42',
        orderStatus: 'https://schema.org/OrderPickupAvailable',
        orderedItem: { '@type': 'Product', name: 'Phoenix Elixir' },
        potentialAction: {
          '@type': 'TakeAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: 'https://api.magic.dev/orders/42/pickup',
            httpMethod: 'POST',
          },
        },
      },
      null,
      2
    ),
  },
  Siren: {
    mediaType: 'application/vnd.siren+json',
    tagline: 'Giàu ngữ nghĩa trạng thái & form nhất: tách rõ `class`, `properties`, `entities`, `actions` và `links`.',
    body: JSON.stringify(
      {
        class: ['order', 'potion-order'],
        properties: { order_id: '42', item: 'Phoenix Elixir', state: 'ready' },
        actions: [
          {
            name: 'pickup-order',
            title: 'Pickup Ready Potion',
            method: 'POST',
            href: '/orders/42/pickup',
            type: 'application/json',
            fields: [{ name: 'collector_badge', type: 'text', required: true }],
          },
        ],
        links: [{ rel: ['self'], href: '/orders/42' }],
      },
      null,
      2
    ),
  },
  'JSON:API': {
    mediaType: 'application/vnd.api+json',
    tagline: 'Chuẩn hóa cực mạnh cho CRUD, sparse fieldsets & compound documents (`data`, `attributes`, `relationships`, `links`).',
    body: JSON.stringify(
      {
        data: {
          type: 'orders',
          id: '42',
          attributes: { item: 'Phoenix Elixir', state: 'ready' },
          links: {
            self: '/orders/42',
            pickup: '/orders/42/pickup',
          },
          relationships: {
            potion: {
              data: { type: 'potions', id: 'potion-99' },
            },
          },
        },
      },
      null,
      2
    ),
  },
  Arazzo: {
    mediaType: 'application/yaml (OpenAPI Arazzo 1.0.0 — 2024)',
    tagline: 'Khác Hypermedia runtime: Arazzo mô tả kịch bản đa bước (multi-step workflow) tĩnh ngay lúc thiết kế để AI & SDK tự động hóa chuỗi API.',
    body: `arazzo: 1.0.0
info:
  title: Potion Order & Pickup Workflow
  version: 1.0.0
sourceDescriptions:
  - name: magicStoreApi
    url: ./openapi.yaml
    type: openapi
workflows:
  - workflowId: orderAndPickupPotion
    steps:
      - stepId: checkOrderStatus
        operationId: getOrderById
        successCriteria:
          - condition: $response.body.state == 'ready'
      - stepId: pickupOrder
        operationId: pickupOrderById
        dependsOn: [checkOrderStatus]
        parameters:
          - name: orderId
            in: path
            value: $steps.checkOrderStatus.outputs.orderId`,
  },
};

interface AgentStep {
  id: number;
  action: string;
  request: string;
  responseStatus: string;
  thought: string;
  payload: string;
}

const AGENT_SCRIPT: AgentStep[] = [
  {
    id: 1,
    action: 'Khám phá Entry Point gốc (0 URL hardcode)',
    request: 'GET /',
    responseStatus: '200 OK',
    thought: 'Agent đọc `_links.active_order.href` và tìm ra đường dẫn `/orders/42` mà không cần biết trước cấu trúc URL.',
    payload: JSON.stringify(
      {
        service: 'Magic Potion Bar API',
        _links: {
          self: { href: '/' },
          active_order: { href: '/orders/42' },
        },
      },
      null,
      2
    ),
  },
  {
    id: 2,
    action: 'Kiểm tra trạng thái đơn hàng #42 (Đang pha chế)',
    request: 'GET /orders/42',
    responseStatus: '200 OK',
    thought: '`state` là `"brewing"` và KHÔNG có `_templates.pickup`. Agent hiểu hành động pickup chưa hợp lệ -> tự chờ!',
    payload: JSON.stringify(
      {
        order_id: '42',
        state: 'brewing',
        _links: { self: { href: '/orders/42' } },
      },
      null,
      2
    ),
  },
  {
    id: 3,
    action: 'Chuyển trạng thái sang `ready` -> Đọc HAL-FORMS `_templates`',
    request: 'GET /orders/42',
    responseStatus: '200 OK',
    thought: 'Server đã bơm affordance `_templates.pickup` với `method: POST`, `target: /orders/42/pickup` và trường bắt buộc `collector_badge`.',
    payload: JSON.stringify(
      {
        order_id: '42',
        state: 'ready',
        _links: { self: { href: '/orders/42' } },
        _templates: {
          pickup: {
            method: 'POST',
            target: '/orders/42/pickup',
            properties: [{ name: 'collector_badge', required: true }],
          },
        },
      },
      null,
      2
    ),
  },
  {
    id: 4,
    action: 'Tự thực thi `_templates.pickup` -> Hoàn tất đơn hàng',
    request: 'POST /orders/42/pickup  {"collector_badge":"AGENT-07"}',
    responseStatus: '200 OK',
    thought: 'Thành công! `state: "completed"`. Dù server đổi URL pickup sang `/v2/claim/42`, Agent vẫn chạy đúng 100% nhờ HATEOAS.',
    payload: JSON.stringify(
      {
        order_id: '42',
        state: 'completed',
        picked_up_by: 'AGENT-07',
        _links: {
          self: { href: '/orders/42' },
          receipt: { href: '/receipts/rcpt-42' },
        },
      },
      null,
      2
    ),
  },
];

type DeprecationUnit = 'field' | 'endpoint' | 'version';

type VersioningModel = 'uri' | 'query' | 'media' | 'stripe_acacia';

const VERSIONING_MODELS: Record<
  VersioningModel,
  { name: string; example: string; pros: string; cons: string }
> = {
  uri: {
    name: '1. URI Path Versioning',
    example: 'GET /v2/products',
    pros: 'Dễ thấy trên trình duyệt, dễ định tuyến trên CDN/Gateway.',
    cons: 'Phá vỡ tính ổn định URI tài nguyên, dễ dẫn tới "big-bang rewrite" v1 → v2.',
  },
  query: {
    name: '2. Query Parameter Versioning',
    example: 'GET /products?api-version=2026-07-01',
    pros: 'Giữ nguyên path gốc `/products`, dễ thêm mặc định (default) khi client bỏ qua.',
    cons: 'Dễ bị nhầm lẫn với tham số lọc dữ liệu, một số proxy cũ cache kém theo query.',
  },
  media: {
    name: '3. Media Type / Header Negotiation',
    example: 'Accept: application/vnd.magic.v2+json',
    pros: 'Chuẩn REST thuần nhất (Roy Fielding), phiên bản hóa ở cấp biểu diễn tài nguyên.',
    cons: 'Khó test nhanh bằng URL trực tiếp, đòi hỏi cấu hình `Vary: Accept` cho cache.',
  },
  stripe_acacia: {
    name: '4. Stripe Acacia Hybrid (Dated + Named Trains)',
    example: 'Stripe-Version: 2026-04-20.acacia',
    pros: 'Kết hợp phát hành theo ngày (pin phiên bản theo tài khoản), minor hàng tháng không breaking, và major release đặt tên định kỳ 2 lần/năm + lớp compatibility transform!',
    cons: 'Đòi hỏi hệ thống compatibility gate / request-response transformation vững chắc ở backend.',
  },
};

const WEBHOOK_SECRET = 'whsec_magic_guild_2026_secret';
const ORIGINAL_WEBHOOK_PAYLOAD = JSON.stringify(
  {
    event: 'order.paid',
    order_id: 'ord_42',
    amount_cents: 4990,
    currency: 'USD',
  },
  null,
  2
);

export const ApiLab8HypermediaAiSunset: React.FC<ApiLabProps> = ({ isCompleted, onComplete }) => {
  const [activeTab, setActiveTab] = useState<'hypermedia' | 'sunset' | 'hmac'>('hypermedia');

  // Section 1: Hypermedia & AI Agent
  const [format, setFormat] = useState<HypermediaFormat>('HAL');
  const [viewedFormats, setViewedFormats] = useState<HypermediaFormat[]>(['HAL']);
  const [agentStepIdx, setAgentStepIdx] = useState<number>(0); // 0..4
  const [agentRunning, setAgentRunning] = useState(false);
  const [agentCompleted, setAgentCompleted] = useState(false);
  const timersRef = useRef<number[]>([]);

  // Section 2: Sunset Timeline & Versioning
  const [month, setMonth] = useState(0); // 0..7
  const [sawDeprecationWindow, setSawDeprecationWindow] = useState(false);
  const [saw410Gone, setSaw410Gone] = useState(false);
  const [deprecationUnit, setDeprecationUnit] = useState<DeprecationUnit>('field');
  const [versioningModel, setVersioningModel] = useState<VersioningModel>('uri');
  const [inspectedStripeAcacia, setInspectedStripeAcacia] = useState(false);

  // Section 3: HMAC-SHA1 Webhook Verifier
  const originalSig = useMemo(
    () => hmacSha1Hex(WEBHOOK_SECRET, ORIGINAL_WEBHOOK_PAYLOAD),
    []
  );
  const [webhookPayload, setWebhookPayload] = useState(ORIGINAL_WEBHOOK_PAYLOAD);
  const [testedInvalidHmac, setTestedInvalidHmac] = useState(false);
  const [testedValidHmac, setTestedValidHmac] = useState(true);

  const computedSig = useMemo(
    () => hmacSha1Hex(WEBHOOK_SECRET, webhookPayload),
    [webhookPayload]
  );
  const hmacVerified = computedSig === originalSig;

  useEffect(() => {
    if (!hmacVerified) {
      setTestedInvalidHmac(true);
    } else {
      setTestedValidHmac(true);
    }
  }, [hmacVerified]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const handleSelectFormat = (fmt: HypermediaFormat) => {
    setFormat(fmt);
    setViewedFormats((prev) => (prev.includes(fmt) ? prev : [...prev, fmt]));
  };

  const runAutonomousAgent = () => {
    clearTimers();
    setAgentRunning(true);
    setAgentStepIdx(0);

    AGENT_SCRIPT.forEach((_, idx) => {
      const t = window.setTimeout(() => {
        setAgentStepIdx(idx + 1);
        if (idx === AGENT_SCRIPT.length - 1) {
          setAgentRunning(false);
          setAgentCompleted(true);
        }
      }, (idx + 1) * 550);
      timersRef.current.push(t);
    });
  };

  const handleMonthChange = (val: number) => {
    setMonth(val);
    if (val >= 2 && val <= 5) setSawDeprecationWindow(true);
    if (val >= 6) setSaw410Gone(true);
  };

  const handleSelectVersioning = (m: VersioningModel) => {
    setVersioningModel(m);
    if (m === 'stripe_acacia') setInspectedStripeAcacia(true);
  };

  const handleTamperOneChar = () => {
    setWebhookPayload((prev) =>
      prev.includes('4990') ? prev.replace('4990', '4900') : `${prev} `
    );
  };

  const mission1Done = viewedFormats.length >= 2 && agentCompleted;
  const mission2Done = sawDeprecationWindow && saw410Gone && inspectedStripeAcacia;
  const mission3Done = testedInvalidHmac && testedValidHmac;
  const allDone = mission1Done && mission2Done && mission3Done;

  useEffect(() => {
    if (allDone && !isCompleted) {
      onComplete();
    }
  }, [allDone, isCompleted, onComplete]);

  const reset = () => {
    clearTimers();
    setActiveTab('hypermedia');
    setFormat('HAL');
    setViewedFormats(['HAL']);
    setAgentStepIdx(0);
    setAgentRunning(false);
    setAgentCompleted(false);
    setMonth(0);
    setSawDeprecationWindow(false);
    setSaw410Gone(false);
    setDeprecationUnit('field');
    setVersioningModel('uri');
    setInspectedStripeAcacia(false);
    setWebhookPayload(ORIGINAL_WEBHOOK_PAYLOAD);
    setTestedInvalidHmac(false);
    setTestedValidHmac(true);
  };

  // Sunset response derived from month slider
  const sunsetPhase =
    month <= 1 ? 'active' : month <= 5 ? 'deprecated' : 'gone';

  return (
    <LabShell
      title="API Lab 8 — Hypermedia (Humans & AI Agents) + Sunset, HMAC & Versioning (Ch.12–13)"
      subtitle="Chuyển đổi 4 định dạng Hypermedia (HAL, JSON-LD, Siren, JSON:API) & Arazzo 2024, chạy Autonomous AI Agent tự hoàn thành đơn không hardcode URL, mô phỏng lộ trình RFC 8594 Sunset → 410 Gone + Stripe Acacia Hybrid, và kiểm chứng chữ ký HMAC-SHA1."
      isCompleted={isCompleted}
      onReset={reset}
      exportFilename="api-lab8-hypermedia-sunset-hmac.md"
      getExportMarkdown={() =>
        `# API Lab 8 — Hypermedia, Sunset Timeline, Versioning & HMAC-SHA1\n\n` +
        `## 1. Hypermedia & AI Agent\n- Định dạng đã xem: ${viewedFormats.join(', ')}\n- AI Agent hoàn thành luồng HATEOAS: ${agentCompleted}\n\n` +
        `## 2. Sunset & Versioning\n- Tháng đang mô phỏng: Tháng ${month} (${sunsetPhase})\n- Phạm vi deprecate hẹp nhất đang chọn: ${deprecationUnit}\n- Mô hình Versioning: ${VERSIONING_MODELS[versioningModel].name}\n\n` +
        `## 3. HMAC-SHA1 Verifier\n- Expected X-Hub-Signature: sha1=${originalSig}\n- Computed Signature: sha1=${computedSig}\n- Verification Status: ${hmacVerified ? '200 VERIFIED' : '401 INVALID'}\n`
      }
      hints={[
        'Khu 1 (Hypermedia & AI Agent): Bấm chuyển ít nhất 2 định dạng (như HAL → JSON-LD / Siren / Arazzo) rồi bấm "Run Autonomous AI Agent" xem Agent đi từ `/` → `brewing` → `ready` → `POST /orders/42/pickup` → `completed`.',
        'Khu 2 (Sunset & Versioning): Kéo thanh thời gian qua Tháng 2–5 (thấy header Deprecation + Sunset + Link) rồi kéo tới Tháng 6–7 (410 Gone), và bấm chọn mô hình "Stripe Acacia Hybrid".',
        'Khu 3 (HMAC-SHA1): Bấm "Sửa 1 ký tự (Tamper Attack)" để thấy chữ ký chuyển sang 401 INVALID, sau đó khôi phục payload gốc để xác nhận 200 VERIFIED.',
      ]}
      missions={[
        {
          id: 'm1',
          label: 'Chuyển >= 2 định dạng Hypermedia & chạy Autonomous AI Agent tới completed',
          done: mission1Done,
        },
        {
          id: 'm2',
          label: 'Kéo Sunset Timeline qua Deprecation → 410 Gone & xem Stripe Acacia Hybrid',
          done: mission2Done,
        },
        {
          id: 'm3',
          label: 'Kiểm thử HMAC-SHA1 Webhook với cả payload bị sửa (401) & nguyên vẹn (200)',
          done: mission3Done,
        },
      ]}
    >
      <div className="space-y-5">
        {/* 3-Tab Switcher */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('hypermedia')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold border transition ${
              activeTab === 'hypermedia'
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-50'
            }`}
          >
            <Bot className="h-4 w-4" />
            1. Hypermedia & AI Agent
            {mission1Done && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('sunset')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold border transition ${
              activeTab === 'sunset'
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-50'
            }`}
          >
            <CalendarClock className="h-4 w-4" />
            2. Sunset Timeline & Versioning
            {mission2Done && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('hmac')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold border transition ${
              activeTab === 'hmac'
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-50'
            }`}
          >
            <KeyRound className="h-4 w-4" />
            3. HMAC-SHA1 Webhook Verifier
            {mission3Done && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />}
          </button>
        </div>

        {/* SECTION 1: 4-FORMAT HYPERMEDIA SWITCHER & AUTONOMOUS AI AGENT */}
        {activeTab === 'hypermedia' && (
          <div className="space-y-5">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                    <Layers className="h-4 w-4 text-indigo-500" />
                    4-Format Hypermedia Switcher & Arazzo 2024 Comparison
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Cùng 1 tài nguyên <code>Order #42 (state: ready)</code> biểu diễn qua 4 chuẩn Hypermedia và đối chiếu với đặc tả workflow tĩnh Arazzo 2024.
                  </p>
                </div>
                <span className="text-[11px] font-mono text-slate-500">
                  Đã xem: {viewedFormats.length}/5
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {(['HAL', 'JSON-LD', 'Siren', 'JSON:API', 'Arazzo'] as HypermediaFormat[]).map(
                  (fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => handleSelectFormat(fmt)}
                      className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                        format === fmt
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-emerald-100 dark:hover:bg-emerald-950/50'
                      }`}
                    >
                      {fmt === 'Arazzo' ? 'Arazzo 2024 (Workflow)' : fmt}
                    </button>
                  )
                )}
              </div>

              <div className="rounded-xl bg-slate-950 p-4 font-mono text-xs space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                  <span className="text-amber-300 font-bold">
                    Content-Type: {HYPERMEDIA_SAMPLES[format].mediaType}
                  </span>
                </div>
                <p className="font-sans text-xs text-slate-300">
                  {HYPERMEDIA_SAMPLES[format].tagline}
                </p>
                <pre className="text-[11px] text-emerald-300 overflow-x-auto leading-relaxed">
                  {HYPERMEDIA_SAMPLES[format].body}
                </pre>
              </div>
            </div>

            {/* Autonomous AI Agent Runner */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-amber-500" />
                    Autonomous AI Agent (Zero Hardcoded URLs — HAL-FORMS `_templates`)
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Agent chỉ biết duy nhất root URL <code>/</code> và tự hoàn thành luồng `brewing` → `ready` → `POST /orders/42/pickup` → `completed`.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={runAutonomousAgent}
                  disabled={agentRunning}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-50"
                >
                  <Play className="h-3.5 w-3.5" />
                  {agentRunning ? 'AI Agent đang thực thi...' : 'Run Autonomous AI Agent'}
                </button>
              </div>

              {agentStepIdx === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-6 text-center text-xs text-slate-500">
                  Bấm <strong>"Run Autonomous AI Agent"</strong> để xem Agent tự khám phá `_links` và `_templates` từng bước.
                </div>
              ) : (
                <div className="space-y-3">
                  {AGENT_SCRIPT.slice(0, agentStepIdx).map((st) => (
                    <div
                      key={st.id}
                      className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-slate-950 p-3.5 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                        <span className="font-bold text-cyan-300">
                          Step {st.id}: {st.request}
                        </span>
                        <span className="rounded bg-emerald-600/20 text-emerald-300 px-2 py-0.5 text-[11px] font-bold">
                          {st.responseStatus}
                        </span>
                      </div>
                      <div className="text-xs text-amber-200">
                        <strong>AI Reasoning ({st.action}):</strong> {st.thought}
                      </div>
                      <pre className="text-[11px] font-mono text-slate-300 overflow-x-auto">
                        {st.payload}
                      </pre>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* SECTION 2: SUNSET TIMELINE, NARROWEST-UNIT DEPRECATION & 4 VERSIONING MODELS */}
        {activeTab === 'sunset' && (
          <div className="space-y-5">
            {/* Sunset Slider */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                    Sunset Timeline Simulator (`GET /catalog` → `/products`, RFC 8594)
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Kéo thanh thời gian từ Tháng 0 → Tháng 7 để thấy vòng đời tiến hóa không gây sốc cho client.
                  </p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    sunsetPhase === 'active'
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                      : sunsetPhase === 'deprecated'
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                  }`}
                >
                  Tháng {month} ·{' '}
                  {sunsetPhase === 'active'
                    ? 'Active (200 OK)'
                    : sunsetPhase === 'deprecated'
                    ? 'Deprecation Window (200 + Sunset)'
                    : 'Decommissioned (410 Gone)'}
                </span>
              </div>

              <div className="space-y-2">
                <input
                  type="range"
                  min={0}
                  max={7}
                  step={1}
                  value={month}
                  onChange={(e) => handleMonthChange(Number(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-mono text-slate-500">
                  <span>Tháng 0 (Active)</span>
                  <span>Tháng 2 (Bắt đầu Deprecate)</span>
                  <span>Tháng 5 (Cảnh báo cuối)</span>
                  <span>Tháng 6–7 (410 Gone)</span>
                </div>
              </div>

              <div className="rounded-xl bg-slate-950 p-4 font-mono text-xs space-y-2">
                <div className="text-slate-400">$ curl -i https://api.magic.dev/catalog</div>
                {sunsetPhase === 'active' && (
                  <>
                    <div className="text-emerald-400 font-bold">HTTP/1.1 200 OK</div>
                    <div className="text-slate-300 text-[11px]">Content-Type: application/json</div>
                    <pre className="text-emerald-300 text-[11px]">
                      {JSON.stringify({ items: [{ id: 'itm_1', name: 'Phoenix Feather' }] }, null, 2)}
                    </pre>
                  </>
                )}
                {sunsetPhase === 'deprecated' && (
                  <>
                    <div className="text-amber-300 font-bold">HTTP/1.1 200 OK</div>
                    <div className="text-amber-300 text-[11px] space-y-0.5 border-y border-slate-800 py-2">
                      <div>Deprecation: true</div>
                      <div>Sunset: Wed, 01 Jul 2026 00:00:00 GMT</div>
                      <div>Link: &lt;https://api.magic.dev/products&gt;; rel=&quot;successor-version&quot;</div>
                      <div>Content-Type: application/json</div>
                    </div>
                    <pre className="text-emerald-300 text-[11px]">
                      {JSON.stringify(
                        {
                          items: [{ id: 'itm_1', name: 'Phoenix Feather' }],
                          _notice: 'Endpoint /catalog sẽ ngừng hoạt động từ Tháng 6. Vui lòng chuyển sang /products.',
                        },
                        null,
                        2
                      )}
                    </pre>
                  </>
                )}
                {sunsetPhase === 'gone' && (
                  <>
                    <div className="text-rose-400 font-bold">HTTP/1.1 410 Gone</div>
                    <div className="text-rose-300 text-[11px] space-y-0.5 border-y border-slate-800 py-2">
                      <div>Content-Type: application/problem+json</div>
                      <div>Sunset: Wed, 01 Jul 2026 00:00:00 GMT</div>
                      <div>Link: &lt;https://api.magic.dev/products&gt;; rel=&quot;successor-version&quot;</div>
                    </div>
                    <pre className="text-rose-300 text-[11px]">
                      {JSON.stringify(
                        {
                          type: 'https://api.magic.dev/problems/endpoint-retired',
                          title: 'Resource Permanently Retired',
                          status: 410,
                          detail: 'Endpoint /catalog đã chính thức đóng từ 2026-07-01. Hãy gọi GET /products.',
                          successor: '/products',
                        },
                        null,
                        2
                      )}
                    </pre>
                  </>
                )}
              </div>
            </div>

            {/* Narrowest-Unit Deprecation + 4 Versioning Models */}
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-extrabold text-slate-900 dark:text-white">
                  <Wrench className="h-4 w-4 text-indigo-500" />
                  Nguyên tắc Narrowest-Unit Deprecation (Phạm vi hẹp nhất)
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      ['field', '1. Field-level (Khuyến nghị)'],
                      ['endpoint', '2. Endpoint-level'],
                      ['version', '3. Full API Version'],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setDeprecationUnit(id)}
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-bold ${
                        deprecationUnit === id
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 p-3.5 text-xs space-y-1.5">
                  {deprecationUnit === 'field' && (
                    <>
                      <div className="font-bold text-emerald-700 dark:text-emerald-300">
                        Bán kính ảnh hưởng nhỏ nhất! (Expand &amp; Contract)
                      </div>
                      <p className="text-slate-600 dark:text-slate-400">
                        Chỉ đánh dấu <code>old_price: &#123; deprecated: true &#125;</code> trong OAS và bổ sung <code>price_cents</code> song song. 95% client không cần đổi URL!
                      </p>
                    </>
                  )}
                  {deprecationUnit === 'endpoint' && (
                    <>
                      <div className="font-bold text-amber-700 dark:text-amber-300">
                        Bán kính ảnh hưởng trung bình
                      </div>
                      <p className="text-slate-600 dark:text-slate-400">
                        Dùng khi ngữ nghĩa tài nguyên đổi hẳn (như <code>/catalog</code> → <code>/products</code>). Phải phát kèm header <code>Deprecation</code> + <code>Sunset</code> tối thiểu 6 tháng.
                      </p>
                    </>
                  )}
                  {deprecationUnit === 'version' && (
                    <>
                      <div className="font-bold text-rose-700 dark:text-rose-300">
                        Bán kính ảnh hưởng lớn nhất (Chi phí vận hành x2)
                      </div>
                      <p className="text-slate-600 dark:text-slate-400">
                        Phải duy trì song song toàn bộ hệ thống v1 &amp; v2, nhân đôi test matrix và tài liệu — chỉ dùng khi thay đổi kiến trúc xác thực hoặc mô hình cốt lõi.
                      </p>
                    </>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-extrabold text-slate-900 dark:text-white">
                  <GitBranch className="h-4 w-4 text-emerald-500" />
                  4 Mô hình API Versioning (Gồm Stripe Acacia Hybrid)
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(Object.keys(VERSIONING_MODELS) as VersioningModel[]).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => handleSelectVersioning(m)}
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-bold ${
                        versioningModel === m
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {m === 'stripe_acacia' ? 'Stripe Acacia Hybrid' : VERSIONING_MODELS[m].name.split('. ')[1]}
                    </button>
                  ))}
                </div>
                <div className="rounded-xl bg-slate-950 p-3.5 text-xs space-y-2">
                  <div className="font-mono font-bold text-cyan-300">
                    {VERSIONING_MODELS[versioningModel].example}
                  </div>
                  <div className="text-emerald-300">
                    <strong>Ưu điểm:</strong> {VERSIONING_MODELS[versioningModel].pros}
                  </div>
                  <div className="text-amber-300">
                    <strong>Đánh đổi:</strong> {VERSIONING_MODELS[versioningModel].cons}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SECTION 3: HMAC-SHA1 WEBHOOK VERIFIER */}
        {activeTab === 'hmac' && (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                  <KeyRound className="h-4 w-4 text-indigo-500" />
                  Live HMAC-SHA1 Webhook Verifier (`X-Hub-Signature`)
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Thử sửa dù chỉ 1 ký tự trong webhook body (ví dụ đổi số tiền 4990 → 4900) để thấy chữ ký HMAC-SHA1 báo INVALID (401) ngay lập tức!
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleTamperOneChar}
                  className="rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-rose-700"
                >
                  Sửa 1 ký tự (Tamper Attack)
                </button>
                <button
                  type="button"
                  onClick={() => setWebhookPayload(ORIGINAL_WEBHOOK_PAYLOAD)}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Khôi phục Payload gốc
                </button>
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <div className="space-y-2">
                <div className="text-[11px] font-bold uppercase text-slate-500">
                  Raw Webhook Request Body (Sửa trực tiếp để kiểm chứng)
                </div>
                <textarea
                  rows={8}
                  value={webhookPayload}
                  onChange={(e) => setWebhookPayload(e.target.value)}
                  spellCheck={false}
                  className="w-full rounded-xl bg-slate-950 text-emerald-300 p-3.5 font-mono text-xs leading-relaxed border border-slate-800"
                />
                <div className="text-[11px] font-mono text-slate-500">
                  Shared Secret: <code>{WEBHOOK_SECRET}</code>
                </div>
              </div>

              <div className="space-y-3">
                <div
                  className={`rounded-2xl border p-4 flex items-center justify-between gap-3 ${
                    hmacVerified
                      ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/30'
                      : 'border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {hmacVerified ? (
                      <ShieldCheck className="h-6 w-6 text-emerald-600 shrink-0" />
                    ) : (
                      <ShieldAlert className="h-6 w-6 text-rose-600 shrink-0" />
                    )}
                    <div>
                      <div
                        className={`text-sm font-extrabold ${
                          hmacVerified
                            ? 'text-emerald-800 dark:text-emerald-200'
                            : 'text-rose-800 dark:text-rose-200'
                        }`}
                      >
                        {hmacVerified ? 'VERIFIED — HTTP 200 OK' : 'INVALID SIGNATURE — HTTP 401 Unauthorized'}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400">
                        {hmacVerified
                          ? 'Payload nguyên vẹn 100%, khớp chữ ký HMAC-SHA1 bằng constant-time compare.'
                          : 'Phát hiện giả mạo dữ liệu trên đường truyền! Từ chối xử lý đơn hàng.'}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-slate-950 p-4 font-mono text-[11px] space-y-2.5 overflow-x-auto">
                  <div>
                    <div className="text-slate-400">Header nhận được từ Sender (`X-Hub-Signature`):</div>
                    <div className="text-cyan-300 break-all">sha1={originalSig}</div>
                  </div>
                  <div>
                    <div className="text-slate-400">Chữ ký Receiver tự tính lại từ Raw Body hiện tại:</div>
                    <div
                      className={`break-all font-bold ${
                        hmacVerified ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      sha1={computedSig}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </LabShell>
  );
};
