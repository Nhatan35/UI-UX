import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Lock,
  Play,
  ShieldCheck,
  Terminal,
  Wrench,
  XCircle,
} from 'lucide-react';
import { LabShell } from '../../labs/LabShell';
import { downloadTextFile } from '../../../utils/exportMarkdown';

interface ApiLabProps {
  isCompleted: boolean;
  onComplete: () => void;
}

interface BugFixes {
  fixTrailingSlashAndOpId: boolean;
  restoreRarityField: boolean;
  fixHeadersAndExamples: boolean;
  addPriceConstraints: boolean;
}

type SecurityLogic = 'OR' | 'AND';

type GateStatus = 'idle' | 'running' | 'pass' | 'fail';

interface GateResult {
  id: string;
  gateNumber: number;
  name: string;
  tool: string;
  command: string;
  status: GateStatus;
  durationMs: number;
  logs: string[];
}

const INITIAL_FIXES: BugFixes = {
  fixTrailingSlashAndOpId: false,
  restoreRarityField: false,
  fixHeadersAndExamples: false,
  addPriceConstraints: false,
};

function buildOpenApiYaml(fixes: BugFixes, securityLogic: SecurityLogic): string {
  const pathKey = fixes.fixTrailingSlashAndOpId ? '/items' : '/items/';
  const opId = fixes.fixTrailingSlashAndOpId ? 'listMagicItems' : 'Get_Magic_Items_LIST';

  const securityBlock =
    securityLogic === 'OR'
      ? `security:
  # OR logic: client chỉ cần 1 trong 2 phương thức (2 list items tách biệt)
  - bearerAuth: []
  - apiKeyAuth: []`
      : `security:
  # AND logic: client PHẢI thỏa mãn đồng thời cả OAuth2 scopes lẫn API Key (cùng 1 object)
  - oauth2:
      - items:read
      - items:write
    apiKeyAuth: []`;

  const responseHeadersBlock = fixes.fixHeadersAndExamples
    ? `          headers:
            X-RateLimit-Remaining:
              description: Số request còn lại trong cửa sổ hiện tại
              schema:
                type: integer`
    : `          headers:
            Content-Type:
              description: BUG - Không được khai báo Content-Type trong headers theo OAS 3.1
              schema:
                type: string`;

  const examplesBlock = fixes.fixHeadersAndExamples
    ? `              examples:
                phoenixFeather:
                  summary: Mẫu vật phẩm hợp lệ cho Prism Mock
                  value:
                    items:
                      - id: "itm_01"
                        name: "Phoenix Feather"
                        rarity: "legendary"
                        price: 499.95`
    : `              # BUG - Thiếu examples: Prism mock không có ví dụ chuẩn để xác thực`;

  const rarityBlock = fixes.restoreRarityField
    ? `        rarity:
          type: string
          enum: [common, rare, epic, legendary]
          description: Độ hiếm vật phẩm (giữ nguyên tương thích ngược với v1.0.0)`
    : `        # BUG - Đã xóa trường 'rarity' -> Breaking Change so với baseline v1.0.0!`;

  const requiredFields = fixes.restoreRarityField
    ? `[id, name, rarity, price]`
    : `[id, name, price]`;

  const priceBlock = fixes.addPriceConstraints
    ? `        price:
          type: number
          minimum: 0.01
          multipleOf: 0.01
          description: Giá bán tính bằng Gold Coins (chặn số âm & sai số thập phân)`
    : `        price:
          type: number
          # BUG - Không có minimum -> Schemathesis fuzz price: -9999 gây crash 500!`;

  return `openapi: 3.1.0
jsonSchemaDialect: https://json-schema.org/draft/2020-12/schema
info:
  title: Magic Items Store API
  version: 1.1.0
  summary: Hợp đồng OpenAPI 3.1 chuẩn hóa cho cửa hàng vật phẩm phép thuật
servers:
  - url: https://api.magicitems.dev/v1
${securityBlock}
paths:
  ${pathKey}:
    get:
      operationId: ${opId}
      summary: Liệt kê danh sách vật phẩm phép thuật
      responses:
        '200':
          description: Danh sách vật phẩm trả về thành công
${responseHeadersBlock}
          content:
            application/json:
              schema:
                type: object
                required: [items]
                properties:
                  items:
                    type: array
                    items:
                      $ref: '#/components/schemas/MagicItem'
${examplesBlock}
    post:
      operationId: createMagicItem
      summary: Tạo vật phẩm mới trong kho
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/MagicItem'
      responses:
        '201':
          description: Tạo thành công
components:
  securitySchemes:
    bearerAuth:
      type: http
      scheme: bearer
      bearerFormat: JWT
    apiKeyAuth:
      type: apiKey
      in: header
      name: X-API-Key
    oauth2:
      type: oauth2
      flows:
        clientCredentials:
          tokenUrl: https://auth.magicitems.dev/oauth/token
          scopes:
            items:read: Đọc danh mục vật phẩm
            items:write: Thêm/sửa vật phẩm
  schemas:
    MagicItem:
      type: object
      additionalProperties: false
      required: ${requiredFields}
      properties:
        id:
          type: string
        name:
          type: string
          minLength: 2
${rarityBlock}
${priceBlock}`;
}

