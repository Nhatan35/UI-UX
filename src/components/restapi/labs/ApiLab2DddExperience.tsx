import React, { useEffect, useState } from 'react';
import {
  AlertOctagon,
  CheckCircle2,
  Layers,
  Play,
  ShieldCheck,
  ShoppingCart,
  XCircle,
  Zap,
} from 'lucide-react';
import { LabShell } from '../../labs/LabShell';

interface ApiLabProps {
  isCompleted: boolean;
  onComplete: () => void;
}

type SubdomainType = 'Core' | 'Supporting' | 'Generic';

interface DddCapability {
  id: string;
  name: string;
  desc: string;
  correct: SubdomainType;
  strategy: string;
}

const DDD_CAPABILITIES: DddCapability[] = [
  {
    id: 'd1',
    name: 'Dynamic Anti-Scalping Seat Engine',
    desc: 'Thuật toán giữ ghế công bằng & chặn bot đầu cơ tạo lợi thế cạnh tranh độc quyền của sàn vé.',
    correct: 'Core',
    strategy: 'Core Subdomain → Tự xây với đội kỹ sư giỏi nhất & bảo vệ chặt Bounded Context.',
  },
  {
    id: 'd2',
    name: 'AI Personalized Bundle Pricing',
    desc: 'Động cơ gợi ý combo & tối ưu biên lợi nhuận riêng biệt giúp tăng 35% doanh thu.',
    correct: 'Core',
    strategy: 'Core Subdomain → Đầu tư R&D nội bộ, không outsource.',
  },
  {
    id: 'd3',
    name: 'Custom Gift-Note & Packing Slip Formatter',
    desc: 'In phiếu đóng gói & lời chúc quà tặng đặc thù kho vận nhưng không phải lợi thế cốt lõi.',
    correct: 'Supporting',
    strategy: 'Supporting Subdomain → Tự xây gọn nhẹ hoặc outsource có kiểm soát.',
  },
  {
    id: 'd4',
    name: 'Partner Merchant KYC Checklist',
    desc: 'Quy trình duyệt hồ sơ nhà cung cấp đặc thù ngành hàng của công ty.',
    correct: 'Supporting',
    strategy: 'Supporting Subdomain → Giữ thiết kế đơn giản, tránh overengineering.',
  },
  {
    id: 'd5',
    name: 'Credit Card Payment Gateway (PCI-DSS)',
    desc: 'Xử lý thanh toán thẻ Visa/Mastercard tiêu chuẩn toàn cầu.',
    correct: 'Generic',
    strategy: 'Generic Subdomain → Mua/Tích hợp SaaS (Stripe, Adyen) thay vì tự xây.',
  },
  {
    id: 'd6',
    name: 'Transactional Email & SMS OTP Delivery',
    desc: 'Gửi email biên lai giao dịch và mã xác thực OTP qua SMS.',
    correct: 'Generic',
    strategy: 'Generic Subdomain → Mua dịch vụ sẵn có (SendGrid, Twilio).',
  },
];

interface CrudStepLog {
  step: number;
  endpoint: string;
  status: 'pending' | 'ok' | 'failed';
  detail: string;
}

interface OwaspCase {
  id: string;
  code: string;
  title: string;
  flaw: string;
  options: { id: string; label: string; isCorrect: boolean }[];
  why: string;
}

