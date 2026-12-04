import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Code2,
  FlaskConical,
  RefreshCw,
  Terminal,
  TrendingUp,
} from 'lucide-react';
import { LabShell } from '../../labs/LabShell';

interface BeLabProps {
  isCompleted: boolean;
  onComplete: () => void;
}

type TestDoubleType = 'Stub' | 'Mock' | 'Fake' | 'Spy';

const DOUBLE_SCENARIOS: {
  id: string;
  text: string;
  correct: TestDoubleType;
  why: string;
}[] = [
  {
    id: 'td1',
    text: 'Hàm tính tổng tiền cần gọi API tỷ giá ngoại tệ — ta thay bằng đối tượng trả về cứng 25.000 VND để test chạy ổn định không phụ thuộc mạng.',
    correct: 'Stub',
    why: 'Stub cung cấp câu trả lời định sẵn (canned answers) cho các lời gọi hàm trong quá trình test.',
  },
  {
    id: 'td2',
    text: 'Cần khẳng định chắc chắn rằng khi đơn hàng thành công, EmailService.sendReceipt() PHẢI được gọi đúng 1 lần với đúng địa chỉ email khách.',
    correct: 'Mock',
    why: 'Mock kiểm chứng hành vi tương tác (behavior verification): hàm có được gọi đúng số lần và đúng tham số hay không.',
  },
  {
    id: 'td3',
    text: 'Thay PostgreSQL production bằng kho lưu trữ In-Memory (SQLite :memory: hoặc Map trong RAM) có logic CRUD chạy thật nhưng siêu nhanh.',
    correct: 'Fake',
    why: 'Fake có cài đặt hoạt động thật sự (working implementation) nhưng rút gọn để chạy nhanh trong test, không dùng cho production.',
  },
  {
    id: 'td4',
    text: 'Bọc đối tượng Logger thật đang chạy để vừa ghi log bình thường vừa ghi chép lại số lần gọi và tham số truyền vào để đối chiếu sau.',
    correct: 'Spy',
    why: 'Spy bọc lấy đối tượng thật, chạy logic thật đồng thời ghi âm lại lịch sử lời gọi để kiểm tra.',
  },
];

interface TddStepOption {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback: string;
}