function evaluateGates(fixes: BugFixes): GateResult[] {
  return [
    {
      id: 'gate1',
      gateNumber: 1,
      name: 'Gate 1: Style & Governance Lint',
      tool: 'Spectral + OPA Rego',
      command: 'spectral lint openapi.yaml --ruleset .spectral.yaml && opa eval -d policy.rego',
      status: fixes.fixTrailingSlashAndOpId ? 'pass' : 'fail',
      durationMs: 420,
      logs: fixes.fixTrailingSlashAndOpId
        ? [
            '✔ spectral: 0 errors, 0 warnings — Path `/items` không có trailing slash.',
            '✔ opa-rego: `operationId: listMagicItems` tuân thủ quy tắc camelCase verbNoun.',
            'EXIT CODE 0 (PASSED)',
          ]
        : [
            '✖ [spectral:path-no-trailing-slash] Line 15: Path `/items/` chứa dấu `/` thừa ở cuối.',
            '✖ [opa:operation-id-camelcase] Line 17: `Get_Magic_Items_LIST` vi phạm chuẩn camelCase.',
            'EXIT CODE 1 (FAILED)',
          ],
    },
    {
      id: 'gate2',
      gateNumber: 2,
      name: 'Gate 2: Breaking Change Diff',
      tool: 'openapi-changes',
      command: 'openapi-changes summary origin/main:openapi.yaml ./openapi.yaml',
      status: fixes.restoreRarityField ? 'pass' : 'fail',
      durationMs: 680,
      logs: fixes.restoreRarityField
        ? [
            '✔ So sánh AST với baseline v1.0.0: 0 Breaking Changes phát hiện.',
            '✔ Trường `MagicItem.rarity` (required) vẫn giữ nguyên tương thích ngược.',
            'EXIT CODE 0 (PASSED)',
          ]
        : [
            '✖ BREAKING CHANGE [response-property-removed]: Trường `MagicItem.rarity` đã bị xóa khỏi response 200!',
            '✖ Ảnh hưởng ước tính: 14 mobile/web clients đang parse `item.rarity` sẽ gặp NullReference.',
            'EXIT CODE 1 (FAILED)',
          ],
    },
    {
      id: 'gate3',
      gateNumber: 3,
      name: 'Gate 3: Contract & Mock Validation',
      tool: 'Stoplight Prism',
      command: 'prism mock openapi.yaml --errors --validate-response',
      status: fixes.fixHeadersAndExamples ? 'pass' : 'fail',
      durationMs: 530,
      logs: fixes.fixHeadersAndExamples
        ? [
            '✔ Không phát hiện header cấm (`Content-Type` / `Accept` / `Authorization`) trong response headers.',
            '✔ Example `phoenixFeather` khớp 100% schema `MagicItem` — Prism Mock server sẵn sàng.',
            'EXIT CODE 0 (PASSED)',
          ]
        : [
            '✖ [oas31-forbidden-header] Response 200 khai báo `Content-Type` trong `headers` (OAS 3.1 yêu cầu bỏ qua).',
            '✖ [prism-missing-examples] Media type `application/json` thiếu `examples` cụ thể để kiểm chứng hợp đồng.',
            'EXIT CODE 1 (FAILED)',
          ],
    },
    {
      id: 'gate4',
      gateNumber: 4,
      name: 'Gate 4: Property-Based API Fuzzing',
      tool: 'Schemathesis',
      command: 'st run openapi.yaml --url http://localhost:8080 --checks all --max-examples=100',
      status: fixes.addPriceConstraints ? 'pass' : 'fail',
      durationMs: 1140,
      logs: fixes.addPriceConstraints
        ? [
            '✔ Đã sinh 100 test cases biên cho `POST /items` (price >= 0.01, multipleOf 0.01).',
            '✔ Server từ chối sạch payload âm bằng 422; 0 lỗi 500 Internal Server Error.',
            'EXIT CODE 0 (PASSED)',
          ]
        : [
            '✖ [schemathesis:not_a_server_error] POST /items với payload fuzz: {"id":"a","name":"Wand","price":-9999.999}',
            '✖ Server phản hồi HTTP 500 Internal Server Error (NegativePriceOverflowException) do schema không chặn `price < 0`!',
            'EXIT CODE 1 (FAILED)',
          ],
    },
  ];
}

