import React, { useEffect, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Bug,
  CheckCircle2,
  FileCode2,
  RotateCcw,
  ShieldAlert,
  Terminal,
  TrendingUp,
} from 'lucide-react';
import { LabMission, LabShell } from '../../labs/LabShell';

interface Props {
  isCompleted: boolean;
  onComplete: () => void;
}

interface BugFixOption {
  id: string;
  label: string;
  code: string;
  correct: boolean;
  feedback: string;
}

interface BugScenario {
  id: string;
  title: string;
  tag: string;
  badCode: string;
  problem: string;
  options: BugFixOption[];
}

const BUG_SCENARIOS: BugScenario[] = [
  {
    id: 'error-swallowing',
    title: 'Bug #1: Error Swallowing (Nuốt lỗi im lặng)',
    tag: 'catch (e) {}',
    badCode: `async function chargeOrder(orderId: string, amount: number) {\n  try {\n    await paymentGateway.charge(orderId, amount);\n  } catch (e) {\n    // Bỏ qua cho đỡ crash app\n  }\n  return { status: 'PAID' };\n}`,
    problem:
      'Khối catch rỗng che giấu hoàn toàn lỗi thanh toán, hệ thống vẫn trả về PAID khiến thất thoát doanh thu và không có bất kỳ dấu vết nào trong log.',
    options: [
      {
        id: 'swallow-console',
        label: 'Chỉ console.log(e) rồi vẫn trả về PAID',
        code: `catch (e) {\n  console.log(e);\n}\nreturn { status: 'PAID' };`,
        correct: false,
        feedback:
          'Chưa đạt: Khách vẫn nhận trạng thái PAID giả mạo dù thanh toán thất bại — dữ liệu đơn hàng bị sai lệch nghiêm trọng.',
      },
      {
        id: 'swallow-proper',
        label: 'Structured log kèm context + ném lỗi nghiệp vụ rõ ràng',
        code: `catch (err) {\n  logger.error({ event: 'PAYMENT_FAILED', orderId, err: err.message });\n  throw new PaymentGatewayError('Thanh toán thất bại, vui lòng thử lại', { cause: err });\n}`,
        correct: true,
        feedback:
          'Chính xác! Ghi log có cấu trúc kèm orderId và ném lỗi tường minh để tầng API trả HTTP 502/402 đúng ngữ nghĩa.',
      },
      {
        id: 'swallow-ignore-null',
        label: 'Trả về null để caller tự đoán',
        code: `catch (e) {\n  return null;\n}`,
        correct: false,
        feedback:
          'Chưa đạt: Trả về null không có log và dễ gây NullPointerException/TypeError mơ hồ ở các tầng phía trên.',
      },
    ],
  },
  {
    id: 'pii-leak',
    title: 'Bug #2: Log lộ Password & Token (PII Exposure)',
    tag: 'Security / Compliance',
    badCode: `app.post('/api/login', (req, res) => {\n  logger.info('Login request received', {\n    email: req.body.email,\n    password: req.body.password,\n    authToken: req.headers.authorization,\n  });\n});`,
    problem:
      'Ghi thẳng mật khẩu plaintext và Bearer Token vào log đẩy lên ELK/Kibana làm lộ thông tin nhạy cảm cho bất kỳ ai có quyền đọc log.',
    options: [
      {
        id: 'pii-mask',
        label: 'Redact / loại bỏ password & token, chỉ log requestId + email đã che',
        code: `logger.info({\n  event: 'LOGIN_ATTEMPT',\n  requestId: req.id,\n  emailMasked: maskEmail(req.body.email),\n  password: '[REDACTED]',\n});`,
        correct: true,
        feedback:
          'Chính xác! Tuyệt đối không log mật khẩu, JWT hay thẻ tín dụng; dùng mask/redaction và correlation requestId để truy vết an toàn.',
      },
      {
        id: 'pii-debug',
        label: 'Đổi logger.info sang logger.debug để giấu bớt',
        code: `logger.debug('Login payload', req.body, req.headers.authorization);`,
        correct: false,
        feedback:
          'Chưa đạt: Khi bật DEBUG lúc sự cố production, mật khẩu và token vẫn bị rò rỉ nguyên vẹn vào hệ thống log.',
      },
      {
        id: 'pii-base64',
        label: 'Encode Base64 cho password trước khi ghi log',
        code: `logger.info({ pwd: Buffer.from(req.body.password).toString('base64') });`,
        correct: false,
        feedback:
          'Chưa đạt: Base64 không phải mã hóa — bất kỳ ai cũng giải mã ngược về mật khẩu gốc trong 1 giây.',
      },
    ],
  },
  {
    id: 'missing-retry-fallback',
    title: 'Bug #3: Thiếu Retry + Fallback khi gọi Upstream',
    tag: 'Resilience',
    badCode: `async function getRecommendedPizzas(userId: string) {\n  // Gọi 1 lần duy nhất, gặp timeout 200ms là sập luôn trang chủ\n  return await recoService.fetchForUser(userId);\n}`,
    problem:
      'Dịch vụ gợi ý phụ bị chập chờn mạng thoáng qua nhưng không có Retry (Exponential Backoff) và không có Fallback nên làm chết cả trang đặt hàng.',
    options: [
      {
        id: 'retry-infinite',
        label: 'Dùng vòng lặp while(true) retry liên tục không nghỉ',
        code: `while (true) {\n  try { return await recoService.fetchForUser(userId); } catch {}\n}`,
        correct: false,
        feedback:
          'Nguy hiểm: Infinite retry không backoff gây Retry Storm (tự DDoS dịch vụ của chính mình) và treo thread vô hạn.',
      },
      {
        id: 'retry-fallback',
        label: 'Retry có giới hạn (Exponential Backoff + Jitter) + Graceful Fallback',
        code: `try {\n  return await retryWithBackoff(() => recoService.fetchForUser(userId), { retries: 3, baseMs: 150 });\n} catch (err) {\n  logger.warn({ event: 'RECO_FALLBACK', userId, err: err.message });\n  return cachedBestSellers; // Graceful Fallback\n}`,
        correct: true,
        feedback:
          'Chính xác! Bounded Exponential Backoff vượt qua lỗi mạng thoáng qua, còn Graceful Fallback giữ trang chủ hoạt động mượt mà với danh sách Best Sellers.',
      },
      {
        id: 'retry-timeout-60s',
        label: 'Tăng timeout lên 60 giây để chờ dịch vụ tỉnh lại',
        code: `return await recoService.fetchForUser(userId, { timeoutMs: 60000 });`,
        correct: false,
        feedback:
          'Chưa đạt: Treo kết nối 60 giây làm cạn sạch worker/connection pool và khiến trải nghiệm người dùng cực tệ.',
      },
    ],
  },
];

