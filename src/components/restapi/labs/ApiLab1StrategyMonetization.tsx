import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  Compass,
  DollarSign,
  Flag,
  Rocket,
  ShieldAlert,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { LabShell } from '../../labs/LabShell';

interface ApiLabProps {
  isCompleted: boolean;
  onComplete: () => void;
}

type Verdict = 'NEW' | 'EXTEND' | 'REJECT';
type RedFlagId = 'trendiness' | 'duplicate' | 'compliance' | 'no_owner';

interface ProposalItem {
  id: string;
  title: string;
  context: string;
  correctVerdict: Verdict;
  correctRedFlag?: RedFlagId;
  explanation: string;
}

const FIVE_CRITERIA = [
  '1. Bounded Context / Miền nghiệp vụ độc lập',
  '2. Nhóm Consumer & SLA khác biệt',
  '3. Cô lập bảo mật & tuân thủ pháp lý',
  '4. Vòng đời phát hành & scale độc lập',
  '5. Giá trị kinh doanh đo lường được',
];

const SEVEN_RED_FLAGS: { id: string; label: string; detail: string }[] = [
  { id: 'rf1', label: 'Trendiness / Resume-Driven', detail: 'Làm API chỉ vì công nghệ mới đang hot.' },
  { id: 'rf2', label: 'Overengineering', detail: 'Chỉ có 1 consumer nội bộ đơn giản (CSV/BI đủ dùng).' },
  { id: 'rf3', label: 'Duplicate API', detail: 'Trùng lặp khả năng của API sẵn có gây API sprawl.' },
  { id: 'rf4', label: 'Compliance / Legal Block', detail: 'Lộ dữ liệu nhạy cảm vi phạm HIPAA/GDPR/PCI.' },
  { id: 'rf5', label: 'No Clear Owner', detail: 'Không có đội ngũ chịu trách nhiệm vận hành & SLA.' },
  { id: 'rf6', label: 'Fragile Legacy Coupling', detail: 'Bọc trực tiếp DB/monolith mong manh không qua Facade.' },
  { id: 'rf7', label: 'Premature Monetization', detail: 'Thu phí khi chưa chứng minh được Product-Market Fit.' },
];

const PROPOSALS: ProposalItem[] = [
  {
    id: 'p1',
    title: 'Partner Loyalty Wallet API',
    context:
      'Đã có Customer API lõi. Nay cần ví điểm thưởng tích hợp cho 30 đối tác ngoài, lưu lượng flash-sale gấp 10x và SLA đối soát tài chính riêng.',
    correctVerdict: 'NEW',
    explanation:
      'Đạt cả 5 tiêu chí Tạo mới: Bounded Context tài chính riêng, consumer đối tác bên thứ 3, cần scale độc lập khi flash-sale.',
  },
  {
    id: 'p2',
    title: 'Thêm preferredLanguage & timezone vào User Profile',
    context:
      'Ứng dụng di động cần lưu thêm ngôn ngữ và múi giờ của người dùng, cùng nhóm consumer và SLA y hệt User Profile API hiện tại.',
    correctVerdict: 'EXTEND',
    explanation:
      'Chỉ là thuộc tính mở rộng backward-compatible trên cùng tài nguyên User — nên Mở rộng API sẵn có để tránh API sprawl.',
  },
  {
    id: 'p3',
    title: 'GraphQL + gRPC Monthly Accounting Export API',
    context:
      'Chỉ phục vụ 2 nhân viên kế toán tải file Excel tổng kết cuối tháng. Team muốn dựng microservice GraphQL+gRPC mới cho "hiện đại".',
    correctVerdict: 'REJECT',
    correctRedFlag: 'trendiness',
    explanation:
      'Dính cờ đỏ Trendiness & Overengineering: 2 người dùng nội bộ xuất báo cáo tháng chỉ cần export CSV/BI sẵn có, không nên tốn chi phí nuôi API.',
  },
  {
    id: 'p4',
    title: 'Public Raw Medical Records API cho bên thứ 3',
    context:
      'Đề xuất mở endpoint public trả hồ sơ bệnh án thô chưa ẩn danh cho các app sức khỏe, chưa có đội bảo mật phụ trách.',
    correctVerdict: 'REJECT',
    correctRedFlag: 'compliance',
    explanation:
      'Dính cờ đỏ Compliance & No Owner: vi phạm nghiêm trọng HIPAA/GDPR nếu mở dữ liệu y tế thô không ẩn danh và không có owner chịu trách nhiệm.',
  },
];