const OWASP_CASES: OwaspCase[] = [
  {
    id: 'o1',
    code: 'API1:2023 BOLA',
    title: 'Broken Object Level Authorization',
    flaw: 'GET /api/orders/ORD-8821 trả toàn bộ đơn hàng của khách khác khi attacker đổi số cuối từ 8820 → 8821.',
    options: [
      { id: 'a', label: 'Mã hóa số 8821 sang Base64 để khó đoán hơn', isCorrect: false },
      { id: 'b', label: 'Kiểm tra order.ownerId === req.user.sub ngay tại tầng Domain/Service + dùng UUID', isCorrect: true },
      { id: 'c', label: 'Ẩn endpoint khỏi tài liệu Swagger UI', isCorrect: false },
    ],
    why: 'BOLA phải được chặn bằng kiểm tra quyền sở hữu ở mọi truy xuất tài nguyên trên server — Base64 chỉ là security by obscurity.',
  },
  {
    id: 'o2',
    code: 'API2:2023 Broken Auth',
    title: 'Broken Authentication',
    flaw: 'API chấp nhận JWT alg:"none", truyền ?token=eyJ... trên URL (dính access logs) và không rate-limit /login.',
    options: [
      { id: 'a', label: 'Ép whitelist thuật toán ký RS256/ES256, đặt Bearer token trong Header Authorization & bật rate-limit login', isCorrect: true },
      { id: 'b', label: 'Đổi sang Basic Auth Base64 trên query string', isCorrect: false },
      { id: 'c', label: 'Tăng hạn sử dụng JWT lên 365 ngày để giảm số lần login', isCorrect: false },
    ],
    why: 'Cố định thuật toán xác thực phía server, không bao giờ đặt credential lên URL và giới hạn thử sai mật khẩu.',
  },
  {
    id: 'o3',
    code: 'API3:2023 BOPLA',
    title: 'Property Exposure & Mass Assignment',
    flaw: 'PATCH /api/users/me bind thẳng JSON vào Entity DB (hacker gửi {"role":"ADMIN"}), còn GET trả kèm passwordHash.',
    options: [
      { id: 'a', label: 'Ẩn ô nhập role trên giao diện React', isCorrect: false },
      { id: 'b', label: 'Dùng Input DTO whitelist (chỉ nhận displayName/avatar) & Output DTO projection loại bỏ trường nhạy cảm', isCorrect: true },
      { id: 'c', label: 'Đổi method từ PATCH sang POST', isCorrect: false },
    ],
    why: 'Tách biệt Schema API (DTO) khỏi Model CSDL chặn cả Mass Assignment lẫn Excessive Data Exposure.',
  },
  {
    id: 'o4',
    code: 'API6:2023 Business Flows',
    title: 'Anti-Scalping Aggregate Protection',
    flaw: 'Bot bắn song song 100 request POST /tickets/reserve từ 1 tài khoản, gom sạch 500 vé concert trong 2 giây.',
    options: [
      { id: 'a', label: 'Auto-scale thêm 20 pod Kubernetes để chịu tải bot', isCorrect: false },
      { id: 'b', label: 'Áp Aggregate invariant (tối đa 4 vé/user/sự kiện), Optimistic Locking & Per-user Rate Limit/Queue', isCorrect: true },
      { id: 'c', label: 'Đổi định dạng response từ JSON sang XML', isCorrect: false },
    ],
    why: 'Lỗ hổng Business Flow phải được bảo vệ bằng bất biến nghiệp vụ (DDD Aggregate invariant) kết hợp khóa lạc quan & hàng đợi.',
  },
];