const TDD_STAGES: {
  stage: 'RED' | 'GREEN' | 'REFACTOR';
  title: string;
  instruction: string;
  options: TddStepOption[];
}[] = [
  {
    stage: 'RED',
    title: 'Bước 1 — RED: Viết test thất bại trước',
    instruction:
      'Yêu cầu nghiệp vụ: calculatePizzaDiscount(items, isVip) giảm 10% khi mua ≥ 3 pizza, VIP giảm thêm 10%, trần tối đa 20%. Hành động nào đúng chuẩn TDD?',
    options: [
      {
        id: 'r-a',
        label: 'Viết hoàn chỉnh toàn bộ code hàm calculatePizzaDiscount trước rồi mới viết test sau.',
        isCorrect: false,
        feedback: 'Sai quy trình TDD! Viết code trước test dễ dẫn đến test ăn theo implementation và bỏ sót yêu cầu.',
      },
      {
        id: 'r-b',
        label: 'Viết 3 unit test (mua 3 pizza -> 0.10, mua 3 + VIP -> 0.20, mua 0 -> 0) khi hàm chưa có logic và chạy test thấy FAIL (RED).',
        isCorrect: true,
        feedback: 'Chính xác! Test thất bại (RED) chứng minh bài test thực sự chạy và đang kiểm tra đúng tính năng còn thiếu.',
      },
      {
        id: 'r-c',
        label: 'Bỏ qua unit test, khởi động server và test tay bằng curl/Postman.',
        isCorrect: false,
        feedback: 'Test tay không lặp lại tự động được khi refactor và không thuộc chu trình TDD.',
      },
    ],
  },
  {
    stage: 'GREEN',
    title: 'Bước 2 — GREEN: Viết code tối giản đủ để test xanh',
    instruction: '3 unit test đang báo RED. Chọn cách cài đặt phù hợp nhất cho bước GREEN:',
    options: [
      {
        id: 'g-a',
        label: 'Trả về cứng 0.20 cho mọi đầu vào để ít nhất 1 test vượt qua.',
        isCorrect: false,
        feedback: 'Test cho case mua 3 pizza (không VIP -> 0.10) và mua 0 pizza (-> 0) vẫn FAIL!',
      },
      {
        id: 'g-b',
        label: 'Cài đặt logic tối giản: kiểm tra items <= 0 trả về 0, cộng 0.10 nếu items >= 3, cộng 0.10 nếu isVip, chặn Math.min(d, 0.20) -> 3/3 PASS!',
        isCorrect: true,
        feedback: 'Tuyệt vời! Code tối giản vừa đủ vượt qua toàn bộ 3 test case — chuyển sang trạng thái GREEN.',
      },
      {
        id: 'g-c',
        label: 'Thiết kế ngay AbstractDiscountFactory + Strategy Pattern 250 dòng dù mới chỉ có 2 quy tắc giảm giá.',
        isCorrect: false,
        feedback: 'Premature Over-engineering! Ở bước GREEN chỉ viết giải pháp đơn giản nhất để xanh test, chưa tối ưu kiến trúc vội.',
      },
    ],
  },
  {
    stage: 'REFACTOR',
    title: 'Bước 3 — REFACTOR: Làm sạch code mà vẫn giữ test xanh',
    instruction: 'Tất cả 3/3 test đã GREEN, nhưng code còn nhiều magic numbers (3, 0.1, 0.2). Chọn bước Refactor đúng:',
    options: [
      {
        id: 'f-a',
        label: 'Xóa bớt 2 test case biên (items = 0) để bộ test chạy nhanh hơn.',
        isCorrect: false,
        feedback: 'Không bao giờ xóa test hợp lệ khi refactor — chính test là lưới an toàn (safety net) bảo vệ bạn!',
      },
      {
        id: 'f-b',
        label: 'Tiện tay nâng mức giảm VIP lên 50% mà không cập nhật tài liệu hay test.',
        isCorrect: false,
        feedback: 'Refactor chỉ cải thiện cấu trúc bên trong, KHÔNG được làm thay đổi hành vi bên ngoài gây vỡ test.',
      },
      {
        id: 'f-c',
        label: 'Tách hằng số rõ nghĩa (BULK_MIN_ITEMS = 3, BULK_RATE = 0.10, VIP_RATE = 0.10, MAX_DISCOUNT = 0.20) và chạy lại suite -> 3/3 ALL GREEN!',
        isCorrect: true,
        feedback: 'Hoàn hảo! Code sạch, dễ đọc, loại bỏ magic numbers và 3/3 test vẫn xanh rờn — hoàn thành trọn vẹn chu trình TDD!',
      },
    ],
  },
];