const RED_FLAG_CHOICES: { id: RedFlagId; label: string }[] = [
  { id: 'trendiness', label: 'Trendiness / Overengineering' },
  { id: 'duplicate', label: 'Duplicate API' },
  { id: 'compliance', label: 'Compliance / Legal Block' },
  { id: 'no_owner', label: 'No Clear Owner' },
];

type Segment = 'startup' | 'enterprise';
type PricingModel = 'freemium' | 'tiered' | 'payg' | 'hybrid';
type PortalStrategy = 'buy' | 'build';

interface BundleConfig {
  pricing: PricingModel;
  rateLimit: number;
  monthlyQuota: number;
  portal: PortalStrategy;
}

const DEFAULT_CONFIGS: Record<Segment, BundleConfig> = {
  startup: {
    pricing: 'tiered',
    rateLimit: 500,
    monthlyQuota: 250000,
    portal: 'build',
  },
  enterprise: {
    pricing: 'freemium',
    rateLimit: 30,
    monthlyQuota: 10000,
    portal: 'buy',
  },
};

function evaluateBundle(segment: Segment, cfg: BundleConfig) {
  let score = 0;
  const feedback: string[] = [];

  if (segment === 'startup') {
    if (cfg.pricing === 'freemium' || cfg.pricing === 'payg') {
      score += 35;
      feedback.push('Pricing model giảm ma sát giúp developer tự thử ngay (PLG).');
    } else {
      feedback.push('Startup nên chọn Freemium hoặc Pay-as-you-go để hạ rào cản trải nghiệm.');
    }

    if (cfg.portal === 'buy') {
      score += 35;
      feedback.push('Buy SaaS Portal (ReadMe/Redocly) tiết kiệm 3–6 tháng TTM & chi phí nhân sự.');
    } else {
      feedback.push('Build portal nội bộ quá tốn kém & chậm ra mắt cho Startup!');
    }

    if (cfg.rateLimit >= 30 && cfg.rateLimit <= 150 && cfg.monthlyQuota >= 10000 && cfg.monthlyQuota <= 100000) {
      score += 30;
      feedback.push('Rate Limit (30–150 req/phút) & Quota (10k–100k/tháng) cân bằng giữa trải nghiệm & chống lạm dụng.');
    } else {
      feedback.push('Chỉnh Rate Limit trong khoảng 30–150 req/phút và Quota 10.000–100.000 req/tháng để tránh bị bot đốt hạ tầng.');
    }
  } else {
    if (cfg.pricing === 'tiered' || cfg.pricing === 'hybrid') {
      score += 35;
      feedback.push('Tiered / Hybrid đảm bảo doanh thu dự báo được (ARR) + tính phí vượt ngưỡng rõ ràng.');
    } else {
      feedback.push('Enterprise B2B cần Tiered hoặc Hybrid (Base + Overage) gắn hợp đồng SLA.');
    }

    if (cfg.portal === 'build') {
      score += 35;
      feedback.push('Build Custom Portal đáp ứng SSO doanh nghiệp, phân quyền đa phòng ban & brand riêng.');
    } else {
      feedback.push('Enterprise đa sản phẩm thường cần Build (hoặc customize sâu) cho SSO, RBAC & compliance riêng.');
    }

    if (cfg.rateLimit >= 250 && cfg.monthlyQuota >= 150000) {
      score += 30;
      feedback.push('Rate Limit ≥ 250 req/phút & Quota ≥ 150k/tháng đáp ứng tải production B2B.');
    } else {
      feedback.push('Enterprise cần thông lượng lớn: nâng Rate Limit ≥ 250 req/phút và Quota ≥ 150.000 req/tháng.');
    }
  }

  const ttmWeeks = cfg.portal === 'buy' ? 2 : 16;
  const estMrr =
    cfg.pricing === 'freemium'
      ? Math.round((cfg.monthlyQuota / 1000) * 1.4)
      : cfg.pricing === 'payg'
      ? Math.round((cfg.monthlyQuota / 1000) * 2.8)
      : cfg.pricing === 'tiered'
      ? Math.round(490 + cfg.rateLimit * 2.2)
      : Math.round(750 + cfg.rateLimit * 2.6 + (cfg.monthlyQuota / 1000) * 1.2);

  const abuseRisk =
    cfg.pricing === 'freemium' && cfg.rateLimit > 200
      ? 'CAO (Dễ bị cào dữ liệu miễn phí)'
      : cfg.rateLimit > 600
      ? 'TRUNG BÌNH (Cần WAF + Burst Control)'
      : 'THẤP (Trong ngưỡng kiểm soát)';

  return { score, feedback, ttmWeeks, estMrr, abuseRisk };
}

