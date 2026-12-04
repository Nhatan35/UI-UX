import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Code2,
  Download,
  Lock,
  Play,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  XCircle,
} from 'lucide-react';
import { LabShell } from '../../labs/LabShell';
import { downloadTextFile } from '../../../utils/exportMarkdown';

interface ApiLabProps {
  isCompleted: boolean;
  onComplete: () => void;
}

const MAGIC_ITEM_SCHEMA = {
  $schema: 'https://json-schema.org/draft/2020-12/schema',
  $id: 'https://api.magicitems.dev/schemas/magic-item.schema.json',
  title: 'MagicItem',
  type: 'object',
  allOf: [
    {
      required: ['sku', 'name', 'rarity', 'price', 'docs_uri'],
      properties: {
        sku: { type: 'string', pattern: '^MAG-[0-9]{4}-[0-9]{3}$' },
        name: { type: 'string', minLength: 2, maxLength: 64 },
        rarity: { type: 'string', enum: ['common', 'rare', 'epic', 'legendary'] },
        price: { type: 'number', minimum: 0.01, multipleOf: 0.01 },
        docs_uri: { type: 'string', format: 'uri' },
        description: { type: ['string', 'null'] },
        requires_license: { type: 'boolean' },
      },
    },
  ],
  oneOf: [
    {
      title: 'Potion / Spell Branch',
      required: ['mana_cost'],
      properties: { mana_cost: { type: 'integer', minimum: 1 } },
      not: { required: ['blade_length'] },
    },
    {
      title: 'Melee Weapon Branch',
      required: ['blade_length'],
      properties: { blade_length: { type: 'number', minimum: 10 } },
      not: { required: ['mana_cost'] },
    },
  ],
  if: {
    properties: { rarity: { const: 'legendary' } },
    required: ['rarity'],
  },
  then: {
    required: ['requires_license'],
    properties: { requires_license: { const: true } },
  },
  else: {
    properties: { requires_license: { type: 'boolean' } },
  },
  additionalProperties: false,
};

interface PayloadPreset {
  id: string;
  label: string;
  tag: string;
  json: string;
}

const PAYLOAD_PRESETS: PayloadPreset[] = [
  {
    id: 'valid_legendary',
    label: '1. Valid Legendary Potion',
    tag: 'PASS',
    json: JSON.stringify(
      {
        sku: 'MAG-2026-001',
        name: 'Phoenix Elixir',
        rarity: 'legendary',
        requires_license: true,
        price: 149.95,
        mana_cost: 45,
        docs_uri: 'https://api.magicitems.dev/docs/phoenix-elixir',
        description: 'Hồi phục toàn bộ năng lượng phép thuật trong 3 giây.',
      },
      null,
      2
    ),
  },
  {
    id: 'fail_if_then',
    label: '2. Thiếu requires_license (if/then/else)',
    tag: 'FAIL',
    json: JSON.stringify(
      {
        sku: 'MAG-2026-002',
        name: 'Dragon Soul Orb',
        rarity: 'legendary',
        price: 999.5,
        mana_cost: 120,
        docs_uri: 'https://api.magicitems.dev/docs/dragon-orb',
        description: 'Cổ vật cấp Legendary nhưng quên khai báo requires_license: true',
      },
      null,
      2
    ),
  },
  {
    id: 'fail_oneof',
    label: '3. Trùng mana_cost & blade_length (oneOf XOR)',
    tag: 'FAIL',
    json: JSON.stringify(
      {
        sku: 'MAG-2026-003',
        name: 'Hybrid Spellblade',
        rarity: 'epic',
        price: 320.0,
        mana_cost: 30,
        blade_length: 92.5,
        docs_uri: 'https://api.magicitems.dev/docs/hybrid-blade',
        description: 'Vừa có mana_cost vừa có blade_length -> vi phạm oneOf XOR!',
      },
      null,
      2
    ),
  },
  {
    id: 'valid_nullable',
    label: '4. Nullable description: null (["string","null"])',
    tag: 'PASS',
    json: JSON.stringify(
      {
        sku: 'MAG-2026-004',
        name: 'Silver Katana',
        rarity: 'rare',
        price: 85.25,
        blade_length: 78,
        docs_uri: 'https://api.magicitems.dev/docs/silver-katana',
        description: null,
      },
      null,
      2
    ),
  },
];