const BUG_CARDS: Array<{
  key: keyof BugFixes;
  gateLabel: string;
  title: string;
  brokenDesc: string;
  fixedDesc: string;
}> = [
  {
    key: 'fixTrailingSlashAndOpId',
    gateLabel: 'Gate 1 · Spectral / OPA',
    title: 'Lỗi 1: Trailing slash `/items/` & `operationId` sai chuẩn',
    brokenDesc: 'URL `/items/` thừa dấu `/` và `operationId: Get_Magic_Items_LIST` sai camelCase.',
    fixedDesc: 'Đã chuẩn hóa thành `/items` và `operationId: listMagicItems`.',
  },
  {
    key: 'restoreRarityField',
    gateLabel: 'Gate 2 · openapi-changes',
    title: 'Lỗi 2: Xóa trường `rarity` gây Breaking Change',
    brokenDesc: 'Response `MagicItem` thiếu trường `rarity` so với bản v1.0.0 đang chạy production.',
    fixedDesc: 'Đã khôi phục trường `rarity` (enum: common/rare/epic/legendary) giữ tương thích ngược.',
  },
  {
    key: 'fixHeadersAndExamples',
    gateLabel: 'Gate 3 · Prism Validate',
    title: 'Lỗi 3: Khai báo `Content-Type` trong `headers` & thiếu `examples`',
    brokenDesc: 'OAS 3.1 cấm khai báo `Content-Type` ở mục `headers`, đồng thời thiếu `examples` cho Prism.',
    fixedDesc: 'Đã đổi sang `X-RateLimit-Remaining` và bổ sung ví dụ `phoenixFeather` chuẩn schema.',
  },
  {
    key: 'addPriceConstraints',
    gateLabel: 'Gate 4 · Schemathesis Fuzz',
    title: 'Lỗi 4: Schema `price` không chặn số âm gây 500 Fuzz Crash',
    brokenDesc: '`price: { type: number }` cho phép `-9999.999`, khiến Schemathesis fuzz làm backend bắn 500.',
    fixedDesc: 'Đã thêm `minimum: 0.01` và `multipleOf: 0.01` chặn giá âm & sai số dấu phẩy động.',
  },
];