interface JourneyStage {
  id: string;
  stage: string;
  bottleneck: string;
  options: {
    id: 'good' | 'bad';
    label: string;
    detail: string;
  }[];
  tthwDelta: number;
  npsDelta: number;
  churnDelta: number;
}

const JOURNEY_STAGES: JourneyStage[] = [
  {
    id: 'j1',
    stage: '1. Discover',
    bottleneck: 'Trang chủ chỉ nói khẩu hiệu marketing, không có ví dụ API hay bảng giá công khai.',
    options: [
      { id: 'bad', label: 'Bắt điền form Sales đợi 3 ngày mới gửi PDF', detail: 'Tăng ma sát ngay cửa vào.' },
      { id: 'good', label: 'Công khai Interactive Use-case, Code Sample & Pricing minh bạch', detail: 'Giúp dev đánh giá trong 60 giây.' },
    ],
    tthwDelta: -10,
    npsDelta: 10,
    churnDelta: -8,
  },
  {
    id: 'j2',
    stage: '2. Evaluate',
    bottleneck: 'Tài liệu OpenAPI khóa sau màn hình đăng nhập và không có dữ liệu mẫu.',
    options: [
      { id: 'good', label: 'Mở Docs công khai + Interactive "Try It" Sandbox với mock data', detail: 'Thử gọi API ngay trên trình duyệt không cần thẻ tín dụng.' },
      { id: 'bad', label: 'Xuất file Word 120 trang gửi qua email', detail: 'Tài liệu lỗi thời nhanh, không chạy thử được.' },
    ],
    tthwDelta: -18,
    npsDelta: 14,
    churnDelta: -10,
  },
  {
    id: 'j3',
    stage: '3. Onboard (TTHW)',
    bottleneck: 'Cấp API Key thủ công qua ticket IT mất 48 giờ, không có Quickstart cURL.',
    options: [
      { id: 'bad', label: 'Yêu cầu ký NDA giấy trước khi cấp Sandbox Key', detail: 'Giết chết Time to Hello World.' },
      { id: 'good', label: 'Self-service Instant API Key + Copy-paste cURL Hello World (< 5 phút)', detail: 'Đạt "Aha! moment" ngay trong phiên đầu.' },
    ],
    tthwDelta: -32,
    npsDelta: 18,
    churnDelta: -14,
  },
  {
    id: 'j4',
    stage: '4. Build / Integrate',
    bottleneck: 'Lỗi trả về `200 OK { "err": 5 }` khó hiểu, không có SDK hay Postman Collection.',
    options: [
      { id: 'good', label: 'Chuẩn hóa RFC 9457 Problem Details + Official SDK & OpenAPI spec', detail: 'Giảm 70% thời gian debug tích hợp.' },
      { id: 'bad', label: 'Trả stack trace Java thô cho dev tự đoán', detail: 'Lộ thông tin hệ thống và trải nghiệm tệ.' },
    ],
    tthwDelta: -14,
    npsDelta: 14,
    churnDelta: -9,
  },
  {
    id: 'j5',
    stage: '5. Launch / Scale',
    bottleneck: 'Không có trang Status, không xem được log webhook & không báo trước khi chạm Quota.',
    options: [
      { id: 'bad', label: 'Ngắt dịch vụ đột ngột không gửi email cảnh báo', detail: 'Gây sập app đối tác trên production.' },
      { id: 'good', label: 'Dashboard Metrics + Webhook Replay Logs + Cảnh báo 80% Quota', detail: 'Vận hành production tự tin, nâng gói mượt mà.' },
    ],
    tthwDelta: -8,
    npsDelta: 11,
    churnDelta: -7,
  },
  {
    id: 'j6',
    stage: '6. Support & Community',
    bottleneck: 'Đổi breaking change âm thầm không Changelog, không có kênh hỗ trợ kỹ thuật.',
    options: [
      { id: 'good', label: 'Changelog rõ ràng, Deprecation Header (Sunset) + Discord/Forum dev', detail: 'Xây dựng lòng tin dài hạn & cộng đồng trung thành.' },
      { id: 'bad', label: 'Đẩy toàn bộ câu hỏi kỹ thuật qua tổng đài CSKH không biết code', detail: 'Tăng Churn vì không giải quyết được sự cố.' },
    ],
    tthwDelta: -5,
    npsDelta: 9,
    churnDelta: -6,
  },
];