interface RuleCheck {
  keyword: string;
  title: string;
  passed: boolean;
  detail: string;
}

function validateMagicItemDraft2020(rawJson: string): {
  parseError: string | null;
  isValid: boolean;
  rules: RuleCheck[];
  parsedObj: Record<string, unknown> | null;
} {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch (err) {
    return {
      parseError: err instanceof Error ? err.message : 'Cú pháp JSON không hợp lệ.',
      isValid: false,
      rules: [],
      parsedObj: null,
    };
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return {
      parseError: 'Root payload phải là một JSON Object (`{ ... }`).',
      isValid: false,
      rules: [],
      parsedObj: null,
    };
  }

  const obj = parsed as Record<string, unknown>;
  const rules: RuleCheck[] = [];

  // 1. allOf base required fields
  const reqFields = ['sku', 'name', 'rarity', 'price', 'docs_uri'];
  const missingReq = reqFields.filter((f) => !(f in obj) || obj[f] === undefined);
  const validRarity =
    typeof obj.rarity === 'string' &&
    ['common', 'rare', 'epic', 'legendary'].includes(obj.rarity);
  rules.push({
    keyword: 'allOf',
    title: 'Base Schema Composition (required + enum rarity)',
    passed: missingReq.length === 0 && validRarity,
    detail:
      missingReq.length > 0
        ? `Thiếu trường bắt buộc: ${missingReq.join(', ')}`
        : !validRarity
        ? `rarity="${String(obj.rarity)}" không nằm trong [common, rare, epic, legendary].`
        : 'Đủ 5 trường gốc bắt buộc & rarity hợp lệ.',
  });

  // 2. pattern on sku
  const skuRegex = /^MAG-[0-9]{4}-[0-9]{3}$/;
  const skuOk = typeof obj.sku === 'string' && skuRegex.test(obj.sku);
  rules.push({
    keyword: 'pattern',
    title: 'SKU Pattern (`^MAG-[0-9]{4}-[0-9]{3}$`)',
    passed: skuOk,
    detail: skuOk
      ? `sku "${String(obj.sku)}" khớp chuẩn regex.`
      : `sku "${String(obj.sku ?? '')}" không khớp mẫu MAG-YYYY-NNN.`,
  });

  // 3. multipleOf: 0.01 & minimum: 0.01 on price
  const priceNum = typeof obj.price === 'number' ? obj.price : NaN;
  const priceMultipleOk =
    Number.isFinite(priceNum) &&
    priceNum >= 0.01 &&
    Math.abs(Math.round(priceNum * 100) - priceNum * 100) < 1e-6;
  rules.push({
    keyword: 'multipleOf: 0.01',
    title: 'Tiền tệ chính xác 2 chữ số thập phân & >= 0.01',
    passed: priceMultipleOk,
    detail: priceMultipleOk
      ? `price=${priceNum} hợp lệ (>= 0.01 và là bội số của 0.01).`
      : `price=${String(obj.price)} vi phạm minimum: 0.01 hoặc multipleOf: 0.01 (ví dụ 10.999 bị chặn).`,
  });

  // 4. format: uri on docs_uri
  let uriOk = false;
  if (typeof obj.docs_uri === 'string') {
    try {
      const u = new URL(obj.docs_uri);
      uriOk = u.protocol === 'https:' || u.protocol === 'http:';
    } catch {
      uriOk = false;
    }
  }
  rules.push({
    keyword: 'format: uri',
    title: 'RFC 3986 URI Format (`docs_uri`)',
    passed: uriOk,
    detail: uriOk
      ? `docs_uri "${String(obj.docs_uri)}" là URI hợp lệ.`
      : `docs_uri "${String(obj.docs_uri ?? '')}" không đúng định dạng URI (cần http/https).`,
  });

  // 5. type: ["string", "null"] on description
  const hasDesc = 'description' in obj;
  const descOk = !hasDesc || typeof obj.description === 'string' || obj.description === null;
  rules.push({
    keyword: 'type: ["string","null"]',
    title: 'OAS 3.1 / Draft 2020-12 Nullable Type Array (`description`)',
    passed: descOk,
    detail:
      obj.description === null
        ? 'description là `null` -> HỢP LỆ nhờ khai báo type array `["string", "null"]`.'
        : descOk
        ? 'description là chuỗi hợp lệ (hoặc không truyền).'
        : `description có kiểu "${typeof obj.description}", không thuộc ["string", "null"].`,
  });

  // 6. oneOf XOR: mana_cost vs blade_length
  const hasMana = typeof obj.mana_cost === 'number' && obj.mana_cost >= 1 && Number.isInteger(obj.mana_cost);
  const hasBlade = typeof obj.blade_length === 'number' && obj.blade_length >= 10;
  const hasManaKey = 'mana_cost' in obj;
  const hasBladeKey = 'blade_length' in obj;
  const branch1 = hasMana && !hasBladeKey;
  const branch2 = hasBlade && !hasManaKey;
  const matchedBranches = (branch1 ? 1 : 0) + (branch2 ? 1 : 0);
  const oneOfOk = matchedBranches === 1;
  rules.push({
    keyword: 'oneOf (XOR)',
    title: 'Độc quyền giữa `mana_cost` (Potion) HOẶC `blade_length` (Weapon)',
    passed: oneOfOk,
    detail:
      hasManaKey && hasBladeKey
        ? 'VI PHẠM XOR: Payload chứa CẢ `mana_cost` và `blade_length`! Phải chọn đúng 1 nhánh.'
        : !hasManaKey && !hasBladeKey
        ? 'VI PHẠM oneOf: Không khớp nhánh nào (thiếu cả `mana_cost` lẫn `blade_length`).'
        : oneOfOk
        ? branch1
          ? `Khớp duy nhất nhánh Potion (mana_cost=${String(obj.mana_cost)}).`
          : `Khớp duy nhất nhánh Weapon (blade_length=${String(obj.blade_length)}).`
        : 'Giá trị của mana_cost (integer >= 1) hoặc blade_length (number >= 10) chưa hợp lệ.',
  });

  // 7. if / then / else
  const isLegendary = obj.rarity === 'legendary';
  const licenseOk = !isLegendary || obj.requires_license === true;
  rules.push({
    keyword: 'if / then / else',
    title: 'Điều kiện động: `rarity == "legendary"` ⇒ bắt buộc `requires_license: true`',
    passed: licenseOk,
    detail: isLegendary
      ? licenseOk
        ? 'Vật phẩm cấp Legendary đã có `requires_license: true` theo nhánh `then`.'
        : 'VI PHẠM `then`: `rarity` là "legendary" nhưng thiếu `requires_license: true`!'
      : `rarity="${String(obj.rarity ?? '')}" đi qua nhánh \`else\` -> không bắt buộc giấy phép.`,
  });

  return {
    parseError: null,
    isValid: rules.every((r) => r.passed),
    rules,
    parsedObj: obj,
  };
}