const TDD_CODE_PREVIEWS: Record<number, { code: string; terminal: string; status: 'IDLE' | 'RED' | 'GREEN' | 'REFACTORED' }> = {
  0: {
    status: 'IDLE',
    code: `// Chưa có test và chưa cài đặt logic
export function calculatePizzaDiscount(items: number, isVip: boolean): number {
  throw new Error('Not implemented');
}`,
    terminal: '$ npm test\n> Ready. Hãy chọn hành động ở Bước 1 (RED) để bắt đầu chu trình TDD...',
  },
  1: {
    status: 'RED',
    code: `// pizzaDiscount.test.ts (Bước 1 - RED)
expect(calculatePizzaDiscount(3, false)).toBe(0.10);
expect(calculatePizzaDiscount(3, true)).toBe(0.20);
expect(calculatePizzaDiscount(0, true)).toBe(0);

// pizzaDiscount.ts
export function calculatePizzaDiscount(items: number, isVip: boolean): number {
  return 0; // chưa cài đặt
}`,
    terminal:
      '$ npm test\nFAIL  pizzaDiscount.test.ts\n  ✕ giảm 10% khi mua >= 3 pizza (expected 0.1, received 0)\n  ✕ giảm 20% khi mua >= 3 pizza + VIP (expected 0.2, received 0)\n  ✓ trả về 0 khi items <= 0\nTests: 2 failed, 1 passed (RED)',
  },
  2: {
    status: 'GREEN',
    code: `// pizzaDiscount.ts (Bước 2 - GREEN tối giản)
export function calculatePizzaDiscount(items: number, isVip: boolean): number {
  if (items <= 0) return 0;
  let d = 0;
  if (items >= 3) d += 0.1;
  if (isVip) d += 0.1;
  return d > 0.2 ? 0.2 : Number(d.toFixed(2));
}`,
    terminal:
      '$ npm test\nPASS  pizzaDiscount.test.ts\n  ✓ giảm 10% khi mua >= 3 pizza (2ms)\n  ✓ giảm 20% khi mua >= 3 pizza + VIP (1ms)\n  ✓ trả về 0 khi items <= 0 (1ms)\nTests: 3 passed, 3 total (GREEN)',
  },
  3: {
    status: 'REFACTORED',
    code: `// pizzaDiscount.ts (Bước 3 - REFACTOR sạch & dễ bảo trì)
const BULK_MIN_ITEMS = 3;
const BULK_RATE = 0.10;
const VIP_RATE = 0.10;
const MAX_DISCOUNT = 0.20;

export function calculatePizzaDiscount(items: number, isVip: boolean): number {
  if (items <= 0) return 0;
  const bulk = items >= BULK_MIN_ITEMS ? BULK_RATE : 0;
  const vip = isVip ? VIP_RATE : 0;
  return Math.min(MAX_DISCOUNT, Number((bulk + vip).toFixed(2)));
}`,
    terminal:
      '$ npm test\nPASS  pizzaDiscount.test.ts\n  ✓ giảm 10% khi mua >= 3 pizza (1ms)\n  ✓ giảm 20% khi mua >= 3 pizza + VIP (1ms)\n  ✓ trả về 0 khi items <= 0 (1ms)\nTests: 3 passed, 3 total — REFACTOR COMPLETE (ALL GREEN)',
  },
};