export const ApiLab1StrategyMonetization: React.FC<ApiLabProps> = ({ isCompleted, onComplete }) => {
  // Section 1 state
  const [verdicts, setVerdicts] = useState<Record<string, Verdict>>({});
  const [pickedFlags, setPickedFlags] = useState<Record<string, RedFlagId>>({});
  const [showRefGuide, setShowRefGuide] = useState(false);

  // Section 2 state
  const [segment, setSegment] = useState<Segment>('startup');
  const [configs, setConfigs] = useState<Record<Segment, BundleConfig>>(DEFAULT_CONFIGS);
  const [savedSegments, setSavedSegments] = useState<Record<Segment, boolean>>({
    startup: false,
    enterprise: false,
  });

  // Section 3 state
  const [journeyPicks, setJourneyPicks] = useState<Record<string, 'good' | 'bad'>>({});

  // Metrics & completion checks
  const correctProposals = PROPOSALS.filter((p) => {
    const vOk = verdicts[p.id] === p.correctVerdict;
    if (!vOk) return false;
    if (p.correctVerdict === 'REJECT') {
      return pickedFlags[p.id] === p.correctRedFlag;
    }
    return true;
  }).length;

  const currentCfg = configs[segment];
  const evalResult = evaluateBundle(segment, currentCfg);
  const bothSegmentsSaved = savedSegments.startup && savedSegments.enterprise;

  const fixedStages = JOURNEY_STAGES.filter((s) => journeyPicks[s.id] === 'good');
  const tthw = Math.max(
    5,
    95 + fixedStages.reduce((acc, s) => acc + s.tthwDelta, 0)
  );
  const nps = -12 + fixedStages.reduce((acc, s) => acc + s.npsDelta, 0);
  const churn = Math.max(
    10,
    68 + fixedStages.reduce((acc, s) => acc + s.churnDelta, 0)
  );

  const mission1Done = correctProposals === PROPOSALS.length;
  const mission2Done = bothSegmentsSaved;
  const mission3Done = fixedStages.length === JOURNEY_STAGES.length;
  const allDone = mission1Done && mission2Done && mission3Done;

  useEffect(() => {
    if (allDone && !isCompleted) onComplete();
  }, [allDone, isCompleted, onComplete]);

  const updateCurrentConfig = (patch: Partial<BundleConfig>) => {
    setConfigs((prev) => ({
      ...prev,
      [segment]: { ...prev[segment], ...patch },
    }));
    setSavedSegments((prev) => ({ ...prev, [segment]: false }));
  };

  const handleSaveBundle = () => {
    if (evalResult.score >= 100) {
      setSavedSegments((prev) => ({ ...prev, [segment]: true }));
    }
  };

  const reset = () => {
    setVerdicts({});
    setPickedFlags({});
    setSegment('startup');
    setConfigs(DEFAULT_CONFIGS);
    setSavedSegments({ startup: false, enterprise: false });
    setJourneyPicks({});
  };

  return (
    <LabShell
      title="API Lab 1: API Strategy, Pricing Bundles, Portal & Developer Journey (Ch.1–2)"
      subtitle="Kiểm toán đề xuất xây API theo 5 tiêu chí & 7 cờ đỏ, đóng gói Pricing + Portal (Build vs. Buy) cho Startup/Enterprise và tối ưu hóa 6 giai đoạn Developer Journey."
      isCompleted={isCompleted}
      onReset={reset}
      exportFilename="api-lab1-strategy-monetization.md"
      getExportMarkdown={() =>
        `# API Lab 1 Report — Strategy, Monetization & Developer Journey\n\n` +
        `## 1. Should We Build an API? Auditor\n` +
        `- Đề xuất kiểm toán đúng: ${correctProposals}/${PROPOSALS.length}\n\n` +
        `## 2. API Packaging & Portal Simulator\n` +
        `- Startup Config (${savedSegments.startup ? 'Đạt chuẩn' : 'Chưa lưu'}): Pricing=${configs.startup.pricing}, RateLimit=${configs.startup.rateLimit} req/min, Quota=${configs.startup.monthlyQuota.toLocaleString()} req/mo, Portal=${configs.startup.portal.toUpperCase()}\n` +
        `- Enterprise Config (${savedSegments.enterprise ? 'Đạt chuẩn' : 'Chưa lưu'}): Pricing=${configs.enterprise.pricing}, RateLimit=${configs.enterprise.rateLimit} req/min, Quota=${configs.enterprise.monthlyQuota.toLocaleString()} req/mo, Portal=${configs.enterprise.portal.toUpperCase()}\n\n` +
        `## 3. Developer Journey 6 Stages\n` +
        `- Giai đoạn đã gỡ nút thắt: ${fixedStages.length}/${JOURNEY_STAGES.length}\n` +
        `- Time to Hello World (TTHW): ${tthw} phút\n` +
        `- Developer NPS: ${nps > 0 ? `+${nps}` : nps}\n` +
        `- 30-Day Churn: ${churn}%\n`
      }
      hints={[
        'Phần 1: Khi từ chối đề xuất ("Không làm API"), nhớ chọn thêm đúng Cờ đỏ tương ứng (ví dụ: Trendiness/Overengineering cho tool Excel nội bộ, Compliance cho hồ sơ bệnh án thô).',
        'Phần 2: Startup ưu tiên Buy SaaS Portal + Freemium/Pay-as-you-go + Rate limit vừa phải (30–150 req/phút, Quota 10k–100k). Enterprise ưu tiên Build/Custom Portal + Tiered/Hybrid + Rate limit ≥ 250 req/phút, Quota ≥ 150k. Đạt 100/100 điểm rồi bấm "Lưu cấu hình" cho cả 2 tab!',
        'Phần 3: Chọn giải pháp Self-service, Docs công khai có Sandbox, chuẩn lỗi RFC 9457 và Changelog minh bạch ở đủ 6 giai đoạn để đưa TTHW xuống 8 phút.',
      ]}
      missions={[
        {
          id: 'api1-m1',
          label: `Kiểm toán đúng 4/4 đề xuất API & gắn cờ đỏ (${correctProposals}/4)`,
          done: mission1Done,
        },
        {
          id: 'api1-m2',
          label: `Lưu cấu hình Pricing + Portal đạt chuẩn cho Startup & Enterprise (${
            Number(savedSegments.startup) + Number(savedSegments.enterprise)
          }/2)`,
          done: mission2Done,
        },
        {
          id: 'api1-m3',
          label: `Gỡ nút thắt đủ 6/6 giai đoạn Developer Journey (${fixedStages.length}/6)`,
          done: mission3Done,
        },
      ]}
    >
      <div className="space-y-6">
        {/* SECTION 1: Should We Build an API? Auditor */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Compass className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                1. Should We Build an API? Auditor — Đúng {correctProposals}/{PROPOSALS.length}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setShowRefGuide((s) => !s)}
              className="rounded-lg border border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950/40 px-2.5 py-1 text-[11px] font-semibold text-indigo-700 dark:text-indigo-300"
            >
              {showRefGuide ? 'Ẩn bảng 5 Tiêu chí & 7 Cờ đỏ' : 'Xem 5 Tiêu chí & 7 Cờ đỏ'}
            </button>
          </div>

          {showRefGuide && (
            <div className="grid gap-3 md:grid-cols-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-3.5 text-xs">
              <div className="space-y-1.5">
                <div className="font-bold text-emerald-700 dark:text-emerald-300">
                  5 Tiêu chí Tạo mới (New) vs. Mở rộng (Extend)
                </div>
                <ul className="space-y-1 text-slate-600 dark:text-slate-300">
                  {FIVE_CRITERIA.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-1.5">
                <div className="font-bold text-rose-700 dark:text-rose-300 flex items-center gap-1">
                  <Flag className="h-3.5 w-3.5" /> 7 Cờ đỏ &ldquo;Không nên làm API&rdquo;
                </div>
                <div className="grid gap-1">
                  {SEVEN_RED_FLAGS.map((rf) => (
                    <div key={rf.id} className="text-[11px] text-slate-600 dark:text-slate-300">
                      <span className="font-semibold text-rose-600 dark:text-rose-400">{rf.label}:</span> {rf.detail}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="grid gap-3 md:grid-cols-2">
            {PROPOSALS.map((p) => {
              const picked = verdicts[p.id];
              const pickedFlag = pickedFlags[p.id];
              const isVerdictRight = picked === p.correctVerdict;
              const isCompletelyRight =
                isVerdictRight && (p.correctVerdict !== 'REJECT' || pickedFlag === p.correctRedFlag);

              return (
                <div
                  key={p.id}
                  className={`rounded-xl border p-4 space-y-3 transition-colors ${
                    isCompletelyRight
                      ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/30 dark:bg-emerald-950/15'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-xs font-bold text-slate-900 dark:text-white">{p.title}</div>
                    {isCompletelyRight && <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{p.context}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        ['NEW', 'Tạo API mới'],
                        ['EXTEND', 'Mở rộng API sẵn có'],
                        ['REJECT', 'Không làm (Cờ đỏ)'],
                      ] as const
                    ).map(([code, label]) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setVerdicts((prev) => ({ ...prev, [p.id]: code }))}
                        className={`rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition-colors ${
                          picked === code
                            ? code === p.correctVerdict
                              ? 'bg-emerald-600 text-white'
                              : 'bg-rose-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  {picked === 'REJECT' && (
                    <div className="rounded-lg bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 p-2.5 space-y-1.5">
                      <div className="text-[11px] font-bold text-rose-800 dark:text-rose-300 flex items-center gap-1">
                        <ShieldAlert className="h-3.5 w-3.5" /> Gắn nhãn Cờ đỏ chính xác:
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {RED_FLAG_CHOICES.map((rf) => (
                          <button
                            key={rf.id}
                            type="button"
                            onClick={() => setPickedFlags((prev) => ({ ...prev, [p.id]: rf.id }))}
                            className={`rounded-md px-2 py-1 text-[10px] font-bold ${
                              pickedFlag === rf.id
                                ? rf.id === p.correctRedFlag
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-rose-600 text-white'
                                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            {rf.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {picked && (
                    <div
                      className={`text-[11px] rounded-lg px-2.5 py-1.5 ${
                        isCompletelyRight
                          ? 'bg-emerald-100/70 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-200'
                          : 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200'
                      }`}
                    >
                      {isCompletelyRight
                        ? p.explanation
                        : isVerdictRight
                        ? 'Quyết định đúng! Hãy chọn tiếp đúng Cờ đỏ phù hợp ở trên.'
                        : 'Chưa khớp tiêu chí chiến lược API — hãy đối chiếu lại 5 tiêu chí Tạo mới vs. Mở rộng và 7 Cờ đỏ.'}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* SECTION 2: API Packaging & Portal Simulator */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-emerald-600" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                2. API Packaging, Monetization &amp; Portal Simulator (Build vs. Buy)
              </h3>
            </div>
            <div className="flex items-center gap-2">
              {(
                [
                  ['startup', 'Startup / Indie SaaS', Rocket],
                  ['enterprise', 'Enterprise B2B', Building2],
                ] as const
              ).map(([seg, label, Icon]) => (
                <button
                  key={seg}
                  type="button"
                  onClick={() => setSegment(seg)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-colors ${
                    segment === seg
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                  {savedSegments[seg] && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            {/* Controls */}
            <div className="lg:col-span-7 space-y-4 rounded-xl border border-slate-200 dark:border-slate-800 p-4">
              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  Mô hình định giá (Pricing Model)
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(
                    [
                      ['freemium', 'Freemium'],
                      ['tiered', 'Tiered'],
                      ['payg', 'Pay-as-you-go'],
                      ['hybrid', 'Hybrid'],
                    ] as const
                  ).map(([val, lbl]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => updateCurrentConfig({ pricing: val })}
                      className={`rounded-lg py-2 px-2 text-xs font-bold border transition-colors ${
                        currentCfg.pricing === val
                          ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300'
                          : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Rate Limit (req/phút)</span>
                    <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                      {currentCfg.rateLimit} req/min
                    </span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={600}
                    step={10}
                    value={currentCfg.rateLimit}
                    onChange={(e) => updateCurrentConfig({ rateLimit: Number(e.target.value) })}
                    className="w-full accent-indigo-600"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>10</span>
                    <span>150</span>
                    <span>300</span>
                    <span>600</span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">Quota (req/tháng)</span>
                    <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                      {currentCfg.monthlyQuota.toLocaleString()}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={5000}
                    max={500000}
                    step={5000}
                    value={currentCfg.monthlyQuota}
                    onChange={(e) => updateCurrentConfig({ monthlyQuota: Number(e.target.value) })}
                    className="w-full accent-emerald-600"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>5k</span>
                    <span>100k</span>
                    <span>250k</span>
                    <span>500k</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  Chiến lược API Developer Portal (Build vs. Buy)
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => updateCurrentConfig({ portal: 'buy' })}
                    className={`rounded-xl p-3 text-left border transition-colors ${
                      currentCfg.portal === 'buy'
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <div className="text-xs font-bold text-slate-900 dark:text-white">Buy (SaaS Portal)</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      ReadMe / Redocly / Kong. Go-live 2 tuần, TCO thấp.
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => updateCurrentConfig({ portal: 'build' })}
                    className={`rounded-xl p-3 text-left border transition-colors ${
                      currentCfg.portal === 'build'
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                        : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <div className="text-xs font-bold text-slate-900 dark:text-white">Build (Custom In-House)</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      Tùy biến sâu SSO/RBAC/Audit nội bộ, mất ~16 tuần.
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* Live Projection Card */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-4 space-y-3">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                    Độ phù hợp ({segment === 'startup' ? 'Startup' : 'Enterprise'})
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold ${
                      evalResult.score === 100
                        ? 'bg-emerald-600 text-white'
                        : evalResult.score >= 65
                        ? 'bg-amber-500 text-white'
                        : 'bg-rose-600 text-white'
                    }`}
                  >
                    {evalResult.score}/100
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2">
                    <div className="text-[10px] text-slate-500">Time-to-Market</div>
                    <div className="text-sm font-extrabold text-indigo-600 dark:text-indigo-400">
                      {evalResult.ttmWeeks} tuần
                    </div>
                  </div>
                  <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2">
                    <div className="text-[10px] text-slate-500">MRR dự kiến/khách</div>
                    <div className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">
                      ${evalResult.estMrr}
                    </div>
                  </div>
                  <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2">
                    <div className="text-[10px] text-slate-500">Rủi ro Abuse</div>
                    <div className="text-[11px] font-bold text-slate-800 dark:text-slate-200 mt-0.5">
                      {evalResult.abuseRisk.split(' ')[0]}
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  {evalResult.feedback.map((line, idx) => (
                    <div key={idx} className="flex items-start gap-1.5 text-[11px] text-slate-600 dark:text-slate-300">
                      {evalResult.score === 100 ? (
                        <Sparkles className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      ) : (
                        <AlertTriangle className="h-3.5 w-3.5 text-amber-500 shrink-0 mt-0.5" />
                      )}
                      <span>{line}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                disabled={evalResult.score < 100 || savedSegments[segment]}
                onClick={handleSaveBundle}
                className={`w-full rounded-xl py-2.5 text-xs font-bold transition-colors ${
                  savedSegments[segment]
                    ? 'bg-emerald-600 text-white cursor-default'
                    : evalResult.score === 100
                    ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                    : 'bg-slate-200 dark:bg-slate-700 text-slate-400 cursor-not-allowed'
                }`}
              >
                {savedSegments[segment]
                  ? `Đã khóa cấu hình ${segment === 'startup' ? 'Startup' : 'Enterprise'} ✓`
                  : evalResult.score === 100
                  ? `Lưu cấu hình ${segment === 'startup' ? 'Startup' : 'Enterprise'} đạt chuẩn`
                  : 'Tối ưu đạt 100/100 điểm để lưu cấu hình'}
              </button>
            </div>
          </div>
        </div>

        {/* SECTION 3: 6-Stage Developer Journey */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-amber-600" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                3. Tối ưu 6 Giai đoạn Developer Journey — Đã gỡ {fixedStages.length}/{JOURNEY_STAGES.length} nút thắt
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 px-3 py-1.5 text-xs">
                <span className="text-slate-500">Time to Hello World: </span>
                <span className={`font-extrabold ${tthw <= 10 ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {tthw} phút
                </span>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 px-3 py-1.5 text-xs">
                <span className="text-slate-500">Dev NPS: </span>
                <span className={`font-extrabold ${nps >= 50 ? 'text-emerald-600' : 'text-amber-600'}`}>
                  {nps > 0 ? `+${nps}` : nps}
                </span>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 px-3 py-1.5 text-xs">
                <span className="text-slate-500">30d Churn: </span>
                <span className={`font-extrabold ${churn <= 20 ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {churn}%
                </span>
              </div>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {JOURNEY_STAGES.map((st) => {
              const chosen = journeyPicks[st.id];
              return (
                <div
                  key={st.id}
                  className={`rounded-xl border p-3.5 space-y-2.5 ${
                    chosen === 'good'
                      ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/30 dark:bg-emerald-950/15'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-indigo-700 dark:text-indigo-300">{st.stage}</span>
                    {chosen === 'good' && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
                  </div>
                  <div className="text-[11px] text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/30 rounded-lg px-2.5 py-1.5">
                    <strong>Nút thắt:</strong> {st.bottleneck}
                  </div>
                  <div className="space-y-1.5">
                    {st.options.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setJourneyPicks((prev) => ({ ...prev, [st.id]: opt.id }))}
                        className={`w-full rounded-lg p-2 text-left text-[11px] border transition-colors ${
                          chosen === opt.id
                            ? opt.id === 'good'
                              ? 'border-emerald-600 bg-emerald-600 text-white'
                              : 'border-rose-600 bg-rose-600 text-white'
                            : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-200 hover:border-indigo-400'
                        }`}
                      >
                        <div className="font-bold">{opt.label}</div>
                        <div className={`text-[10px] mt-0.5 ${chosen === opt.id ? 'text-white/90' : 'text-slate-500'}`}>
                          {opt.detail}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </LabShell>
  );
};
