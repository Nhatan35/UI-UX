import React, { useState } from 'react';
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Download,
  FileCode2,
  ShieldAlert,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {
  RESTAPI_ARCHITECT_TEMPLATES,
  RESTAPI_CAPSTONE_STAGES,
  RESTAPI_GOVERNANCE_CHECKLIST,
  RESTAPI_REAL_WORLD_CASES,
} from '../../data/restapi';
import { downloadTextFile } from '../../utils/exportMarkdown';
import type { LearningProgressState } from '../../types/curriculum';

interface RestApiCapstoneViewProps {
  progress: LearningProgressState;
  onToggleStage: (stage: number) => void;
  onToggleChecklist: (itemId: string) => void;
  onNavigate: (hash: string) => void;
}

type ApiCapstoneTab = 'magic-store' | 'architect' | 'governance';

export const RestApiCapstoneView: React.FC<RestApiCapstoneViewProps> = ({
  progress,
  onToggleStage,
  onToggleChecklist,
  onNavigate,
}) => {
  const [tab, setTab] = useState<ApiCapstoneTab>('magic-store');
  const [tplId, setTplId] = useState(RESTAPI_ARCHITECT_TEMPLATES[0].id);
  const [authChoice, setAuthChoice] = useState<'apikey' | 'oauth2'>('oauth2');
  const [paginationChoice, setPaginationChoice] = useState<'offset' | 'cursor'>('cursor');
  const [versioningChoice, setVersioningChoice] = useState<'global-v1' | 'evolution' | 'hybrid'>('hybrid');
  const [useRfc9457, setUseRfc9457] = useState(true);
  const [useHypermediaAi, setUseHypermediaAi] = useState(true);
  const [use4GateCi, setUse4GateCi] = useState(true);
  const [useRfc8594, setUseRfc8594] = useState(true);

  const tpl =
    RESTAPI_ARCHITECT_TEMPLATES.find((t) => t.id === tplId) ?? RESTAPI_ARCHITECT_TEMPLATES[0];

  const auditChecks = [
    {
      label: 'Bảo mật OAuth 2.0 + Fine-grained Scopes (khuyên dùng Ch.9)',
      pass: authChoice === 'oauth2',
      hint: 'OAuth 2.0 hỗ trợ delegation, scope OR/AND và tránh chia sẻ mật khẩu/API key tĩnh.',
    },
    {
      label: 'Phân trang Cursor-based ổn định O(1) (Ch.10)',
      pass: paginationChoice === 'cursor',
      hint: 'Tránh trùng/bỏ sót bản ghi khi dữ liệu chèn mới liên tục như Offset Pagination.',
    },
    {
      label: 'Tránh anti-pattern hardcode global /v1/ trong base URL (Ch.13)',
      pass: versioningChoice !== 'global-v1',
      hint: 'Ưu tiên Evolution-only (Postel’s Law) hoặc Stripe Acacia Hybrid Versioning.',
    },
    {
      label: 'Chuẩn hóa lỗi RFC 9457 application/problem+json (Ch.10)',
      pass: useRfc9457,
      hint: 'Đảm bảo machine-readable error thống nhất giữa client và API Gateway.',
    },
    {
      label: 'Hypermedia-lite / HAL-FORMS (_links, _actions, _templates) cho Humans & AI (Ch.12)',
      pass: useHypermediaAi,
      hint: 'Cho phép client & AI Agents tự khám phá hành động hợp lệ theo trạng thái.',
    },
    {
      label: 'Shift-Left 4-Gate CI/CD + Dual-Channel RFC 8594 Sunset (Ch.10 & Ch.13)',
      pass: use4GateCi && useRfc8594,
      hint: 'Chặn breaking change từ PR và báo trước deprecation bằng Sunset + Deprecation + Link.',
    },
  ];
  const score = Math.round((auditChecks.filter((c) => c.pass).length / auditChecks.length) * 100);

  const exportOpenApiYaml = () => {
    const pathsBlock = tpl.starterEndpoints
      .map(
        (ep) => `  ${ep.path}:
    ${ep.method.toLowerCase()}:
      operationId: ${ep.method.toLowerCase()}${ep.path.replace(/[^a-zA-Z0-9]/g, '')}
      summary: ${ep.summary}
      responses:
        '200':
          description: Success (${ep.pattern})
        '400':
          $ref: '#/components/responses/ProblemError'`,
      )
      .join('\n');

    const yaml = `openapi: 3.1.0
info:
  title: ${tpl.name}
  version: 1.0.0
  description: |
    ${tpl.tagline}
    Domain Context: ${tpl.domainContext}
    Versioning Policy: ${versioningChoice} | Pagination: ${paginationChoice}
    Hypermedia/AI Ready: ${useHypermediaAi ? 'HAL-FORMS Enabled' : 'REST-ish L2'}
servers:
  - url: https://api.example.com
    description: Production (No hardcoded /v1/ in base URL)
paths:
${pathsBlock}
components:
  securitySchemes:
    ${authChoice === 'oauth2' ? `oauth2:\n      type: oauth2\n      flows:\n        authorizationCode:\n          authorizationUrl: https://auth.example.com/authorize\n          tokenUrl: https://auth.example.com/token\n          scopes:\n            read: Read domain resources\n            write: Mutate domain workflows` : `apiKey:\n      type: apiKey\n      in: header\n      name: X-API-Key`}
  responses:
    ProblemError:
      description: ${useRfc9457 ? 'RFC 9457 Problem Details' : 'Standard Error'}
      content:
        ${useRfc9457 ? 'application/problem+json' : 'application/json'}:
          schema:
            type: object
            required: [type, title, status]
            properties:
              type: { type: string, format: uri }
              title: { type: string }
              status: { type: integer }
              detail: { type: string }
`;
    downloadTextFile(`${tpl.id}-openapi-3.1.yaml`, yaml, 'text/yaml;charset=utf-8');
  };

  const groups = Array.from(new Set(RESTAPI_GOVERNANCE_CHECKLIST.map((c) => c.group)));
  const checkedCount = progress.apiChecklistCheckedIds.length;

  const exportGovernanceChecklist = () => {
    const lines = [
      `# Production API Governance Audit (${checkedCount}/${RESTAPI_GOVERNANCE_CHECKLIST.length})`,
      '',
      ...RESTAPI_GOVERNANCE_CHECKLIST.map(
        (item) =>
          `- [${progress.apiChecklistCheckedIds.includes(item.id) ? 'x' : ' '}] **[${item.priority}] ${item.title}** (${item.chapterRef}) — ${item.detail}`,
      ),
    ];
    downloadTextFile('restapi-governance-checklist.md', lines.join('\n'));
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-16">
      <div className="studio-card relative overflow-hidden rounded-3xl p-6 sm:p-7 space-y-4">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-rose-600 via-pink-500 to-orange-500" />
        <button
          type="button"
          onClick={() => onNavigate('#/restapi')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700 dark:text-rose-400 hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Quay lại Tổng quan REST API
        </button>

        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Magic Items Store Capstone, OpenAPI 3.1 Architect &amp; Governance
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl">
            Hành trình tiến hóa 4 chặng của <strong>Magic Items Store</strong> (Ch.3 → Ch.13), 4 Case Study thực chiến
            (<em>Adidas, Stripe, Twilio, Apideck</em>), trình thiết kế xuất <code>openapi.yaml</code> 3.1 và Checklist 20 tiêu chí quản trị API.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {[
            { id: 'magic-store' as ApiCapstoneTab, label: '1. Magic Store & Case Studies', icon: Trophy },
            { id: 'architect' as ApiCapstoneTab, label: '2. OpenAPI 3.1 Contract Architect', icon: FileCode2 },
            { id: 'governance' as ApiCapstoneTab, label: '3. 20-Item API Governance Checklist', icon: ClipboardCheck },
          ].map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                  active
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'bg-stone-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-stone-200 dark:hover:bg-slate-700'
                }`}
              >
                <Icon className="h-4 w-4" />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: Magic Store 4 Stages + Real World Cases */}
      {tab === 'magic-store' && (
        <div className="space-y-6">
          <div className="space-y-4">
            {RESTAPI_CAPSTONE_STAGES.map((st) => {
              const done = progress.apiCapstoneCompletedStages.includes(st.stage);
              return (
                <div key={st.stage} className="studio-card rounded-2xl p-5 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-[11px] font-bold text-rose-700 dark:text-rose-400">
                        CHẶNG {st.stage}/4 • {st.chapterRef}
                      </span>
                      <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                        {st.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleStage(st.stage)}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold ${
                        done
                          ? 'bg-emerald-600 text-white'
                          : 'border border-rose-300 dark:border-rose-700 text-rose-700 dark:text-rose-300 hover:bg-rose-50'
                      }`}
                    >
                      {done ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Circle className="h-3.5 w-3.5" />}
                      {done ? 'Đã hoàn tất chặng' : 'Đánh dấu xong'}
                    </button>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">{st.summary}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    <div className="rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/60 dark:bg-rose-950/30 p-3">
                      <strong className="text-rose-800 dark:text-rose-300">Trước khi chuẩn hóa:</strong>
                      <p className="mt-1 text-slate-700 dark:text-slate-300">{st.beforeState}</p>
                    </div>
                    <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/60 dark:bg-emerald-950/30 p-3">
                      <strong className="text-emerald-800 dark:text-emerald-300">Sau khi áp dụng Pattern:</strong>
                      <p className="mt-1 text-slate-700 dark:text-slate-300">{st.afterState}</p>
                    </div>
                  </div>
                  <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                    {st.keyDecisions.map((d, idx) => (
                      <li key={idx}>• {d}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <section className="space-y-3">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Building2 className="h-5 w-5 text-rose-600" /> 4 Case Studies Thực Chiến Trong Sách
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {RESTAPI_REAL_WORLD_CASES.map((cs) => (
                <div key={cs.id} className="studio-card rounded-2xl p-5 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-rose-100 dark:bg-rose-950/70 px-2.5 py-0.5 font-extrabold text-rose-800 dark:text-rose-300">
                      {cs.company}
                    </span>
                    <span className="font-mono text-slate-400">{cs.chapterRef}</span>
                  </div>
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">{cs.title}</h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    <strong>Thách thức:</strong> {cs.challenge}
                  </p>
                  <p className="text-slate-600 dark:text-slate-300">
                    <strong>Giải pháp:</strong> {cs.patternApplied}
                  </p>
                  <div className="rounded-xl bg-amber-50/70 dark:bg-amber-950/30 p-2.5 text-amber-900 dark:text-amber-200">
                    <strong>Bài học rút ra:</strong> {cs.takeaway}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: OpenAPI 3.1 Contract Architect */}
      {tab === 'architect' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {RESTAPI_ARCHITECT_TEMPLATES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTplId(item.id)}
                className={`rounded-2xl border p-4 text-left transition-all ${
                  tplId === item.id
                    ? 'border-rose-500 bg-rose-50/70 dark:bg-rose-950/50 shadow-xs'
                    : 'border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-rose-300'
                }`}
              >
                <div className="text-sm font-extrabold text-slate-900 dark:text-white">{item.name}</div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">{item.tagline}</p>
              </button>
            ))}
          </div>

          <div className="studio-card rounded-3xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  Thiết kế Hợp Đồng OpenAPI 3.1: {tpl.name}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">{tpl.domainContext}</p>
              </div>
              <button
                type="button"
                onClick={exportOpenApiYaml}
                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700"
              >
                <Download className="h-3.5 w-3.5" /> Xuất openapi-3.1.yaml
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 dark:text-slate-300">1. Cơ chế Bảo mật</label>
                <select
                  value={authChoice}
                  onChange={(e) => setAuthChoice(e.target.value as 'apikey' | 'oauth2')}
                  className="w-full rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-slate-900 dark:text-white"
                >
                  <option value="oauth2">OAuth 2.0 + Fine-grained Scopes (OR/AND)</option>
                  <option value="apikey">Chỉ dùng API Key tĩnh</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 dark:text-slate-300">2. Chiến lược Phân trang</label>
                <select
                  value={paginationChoice}
                  onChange={(e) => setPaginationChoice(e.target.value as 'offset' | 'cursor')}
                  className="w-full rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-slate-900 dark:text-white"
                >
                  <option value="cursor">Cursor-Based Pagination (O(1))</option>
                  <option value="offset">Offset / Limit Pagination</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 dark:text-slate-300">3. Chiến lược Versioning</label>
                <select
                  value={versioningChoice}
                  onChange={(e) =>
                    setVersioningChoice(e.target.value as 'global-v1' | 'evolution' | 'hybrid')
                  }
                  className="w-full rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-slate-900 dark:text-white"
                >
                  <option value="hybrid">Stripe Acacia Hybrid Model</option>
                  <option value="evolution">Evolution-Only (Postel&apos;s Law)</option>
                  <option value="global-v1">Hardcode /v1/ trong Base URL</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              {[
                { label: 'Chuẩn lỗi RFC 9457 application/problem+json', val: useRfc9457, set: setUseRfc9457 },
                { label: 'Hỗ trợ AI-Navigable Hypermedia (HAL-FORMS _templates)', val: useHypermediaAi, set: setUseHypermediaAi },
                { label: 'Bật 4-Gate Shift-Left CI/CD (Spectral→Prism→Fuzz)', val: use4GateCi, set: setUse4GateCi },
                { label: 'Dual-Channel Deprecation & RFC 8594 Sunset', val: useRfc8594, set: setUseRfc8594 },
              ].map((sw) => (
                <label
                  key={sw.label}
                  className="flex items-center gap-2.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-stone-50/70 dark:bg-slate-800/40 px-3.5 py-2.5 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={sw.val}
                    onChange={(e) => sw.set(e.target.checked)}
                    className="h-4 w-4 accent-rose-600"
                  />
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{sw.label}</span>
                </label>
              ))}
            </div>

            {/* Starter Endpoints */}
            <div className="space-y-2">
              <div className="text-xs font-extrabold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-rose-500" /> Endpoints cốt lõi sẽ được sinh vào file YAML:
              </div>
              <div className="space-y-1.5">
                {tpl.starterEndpoints.map((ep) => (
                  <div
                    key={`${ep.method}-${ep.path}`}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900/60 px-3.5 py-2 text-xs"
                  >
                    <div className="flex items-center gap-2 font-mono">
                      <span className="rounded bg-rose-100 dark:bg-rose-950 px-1.5 py-0.5 font-bold text-rose-700 dark:text-rose-300">
                        {ep.method}
                      </span>
                      <span className="font-bold text-slate-900 dark:text-white">{ep.path}</span>
                    </div>
                    <span className="text-slate-500 dark:text-slate-400">{ep.pattern}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Audit Result */}
            <div className="rounded-2xl border border-rose-200 dark:border-rose-800 bg-rose-50/50 dark:bg-slate-900/70 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-rose-800 dark:text-rose-300">
                  Kết quả Auto-Audit chuẩn Jarzyna &amp; Amzani (2025)
                </span>
                <span
                  className={`rounded-full px-3 py-0.5 text-xs font-extrabold ${
                    score >= 85 ? 'bg-emerald-600 text-white' : 'bg-amber-500 text-white'
                  }`}
                >
                  {score}/100 điểm
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {auditChecks.map((c, idx) => (
                  <div
                    key={idx}
                    className={`rounded-xl p-3 text-xs border ${
                      c.pass
                        ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-900/60 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200'
                        : 'border-rose-200 bg-rose-50/70 dark:border-rose-900/60 dark:bg-rose-950/30 text-rose-900 dark:text-rose-200'
                    }`}
                  >
                    <div className="font-bold flex items-center gap-1.5">
                      {c.pass ? (
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                      ) : (
                        <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
                      )}
                      {c.label}
                    </div>
                    <p className="mt-1 opacity-90">{c.hint}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: 20-Item Production API Governance Checklist */}
      {tab === 'governance' && (
        <section className="studio-card rounded-3xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <ClipboardCheck className="h-5 w-5 text-rose-600" />
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Production API Governance Checklist ({checkedCount}/{RESTAPI_GOVERNANCE_CHECKLIST.length})
              </h2>
            </div>
            <button
              type="button"
              onClick={exportGovernanceChecklist}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-rose-700"
            >
              <Download className="h-3.5 w-3.5" /> Xuất Audit (.md)
            </button>
          </div>

          <div className="space-y-4">
            {groups.map((grp) => (
              <div key={grp} className="space-y-2">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-rose-700 dark:text-rose-300">
                  {grp}
                </h3>
                <div className="space-y-2">
                  {RESTAPI_GOVERNANCE_CHECKLIST.filter((c) => c.group === grp).map((item) => {
                    const checked = progress.apiChecklistCheckedIds.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onToggleChecklist(item.id)}
                        className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-colors ${
                          checked
                            ? 'border-emerald-300 bg-emerald-50/50 dark:border-emerald-900 dark:bg-emerald-950/20'
                            : 'border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 hover:border-rose-300'
                        }`}
                      >
                        {checked ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="h-4 w-4 text-slate-300 shrink-0 mt-0.5" />
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                                item.priority === 'P0'
                                  ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                                  : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                              }`}
                            >
                              {item.priority}
                            </span>
                            <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                              {item.title}
                            </span>
                            <span className="text-[11px] font-mono text-slate-400">{item.chapterRef}</span>
                          </div>
                          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{item.detail}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