interface SecurityShields {
  whitelistRegex: boolean;
  additionalPropertiesFalse: boolean;
  maxNestingDepth: boolean;
}

interface AttackResult {
  id: string;
  name: string;
  vector: string;
  payload: string;
  shieldName: string;
  blocked: boolean;
  responseCode: string;
  explanation: string;
}

function measureDepth(val: unknown, current = 0): number {
  if (!val || typeof val !== 'object') return current;
  const children = Array.isArray(val) ? val : Object.values(val as Record<string, unknown>);
  if (children.length === 0) return current + 1;
  return Math.max(...children.map((c) => measureDepth(c, current + 1)));
}

function buildDeepPayload(depth: number): Record<string, unknown> {
  let node: Record<string, unknown> = { leaf: 'boom' };
  for (let i = 0; i < depth - 1; i++) {
    node = { nested: node };
  }
  return node;
}

function evaluateAttacks(shields: SecurityShields): AttackResult[] {
  const sqliName = "Elixir' OR 1=1; <script>alert(1)</script>";
  const whitelistOk = /^[a-zA-Z0-9 _-]+$/.test(sqliName);

  const massAssignObj = {
    sku: 'MAG-2026-009',
    name: 'Normal Ring',
    role: 'superadmin',
    discount_override: 100,
  };
  const allowedKeys = new Set(['sku', 'name', 'rarity', 'price', 'docs_uri', 'description', 'mana_cost', 'blade_length', 'requires_license']);
  const extraKeys = Object.keys(massAssignObj).filter((k) => !allowedKeys.has(k));

  const deepObj = buildDeepPayload(12);
  const actualDepth = measureDepth(deepObj);

  return [
    {
      id: 'atk1',
      name: 'Attack 1: SQL Injection & Stored XSS trong `name`',
      vector: 'Input Validation Bypass',
      payload: JSON.stringify({ name: sqliName }),
      shieldName: 'Whitelist Regex Pattern (`^[a-zA-Z0-9 _-]+$`)',
      blocked: shields.whitelistRegex && !whitelistOk,
      responseCode: shields.whitelistRegex ? '400 Bad Request (BLOCKED)' : '200 OK (BREACHED!)',
      explanation: shields.whitelistRegex
        ? 'Khiên Whitelist Regex lập tức từ chối ký tự nháy đơn, dấu chấm phẩy và thẻ `<script>` ngay tại API Gateway.'
        : 'NGUY HIỂM: Không có Whitelist Pattern -> chuỗi SQLi/XSS lọt thẳng xuống service & database!',
    },
    {
      id: 'atk2',
      name: 'Attack 2: Mass Assignment (`role: "superadmin"`, `discount_override: 100`)',
      vector: 'BOPLA / Excessive Property Injection',
      payload: JSON.stringify(massAssignObj),
      shieldName: '`additionalProperties: false`',
      blocked: shields.additionalPropertiesFalse && extraKeys.length > 0,
      responseCode: shields.additionalPropertiesFalse ? '422 Unprocessable (BLOCKED)' : '200 OK (BREACHED!)',
      explanation: shields.additionalPropertiesFalse
        ? `Schema phát hiện thuộc tính lạ [${extraKeys.join(', ')}] và chặn đứng bằng additionalProperties: false.`
        : 'NGUY HIỂM: Thuộc tính lạ bị bỏ qua bởi validator và bind thẳng vào ORM model (nâng quyền trái phép)!',
    },
    {
      id: 'atk3',
      name: `Attack 3: Recursive Schema DoS (Độ sâu lồng nhau ${actualDepth} tầng)`,
      vector: 'CPU / Stack Exhaustion DoS',
      payload: '{"nested":{"nested":{"nested":{"nested": ... (12 levels deep)}}}}',
      shieldName: 'Max Nesting Depth (<= 4) & Chặn $ref đệ quy vô hạn',
      blocked: shields.maxNestingDepth && actualDepth > 4,
      responseCode: shields.maxNestingDepth ? '400 Payload Too Deep (BLOCKED)' : '503 Worker OOM / Timeout (BREACHED!)',
      explanation: shields.maxNestingDepth
        ? `Parser phát hiện độ sâu ${actualDepth} > giới hạn 4 tầng và ngắt kết nối sớm trong < 1ms.`
        : 'NGUY HIỂM: Không giới hạn độ sâu lồng nhau -> validator đệ quy ngốn 100% CPU hoặc tràn stack!',
    },
  ];
}