interface RawLogSample {
  id: string;
  label: string;
  lines: string[];
  parsed: {
    timestamp: string;
    level: string;
    service: string;
    request_id: string;
    exception_type: string;
    message: string;
    stack_trace: string;
  };
}

const PYTHON_LOG_SAMPLES: RawLogSample[] = [
  {
    id: 'py-value-error',
    label: 'Python ValueError (Order Service)',
    lines: [
      '2026-11-18T19:42:11.304Z [ERROR] order-service req=9a7c2f10-4b3e-4d1a-8f02-11c4d9e801ab - Failed to price pizza order',
      'Traceback (most recent call last):',
      '  File "/app/services/pricing.py", line 84, in calculate_total',
      '    raise ValueError("Invalid pizza_id=9999: not found in catalog")',
      'ValueError: Invalid pizza_id=9999: not found in catalog',
    ],
    parsed: {
      timestamp: '2026-11-18T19:42:11.304Z',
      level: 'ERROR',
      service: 'order-service',
      request_id: '9a7c2f10-4b3e-4d1a-8f02-11c4d9e801ab',
      exception_type: 'ValueError',
      message: 'Failed to price pizza order',
      stack_trace:
        'Traceback (most recent call last):\\n  File "/app/services/pricing.py", line 84, in calculate_total\\n    raise ValueError("Invalid pizza_id=9999: not found in catalog")\\nValueError: Invalid pizza_id=9999: not found in catalog',
    },
  },
  {
    id: 'py-timeout-error',
    label: 'Python TimeoutError (Payment Worker)',
    lines: [
      '2026-11-18T19:45:02.819Z [ERROR] payment-worker req=3e81a6b4-77c2-490e-9a4d-55f802cc712e - Gateway timeout after 3000ms',
      'Traceback (most recent call last):',
      '  File "/app/clients/stripe_client.py", line 47, in charge_card',
      '    resp = session.post(url, timeout=3.0)',
      'requests.exceptions.ReadTimeout: HTTPSConnectionPool(host="api.stripe.com"): Read timed out.',
    ],
    parsed: {
      timestamp: '2026-11-18T19:45:02.819Z',
      level: 'ERROR',
      service: 'payment-worker',
      request_id: '3e81a6b4-77c2-490e-9a4d-55f802cc712e',
      exception_type: 'requests.exceptions.ReadTimeout',
      message: 'Gateway timeout after 3000ms',
      stack_trace:
        'Traceback (most recent call last):\\n  File "/app/clients/stripe_client.py", line 47, in charge_card\\n    resp = session.post(url, timeout=3.0)\\nrequests.exceptions.ReadTimeout: HTTPSConnectionPool(host="api.stripe.com"): Read timed out.',
    },
  },
];