export const ApiLab5OasCicdRunner: React.FC<ApiLabProps> = ({ isCompleted, onComplete }) => {
  const [fixes, setFixes] = useState<BugFixes>(INITIAL_FIXES);
  const [securityLogic, setSecurityLogic] = useState<SecurityLogic>('OR');
  const [toggledSecurity, setToggledSecurity] = useState(false);
  const [pipelineRuns, setPipelineRuns] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [gates, setGates] = useState<GateResult[]>(() =>
    evaluateGates(INITIAL_FIXES).map((g) => ({ ...g, status: 'idle', logs: ['Đang chờ chạy pipeline...'] }))
  );
  const [passedAllFour, setPassedAllFour] = useState(false);
  const [downloadedYaml, setDownloadedYaml] = useState(false);

  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const yamlContent = useMemo(
    () => buildOpenApiYaml(fixes, securityLogic),
    [fixes, securityLogic]
  );

  const fixedCount = Object.values(fixes).filter(Boolean).length;
  const passedGateCount = gates.filter((g) => g.status === 'pass').length;

  const allDone = pipelineRuns >= 1 && toggledSecurity && passedAllFour;

  useEffect(() => {
    if (allDone && !isCompleted) {
      onComplete();
    }
  }, [allDone, isCompleted, onComplete]);

  const toggleBugFix = (key: keyof BugFixes) => {
    setFixes((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSecuritySwitch = (mode: SecurityLogic) => {
    setSecurityLogic(mode);
    setToggledSecurity(true);
  };

  const runPipeline = () => {
    clearTimers();
    setIsRunning(true);
    setPipelineRuns((c) => c + 1);

    const evaluated = evaluateGates(fixes);
    setGates(
      evaluated.map((g) => ({
        ...g,
        status: 'idle',
        logs: ['Đang xếp hàng chờ chạy...'],
      }))
    );

    evaluated.forEach((gate, idx) => {
      const startTimer = window.setTimeout(() => {
        setGates((prev) =>
          prev.map((item, i) =>
            i === idx
              ? { ...item, status: 'running', logs: [`$ ${gate.command}`, 'Đang thực thi kiểm thử...'] }
              : item
          )
        );
      }, idx * 450);

      const finishTimer = window.setTimeout(() => {
        setGates((prev) =>
          prev.map((item, i) => (i === idx ? gate : item))
        );
        if (idx === evaluated.length - 1) {
          setIsRunning(false);
          if (evaluated.every((g) => g.status === 'pass')) {
            setPassedAllFour(true);
          }
        }
      }, idx * 450 + 360);

      timersRef.current.push(startTimer, finishTimer);
    });
  };

  const handleDownloadYaml = () => {
    downloadTextFile('openapi.yaml', yamlContent, 'text/yaml;charset=utf-8');
    setDownloadedYaml(true);
  };

  const reset = () => {
    clearTimers();
    setFixes(INITIAL_FIXES);
    setSecurityLogic('OR');
    setToggledSecurity(false);
    setPipelineRuns(0);
    setIsRunning(false);
    setPassedAllFour(false);
    setDownloadedYaml(false);
    setGates(
      evaluateGates(INITIAL_FIXES).map((g) => ({
        ...g,
        status: 'idle',
        logs: ['Đang chờ chạy pipeline...'],
      }))
    );
  };

  return (
    <LabShell
      title="API Lab 5 — OpenAPI 3.1 Studio & 4-Gate Shift-Left CI/CD Runner (Ch.9–10)"
      subtitle="Sửa 4 lỗi cài sẵn trong hợp đồng OpenAPI 3.1 của Magic Items Store, đối chiếu logic security OR vs AND, và chạy 4 cổng kiểm soát Shift-Left (Spectral/OPA → openapi-changes → Prism → Schemathesis)."
      isCompleted={isCompleted}
      onReset={reset}
      exportFilename="api-lab5-oas-cicd-report.md"
      getExportMarkdown={() =>
        `# API Lab 5 — OpenAPI 3.1 & 4-Gate Shift-Left CI/CD Report\n\n` +
        `- Số lỗi đã sửa: ${fixedCount}/4\n` +
        `- Security Logic đang chọn: ${securityLogic}\n` +
        `- Kết quả Pipeline: ${passedGateCount}/4 Gates PASSED\n` +
        `- Số lần chạy CI/CD: ${pipelineRuns}\n\n` +
        `## Hợp đồng openapi.yaml hiện tại\n\n\`\`\`yaml\n${yamlContent}\n\`\`\`\n`
      }
      hints={[
        'Bước 1: Bấm "Run 4-Gate Shift-Left Pipeline" ngay khi mở lab để thấy cả 4 cổng báo FAIL cùng nguyên nhân cụ thể của từng công cụ.',
        'Bước 2: Chuyển thử nút Security Logic giữa OR (2 mục gạch đầu dòng tách biệt) và AND (cùng 1 object YAML) để hoàn thành nhiệm vụ bảo mật.',
        'Bước 3: Bật sửa lần lượt 4 lỗi ở danh sách Bug Fixes rồi chạy lại Pipeline để thấy cả 4 cổng chuyển xanh 4/4 và tải về file openapi.yaml.',
      ]}
      missions={[
        {
          id: 'run1',
          label: 'Chạy 4-Gate Shift-Left CI/CD Pipeline ít nhất 1 lần',
          done: pipelineRuns >= 1,
        },
        {
          id: 'sec',
          label: 'Thử chuyển đổi logic security OR vs AND trong OAS 3.1',
          done: toggledSecurity,
        },
        {
          id: 'pass4',
          label: 'Sửa đủ 4 lỗi và chạy Pipeline đạt 4/4 Gates PASSED',
          done: passedAllFour,
        },
      ]}
    >
      <div className="space-y-6">
        {/* Top Control Bar */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Wrench className="h-4 w-4 text-indigo-500" />
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Bảng Điều Khiển Sửa 4 Lỗi Hợp Đồng ({fixedCount}/4 đã sửa)
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={runPipeline}
                disabled={isRunning}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-50"
              >
                <Play className="h-3.5 w-3.5" />
                {isRunning ? 'Đang chạy 4 Gates...' : 'Run 4-Gate Shift-Left Pipeline'}
              </button>
              <button
                type="button"
                onClick={handleDownloadYaml}
                className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-300 dark:border-indigo-700 bg-indigo-50 dark:bg-indigo-950/50 px-3.5 py-2 text-xs font-bold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/60"
              >
                <Download className="h-3.5 w-3.5" />
                Tải openapi.yaml {downloadedYaml ? '✓' : ''}
              </button>
            </div>
          </div>

          {/* 4 Bug Fix Toggle Cards */}
          <div className="grid gap-3 md:grid-cols-2">
            {BUG_CARDS.map((bug) => {
              const fixed = fixes[bug.key];
              return (
                <button
                  key={bug.key}
                  type="button"
                  onClick={() => toggleBugFix(bug.key)}
                  className={`text-left rounded-2xl border p-4 transition-all ${
                    fixed
                      ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30'
                      : 'border-rose-200 dark:border-rose-900/60 bg-rose-50/50 dark:bg-rose-950/20 hover:border-rose-400'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {bug.gateLabel}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold ${
                        fixed
                          ? 'bg-emerald-600 text-white'
                          : 'bg-rose-600 text-white'
                      }`}
                    >
                      {fixed ? (
                        <>
                          <CheckCircle2 className="h-3 w-3" /> Đã sửa
                        </>
                      ) : (
                        <>
                          <AlertTriangle className="h-3 w-3" /> Đang lỗi
                        </>
                      )}
                    </span>
                  </div>
                  <div className="mt-1.5 text-xs font-bold text-slate-900 dark:text-white">
                    {bug.title}
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    {fixed ? bug.fixedDesc : bug.brokenDesc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Security Logic Selector (OR vs AND) */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
                <Lock className="h-3.5 w-3.5 text-amber-500" />
                OpenAPI 3.1 `security` Logic: OR vs AND Scopes
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {securityLogic === 'OR'
                  ? 'OR Logic: 2 phần tử mảng riêng (`- bearerAuth` HOẶC `- apiKeyAuth`). Client chỉ cần 1 trong 2.'
                  : 'AND Logic: 2 key trong cùng 1 object YAML (`oauth2: [items:read, items:write]` VÀ `apiKeyAuth`). Client phải gửi cả hai!'}
              </p>
            </div>
            <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-1">
              <button
                type="button"
                onClick={() => handleSecuritySwitch('OR')}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  securityLogic === 'OR'
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                OR (Bearer ∨ API Key)
              </button>
              <button
                type="button"
                onClick={() => handleSecuritySwitch('AND')}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  securityLogic === 'AND'
                    ? 'bg-amber-600 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                AND (OAuth2 Scopes ∧ API Key)
              </button>
            </div>
          </div>
        </div>

        {/* Two-column Workspace: Live OAS 3.1 YAML + 4-Gate CI/CD Console */}
        <div className="grid gap-5 lg:grid-cols-2">
          {/* Left: Live OAS 3.1 YAML Studio */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-950 overflow-hidden flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2.5 bg-slate-900">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-200">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                openapi.yaml (OAS 3.1.0 · Magic Items Store)
              </div>
              <span className="text-[11px] font-mono text-slate-400">
                {yamlContent.split('\n').length} lines
              </span>
            </div>
            <pre className="p-4 text-[11px] font-mono leading-relaxed text-slate-200 overflow-x-auto max-h-[520px] overflow-y-auto">
              {yamlContent.split('\n').map((line, i) => {
                const isBugLine =
                  line.includes('BUG') ||
                  line.includes('/items/:') ||
                  line.includes('Get_Magic_Items_LIST');
                const isSecurityLine =
                  line.includes('bearerAuth:') ||
                  line.includes('apiKeyAuth:') ||
                  line.includes('items:read') ||
                  line.includes('items:write');
                return (
                  <div
                    key={i}
                    className={`flex gap-3 px-1 rounded ${
                      isBugLine
                        ? 'bg-rose-950/70 text-rose-300'
                        : isSecurityLine
                        ? 'bg-amber-950/40 text-amber-200'
                        : ''
                    }`}
                  >
                    <span className="w-6 shrink-0 select-none text-right text-slate-600">
                      {i + 1}
                    </span>
                    <span className="whitespace-pre">{line}</span>
                  </div>
                );
              })}
            </pre>
          </div>

          {/* Right: 4-Gate Shift-Left CI/CD Console */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-emerald-500" />
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  4-Gate Shift-Left CI/CD Console
                </h3>
              </div>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${
                  passedGateCount === 4
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    : pipelineRuns === 0
                    ? 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                    : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                {passedGateCount}/4 Gates Passed
              </span>
            </div>

            <div className="space-y-3">
              {gates.map((gate) => (
                <div
                  key={gate.id}
                  className={`rounded-xl border p-3.5 transition-all ${
                    gate.status === 'pass'
                      ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/60 dark:bg-emerald-950/20'
                      : gate.status === 'fail'
                      ? 'border-rose-300 dark:border-rose-800 bg-rose-50/60 dark:bg-rose-950/20'
                      : gate.status === 'running'
                      ? 'border-amber-300 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-950/20'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/30'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                        {gate.name}
                      </div>
                      <div className="text-[11px] font-mono text-slate-500">{gate.tool}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      {gate.status !== 'idle' && gate.status !== 'running' && (
                        <span className="text-[11px] font-mono text-slate-400">
                          {gate.durationMs}ms
                        </span>
                      )}
                      {gate.status === 'pass' && (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2 py-0.5 text-[11px] font-bold text-white">
                          <CheckCircle2 className="h-3 w-3" /> PASS
                        </span>
                      )}
                      {gate.status === 'fail' && (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-2 py-0.5 text-[11px] font-bold text-white">
                          <XCircle className="h-3 w-3" /> FAIL
                        </span>
                      )}
                      {gate.status === 'running' && (
                        <span className="rounded-lg bg-amber-500 px-2 py-0.5 text-[11px] font-bold text-white animate-pulse">
                          RUNNING...
                        </span>
                      )}
                      {gate.status === 'idle' && (
                        <span className="rounded-lg bg-slate-200 dark:bg-slate-700 px-2 py-0.5 text-[11px] font-bold text-slate-600 dark:text-slate-300">
                          IDLE
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="mt-2 rounded-lg bg-slate-950 p-2.5 font-mono text-[11px] space-y-1">
                    {gate.logs.map((line, idx) => (
                      <div
                        key={idx}
                        className={
                          line.startsWith('✖')
                            ? 'text-rose-400'
                            : line.startsWith('✔')
                            ? 'text-emerald-400'
                            : 'text-slate-400'
                        }
                      >
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {passedAllFour && (
              <div className="rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 p-3.5 text-xs text-emerald-800 dark:text-emerald-200">
                <strong>Pipeline xanh 4/4!</strong> Hợp đồng OpenAPI 3.1 đã vượt qua toàn bộ Shift-Left Governance Gates và sẵn sàng merge vào nhánh `main` để sinh SDK + Mock Server.
              </div>
            )}
          </div>
        </div>
      </div>
    </LabShell>
  );
};