export const ApiLab7JsonSchemaSecurity: React.FC<ApiLabProps> = ({ isCompleted, onComplete }) => {
  const [payloadText, setPayloadText] = useState(PAYLOAD_PRESETS[0].json);
  const [activePresetId, setActivePresetId] = useState<string>(PAYLOAD_PRESETS[0].id);
  const [testedPresets, setTestedPresets] = useState<string[]>([PAYLOAD_PRESETS[0].id]);
  const [showSchema, setShowSchema] = useState(false);

  // Section 2: Security Hardening
  const [shields, setShields] = useState<SecurityShields>({
    whitelistRegex: false,
    additionalPropertiesFalse: false,
    maxNestingDepth: false,
  });
  const [attackResults, setAttackResults] = useState<AttackResult[] | null>(null);
  const [blockedAllThree, setBlockedAllThree] = useState(false);

  const validation = useMemo(() => validateMagicItemDraft2020(payloadText), [payloadText]);

  const selectPreset = (preset: PayloadPreset) => {
    setPayloadText(preset.json);
    setActivePresetId(preset.id);
    setTestedPresets((prev) => (prev.includes(preset.id) ? prev : [...prev, preset.id]));
  };

  const toggleShield = (key: keyof SecurityShields) => {
    setShields((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const runAttackPayloads = () => {
    const res = evaluateAttacks(shields);
    setAttackResults(res);
    if (res.every((r) => r.blocked)) {
      setBlockedAllThree(true);
    }
  };

  const testedFailures =
    testedPresets.includes('fail_if_then') && testedPresets.includes('fail_oneof');
  const testedNullable =
    testedPresets.includes('valid_nullable') ||
    (validation.isValid && validation.parsedObj?.description === null);

  const allDone = testedPresets.length >= 3 && testedFailures && testedNullable && blockedAllThree;

  useEffect(() => {
    if (allDone && !isCompleted) {
      onComplete();
    }
  }, [allDone, isCompleted, onComplete]);

  const reset = () => {
    setPayloadText(PAYLOAD_PRESETS[0].json);
    setActivePresetId(PAYLOAD_PRESETS[0].id);
    setTestedPresets([PAYLOAD_PRESETS[0].id]);
    setShowSchema(false);
    setShields({
      whitelistRegex: false,
      additionalPropertiesFalse: false,
      maxNestingDepth: false,
    });
    setAttackResults(null);
    setBlockedAllThree(false);
  };

  const blockedCount = attackResults ? attackResults.filter((a) => a.blocked).length : 0;

  return (
    <LabShell
      title="API Lab 7 — Live JSON Schema 2020-12 & Security Hardening Lab (Ch.11)"
      subtitle="Kiểm thử trực tiếp JSON Schema Draft 2020-12 (allOf, oneOf XOR, if/then/else, multipleOf, format: uri, nullable type array) bằng validator TypeScript chạy ngay trên trình duyệt, và bật 3 khiên bảo mật chặn SQLi/XSS, Mass Assignment & Recursive DoS."
      isCompleted={isCompleted}
      onReset={reset}
      exportFilename="api-lab7-json-schema-security.md"
      getExportMarkdown={() =>
        `# API Lab 7 — JSON Schema 2020-12 & Security Hardening\n\n` +
        `- Presets đã thử: ${testedPresets.join(', ')}\n` +
        `- Trạng thái payload hiện tại: ${validation.isValid ? 'VALID' : 'INVALID'}\n` +
        `- Security Attacks Blocked: ${blockedCount}/3\n\n` +
        `## CLI Command\n\`\`\`bash\nnpx ajv validate --spec=draft2020 -c ajv-formats -s magic-item.schema.json -d payload.json\n\`\`\`\n\n` +
        `## Payload hiện tại\n\`\`\`json\n${payloadText}\n\`\`\`\n`
      }
      hints={[
        'Khu 1: Lần lượt bấm 4 nút preset JSON bên trên (đặc biệt preset #2 lỗi if/then/else, preset #3 lỗi oneOf XOR, và preset #4 có description: null hợp lệ). Bạn cũng có thể tự gõ sửa trực tiếp vào ô JSON!',
        'Khu 2: Thử bấm "Run Attack Payloads" khi chưa bật khiên để thấy 3/3 lỗ hổng bị xuyên thủng, sau đó bật đủ 3 khiên bảo mật rồi chạy lại để chặn sạch 3/3 cuộc tấn công.',
      ]}
      missions={[
        {
          id: 'm1',
          label: 'Kiểm thử preset lỗi `if/then/else` và lỗi `oneOf` XOR',
          done: testedFailures,
        },
        {
          id: 'm2',
          label: 'Xác thực payload có `description: null` hợp lệ nhờ `["string","null"]`',
          done: testedNullable,
        },
        {
          id: 'm3',
          label: 'Bật đủ 3 khiên bảo mật và bấm "Run Attack Payloads" chặn sạch 3/3',
          done: blockedAllThree,
        },
      ]}
    >
      <div className="space-y-6">
        {/* SECTION 1: LIVE JSON SCHEMA 2020-12 TESTER */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <Code2 className="h-4 w-4 text-indigo-500" />
                1. Live JSON Payload Tester (JSON Schema Draft 2020-12)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Chọn 1 trong 4 preset hoặc sửa trực tiếp JSON bên trái — engine TypeScript sẽ đánh giá tức thì từng rule.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setShowSchema((s) => !s)}
                className="rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {showSchema ? 'Ẩn Schema 2020-12' : 'Xem Schema 2020-12'}
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadTextFile(
                    'magic-item.schema.json',
                    JSON.stringify(MAGIC_ITEM_SCHEMA, null, 2),
                    'application/schema+json;charset=utf-8'
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 px-3 py-1.5 text-xs font-bold text-indigo-700 dark:text-indigo-300"
              >
                <Download className="h-3.5 w-3.5" /> Tải magic-item.schema.json
              </button>
            </div>
          </div>

          {showSchema && (
            <pre className="rounded-xl bg-slate-950 text-cyan-200 p-4 text-[11px] font-mono overflow-x-auto max-h-64 overflow-y-auto">
              {JSON.stringify(MAGIC_ITEM_SCHEMA, null, 2)}
            </pre>
          )}

          {/* 4 Preset Buttons */}
          <div className="flex flex-wrap gap-2">
            {PAYLOAD_PRESETS.map((p) => {
              const active = activePresetId === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => selectPreset(p)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold border transition ${
                    active
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                  }`}
                >
                  <span>{p.label}</span>
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] ${
                      p.tag === 'PASS'
                        ? active
                          ? 'bg-emerald-500 text-white'
                          : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                        : active
                        ? 'bg-rose-500 text-white'
                        : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                    }`}
                  >
                    {p.tag}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Editor + Live Rule Breakdown */}
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase text-slate-500">
                  payload.json (Có thể gõ/sửa trực tiếp)
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    validation.isValid
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                      : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                  }`}
                >
                  {validation.isValid ? '✔ VALID PAYLOAD' : '✖ INVALID PAYLOAD'}
                </span>
              </div>
              <textarea
                rows={13}
                value={payloadText}
                onChange={(e) => {
                  setPayloadText(e.target.value);
                  setActivePresetId('custom');
                }}
                spellCheck={false}
                className="w-full rounded-xl bg-slate-950 text-emerald-300 p-3.5 font-mono text-xs leading-relaxed border border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              {/* Ajv CLI reference */}
              <div className="rounded-xl bg-slate-900 text-slate-200 p-3 font-mono text-[11px] flex items-center gap-2 overflow-x-auto">
                <Terminal className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                <code>
                  ajv validate --spec=draft2020 -c ajv-formats -s magic-item.schema.json -d payload.json
                </code>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="text-[11px] font-bold uppercase text-slate-500">
                Kết quả kiểm chứng chi tiết từng keyword Draft 2020-12
              </div>
              {validation.parseError ? (
                <div className="rounded-xl border border-rose-300 bg-rose-50 dark:bg-rose-950/40 p-4 text-xs text-rose-700 dark:text-rose-300 font-mono">
                  JSON Syntax Error: {validation.parseError}
                </div>
              ) : (
                <div className="space-y-2">
                  {validation.rules.map((r) => (
                    <div
                      key={r.keyword}
                      className={`rounded-xl border p-3 text-xs ${
                        r.passed
                          ? 'border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/20'
                          : 'border-rose-300 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/30'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          {r.passed ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                          ) : (
                            <XCircle className="h-4 w-4 text-rose-500 shrink-0" />
                          )}
                          <span className="font-mono font-bold text-slate-900 dark:text-white">
                            {r.keyword}
                          </span>
                        </div>
                        <span
                          className={`text-[10px] font-bold uppercase ${
                            r.passed ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                          }`}
                        >
                          {r.passed ? 'PASS' : 'FAIL'}
                        </span>
                      </div>
                      <div className="mt-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                        {r.title}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-600 dark:text-slate-400">
                        {r.detail}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* SECTION 2: SECURITY HARDENING TOGGLES & ATTACK SIMULATOR */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <Lock className="h-4 w-4 text-rose-500" />
                2. Security Hardening Toggles & Attack Payload Simulator
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Bật/tắt 3 khiên bảo mật JSON Schema rồi bấm "Run Attack Payloads" để quan sát kết quả phòng thủ.
              </p>
            </div>
            <button
              type="button"
              onClick={runAttackPayloads}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700"
            >
              <Play className="h-3.5 w-3.5" /> Run Attack Payloads
            </button>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {[
              {
                key: 'whitelistRegex' as const,
                title: 'Khiên 1: Whitelist Regex Pattern',
                desc: 'Áp dụng `pattern: "^[a-zA-Z0-9 _-]+$"` & `maxLength: 64` chống SQLi / XSS.',
              },
              {
                key: 'additionalPropertiesFalse' as const,
                title: 'Khiên 2: `additionalProperties: false`',
                desc: 'Chặn đứng Mass Assignment (`role: "superadmin"`, `discount_override`).',
              },
              {
                key: 'maxNestingDepth' as const,
                title: 'Khiên 3: Max Nesting Depth (<= 4)',
                desc: 'Chặn Recursive Schema DoS & giới hạn độ sâu JSON tại biên.',
              },
            ].map((item) => {
              const enabled = shields[item.key];
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => toggleShield(item.key)}
                  className={`text-left rounded-2xl border p-4 transition-all ${
                    enabled
                      ? 'border-emerald-400 dark:border-emerald-700 bg-emerald-50/70 dark:bg-emerald-950/30'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 hover:border-slate-400'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                      {item.title}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        enabled
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-300 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {enabled ? 'ON' : 'OFF'}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">{item.desc}</p>
                </button>
              );
            })}
          </div>

          {attackResults && (
            <div className="space-y-3 pt-1">
              <div className="flex items-center justify-between rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-mono">
                <span className="text-slate-300">KẾT QUẢ KIỂM THỬ XÂM NHẬP (3 VECTORS):</span>
                <span
                  className={
                    blockedCount === 3
                      ? 'text-emerald-400 font-bold'
                      : 'text-rose-400 font-bold'
                  }
                >
                  {blockedCount}/3 ATTACKS BLOCKED
                </span>
              </div>

              <div className="grid gap-3">
                {attackResults.map((atk) => (
                  <div
                    key={atk.id}
                    className={`rounded-xl border p-4 space-y-2 ${
                      atk.blocked
                        ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/60 dark:bg-emerald-950/20'
                        : 'border-rose-300 dark:border-rose-800 bg-rose-50/60 dark:bg-rose-950/20'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-extrabold text-slate-900 dark:text-white">
                        {atk.blocked ? (
                          <ShieldCheck className="h-4 w-4 text-emerald-600" />
                        ) : (
                          <ShieldAlert className="h-4 w-4 text-rose-600" />
                        )}
                        {atk.name}
                      </div>
                      <span
                        className={`rounded-lg px-2.5 py-0.5 text-[11px] font-mono font-bold ${
                          atk.blocked ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
                        }`}
                      >
                        {atk.responseCode}
                      </span>
                    </div>
                    <div className="rounded-lg bg-slate-950 p-2.5 font-mono text-[11px] text-amber-300 overflow-x-auto">
                      Payload: {atk.payload}
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300">{atk.explanation}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </LabShell>
  );
};