const ROLLOUT_STAGES = [0, 10, 50, 100] as const;
type RolloutStage = (typeof ROLLOUT_STAGES)[number];

export const BeLab5ErrorElkRollout: React.FC<Props> = ({ isCompleted, onComplete }) => {
  // Section 1: Bug Fixer
  const [selectedFixes, setSelectedFixes] = useState<Record<string, string>>({});

  // Section 2: ELK Grok Parser
  const [selectedSampleId, setSelectedSampleId] = useState<string>(PYTHON_LOG_SAMPLES[0].id);
  const [multilineEnabled, setMultilineEnabled] = useState(false);
  const [grokEnabled, setGrokEnabled] = useState(false);

  // Section 3: Gradual Rollout
  const [stage, setStage] = useState<RolloutStage>(0);
  const [visited10, setVisited10] = useState(false);
  const [visited50, setVisited50] = useState(false);
  const [spikeActive, setSpikeActive] = useState(false);
  const [spikeInjectedOnce, setSpikeInjectedOnce] = useState(false);
  const [rolledBackSafely, setRolledBackSafely] = useState(false);
  const [rolloutLog, setRolloutLog] = useState<string[]>([
    'Khởi tạo: 100% traffic đang chạy ổn định trên v1.4 (Stable).',
  ]);

  const fixedBugCount = BUG_SCENARIOS.filter((b) => {
    const picked = selectedFixes[b.id];
    return b.options.some((o) => o.id === picked && o.correct);
  }).length;

  const activeSample =
    PYTHON_LOG_SAMPLES.find((s) => s.id === selectedSampleId) ?? PYTHON_LOG_SAMPLES[0];

  const missions: LabMission[] = [
    {
      id: 'fix-3-bugs',
      label: 'Sửa đúng cả 3 anti-pattern: Error Swallowing, PII Log Leak và Retry + Fallback',
      done: fixedBugCount === BUG_SCENARIOS.length,
    },
    {
      id: 'elk-grok',
      label: 'Bật đồng thời multiline codec + Grok filter để parse log Python thành JSON chuẩn ELK',
      done: multilineEnabled && grokEnabled,
    },
    {
      id: 'gradual-rollback',
      label: 'Rollout qua 10% → 50%, mô phỏng 500 Error Spike ở 50% và Rollback về 0% kịp thời',
      done: visited10 && visited50 && spikeInjectedOnce && rolledBackSafely,
    },
  ];

  const allDone = missions.every((m) => m.done);

  useEffect(() => {
    if (allDone && !isCompleted) {
      onComplete();
    }
  }, [allDone, isCompleted, onComplete]);

  const handleStageChange = (nextStage: RolloutStage) => {
    setStage(nextStage);
    if (nextStage === 10) {
      setVisited10(true);
      setRolloutLog((prev) => [
        `Tăng Canary lên 10% (v1.5): Error rate 0.12%, p99 48ms — Khỏe mạnh.`,
        ...prev.slice(0, 5),
      ]);
    } else if (nextStage === 50) {
      setVisited50(true);
      setRolloutLog((prev) => [
        `Mở rộng rollout lên 50% (v1.5): 5.000/10.000 users đang dùng phiên bản mới.`,
        ...prev.slice(0, 5),
      ]);
    } else if (nextStage === 100) {
      if (spikeActive) {
        setRolloutLog((prev) => [
          `CẢNH BÁO: Tăng lên 100% khi đang có 500 Spike khiến 10.000/10.000 users bị ảnh hưởng! Hãy Rollback về 0%!`,
          ...prev.slice(0, 5),
        ]);
      } else {
        setRolloutLog((prev) => [
          `Đẩy 100% traffic sang v1.5.`,
          ...prev.slice(0, 5),
        ]);
      }
    } else {
      setSpikeActive(false);
      setRolloutLog((prev) => [
        `Đưa traffic về 0% v1.5 (100% v1.4 Stable).`,
        ...prev.slice(0, 5),
      ]);
    }
  };

  const handleInjectSpike = () => {
    if (stage < 50) {
      setStage(50);
      setVisited50(true);
    }
    setSpikeActive(true);
    setSpikeInjectedOnce(true);
    setRolloutLog((prev) => [
      `ALERT [SEV-1]: Phát hiện 500 Internal Server Error tăng vọt lên 18.4% trên v1.5! Cần Rollback khẩn cấp!`,
      ...prev.slice(0, 5),
    ]);
  };

  const handleRollback = () => {
    setStage(0);
    setSpikeActive(false);
    if (spikeInjectedOnce) {
      setRolledBackSafely(true);
    }
    setRolloutLog((prev) => [
      `ROLLBACK THÀNH CÔNG về 0% (v1.4 Stable): 5xx giảm về 0.10%, Blast Radius = 0 users!`,
      ...prev.slice(0, 5),
    ]);
  };

  const handleReset = () => {
    setSelectedFixes({});
    setSelectedSampleId(PYTHON_LOG_SAMPLES[0].id);
    setMultilineEnabled(false);
    setGrokEnabled(false);
    setStage(0);
    setVisited10(false);
    setVisited50(false);
    setSpikeActive(false);
    setSpikeInjectedOnce(false);
    setRolledBackSafely(false);
    setRolloutLog(['Khởi tạo: 100% traffic đang chạy ổn định trên v1.4 (Stable).']);
  };

  const totalActiveUsers = 10000;
  const blastRadiusUsers = spikeActive ? Math.round((totalActiveUsers * stage) / 100) : 0;
  const errorRate = spikeActive ? (stage === 100 ? 34.2 : 18.4) : stage === 0 ? 0.1 : 0.14;
  const p99Latency = spikeActive ? (stage === 100 ? 1820 : 1240) : 48;

  const renderElkOutput = () => {
    if (!multilineEnabled && !grokEnabled) {
      return JSON.stringify(
        activeSample.lines.map((line, idx) => ({
          _doc_index: idx + 1,
          '@timestamp': '2026-11-18T19:42:12.001Z',
          message: line,
          tags: ['_unparsed_fragment'],
        })),
        null,
        2
      );
    }
    if (multilineEnabled && !grokEnabled) {
      return JSON.stringify(
        {
          _doc_count: 1,
          '@timestamp': '2026-11-18T19:42:12.001Z',
          message: activeSample.lines.join('\n'),
          tags: ['multiline_merged', '_needs_grok_parsing'],
        },
        null,
        2
      );
    }
    if (!multilineEnabled && grokEnabled) {
      return JSON.stringify(
        activeSample.lines.map((line, idx) =>
          idx === 0
            ? {
                _doc_index: 1,
                timestamp: activeSample.parsed.timestamp,
                level: activeSample.parsed.level,
                service: activeSample.parsed.service,
                request_id: activeSample.parsed.request_id,
                message: activeSample.parsed.message,
              }
            : {
                _doc_index: idx + 1,
                message: line,
                tags: ['_grokparsefailure_orphan_stack_line'],
              }
        ),
        null,
        2
      );
    }
    return JSON.stringify(
      {
        _index: 'pizza-backend-logs-2026.11.18',
        _doc_count: 1,
        status: 'ELASTICSEARCH_READY',
        ...activeSample.parsed,
      },
      null,
      2
    );
  };

  const getExportMarkdown = () => {
    const fixedSummary = BUG_SCENARIOS.map((b) => {
      const correctOpt = b.options.find((o) => o.correct);
      return `### ${b.title}\n\`\`\`ts\n${correctOpt?.code ?? ''}\n\`\`\``;
    }).join('\n\n');

    return `# BE Lab 5 — Error Recovery, ELK Grok Filter & Gradual Rollout\n\n## 1. 3 Bản vá Anti-pattern Xử lý lỗi\n${fixedSummary}\n\n## 2. Cấu hình Logstash (Multiline + Grok)\n\`\`\`conf\ninput {\n  file {\n    path => "/var/log/pizza/*.log"\n    codec => multiline {\n      pattern => "^%{TIMESTAMP_ISO8601}"\n      negate => true\n      what => "previous"\n    }\n  }\n}\nfilter {\n  grok {\n    match => { "message" => "%{TIMESTAMP_ISO8601:timestamp} \\[%{LOGLEVEL:level}\\] %{DATA:service} req=%{UUID:request_id} - %{GREEDYDATA:message}" }\n  }\n}\n\`\`\`\n\n### JSON Output chuẩn Elasticsearch\n\`\`\`json\n${JSON.stringify(activeSample.parsed, null, 2)}\n\`\`\`\n\n## 3. Chiến lược Gradual Rollout & Rollback\n- Lộ trình: 0% → 10% (Canary) → 50% → 100%\n- Trạng thái hiện tại: ${stage}% v1.5 | Đã thực hành Rollback an toàn: ${rolledBackSafely ? 'Có' : 'Chưa'}\n`;
  };

  return (
    <LabShell
      title="BE Lab 5: Error Recovery, ELK Grok Filter & Gradual Rollout Lab"
      subtitle="Chương 7 — Khắc phục 3 anti-pattern xử lý lỗi kinh điển, cấu hình Logstash multiline + Grok cho Python stack trace và vận hành Rollout/Rollback an toàn."
      missions={missions}
      hints={[
        'Phần 1: Chọn cách sửa có structured log + ném lỗi tường minh (Bug #1), redact mật khẩu/token (Bug #2), và Retry có giới hạn + Graceful Fallback (Bug #3).',
        'Phần 2: Bật cả hai nút "Multiline Codec" và "Grok Pattern" để gộp stack trace Python thành 1 JSON document đầy đủ trường.',
        'Phần 3: Chuyển traffic qua 10% rồi 50%, bấm "Inject 500 Error Spike ở 50%", sau đó bấm nút đỏ "ROLLBACK KHẨN CẤP VỀ 0%".',
      ]}
      isCompleted={isCompleted}
      onReset={handleReset}
      exportFilename="be_lab5_error_elk_rollout.md"
      getExportMarkdown={getExportMarkdown}
    >
      <div className="space-y-6">
        {/* Section 1: Code Bug Fixer */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Bug className="w-5 h-5 text-rose-500" />
              <h3 className="font-bold text-slate-900 dark:text-white">
                1. Code Bug Fixer: Sửa 3 Anti-Pattern Xử Lý Lỗi ({fixedBugCount}/{BUG_SCENARIOS.length})
              </h3>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
              Error Recovery & Security
            </span>
          </div>

          <div className="space-y-4">
            {BUG_SCENARIOS.map((bug) => {
              const pickedId = selectedFixes[bug.id];
              const pickedOpt = bug.options.find((o) => o.id === pickedId);
              return (
                <div
                  key={bug.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/40 p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="font-bold text-sm text-slate-900 dark:text-white">{bug.title}</div>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300">
                      {bug.tag}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{bug.problem}</p>

                  <pre className="rounded-xl bg-slate-900 text-rose-200 p-3 text-xs font-mono overflow-x-auto border border-rose-500/30">
                    <code>{bug.badCode}</code>
                  </pre>

                  <div className="grid gap-2 sm:grid-cols-3">
                    {bug.options.map((opt) => {
                      const active = pickedId === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSelectedFixes((prev) => ({ ...prev, [bug.id]: opt.id }))}
                          className={`text-left p-3 rounded-xl border text-xs font-semibold transition-all ${
                            active
                              ? opt.correct
                                ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                                : 'bg-rose-600 text-white border-rose-600 shadow-sm'
                              : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-400'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>

                  {pickedOpt && (
                    <div
                      className={`rounded-xl p-3 text-xs space-y-2 border ${
                        pickedOpt.correct
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                          : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200'
                      }`}
                    >
                      <div className="font-bold flex items-center gap-1.5">
                        {pickedOpt.correct ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                        )}
                        {pickedOpt.feedback}
                      </div>
                      <pre className="rounded-lg bg-slate-900 text-emerald-200 p-2.5 text-[11px] font-mono overflow-x-auto">
                        <code>{pickedOpt.code}</code>
                      </pre>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Section 2: Logstash Grok Live Parser */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Terminal className="w-5 h-5 text-indigo-500" />
              <h3 className="font-bold text-slate-900 dark:text-white">
                2. Logstash Grok Live Parser (Python Stack Trace → ELK JSON)
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {PYTHON_LOG_SAMPLES.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => setSelectedSampleId(sample.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                    selectedSampleId === sample.id
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {sample.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => setMultilineEnabled((v) => !v)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                multilineEnabled
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600'
              }`}
            >
              {multilineEnabled ? '✓ Multiline Codec: ON' : 'Bật Multiline Codec (Gộp Stack Trace)'}
            </button>
            <button
              type="button"
              onClick={() => setGrokEnabled((v) => !v)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                grokEnabled
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600'
              }`}
            >
              {grokEnabled ? '✓ Grok Filter: ON' : 'Bật Grok Pattern (Tách trường JSON)'}
            </button>
            <div className="ml-auto text-xs font-semibold">
              {multilineEnabled && grokEnabled ? (
                <span className="text-emerald-600 dark:text-emerald-400">
                  ● 1 Document chuẩn — Sẵn sàng tạo Dashboard Kibana!
                </span>
              ) : (
                <span className="text-amber-600 dark:text-amber-400">
                  ● {!multilineEnabled ? 'Log đang bị xé làm 5 document rời rạc' : 'Thiếu Grok để tách level/service/request_id'}
                </span>
              )}
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <div className="space-y-3">
              <div>
                <div className="text-xs font-bold text-slate-500 uppercase mb-1.5 flex items-center gap-1.5">
                  <FileCode2 className="w-3.5 h-3.5" /> Raw Python Log Input (5 dòng)
                </div>
                <pre className="rounded-xl bg-slate-900 text-amber-200 p-3.5 text-[11px] font-mono overflow-x-auto leading-relaxed">
                  <code>{activeSample.lines.join('\n')}</code>
                </pre>
              </div>
              <div>
                <div className="text-xs font-bold text-slate-500 uppercase mb-1.5">
                  Logstash Pipeline Config (Active)
                </div>
                <pre className="rounded-xl bg-slate-900 text-sky-200 p-3.5 text-[11px] font-mono overflow-x-auto leading-relaxed">
                  <code>{`input {
  file {
    path => "/var/log/pizza/*.log"${
      multilineEnabled
        ? `
    codec => multiline {
      pattern => "^%{TIMESTAMP_ISO8601}"
      negate => true
      what => "previous"
    }`
        : '\n    # [!] Chưa bật multiline -> stack trace bị cắt rời từng dòng'
    }
  }
}
filter {${
                    grokEnabled
                      ? `
  grok {
    match => { "message" => "%{TIMESTAMP_ISO8601:timestamp} \\[%{LOGLEVEL:level}\\] %{DATA:service} req=%{UUID:request_id} - %{GREEDYDATA:message}" }
  }`
                      : '\n  # [!] Chưa bật grok -> không query/filter theo level hay request_id được'
                  }
}`}</code>
                </pre>
              </div>
            </div>

            <div className="flex flex-col">
              <div className="text-xs font-bold text-slate-500 uppercase mb-1.5">
                Elasticsearch / Kibana JSON Output
              </div>
              <pre
                className={`flex-1 rounded-xl p-3.5 text-[11px] font-mono overflow-x-auto leading-relaxed border ${
                  multilineEnabled && grokEnabled
                    ? 'bg-slate-950 text-emerald-300 border-emerald-500/40'
                    : 'bg-slate-950 text-slate-300 border-amber-500/30'
                }`}
              >
                <code>{renderElkOutput()}</code>
              </pre>
            </div>
          </div>
        </div>

        {/* Section 3: Gradual Rollout Controller */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-500" />
              <h3 className="font-bold text-slate-900 dark:text-white">
                3. Gradual Rollout Controller (Canary 10% → 50% → 100% & Rollback)
              </h3>
            </div>
            <span
              className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                spikeActive
                  ? 'bg-rose-600 text-white animate-pulse'
                  : rolledBackSafely
                    ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
              }`}
            >
              {spikeActive ? 'SEV-1: 500 ERROR SPIKE!' : rolledBackSafely ? 'Đã Rollback An Toàn' : `v1.5 Traffic: ${stage}%`}
            </span>
          </div>

          {/* Stage Selector + Incident Trigger */}
          <div className="flex flex-wrap items-center gap-2">
            {ROLLOUT_STAGES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => handleStageChange(s)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                  stage === s
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-400'
                }`}
              >
                {s === 0 ? '0% (v1.4 Stable)' : s === 10 ? '10% (Canary)' : `${s}% (v1.5)`}
              </button>
            ))}

            <button
              type="button"
              onClick={handleInjectSpike}
              disabled={spikeActive}
              className={`ml-auto px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border ${
                spikeActive
                  ? 'bg-rose-100 dark:bg-rose-950/40 text-rose-400 border-rose-200 dark:border-rose-900 cursor-not-allowed'
                  : 'bg-amber-500 hover:bg-amber-600 text-white border-amber-500'
              }`}
            >
              <ShieldAlert className="w-4 h-4" /> Inject 500 Error Spike ở 50%
            </button>
          </div>

          {/* Traffic Split Visual Bar */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-400">
              <span>v1.4 Stable: {100 - stage}%</span>
              <span>v1.5 Canary: {stage}%</span>
            </div>
            <div className="h-5 w-full rounded-full overflow-hidden bg-emerald-500/90 flex border border-slate-200 dark:border-slate-700">
              <div
                className="h-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${100 - stage}%` }}
              />
              <div
                className={`h-full transition-all duration-300 ${spikeActive ? 'bg-rose-600' : 'bg-indigo-500'}`}
                style={{ width: `${stage}%` }}
              />
            </div>
          </div>

          {/* Live Metrics */}
          <div className="grid gap-3 sm:grid-cols-3">
            <div
              className={`p-3.5 rounded-xl border ${
                spikeActive
                  ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800'
                  : 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-700'
              }`}
            >
              <div className="text-[11px] font-bold uppercase text-slate-500">HTTP 5xx Error Rate</div>
              <div
                className={`text-2xl font-extrabold mt-1 ${
                  spikeActive ? 'text-rose-600 dark:text-rose-400' : 'text-emerald-600 dark:text-emerald-400'
                }`}
              >
                {errorRate.toFixed(2)}%
              </div>
              <div className="text-[11px] text-slate-500">Ngưỡng cảnh báo SLO: &lt; 0.50%</div>
            </div>

            <div className="p-3.5 rounded-xl border bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-700">
              <div className="text-[11px] font-bold uppercase text-slate-500">Blast Radius (Users lỗi)</div>
              <div
                className={`text-2xl font-extrabold mt-1 ${
                  blastRadiusUsers > 0 ? 'text-rose-600 dark:text-rose-400' : 'text-slate-900 dark:text-white'
                }`}
              >
                {blastRadiusUsers.toLocaleString('vi-VN')} / 10.000
              </div>
              <div className="text-[11px] text-slate-500">
                {spikeActive ? 'Đang ảnh hưởng khách thật!' : 'Không có khách bị ảnh hưởng'}
              </div>
            </div>

            <div className="p-3.5 rounded-xl border bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-700">
              <div className="text-[11px] font-bold uppercase text-slate-500">p99 Latency</div>
              <div
                className={`text-2xl font-extrabold mt-1 ${
                  spikeActive ? 'text-amber-600 dark:text-amber-400' : 'text-indigo-600 dark:text-indigo-400'
                }`}
              >
                {p99Latency} ms
              </div>
              <div className="text-[11px] text-slate-500">Bình thường: ~45–60 ms</div>
            </div>
          </div>

          {/* Emergency Rollback Banner */}
          {spikeActive && (
            <div className="rounded-xl border-2 border-rose-500 bg-rose-50 dark:bg-rose-950/60 p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-0.5">
                <div className="text-sm font-extrabold text-rose-800 dark:text-rose-200 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" /> Phát hiện 500 Error Spike trên v1.5 — Blast Radius đang lan rộng!
                </div>
                <div className="text-xs text-rose-700 dark:text-rose-300">
                  Nhờ triển khai Gradual Rollout, bạn có thể ngắt toàn bộ traffic về v1.4 ngay lập tức mà không cần chờ rebuild code.
                </div>
              </div>
              <button
                type="button"
                onClick={handleRollback}
                className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold flex items-center gap-1.5 shadow-sm"
              >
                <RotateCcw className="w-4 h-4" /> ROLLBACK KHẨN CẤP VỀ 0%
              </button>
            </div>
          )}

          {/* Event Timeline */}
          <div className="rounded-xl bg-slate-900 text-slate-200 p-3.5 space-y-1.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-emerald-400" /> Rollout Incident Timeline
            </div>
            {rolloutLog.map((entry, i) => (
              <div key={i} className="text-xs font-mono text-slate-300">
                <span className="text-slate-500">[{rolloutLog.length - i}]</span> {entry}
              </div>
            ))}
          </div>

          {allDone && (
            <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 p-3.5 flex items-center gap-2 text-xs font-bold text-emerald-800 dark:text-emerald-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              Xuất sắc! Bạn đã hoàn thành toàn bộ BE Lab 5 — Error Recovery, ELK Grok & Gradual Rollout.
            </div>
          )}
        </div>
      </div>
    </LabShell>
  );
};
