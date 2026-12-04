import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { LabShell } from '../../labs/LabShell';

interface BeLabProps {
  isCompleted: boolean;
  onComplete: () => void;
}

// Pure synchronous SHA-256 implementation for live browser hashing without WebCrypto HTTPS restrictions
function sha256Hex(ascii: string): string {
  const rightRotate = (value: number, amount: number) => (value >>> amount) | (value << (32 - amount));
  const maxWord = Math.pow(2, 32);
  let result = '';
  const words: number[] = [];
  const asciiBitLength = ascii.length * 8;

  const hash: number[] = [
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ];
  const k: number[] = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ];

  const utf8 = unescape(encodeURIComponent(ascii));
  const padded = utf8 + '\x80';
  let str = padded;
  while ((str.length % 64) - 56) str += '\x00';
  for (let i = 0; i < str.length; i++) {
    const j = str.charCodeAt(i);
    words[i >> 2] |= j << (((3 - i) % 4) * 8);
  }
  const bitLen = utf8.length * 8;
  words[words.length] = (bitLen / maxWord) | 0;
  words[words.length] = bitLen | 0;
  void asciiBitLength;

  for (let j = 0; j < words.length; ) {
    const w = words.slice(j, (j += 16));
    const oldHash = hash.slice(0);

    for (let i = 0; i < 64; i++) {
      const w15 = w[i - 15];
      const w2 = w[i - 2];
      const a = hash[0];
      const e = hash[4];
      const temp1 =
        hash[7] +
        (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
        ((e & hash[5]) ^ (~e & hash[6])) +
        k[i] +
        (w[i] =
          i < 16
            ? w[i]
            : (w[i - 16] +
                (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                w[i - 7] +
                (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
              0);
      const temp2 =
        (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
        ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));

      hash.unshift((temp1 + temp2) | 0);
      hash[4] = (hash[4] + temp1) | 0;
      hash.pop();
    }

    for (let i = 0; i < 8; i++) {
      hash[i] = (hash[i] + oldHash[i]) | 0;
    }
  }

  for (let i = 0; i < 8; i++) {
    for (let j = 3; j + 1; j--) {
      const b = (hash[i] >> (j * 8)) & 255;
      result += (b < 16 ? '0' : '') + b.toString(16);
    }
  }
  return result;
}

function generateSaltHex(): string {
  const chars = '0123456789abcdef';
  let s = '';
  for (let i = 0; i < 16; i++) {
    s += chars[Math.floor(Math.random() * 16)];
  }
  return s;
}

const COMMON_BREACHED = new Set([
  'password',
  'password123',
  '12345678',
  '123456789',
  'qwerty123',
  'admin123',
  'letmein1',
  'pizzaplace',
  'welcome1',
]);

type RoleKey = 'Anonymous' | 'Registered' | 'Admin' | 'Executive';

const RBAC_ROLES: {
  role: RoleKey;
  scopes: string[];
  allowed: string[];
  denied: string[];
}[] = [
  {
    role: 'Anonymous',
    scopes: ['menu:read'],
    allowed: ['GET /menu/pizzas'],
    denied: ['POST /orders (401)', 'PUT /menu/:id (401)', 'GET /analytics/revenue (401)'],
  },
  {
    role: 'Registered',
    scopes: ['menu:read', 'order:create', 'order:read_own'],
    allowed: ['GET /menu/pizzas', 'POST /orders', 'GET /orders/me'],
    denied: ['PUT /menu/:id (403 Forbidden)', 'GET /analytics/revenue (403 Forbidden)'],
  },
  {
    role: 'Admin',
    scopes: ['menu:read', 'menu:write', 'order:manage'],
    allowed: ['GET /menu/pizzas', 'PUT /menu/:id', 'PATCH /orders/:id/status'],
    denied: ['GET /analytics/revenue (403 — tách quyền tài chính cho Executive)'],
  },
  {
    role: 'Executive',
    scopes: ['menu:read', 'analytics:revenue', 'audit:read'],
    allowed: ['GET /menu/pizzas', 'GET /analytics/revenue', 'GET /audit/logs'],
    denied: ['PUT /menu/:id (403 — Nguyên tắc Đặc quyền tối thiểu Least Privilege)'],
  },
];

type OAuthFlowType = 'auth_code' | 'implicit';

const OAUTH_STEPS: Record<OAuthFlowType, { step: number; title: string; detail: string; note: string }[]> = {
  auth_code: [
    {
      step: 1,
      title: '1. Redirect sang Authorization Server',
      detail: 'App chuyển hướng người dùng đến /authorize?response_type=code&scope=order:create&code_challenge=...',
      note: 'Người dùng chỉ nhập mật khẩu trên trang Identity Provider đáng tin cậy.',
    },
    {
      step: 2,
      title: '2. Nhận Authorization Code ngắn hạn',
      detail: 'IdP trả về trình duyệt một mã ?code=SplxlOBeZQQYbYS6WxSbIA (dùng 1 lần, hết hạn sau vài chục giây).',
      note: 'Access Token CHƯA hề xuất hiện trên trình duyệt hay URL!',
    },
    {
      step: 3,
      title: '3. Backend trao đổi Code lấy Token (Back-Channel)',
      detail: 'Backend gửi POST /oauth/token kèm code + client_secret (hoặc PKCE verifier) qua HTTPS trực tiếp tới IdP.',
      note: 'An toàn tuyệt đối trước lỗi nghe lén URL history hay lộ token phía client.',
    },
    {
      step: 4,
      title: '4. Gọi API Pizza Place bằng Access Token',
      detail: 'Backend/Session dùng Access Token (kèm đúng scope) để gọi Resource Server và dùng Refresh Token gia hạn.',
      note: 'Chuẩn khuyến nghị của OAuth 2.0/2.1 cho Web & Backend!',
    },
  ],
  implicit: [
    {
      step: 1,
      title: '1. Redirect yêu cầu trả Token trực tiếp',
      detail: 'Trình duyệt gọi /authorize?response_type=token&scope=order:create...',
      note: 'Không có bước trung gian Authorization Code hay xác thực Client Secret.',
    },
    {
      step: 2,
      title: '2. Access Token lộ thẳng trên URL trình duyệt!',
      detail: 'IdP chuyển hướng về https://pizzaplace.vn/cb#access_token=eyJhbGci...&expires_in=3600',
      note: 'NGUY HIỂM: Token lưu trong lịch sử trình duyệt, dễ bị rò rỉ qua Referer header hoặc script XSS!',
    },
    {
      step: 3,
      title: '3. Không hỗ trợ Refresh Token an toàn',
      detail: 'Trình duyệt giữ trực tiếp token; kẻ tấn công chiếm được token có thể mạo danh ngay lập tức.',
      note: 'OAuth 2.0 Security Best Current Practice đã loại bỏ (Deprecated) Implicit Flow.',
    },
  ],
};

interface DreadScores {
  damage: number;
  reproducibility: number;
  exploitability: number;
  affected: number;
  discoverability: number;
}

const DREAD_FIELDS: { key: keyof DreadScores; label: string; desc: string }[] = [
  { key: 'damage', label: 'D — Damage Potential', desc: 'Mức thiệt hại nếu bị khai thác thành công' },
  { key: 'reproducibility', label: 'R — Reproducibility', desc: 'Độ dễ tái lập cuộc tấn công' },
  { key: 'exploitability', label: 'E — Exploitability', desc: 'Trình độ/công cụ cần thiết để khai thác' },
  { key: 'affected', label: 'A — Affected Users', desc: 'Tỷ lệ khách hàng bị ảnh hưởng' },
  { key: 'discoverability', label: 'D — Discoverability', desc: 'Độ dễ phát hiện lỗ hổng' },
];

function getRiskBadge(avg: number) {
  if (avg >= 8.5) return { label: 'CRITICAL', cls: 'bg-rose-600 text-white' };
  if (avg >= 7.0) return { label: 'HIGH', cls: 'bg-orange-500 text-white' };
  if (avg >= 4.0) return { label: 'MEDIUM', cls: 'bg-amber-500 text-white' };
  return { label: 'LOW', cls: 'bg-emerald-600 text-white' };
}

export const BeLab4SecurityOauthStride: React.FC<BeLabProps> = ({ isCompleted, onComplete }) => {
  // Section 1: NIST Password Auditor & SHA-256 + Salt
  const [password, setPassword] = useState<string>('correct horse battery staple');
  const [showPass, setShowPass] = useState<boolean>(true);
  const [salt, setSalt] = useState<string>('a9f4c28e10b7d3e5');
  const [prevDigest, setPrevDigest] = useState<string | null>(null);
  const [saltRegenCount, setSaltRegenCount] = useState<number>(0);

  // Section 2: RBAC & OAuth2 Stepper
  const [activeRole, setActiveRole] = useState<RoleKey>('Anonymous');
  const [inspectedRoles, setInspectedRoles] = useState<RoleKey[]>(['Anonymous']);
  const [oauthFlow, setOauthFlow] = useState<OAuthFlowType>('auth_code');
  const [oauthStepIdx, setOauthStepIdx] = useState<number>(0);
  const [visitedAuthCodeEnd, setVisitedAuthCodeEnd] = useState<boolean>(false);
  const [pickedSafeOauth, setPickedSafeOauth] = useState<OAuthFlowType | null>(null);

  // Section 3: STRIDE / OWASP + DREAD Scoring for 2 threats
  const [dread1, setDread1] = useState<DreadScores>({
    damage: 5,
    reproducibility: 5,
    exploitability: 5,
    affected: 5,
    discoverability: 5,
  });
  const [dread2, setDread2] = useState<DreadScores>({
    damage: 5,
    reproducibility: 5,
    exploitability: 5,
    affected: 5,
    discoverability: 5,
  });
  const [touchedT1, setTouchedT1] = useState<boolean>(false);
  const [touchedT2, setTouchedT2] = useState<boolean>(false);

  // NIST checks
  const trimmedLower = password.trim().toLowerCase();
  const hasMinLen = password.length >= 8;
  const notBreached = password.length > 0 && !COMMON_BREACHED.has(trimmedLower);
  const allowsSpaceOrPassphrase = password.includes(' ') || password.length >= 12;
  const isNistValid = hasMinLen && notBreached;
  const currentDigest = sha256Hex(`${password}:${salt}`);

  const handleNewSalt = () => {
    setPrevDigest(currentDigest);
    setSalt(generateSaltHex());
    setSaltRegenCount((c) => c + 1);
  };

  const handleSelectRole = (r: RoleKey) => {
    setActiveRole(r);
    setInspectedRoles((prev) => (prev.includes(r) ? prev : [...prev, r]));
  };

  const handleOauthFlowChange = (flow: OAuthFlowType) => {
    setOauthFlow(flow);
    setOauthStepIdx(0);
  };

  const handleStepSelect = (idx: number) => {
    setOauthStepIdx(idx);
    if (oauthFlow === 'auth_code' && idx === OAUTH_STEPS.auth_code.length - 1) {
      setVisitedAuthCodeEnd(true);
    }
  };

  const avg1 = Number(
    ((dread1.damage + dread1.reproducibility + dread1.exploitability + dread1.affected + dread1.discoverability) / 5).toFixed(1)
  );
  const avg2 = Number(
    ((dread2.damage + dread2.reproducibility + dread2.exploitability + dread2.affected + dread2.discoverability) / 5).toFixed(1)
  );
  const risk1 = getRiskBadge(avg1);
  const risk2 = getRiskBadge(avg2);

  const mission1Done = isNistValid && saltRegenCount >= 1;
  const mission2Done = inspectedRoles.length >= 2 && visitedAuthCodeEnd && pickedSafeOauth === 'auth_code';
  const mission3Done = touchedT1 && touchedT2 && avg1 >= 7.0 && avg2 >= 7.0;
  const allDone = mission1Done && mission2Done && mission3Done;

  useEffect(() => {
    if (allDone && !isCompleted) onComplete();
  }, [allDone, isCompleted, onComplete]);

  const reset = () => {
    setPassword('correct horse battery staple');
    setShowPass(true);
    setSalt('a9f4c28e10b7d3e5');
    setPrevDigest(null);
    setSaltRegenCount(0);
    setActiveRole('Anonymous');
    setInspectedRoles(['Anonymous']);
    setOauthFlow('auth_code');
    setOauthStepIdx(0);
    setVisitedAuthCodeEnd(false);
    setPickedSafeOauth(null);
    setDread1({ damage: 5, reproducibility: 5, exploitability: 5, affected: 5, discoverability: 5 });
    setDread2({ damage: 5, reproducibility: 5, exploitability: 5, affected: 5, discoverability: 5 });
    setTouchedT1(false);
    setTouchedT2(false);
  };

  const activeRoleObj = RBAC_ROLES.find((r) => r.role === activeRole) ?? RBAC_ROLES[0];
  const stepsList = OAUTH_STEPS[oauthFlow];
  const currentStep = stepsList[oauthStepIdx] ?? stepsList[0];

  return (
    <LabShell
      title="BE Lab 4: NIST Password Auditor, OAuth2 Flow & STRIDE/DREAD Lab"
      subtitle="Ch.6: Kiểm định mật khẩu chuẩn NIST 14-Rule + SHA-256 Random Salt, đối chiếu ma trận phân quyền RBAC + luồng OAuth2, và chấm điểm rủi ro STRIDE / OWASP Top 10 bằng thang DREAD."
      isCompleted={isCompleted}
      onReset={reset}
      exportFilename="be-lab4-security-audit.md"
      getExportMarkdown={() =>
        [
          '# BE Lab 4 — Security Audit & Threat Modeling Report',
          '',
          '## 1. NIST SP 800-63B & Salted Hashing',
          `- Password NIST compliant: ${isNistValid ? 'Yes' : 'No'} (Length: ${password.length})`,
          `- Active Salt: ${salt} (Regenerated ${saltRegenCount}x)`,
          `- SHA-256(password:salt): ${currentDigest}`,
          '',
          '## 2. RBAC & OAuth2 Audit',
          `- RBAC Roles inspected: ${inspectedRoles.join(', ')}`,
          `- Recommended OAuth2 Flow selected: ${pickedSafeOauth === 'auth_code' ? 'Authorization Code (+ PKCE)' : pickedSafeOauth ?? 'None'}`,
          '',
          '## 3. STRIDE / OWASP Top 10 DREAD Risk Scores',
          `- Threat 1 (SQL Injection — Tampering / OWASP A03): ${avg1}/10 (${risk1.label})`,
          `- Threat 2 (IDOR / Broken Access Control — Spoofing / OWASP A01): ${avg2}/10 (${risk2.label})`,
        ].join('\n')
      }
      hints={[
        'Ở phần 1, nhập một mật khẩu hoặc passphrase ≥ 8 ký tự (không thuộc danh sách phổ biến, có thể dùng dấu cách) rồi bấm nút "Tạo Salt mới" để thấy mã băm SHA-256 thay đổi hoàn toàn.',
        'Ở phần 2, bấm xem ít nhất 2 vai trò RBAC, duyệt đến bước cuối (Bước 4) của Authorization Code Flow và xác nhận đây là luồng an toàn cho production.',
        'Ở phần 3, kéo các thanh trượt DREAD cho cả 2 lỗ hổng nghiêm trọng (SQL Injection và Broken Access Control/IDOR) lên mức điểm trung bình ≥ 7.0 (High hoặc Critical).',
      ]}
      missions={[
        {
          id: 'be4-1',
          label: `Kiểm định mật khẩu đạt NIST & bấm "Tạo Salt mới" (${saltRegenCount} lần)`,
          done: mission1Done,
        },
        {
          id: 'be4-2',
          label: `Kiểm tra RBAC (${inspectedRoles.length}/4 vai trò), duyệt hết Authorization Code Flow & chọn luồng an toàn`,
          done: mission2Done,
        },
        {
          id: 'be4-3',
          label: `Chấm điểm DREAD cho 2 mối đe dọa STRIDE/OWASP đạt mức High/Critical (${avg1} & ${avg2})`,
          done: mission3Done,
        },
      ]}
    >
      <div className="space-y-6">
        {/* SECTION 1: NIST 14-Rule Auditor & SHA-256 + Random Salt */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <KeyRound className="h-4 w-4 text-indigo-600" /> 1. Kiểm định Mật khẩu NIST 14-Rule & Mô phỏng SHA-256 + Random Salt
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                NIST hiện đại ưu tiên độ dài & passphrase có dấu cách, kiểm tra blacklist mật khẩu lộ lọt, và <strong>không ép buộc</strong> ký tự đặc biệt phức tạp.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                ['Passphrase tốt', 'correct horse battery staple'],
                ['Quá ngắn', 'P@ss1!'],
                ['Mật khẩu lộ', 'password123'],
              ].map(([lbl, val]) => (
                <button
                  key={lbl}
                  type="button"
                  onClick={() => setPassword(val)}
                  className="rounded-lg bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                >
                  Thử: {lbl}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {/* Password input + NIST rules */}
            <div className="space-y-3">
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Nhập mật khẩu hoặc passphrase..."
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 px-3.5 py-2.5 pr-10 font-mono text-xs text-slate-900 dark:text-white focus:border-indigo-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((s) => !s)}
                  className="absolute right-2.5 top-2.5 text-slate-500 hover:text-slate-700"
                  aria-label="Hiện/ẩn mật khẩu"
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>

              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 p-3.5 space-y-2 text-xs">
                <div className="font-bold text-slate-700 dark:text-slate-200">Bảng kiểm NIST SP 800-63B (14-Rule):</div>
                <div className={`flex items-center gap-2 ${hasMinLen ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-600'}`}>
                  {hasMinLen ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <AlertTriangle className="h-4 w-4 shrink-0" />}
                  <span>Tối thiểu 8 ký tự (hiện tại: {password.length} ký tự — khuyến nghị hỗ trợ tới ≥ 64 ký tự)</span>
                </div>
                <div className={`flex items-center gap-2 ${notBreached ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-600'}`}>
                  {notBreached ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <AlertTriangle className="h-4 w-4 shrink-0" />}
                  <span>
                    {notBreached
                      ? 'Không nằm trong danh sách mật khẩu bị rò rỉ phổ biến'
                      : 'BỊ TỪ CHỐI: Mật khẩu quá phổ biến / nằm trong danh sách rò rỉ!'}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    Cho phép dấu cách & passphrase ({allowsSpaceOrPassphrase ? 'Đang tận dụng độ dài/khoảng trắng tốt!' : 'Bạn có thể dùng cụm từ có dấu cách dễ nhớ'})
                  </span>
                </div>
                <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300">
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  <span>Không ép buộc ký tự đặc biệt hay đổi mật khẩu định kỳ 30 ngày (NIST đã bỏ quy tắc cũ).</span>
                </div>
              </div>
            </div>

            {/* SHA-256 + Random Salt Box */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 text-slate-100 p-4 space-y-3 flex flex-col justify-between">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400">
                    <Lock className="h-3.5 w-3.5" /> Lưu trữ An toàn: SHA-256 + Random Salt
                  </span>
                  <button
                    type="button"
                    onClick={handleNewSalt}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-indigo-500"
                  >
                    <RefreshCw className="h-3 w-3" /> Tạo Salt mới
                  </button>
                </div>

                <div className="space-y-1 text-[11px] font-mono">
                  <div className="text-slate-400">
                    Random Salt: <span className="text-amber-300 font-bold">{salt}</span>
                  </div>
                  <div className="text-slate-400 break-all">
                    Input: <span className="text-slate-200">"{password}:{salt}"</span>
                  </div>
                </div>

                <div className="rounded-lg bg-slate-900 border border-slate-800 p-2.5 space-y-1">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    SHA-256 Digest (Lưu trong DB):
                  </div>
                  <div className="font-mono text-[11px] break-all text-emerald-300">{currentDigest}</div>
                </div>

                {prevDigest && (
                  <div className="rounded-lg bg-slate-900/60 border border-slate-800 p-2 text-[10px] font-mono text-slate-400 break-all">
                    <span className="text-amber-400 font-bold">Digest trước đó (cùng password, khác salt):</span> {prevDigest}
                  </div>
                )}
              </div>

              <div className="text-[11px] text-slate-400">
                Cùng 1 mật khẩu nhưng khác Salt cho ra mã băm hoàn toàn khác nhau — vô hiệu hóa tấn công <strong>Rainbow Table</strong> (thực tế production ưu tiên bcrypt / Argon2id).
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2: RBAC Pizza Place + OAuth2 Stepper */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* 2A: RBAC & Scopes */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3.5">
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <Users className="h-4 w-4 text-emerald-600" /> 2A. Ma trận RBAC & Scopes Pizza Place
            </h3>
            <p className="text-xs text-slate-500">
              Chọn từng vai trò để kiểm tra nguyên tắc <strong>Least Privilege</strong> (quyền tối thiểu) và các mã lỗi HTTP 401/403 tương ứng:
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {RBAC_ROLES.map((r) => (
                <button
                  key={r.role}
                  type="button"
                  onClick={() => handleSelectRole(r.role)}
                  className={`rounded-xl py-2 px-2 text-xs font-bold transition-all ${
                    activeRole === r.role
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {r.role}
                </button>
              ))}
            </div>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 p-4 space-y-3 text-xs">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  OAuth2 Scopes được cấp cho {activeRoleObj.role}:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeRoleObj.scopes.map((sc) => (
                    <span
                      key={sc}
                      className="rounded-md bg-indigo-100 dark:bg-indigo-950 px-2 py-0.5 font-mono text-[11px] font-bold text-indigo-700 dark:text-indigo-300"
                    >
                      {sc}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                <div className="rounded-lg bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-900 p-2.5 space-y-1">
                  <div className="font-bold text-emerald-800 dark:text-emerald-300">Được phép (200/201)</div>
                  <ul className="space-y-0.5 font-mono text-[11px] text-emerald-900 dark:text-emerald-200">
                    {activeRoleObj.allowed.map((ep) => (
                      <li key={ep}>✓ {ep}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg bg-rose-50/70 dark:bg-rose-950/30 border border-rose-200/80 dark:border-rose-900 p-2.5 space-y-1">
                  <div className="font-bold text-rose-800 dark:text-rose-300">Bị từ chối (401/403)</div>
                  <ul className="space-y-0.5 font-mono text-[11px] text-rose-900 dark:text-rose-200">
                    {activeRoleObj.denied.map((ep) => (
                      <li key={ep}>✕ {ep}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* 2B: OAuth2 Flow Stepper */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3.5 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                  <ShieldCheck className="h-4 w-4 text-indigo-600" /> 2B. OAuth2 Flow Stepper
                </h3>
                <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 text-[11px] font-bold">
                  <button
                    type="button"
                    onClick={() => handleOauthFlowChange('auth_code')}
                    className={`rounded-lg px-2.5 py-1 ${
                      oauthFlow === 'auth_code'
                        ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-300 shadow-sm'
                        : 'text-slate-500'
                    }`}
                  >
                    Authorization Code
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOauthFlowChange('implicit')}
                    className={`rounded-lg px-2.5 py-1 ${
                      oauthFlow === 'implicit'
                        ? 'bg-white dark:bg-slate-900 text-rose-700 dark:text-rose-300 shadow-sm'
                        : 'text-slate-500'
                    }`}
                  >
                    Implicit Flow
                  </button>
                </div>
              </div>

              {/* Step pills */}
              <div className="flex gap-1.5">
                {stepsList.map((st, idx) => (
                  <button
                    key={st.step}
                    type="button"
                    onClick={() => handleStepSelect(idx)}
                    className={`flex-1 rounded-lg py-1.5 text-xs font-bold transition-all ${
                      oauthStepIdx === idx
                        ? oauthFlow === 'auth_code'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-rose-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Bước {st.step}
                  </button>
                ))}
              </div>

              {/* Active step card */}
              <div
                className={`rounded-xl border p-3.5 space-y-2 text-xs ${
                  oauthFlow === 'auth_code'
                    ? 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-900 dark:bg-emerald-950/20'
                    : 'border-rose-200 bg-rose-50/40 dark:border-rose-900 dark:bg-rose-950/20'
                }`}
              >
                <div className="font-bold text-slate-900 dark:text-white">{currentStep.title}</div>
                <div className="rounded-lg bg-white/80 dark:bg-slate-900/80 p-2 font-mono text-[11px] text-slate-700 dark:text-slate-300 break-all">
                  {currentStep.detail}
                </div>
                <div className={oauthFlow === 'auth_code' ? 'text-emerald-800 dark:text-emerald-200 font-medium' : 'text-rose-700 dark:text-rose-300 font-medium'}>
                  {currentStep.note}
                </div>
                <div className="flex justify-between pt-1">
                  <button
                    type="button"
                    disabled={oauthStepIdx === 0}
                    onClick={() => handleStepSelect(Math.max(0, oauthStepIdx - 1))}
                    className="rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1 text-[11px] font-bold disabled:opacity-40"
                  >
                    ← Bước trước
                  </button>
                  <button
                    type="button"
                    disabled={oauthStepIdx >= stepsList.length - 1}
                    onClick={() => handleStepSelect(Math.min(stepsList.length - 1, oauthStepIdx + 1))}
                    className="rounded-lg bg-indigo-600 px-2.5 py-1 text-[11px] font-bold text-white disabled:opacity-40"
                  >
                    Bước tiếp →
                  </button>
                </div>
              </div>
            </div>

            {/* Security decision */}
            <div className="border-t border-slate-200 dark:border-slate-800 pt-3 space-y-2">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                Quyết định kiến trúc: Chọn luồng OAuth2 an toàn cho Pizza Place Production?
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setPickedSafeOauth('auth_code')}
                  className={`flex-1 rounded-xl py-2 px-3 text-xs font-bold ${
                    pickedSafeOauth === 'auth_code'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  Authorization Code (+ PKCE)
                </button>
                <button
                  type="button"
                  onClick={() => setPickedSafeOauth('implicit')}
                  className={`flex-1 rounded-xl py-2 px-3 text-xs font-bold ${
                    pickedSafeOauth === 'implicit'
                      ? 'bg-rose-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  Implicit Flow
                </button>
              </div>
              {pickedSafeOauth === 'implicit' && (
                <div className="text-[11px] text-rose-600 font-medium">
                  Không an toàn! Implicit Flow trả thẳng token lên URL fragment nên đã bị OAuth 2.1 khai tử.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* SECTION 3: STRIDE / OWASP Top 10 & DREAD Calculator */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div>
            <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
              <ShieldAlert className="h-4 w-4 text-rose-600" /> 3. Máy chấm điểm Rủi ro DREAD (1–10) cho 2 Mối đe dọa STRIDE / OWASP Top 10
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Đánh giá cả 2 lỗ hổng nghiêm trọng dưới đây bằng thanh trượt DREAD (điểm trung bình ≥ 7.0 = High, ≥ 8.5 = Critical) để ưu tiên vá lỗi khẩn cấp.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {/* Threat 1 */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    STRIDE: Tampering & Info Disclosure · OWASP A03
                  </div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white mt-0.5">
                    Mối đe dọa #1: SQL Injection tại endpoint tìm đơn hàng
                  </div>
                  <code className="block mt-1 text-[10px] font-mono text-rose-600 dark:text-rose-400">
                    {"SELECT * FROM orders WHERE code = '" + "${req.query.code}" + "'"}
                  </code>
                </div>
                <span className={`rounded-lg px-2.5 py-1 font-mono text-xs font-extrabold shrink-0 ${risk1.cls}`}>
                  {avg1} · {risk1.label}
                </span>
              </div>

              <div className="space-y-2">
                {DREAD_FIELDS.map((f) => (
                  <div key={f.key} className="space-y-0.5">
                    <div className="flex justify-between text-[11px]">
                      <span className="font-semibold text-slate-700 dark:text-slate-300">{f.label}</span>
                      <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{dread1[f.key]}/10</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={10}
                      value={dread1[f.key]}
                      onChange={(e) => {
                        setTouchedT1(true);
                        setDread1((prev) => ({ ...prev, [f.key]: Number(e.target.value) }));
                      }}
                      className="w-full accent-indigo-600 cursor-pointer"
                    />
                  </div>
                ))}
              </div>

              <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-2.5 text-[11px] text-slate-600 dark:text-slate-300">
                <strong>Biện pháp vá:</strong> Dùng Parameterized Queries / Prepared Statements (<code className="font-mono">WHERE code = ?</code>) và quyền DB tối thiểu.
              </div>
            </div>

            {/* Threat 2 */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    STRIDE: Spoofing & Elevation of Privilege · OWASP A01
                  </div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white mt-0.5">
                    Mối đe dọa #2: Broken Access Control (IDOR) đọc đơn khách khác
                  </div>
                  <code className="block mt-1 text-[10px] font-mono text-rose-600 dark:text-rose-400">
                    GET /api/orders/1042 → đổi thành /1043 không check ownerId
                  </code>
                </div>
                <span className={`rounded-lg px-2.5 py-1 font-mono text-xs font-extrabold shrink-0 ${risk2.cls}`}>
                  {avg2} · {risk2.label}
                </span>
              </div>

              <div className="space-y-2">
                {DREAD_FIELDS.map((f) => (
                  <div key={f.key} className="space-y-0.5">
                    <div className="flex justify-between text-[11px]">
                      <span className="font-semibold text-slate-700 dark:text-slate-300">{f.label}</span>
                      <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{dread2[f.key]}/10</span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={10}
                      value={dread2[f.key]}
                      onChange={(e) => {
                        setTouchedT2(true);
                        setDread2((prev) => ({ ...prev, [f.key]: Number(e.target.value) }));
                      }}
                      className="w-full accent-indigo-600 cursor-pointer"
                    />
                  </div>
                ))}
              </div>

              <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 p-2.5 text-[11px] text-slate-600 dark:text-slate-300">
                <strong>Biện pháp vá:</strong> Xác thực <code className="font-mono">order.userId === jwt.sub</code> ở phía Server cho mọi truy vấn tài nguyên và áp dụng RBAC.
              </div>
            </div>
          </div>
        </div>
      </div>
    </LabShell>
  );
};