export const BeLab3TestingTdd: React.FC<BeLabProps> = ({ isCompleted, onComplete }) => {
  // Section 1: Test Doubles & Over-mocking
  const [pickedDoubles, setPickedDoubles] = useState<Record<string, TestDoubleType>>({});
  const [flaggedOvermock, setFlaggedOvermock] = useState<'A' | 'B' | null>(null);

  // Section 2: Coverage Cost Curve (50% -> 100%)
  const [coverage, setCoverage] = useState<number>(62);
  const [exploredHighCoverage, setExploredHighCoverage] = useState<boolean>(false);

  // Section 3: TDD Studio (0 = start, 1 = RED done, 2 = GREEN done, 3 = REFACTOR done)
  const [tddProgress, setTddProgress] = useState<number>(0);
  const [tddSelected, setTddSelected] = useState<Record<number, string>>({});

  const handleCoverageChange = (val: number) => {
    setCoverage(val);
    if (val >= 95) setExploredHighCoverage(true);
  };

  // Cost & bug-catch model (50% -> 100%)
  const calcDevHours = (cov: number) => {
    const base = 10 + (cov - 50) * 0.55;
    const spike = cov > 85 ? Math.pow(cov - 85, 2.05) * 0.34 : 0;
    return Math.round(base + spike);
  };
  const calcBugsCaught = (cov: number) => {
    const normalized = (cov - 50) / 50; // 0..1
    return Math.min(99, Math.round(52 + 46 * (1 - Math.exp(-3.4 * normalized))));
  };

  const devHours = calcDevHours(coverage);
  const bugsCaught = calcBugsCaught(coverage);
  const inSweetSpot = coverage >= 80 && coverage <= 90;
  const inDiminishingZone = coverage > 90;

  const handleTddPick = (stageIdx: number, option: TddStepOption) => {
    setTddSelected((prev) => ({ ...prev, [stageIdx]: option.id }));
    if (option.isCorrect && tddProgress === stageIdx) {
      setTddProgress(stageIdx + 1);
    }
  };

  const correctDoubles = DOUBLE_SCENARIOS.filter((s) => pickedDoubles[s.id] === s.correct).length;
  const mission1Done = correctDoubles === 4 && flaggedOvermock === 'B';
  const mission2Done = exploredHighCoverage && inSweetSpot;
  const mission3Done = tddProgress === 3;
  const allDone = mission1Done && mission2Done && mission3Done;

  useEffect(() => {
    if (allDone && !isCompleted) onComplete();
  }, [allDone, isCompleted, onComplete]);

  const reset = () => {
    setPickedDoubles({});
    setFlaggedOvermock(null);
    setCoverage(62);
    setExploredHighCoverage(false);
    setTddProgress(0);
    setTddSelected({});
  };

  // SVG Coverage curve helpers (x: 50..100 -> 34..290, y: 0..120 -> 112..14)
  const mapCovX = (c: number) => 34 + ((c - 50) / 50) * 256;
  const mapHoursY = (h: number) => 112 - (Math.min(h, 125) / 125) * 96;
  const mapBugsY = (b: number) => 112 - (b / 100) * 96;

  const covSamples = [50, 55, 60, 65, 70, 75, 80, 85, 88, 90, 93, 95, 97, 99, 100];
  const costPoints = covSamples.map((c) => `${mapCovX(c)},${mapHoursY(calcDevHours(c))}`).join(' ');
  const bugPoints = covSamples.map((c) => `${mapCovX(c)},${mapBugsY(calcBugsCaught(c))}`).join(' ');

  const preview = TDD_CODE_PREVIEWS[tddProgress];

  return (
    <LabShell
      title="BE Lab 3: Test Doubles Workbench & TDD Red-Green Studio"
      subtitle="Ch.5: Ghép chuẩn 4 loại Test Doubles (Stub, Mock, Fake, Spy) & nhận diện code smell Over-mocking, phân tích điểm bão hòa Test Coverage (80–90%), và thực hành 3 bước TDD Red → Green → Refactor."
      isCompleted={isCompleted}
      onReset={reset}
      exportFilename="be-lab3-testing-tdd.md"
      getExportMarkdown={() =>
        [
          '# BE Lab 3 — Testing Strategy & TDD Report',
          '',
          '## 1. Test Doubles & Over-mocking Audit',
          `- Test Doubles matched: ${correctDoubles}/4`,
          `- Over-mocking snippet flagged: ${flaggedOvermock === 'B' ? 'Correct (Snippet B)' : flaggedOvermock ?? 'None'}`,
          '',
          '## 2. Test Coverage Economics',
          `- Target coverage selected: ${coverage}% (${inSweetSpot ? 'Optimal Sweet Spot 80–90%' : inDiminishingZone ? 'Diminishing Returns Zone' : 'Under-tested'})`,
          `- Estimated dev effort: ${devHours} hours | Bugs caught: ${bugsCaught}%`,
          '',
          '## 3. TDD Studio (calculatePizzaDiscount)',
          `- Completed stages: ${tddProgress}/3 (${tddProgress === 3 ? 'Red -> Green -> Refactor Complete' : 'In Progress'})`,
        ].join('\n')
      }
      hints={[
        'Stub trả dữ liệu cứng; Mock kiểm tra lời gọi hàm; Fake có cài đặt thật rút gọn (in-memory DB); Spy bọc object thật để ghi lại cuộc gọi. Over-mocking là đoạn code mock mọi hàm nội bộ khiến test dễ vỡ khi refactor.',
        'Ở phần 2, trước tiên kéo slider lên ≥ 95% để quan sát giờ dev tăng vọt (Diminishing Returns), sau đó đặt lại mục tiêu về vùng tối ưu 80%–90%.',
        'Ở phần 3, hoàn thành tuần tự từng bước: (1) Viết test FAIL trước (RED) → (2) Code tối giản qua test (GREEN) → (3) Tách hằng số làm sạch code giữ test xanh (REFACTOR).',
      ]}
      missions={[
        {
          id: 'be3-1',
          label: `Ghép đúng 4/4 Test Doubles (${correctDoubles}/4) & gắn cờ đúng Over-mocking`,
          done: mission1Done,
        },
        {
          id: 'be3-2',
          label: `Khảo sát vùng chi phí tăng vọt (≥ 95%) rồi chọn vùng tối ưu 80–90% (hiện: ${coverage}%)`,
          done: mission2Done,
        },
        {
          id: 'be3-3',
          label: `Hoàn thành đủ 3 bước TDD Red → Green → Refactor (${tddProgress}/3)`,
          done: mission3Done,
        },
      ]}
    >
      <div className="space-y-6">
        {/* SECTION 1: Test Doubles Workbench + Over-mocking */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5">
          <div className="space-y-3">
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <FlaskConical className="h-4 w-4 text-indigo-600" /> 1A. Ghép đúng 4 Loại Test Doubles (Stub, Mock, Fake, Spy) — Đúng {correctDoubles}/4
            </h3>
            <div className="grid gap-3 md:grid-cols-2">
              {DOUBLE_SCENARIOS.map((s) => {
                const picked = pickedDoubles[s.id];
                return (
                  <div key={s.id} className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 space-y-2.5 flex flex-col justify-between">
                    <div className="text-xs font-semibold text-slate-800 dark:text-slate-100">{s.text}</div>
                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-1.5">
                        {(['Stub', 'Mock', 'Fake', 'Spy'] as TestDoubleType[]).map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setPickedDoubles((prev) => ({ ...prev, [s.id]: type }))}
                            className={`flex-1 rounded-lg py-1.5 px-2 text-[11px] font-bold transition-all ${
                              picked === type
                                ? type === s.correct
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-rose-600 text-white'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                      {picked && (
                        <div className={`text-[11px] ${picked === s.correct ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-600 dark:text-rose-400'}`}>
                          {s.why}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 1B: Over-mocking Code Smell */}
          <div className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                <AlertTriangle className="h-4 w-4" /> 1B. Bắt bệnh Code Smell: Chọn đoạn test mắc lỗi Over-mocking
              </h4>
              {flaggedOvermock === 'B' && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 dark:bg-emerald-950 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Đã gắn cờ chuẩn xác
                </span>
              )}
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <button
                type="button"
                onClick={() => setFlaggedOvermock('A')}
                className={`rounded-xl border p-3.5 text-left space-y-2 transition-all ${
                  flaggedOvermock === 'A'
                    ? 'border-rose-400 bg-rose-50/50 dark:bg-rose-950/20'
                    : 'border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                }`}
              >
                <div className="text-xs font-bold text-slate-900 dark:text-white">Đoạn Test A — Behavior-oriented (Dùng Fake Repo)</div>
                <pre className="rounded-lg bg-slate-900 text-slate-100 p-2.5 text-[11px] font-mono overflow-x-auto">
{`const repo = new InMemoryOrderRepo();
const service = new OrderService(repo);
const order = await service.placeOrder(cart);
expect(order.status).toBe('CONFIRMED');
expect(repo.findById(order.id)).toBeDefined();`}
                </pre>
                {flaggedOvermock === 'A' && (
                  <p className="text-[11px] text-rose-600 font-medium">
                    Chưa đúng! Đoạn A kiểm thử hành vi đầu ra công khai (public outcome) với Fake repo — refactor bên trong không làm vỡ test.
                  </p>
                )}
              </button>

              <button
                type="button"
                onClick={() => setFlaggedOvermock('B')}
                className={`rounded-xl border p-3.5 text-left space-y-2 transition-all ${
                  flaggedOvermock === 'B'
                    ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20 ring-1 ring-emerald-500'
                    : 'border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                }`}
              >
                <div className="text-xs font-bold text-slate-900 dark:text-white">Đoạn Test B — Mock chi tiết triển khai nội bộ</div>
                <pre className="rounded-lg bg-slate-900 text-slate-100 p-2.5 text-[11px] font-mono overflow-x-auto">
{`jest.spyOn(service, '_validateStep1').mockReturnValue(true);
jest.spyOn(service, '_sortItemsInternal').mockReturnValue([]);
jest.spyOn(Array.prototype, 'reduce').mockReturnValue(100);
expect(service._validateStep1).toHaveBeenCalledBefore(
  service._sortItemsInternal
);`}
                </pre>
                {flaggedOvermock === 'B' && (
                  <p className="text-[11px] text-emerald-700 dark:text-emerald-300 font-medium">
                    Chính xác! Đây là Over-mocking điển hình: test khóa chặt vào tên hàm private & thứ tự gọi nội bộ, đổi cấu trúc code một chút là test đỏ hàng loạt dù nghiệp vụ vẫn đúng!
                  </p>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* SECTION 2: Test Coverage Diminishing Returns Simulator */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <TrendingUp className="h-4 w-4 text-emerald-600" /> 2. Mô phỏng Chi phí Test Coverage (50% → 100%) — Diminishing Returns
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Kéo slider lên 95–100% để thấy chi phí giờ dev tăng dựng đứng, sau đó chọn lại điểm dừng tối ưu trong vùng <strong>80–90%</strong>.
              </p>
            </div>

            <span
              className={`rounded-full px-3 py-1 text-xs font-bold ${
                inSweetSpot
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                  : inDiminishingZone
                  ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                  : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
              }`}
            >
              {inSweetSpot
                ? 'Vùng tối ưu (Sweet Spot 80–90%)'
                : inDiminishingZone
                ? 'Diminishing Returns — Chi phí tăng vọt!'
                : 'Rủi ro hồi quy cao (< 80%)'}
            </span>
          </div>

          <div className="grid gap-4 lg:grid-cols-2 items-center">
            <div className="space-y-4">
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 p-4 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-bold">
                  <label htmlFor="be3-cov-slider" className="text-slate-700 dark:text-slate-200">
                    Mục tiêu Test Coverage:
                  </label>
                  <span className="font-mono text-base font-extrabold text-indigo-600 dark:text-indigo-400">
                    {coverage}%
                  </span>
                </div>
                <input
                  id="be3-cov-slider"
                  type="range"
                  min={50}
                  max={100}
                  step={1}
                  value={coverage}
                  onChange={(e) => handleCoverageChange(Number(e.target.value))}
                  className="w-full accent-indigo-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-400">
                  <span>50%</span>
                  <span>70%</span>
                  <span className="text-emerald-600 font-bold">80–90% (Tối ưu)</span>
                  <span className="text-rose-600 font-bold">100%</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3">
                  <div className="text-[11px] font-semibold text-slate-500">Chi phí viết & bảo trì test</div>
                  <div className={`mt-1 font-mono text-xl font-extrabold ${inDiminishingZone ? 'text-rose-600' : 'text-slate-900 dark:text-white'}`}>
                    {devHours} giờ dev
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    {coverage >= 95
                      ? 'Phải test cả getter/setter và nhánh ngoại lệ hiếm gặp.'
                      : coverage >= 80
                      ? 'Cân bằng tốt giữa tốc độ giao hàng và an toàn.'
                      : 'Nhanh nhưng dễ lọt bug ở các luồng nghiệp vụ chính.'}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3">
                  <div className="text-[11px] font-semibold text-slate-500">Tỷ lệ Bug nghiêm trọng phát hiện</div>
                  <div className="mt-1 font-mono text-xl font-extrabold text-emerald-600">{bugsCaught}%</div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    Từ 90% → 100% tốn thêm gần gấp đôi giờ dev nhưng chỉ bắt thêm ~2% bug!
                  </div>
                </div>
              </div>
            </div>

            {/* SVG Dual Curve */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4">
              <div className="text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">
                Đường cong Giờ Dev vs Tỷ lệ Bắt Bug
              </div>
              <svg viewBox="0 0 310 132" className="w-full h-40">
                {/* Optimal 80-90% shaded band */}
                <rect
                  x={mapCovX(80)}
                  y="14"
                  width={mapCovX(90) - mapCovX(80)}
                  height="98"
                  fill="#10b981"
                  fillOpacity="0.14"
                />
                <text x={mapCovX(81)} y="26" className="fill-emerald-700 dark:fill-emerald-400 text-[8px] font-bold">
                  80–90%
                </text>

                {/* Axes */}
                <line x1="34" y1="14" x2="34" y2="112" stroke="currentColor" className="text-slate-300 dark:text-slate-700" strokeWidth="1" />
                <line x1="34" y1="112" x2="294" y2="112" stroke="currentColor" className="text-slate-300 dark:text-slate-700" strokeWidth="1" />

                {/* Axis labels */}
                <text x="6" y="20" className="fill-slate-400 text-[8px] font-mono">120h</text>
                <text x="10" y="66" className="fill-slate-400 text-[8px] font-mono">60h</text>
                <text x="18" y="114" className="fill-slate-400 text-[8px] font-mono">0</text>
                <text x="32" y="125" className="fill-slate-400 text-[8px] font-mono">50%</text>
                <text x={mapCovX(80) - 8} y="125" className="fill-emerald-600 text-[8px] font-mono font-bold">80%</text>
                <text x={mapCovX(90) - 4} y="125" className="fill-emerald-600 text-[8px] font-mono font-bold">90%</text>
                <text x="274" y="125" className="fill-rose-500 text-[8px] font-mono font-bold">100%</text>

                {/* Curves */}
                <polyline fill="none" stroke="#10b981" strokeWidth="2.4" points={bugPoints} />
                <polyline fill="none" stroke="#f43f5e" strokeWidth="2.4" points={costPoints} />

                {/* Cursor line */}
                <line
                  x1={mapCovX(coverage)}
                  y1="14"
                  x2={mapCovX(coverage)}
                  y2="112"
                  stroke="#6366f1"
                  strokeWidth="1.4"
                  strokeDasharray="3 2"
                />
                <circle cx={mapCovX(coverage)} cy={mapHoursY(devHours)} r="4.5" fill="#f43f5e" />
                <circle cx={mapCovX(coverage)} cy={mapBugsY(bugsCaught)} r="4.5" fill="#10b981" />
              </svg>
              <div className="flex items-center justify-center gap-4 text-[11px] font-semibold">
                <span className="inline-flex items-center gap-1.5 text-rose-600">
                  <span className="h-2 w-4 rounded-full bg-rose-500" /> Chi phí giờ dev
                </span>
                <span className="inline-flex items-center gap-1.5 text-emerald-600">
                  <span className="h-2 w-4 rounded-full bg-emerald-500" /> % Bug bắt được
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 3: Interactive TDD Red-Green-Refactor Studio */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <Code2 className="h-4 w-4 text-indigo-600" /> 3. TDD Red → Green → Refactor Studio: <code className="font-mono text-indigo-600 dark:text-indigo-400">calculatePizzaDiscount(items, isVip)</code>
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Chọn đúng hành động ở từng pha để đưa bộ test đi trọn vòng lặp TDD.
              </p>
            </div>

            <div className="flex items-center gap-1.5 text-[11px] font-bold">
              {(['RED', 'GREEN', 'REFACTOR'] as const).map((label, idx) => {
                const done = tddProgress > idx;
                const current = tddProgress === idx;
                return (
                  <span
                    key={label}
                    className={`rounded-full px-2.5 py-1 ${
                      done
                        ? 'bg-emerald-600 text-white'
                        : current
                        ? idx === 0
                          ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300 ring-1 ring-rose-400'
                          : idx === 1
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 ring-1 ring-emerald-400'
                          : 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 ring-1 ring-indigo-400'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                    }`}
                  >
                    {idx + 1}. {label} {done ? '✓' : ''}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {/* Step choices */}
            <div className="space-y-3">
              {TDD_STAGES.map((stage, stageIdx) => {
                const locked = tddProgress < stageIdx;
                const completedStage = tddProgress > stageIdx;
                const pickedId = tddSelected[stageIdx];
                const pickedObj = stage.options.find((o) => o.id === pickedId);

                return (
                  <div
                    key={stage.stage}
                    className={`rounded-xl border p-3.5 space-y-2 transition-all ${
                      locked
                        ? 'border-slate-200/70 dark:border-slate-800 opacity-50'
                        : completedStage
                        ? 'border-emerald-300 bg-emerald-50/30 dark:border-emerald-800 dark:bg-emerald-950/15'
                        : 'border-indigo-300 dark:border-indigo-800 bg-slate-50/70 dark:bg-slate-800/40'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-bold text-slate-900 dark:text-white">
                      <span>{stage.title}</span>
                      {completedStage && <CheckCircle2 className="h-4 w-4 text-emerald-600" />}
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400">{stage.instruction}</p>

                    {!locked && (
                      <div className="space-y-1.5 pt-1">
                        {stage.options.map((opt) => {
                          const selected = pickedId === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              disabled={completedStage && !selected}
                              onClick={() => handleTddPick(stageIdx, opt)}
                              className={`w-full rounded-lg border px-3 py-2 text-left text-[11px] font-medium transition-all ${
                                selected
                                  ? opt.isCorrect
                                    ? 'border-emerald-500 bg-emerald-600 text-white font-semibold'
                                    : 'border-rose-400 bg-rose-600 text-white font-semibold'
                                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-indigo-400 disabled:opacity-50'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {pickedObj && (
                      <div
                        className={`text-[11px] font-medium pt-1 ${
                          pickedObj.isCorrect ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        {pickedObj.feedback}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Live Code & Test Runner Output */}
            <div className="space-y-3 flex flex-col">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 text-slate-100 p-4 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 border-b border-slate-800 pb-2">
                    <span>pizzaDiscount.ts</span>
                    <span
                      className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                        preview.status === 'RED'
                          ? 'bg-rose-600 text-white'
                          : preview.status === 'GREEN' || preview.status === 'REFACTORED'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {preview.status}
                    </span>
                  </div>
                  <pre className="text-[11px] font-mono leading-relaxed overflow-x-auto text-emerald-200">
                    {preview.code}
                  </pre>
                </div>

                <div className="rounded-lg border border-slate-800 bg-slate-900 p-3 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase text-slate-400">
                    <Terminal className="h-3.5 w-3.5 text-indigo-400" /> Test Runner Console
                  </div>
                  <pre
                    className={`text-[11px] font-mono whitespace-pre-wrap leading-relaxed ${
                      preview.status === 'RED'
                        ? 'text-rose-400'
                        : preview.status === 'GREEN' || preview.status === 'REFACTORED'
                        ? 'text-emerald-400'
                        : 'text-slate-400'
                    }`}
                  >
                    {preview.terminal}
                  </pre>
                </div>
              </div>

              {tddProgress === 3 && (
                <div className="flex items-center justify-between rounded-xl border border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30 p-3 text-xs text-emerald-800 dark:text-emerald-200">
                  <span className="font-semibold">Chu trình TDD hoàn tất! Bạn đã giữ 3/3 test xanh xuyên suốt bước Refactor.</span>
                  <button
                    type="button"
                    onClick={() => {
                      setTddProgress(0);
                      setTddSelected({});
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-700 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 shrink-0"
                  >
                    <RefreshCw className="h-3 w-3" /> Chạy lại TDD
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </LabShell>
  );
};