export const ApiLab2DddExperience: React.FC<ApiLabProps> = ({ isCompleted, onComplete }) => {
  // Section 1: DDD Subdomains
  const [dddPicks, setDddPicks] = useState<Record<string, SubdomainType>>({});

  // Section 2: Checkout Refactor Simulator
  const [checkoutMode, setCheckoutMode] = useState<'crud' | 'experience'>('crud');
  const [crudLogs, setCrudLogs] = useState<CrudStepLog[]>([
    { step: 1, endpoint: 'POST /cart/add', status: 'pending', detail: 'Thêm 1 sản phẩm & khóa tồn kho' },
    { step: 2, endpoint: 'GET /shipping/cost', status: 'pending', detail: 'Tính cước giao hàng 35.000đ' },
    { step: 3, endpoint: 'POST /discount/apply', status: 'pending', detail: 'Đánh dấu mã VIP50 = USED' },
    { step: 4, endpoint: 'POST /payment/process', status: 'pending', detail: 'Trừ tiền thẻ thanh toán' },
  ]);
  const [crudBrokenTested, setCrudBrokenTested] = useState(false);

  const [expStatus, setExpStatus] = useState<'idle' | 'committed' | 'rolled_back'>('idle');
  const [expTested, setExpTested] = useState(false);

  // Section 3: OWASP API Top 10
  const [owaspPicks, setOwaspPicks] = useState<Record<string, string>>({});

  const correctDdd = DDD_CAPABILITIES.filter((c) => dddPicks[c.id] === c.correct).length;
  const patchedOwasp = OWASP_CASES.filter((o) => {
    const picked = owaspPicks[o.id];
    return o.options.some((opt) => opt.id === picked && opt.isCorrect);
  }).length;

  const mission1Done = correctDdd === DDD_CAPABILITIES.length;
  const mission2Done = crudBrokenTested && expTested;
  const mission3Done = patchedOwasp === OWASP_CASES.length;
  const allDone = mission1Done && mission2Done && mission3Done;

  useEffect(() => {
    if (allDone && !isCompleted) onComplete();
  }, [allDone, isCompleted, onComplete]);

  const runCrudFailureSim = () => {
    setCrudLogs([
      { step: 1, endpoint: 'POST /cart/add', status: 'ok', detail: '200 OK — Đã tạo cart_992 & giữ 1 tồn kho' },
      { step: 2, endpoint: 'GET /shipping/cost', status: 'ok', detail: '200 OK — Phí ship = 35.000đ' },
      { step: 3, endpoint: 'POST /discount/apply', status: 'ok', detail: '200 OK — Mã VIP50 bị tiêu thụ (USED)!' },
      {
        step: 4,
        endpoint: 'POST /payment/process',
        status: 'failed',
        detail: '504 Gateway Timeout — Rớt mạng 4G! Client mất kết nối, để lại giỏ rác & cháy mã VIP50!',
      },
    ]);
    setCrudBrokenTested(true);
  };

  const runExperienceCheckout = (outcome: 'committed' | 'rolled_back') => {
    setExpStatus(outcome);
    setExpTested(true);
  };

  const reset = () => {
    setDddPicks({});
    setCheckoutMode('crud');
    setCrudLogs([
      { step: 1, endpoint: 'POST /cart/add', status: 'pending', detail: 'Thêm 1 sản phẩm & khóa tồn kho' },
      { step: 2, endpoint: 'GET /shipping/cost', status: 'pending', detail: 'Tính cước giao hàng 35.000đ' },
      { step: 3, endpoint: 'POST /discount/apply', status: 'pending', detail: 'Đánh dấu mã VIP50 = USED' },
      { step: 4, endpoint: 'POST /payment/process', status: 'pending', detail: 'Trừ tiền thẻ thanh toán' },
    ]);
    setCrudBrokenTested(false);
    setExpStatus('idle');
    setExpTested(false);
    setOwaspPicks({});
  };

  return (
    <LabShell
      title="API Lab 2: DDD Bounded Context & Experience API Refactor Lab (Ch.3–4)"
      subtitle="Phân loại 6 nghiệp vụ Core/Supporting/Generic, mô phỏng rủi ro 4-Call CRUD Anti-pattern vs. 1-Call Experience API POST /checkout và vá 4 lỗ hổng OWASP API Top 10."
      isCompleted={isCompleted}
      onReset={reset}
      exportFilename="api-lab2-ddd-experience.md"
      getExportMarkdown={() =>
        `# API Lab 2 Report — DDD Bounded Context & Experience API\n\n` +
        `- DDD Subdomains phân loại đúng: ${correctDdd}/${DDD_CAPABILITIES.length}\n` +
        `- Đã chạy mô phỏng sự cố 4-Call CRUD Anti-pattern: ${crudBrokenTested ? 'Có' : 'Chưa'}\n` +
        `- Đã refactor & chạy 1-Call Experience API (POST /checkout): ${expTested ? `Có (${expStatus})` : 'Chưa'}\n` +
        `- Lỗ hổng OWASP API Top 10 đã vá đúng: ${patchedOwasp}/${OWASP_CASES.length}\n`
      }
      hints={[
        'Phần 1: Core là lợi thế cạnh tranh độc quyền (Anti-scalping, AI Pricing); Supporting hỗ trợ đặc thù nội bộ (Packing Slip, Merchant KYC); Generic là tiện ích phổ thông nên mua SaaS (Payment Gateway, Email/SMS OTP).',
        'Phần 2: Ở tab "4-Call CRUD Anti-pattern", bấm nút mô phỏng rớt mạng để thấy giỏ rác & cháy voucher. Sau đó chuyển sang tab "1-Call Experience API (POST /checkout)" và chạy thử giao dịch nguyên tử (Atomic).',
        'Phần 3: Vá OWASP phải thực thi ở tầng server/domain: kiểm tra ownerId (BOLA), khóa thuật toán JWT + Header (Broken Auth), tách Input/Output DTO (BOPLA), và Aggregate invariant tối đa 4 vé (Anti-scalping).',
      ]}
      missions={[
        {
          id: 'api2-m1',
          label: `Phân loại đúng 6/6 nghiệp vụ DDD Subdomains (${correctDdd}/6)`,
          done: mission1Done,
        },
        {
          id: 'api2-m2',
          label: `Mô phỏng lỗi 4-Call CRUD (${crudBrokenTested ? '1/1' : '0/1'}) & chạy 1-Call POST /checkout (${expTested ? '1/1' : '0/1'})`,
          done: mission2Done,
        },
        {
          id: 'api2-m3',
          label: `Kiểm toán & vá đúng 4/4 lỗ hổng OWASP API Top 10 (${patchedOwasp}/4)`,
          done: mission3Done,
        },
      ]}
    >
      <div className="space-y-6">
        {/* SECTION 1: DDD Subdomain Classifier */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              1. Phân loại 6 Nghiệp vụ vào Core / Supporting / Generic Subdomains — Đúng {correctDdd}/6
            </h3>
          </div>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {DDD_CAPABILITIES.map((cap) => {
              const picked = dddPicks[cap.id];
              const isRight = picked === cap.correct;
              return (
                <div
                  key={cap.id}
                  className={`rounded-xl border p-3.5 space-y-2.5 ${
                    isRight
                      ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/30 dark:bg-emerald-950/15'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-xs font-bold text-slate-900 dark:text-white">{cap.name}</div>
                    {isRight && <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />}
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">{cap.desc}</p>
                  <div className="flex gap-1.5">
                    {(['Core', 'Supporting', 'Generic'] as SubdomainType[]).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setDddPicks((prev) => ({ ...prev, [cap.id]: t }))}
                        className={`flex-1 rounded-lg py-1.5 text-[11px] font-bold transition-colors ${
                          picked === t
                            ? t === cap.correct
                              ? 'bg-emerald-600 text-white'
                              : 'bg-rose-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  {picked && (
                    <div
                      className={`text-[11px] rounded-lg px-2 py-1.5 ${
                        isRight
                          ? 'bg-emerald-100/70 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200'
                          : 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300'
                      }`}
                    >
                      {isRight ? cap.strategy : 'Chưa chính xác — cân nhắc xem đây có phải lợi thế cạnh tranh cốt lõi hay hàng hóa phổ thông (SaaS)?'}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* SECTION 2: Checkout Refactor Simulator */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <ShoppingCart className="h-4 w-4 text-amber-600" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                2. Checkout Refactor Simulator: 4-Call CRUD Anti-Pattern vs. 1-Call Experience API
              </h3>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setCheckoutMode('crud')}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold ${
                  checkoutMode === 'crud'
                    ? 'bg-rose-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                1) 4-Call CRUD Anti-Pattern {crudBrokenTested && '✓'}
              </button>
              <button
                type="button"
                onClick={() => setCheckoutMode('experience')}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold ${
                  checkoutMode === 'experience'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                2) 1-Call Experience API (POST /checkout) {expTested && '✓'}
              </button>
            </div>
          </div>

          {checkoutMode === 'crud' ? (
            <div className="grid gap-4 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-2.5">
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  Client phải tự điều phối 4 cuộc gọi tuần tự (chatty CRUD). Thử bấm chạy kịch bản rớt mạng di động giữa bước 3 và 4:
                </div>
                <div className="space-y-2">
                  {crudLogs.map((l) => (
                    <div
                      key={l.step}
                      className={`flex items-start justify-between gap-3 rounded-xl border p-3 text-xs ${
                        l.status === 'ok'
                          ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/20'
                          : l.status === 'failed'
                          ? 'border-rose-400 dark:border-rose-700 bg-rose-50 dark:bg-rose-950/30'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40'
                      }`}
                    >
                      <div>
                        <div className="font-mono font-bold text-slate-900 dark:text-white">
                          Bước {l.step}: {l.endpoint}
                        </div>
                        <div className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">{l.detail}</div>
                      </div>
                      {l.status === 'ok' && <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />}
                      {l.status === 'failed' && <XCircle className="h-4 w-4 text-rose-600 shrink-0" />}
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={runCrudFailureSim}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 px-4 py-2 text-xs font-bold text-white"
                >
                  <Play className="h-3.5 w-3.5" /> Chạy mô phỏng rớt mạng sau bước 3
                </button>
              </div>

              <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-4 space-y-3">
                <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <AlertOctagon className="h-4 w-4 text-rose-600" /> Trạng thái DB sau cuộc gọi
                </div>
                {crudBrokenTested ? (
                  <div className="space-y-2 text-xs">
                    <div className="rounded-lg bg-rose-100/80 dark:bg-rose-950/50 p-2.5 text-rose-900 dark:text-rose-200">
                      <strong>Orphaned Cart:</strong> <code>cart_992</code> bị treo vĩnh viễn ở trạng thái <code>LOCKED</code>, kho mất 1 sản phẩm ảo!
                    </div>
                    <div className="rounded-lg bg-rose-100/80 dark:bg-rose-950/50 p-2.5 text-rose-900 dark:text-rose-200">
                      <strong>Voucher Burned:</strong> Mã <code>VIP50</code> đã bị đánh dấu <code>USED</code> dù đơn hàng chưa hề được tạo!
                    </div>
                    <div className="rounded-lg bg-amber-50 dark:bg-amber-950/40 p-2.5 text-amber-900 dark:text-amber-200">
                      <strong>Bài học:</strong> Đẩy orchestration ra Client phá vỡ tính toàn vẹn giao dịch. Hãy chuyển sang tab <strong>1-Call Experience API</strong> để refactor!
                    </div>
                  </div>
                ) : (
                  <div className="text-xs text-slate-500">
                    Bấm nút mô phỏng bên trái để quan sát dữ liệu rác (partial failure) sinh ra khi client gọi rời rạc 4 CRUD API.
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="grid gap-4 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-3">
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  Gộp toàn bộ nghiệp vụ thanh toán vào <strong>1 lời gọi Experience API nguyên tử</strong> kèm <code>Idempotency-Key</code>. Server điều phối Saga/Transaction bên trong Bounded Context:
                </div>
                <pre className="overflow-x-auto rounded-xl bg-slate-900 text-emerald-300 p-3.5 text-[11px] font-mono leading-relaxed">
{`POST /v1/checkout HTTP/1.1
Idempotency-Key: chk_992_unique_uuid
Content-Type: application/json

{
  "items": [{ "sku": "TICKET-VIP", "qty": 1 }],
  "shippingAddressId": "addr_hn_01",
  "couponCode": "VIP50",
  "paymentMethodToken": "pm_tok_visa_4242"
}`}
                </pre>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => runExperienceCheckout('committed')}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-3.5 py-2 text-xs font-bold text-white"
                  >
                    <Zap className="h-3.5 w-3.5" /> Chạy Atomic Commit (201 Created)
                  </button>
                  <button
                    type="button"
                    onClick={() => runExperienceCheckout('rolled_back')}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-3.5 py-2 text-xs font-bold text-white"
                  >
                    <Play className="h-3.5 w-3.5" /> Mô phỏng lỗi thẻ → Atomic Rollback (402)
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-emerald-950/20 p-4 space-y-2.5">
                <div className="text-xs font-bold text-emerald-900 dark:text-emerald-200">
                  Kết quả Bounded Context Transaction
                </div>
                {expStatus === 'idle' && (
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Bấm 1 trong 2 kịch bản bên trái để xem Experience API đảm bảo tính nguyên tử (All-or-Nothing) chỉ trong 1 round-trip.
                  </p>
                )}
                {expStatus === 'committed' && (
                  <div className="space-y-2 text-xs text-emerald-900 dark:text-emerald-200">
                    <div className="font-mono font-bold">HTTP/1.1 201 Created</div>
                    <p>Đơn hàng <code>ord_2026_ok</code> tạo thành công, tồn kho -1, mã <code>VIP50</code> áp dụng & tiền đã trừ trong 1 giao dịch. Gọi lại với cùng <code>Idempotency-Key</code> không bao giờ trừ tiền 2 lần!</p>
                  </div>
                )}
                {expStatus === 'rolled_back' && (
                  <div className="space-y-2 text-xs text-indigo-900 dark:text-indigo-200">
                    <div className="font-mono font-bold">HTTP/1.1 402 Payment Required (RFC 9457)</div>
                    <p>Thẻ không đủ số dư → Orchestrator tự động <strong>Rollback</strong>: trả lại tồn kho + khôi phục mã <code>VIP50 = AVAILABLE</code>. <strong>0 giỏ rác, 0 dữ liệu lệch!</strong></p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* SECTION 3: OWASP API Top 10 Auditor */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              3. Kiểm toán &amp; Vá 4 Lỗ hổng OWASP API Top 10 — Đã vá {patchedOwasp}/{OWASP_CASES.length}
            </h3>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {OWASP_CASES.map((item) => {
              const picked = owaspPicks[item.id];
              const isPatched = item.options.some((o) => o.id === picked && o.isCorrect);
              return (
                <div
                  key={item.id}
                  className={`rounded-xl border p-4 space-y-2.5 ${
                    isPatched
                      ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/30 dark:bg-emerald-950/15'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-rose-100 dark:bg-rose-950/60 px-2 py-0.5 text-[10px] font-extrabold text-rose-700 dark:text-rose-300">
                      {item.code}
                    </span>
                    {isPatched && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
                  </div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">{item.title}</div>
                  <div className="rounded-lg bg-slate-100 dark:bg-slate-800/70 p-2.5 text-[11px] font-mono text-slate-700 dark:text-slate-300">
                    {item.flaw}
                  </div>
                  <div className="space-y-1.5">
                    {item.options.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setOwaspPicks((prev) => ({ ...prev, [item.id]: opt.id }))}
                        className={`w-full rounded-lg p-2 text-left text-[11px] font-medium border transition-colors ${
                          picked === opt.id
                            ? opt.isCorrect
                              ? 'border-emerald-600 bg-emerald-600 text-white font-bold'
                              : 'border-rose-600 bg-rose-600 text-white'
                            : 'border-slate-200 dark:border-slate-700 hover:border-indigo-400 text-slate-700 dark:text-slate-200'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  {picked && (
                    <div
                      className={`text-[11px] rounded-lg px-2.5 py-1.5 ${
                        isPatched
                          ? 'bg-emerald-100/70 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200'
                          : 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200'
                      }`}
                    >
                      {isPatched ? item.why : 'Bản vá này chưa giải quyết gốc rễ lỗ hổng phía server — thử chọn phương án khác.'}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </LabShell>
  );
};
