import React, { useState } from 'react';
import {
  ArrowLeft,
  Award,
  Briefcase,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Cpu,
  Download,
  ShieldAlert,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {
  BACKEND_ARCHITECT_TEMPLATES,
  BACKEND_CAPSTONE_STAGES,
  BACKEND_READINESS_CHECKLIST,
  BIG_O_CHEATSHEET,
  INTERVIEWER_QUESTIONS,
  INTERVIEW_MODULES,
  SENIOR_TRAITS,
} from '../../data/backend';
import { BackendDiagram } from './BackendDiagrams';
import { downloadTextFile } from '../../utils/exportMarkdown';
import type { LearningProgressState } from '../../types/curriculum';

interface BackendCapstoneViewProps {
  progress: LearningProgressState;
  onToggleStage: (stage: number) => void;
  onToggleChecklist: (itemId: string) => void;
  onNavigate: (hash: string) => void;
}

type CapstoneTab = 'pizza' | 'architect' | 'career';

export const BackendCapstoneView: React.FC<BackendCapstoneViewProps> = ({
  progress,
  onToggleStage,
  onToggleChecklist,
  onNavigate,
}) => {
  const [tab, setTab] = useState<CapstoneTab>('pizza');
  const [selectedTplId, setSelectedTplId] = useState(BACKEND_ARCHITECT_TEMPLATES[0].id);
  const [dbChoice, setDbChoice] = useState<'sql' | 'mongo' | 'polyglot'>('sql');
  const [cacheChoice, setCacheChoice] = useState<'none' | 'aside' | 'writethrough'>('aside');
  const [consistencyChoice, setConsistencyChoice] = useState<'strong' | 'eventual'>('strong');
  const [useQueue, setUseQueue] = useState(true);
  const [statelessApp, setStatelessApp] = useState(true);
  const [useCircuitBreaker, setUseCircuitBreaker] = useState(true);
  const [separateS3, setSeparateS3] = useState(true);
  const [traitScores, setTraitScores] = useState<Record<string, number>>({});

  const tpl =
    BACKEND_ARCHITECT_TEMPLATES.find((t) => t.id === selectedTplId) ??
    BACKEND_ARCHITECT_TEMPLATES[0];

  const auditChecks = [
    {
      label: 'Phù hợp yêu cầu Consistency của bài toán',
      pass: consistencyChoice === tpl.recommendedConsistency,
      hint: `Bài toán ${tpl.name} khuyến nghị ${tpl.recommendedConsistency === 'strong' ? 'Strong Consistency' : 'Eventual Consistency'}.`,
    },
    {
      label: 'Tách Web/API Server Stateless hoàn toàn (không Sticky Session RAM)',
      pass: statelessApp,
      hint: 'Cho phép Load Balancer phân tải tự do và Kubernetes auto-replace khi node sập.',
    },
    {
      label: 'Áp dụng Redis Caching giảm tải DB đọc/session',
      pass: cacheChoice !== 'none',
      hint: 'Kết hợp Cache-aside/Write-through + TTL + LRU theo nguyên lý Pareto 80/20.',
    },
    {
      label: 'Tách tác vụ nặng sang Message Queue (Kafka/RabbitMQ)',
      pass: useQueue,
      hint: 'Tăng perceived performance và hấp thụ spike traffic.',
    },
    {
      label: 'Tách file ảnh/nhị phân sang Object Storage (S3 + CDN), cấm BLOB trong DB',
      pass: separateS3,
      hint: 'Ảnh chiếm >99% dung lượng lưu trữ — tuyệt đối không nhồi vào CSDL giao dịch.',
    },
    {
      label: 'Bảo vệ downstream bằng Circuit Breaker & Sidecar Pattern',
      pass: useCircuitBreaker,
      hint: 'Ngăn cascading failure khi dịch vụ phụ hoặc cổng đối tác chậm/sập.',
    },
  ];
  const auditScore = Math.round((auditChecks.filter((c) => c.pass).length / auditChecks.length) * 100);

  const exportAdr = () => {
    const md = [
      `# Architecture Decision Record (ADR) — ${tpl.name}`,
      '',
      `> **Mô tả:** ${tpl.tagline}`,
      `> **Quy mô:** ${tpl.scaleProfile.dau.toLocaleString()} DAU • ${tpl.scaleProfile.qps} QPS • ${tpl.scaleProfile.readWriteRatio}`,
      `> **Điểm kiểm định Pedro Marquez-Soto:** ${auditScore}/100`,
      '',
      '## Quyết định kiến trúc đã chọn',
      `- **Database Tier:** ${dbChoice === 'sql' ? 'PostgreSQL ACID' : dbChoice === 'mongo' ? 'MongoDB Sharded' : 'Polyglot (PostgreSQL + MongoDB)'} *(Khuyến nghị: ${tpl.recommendedDb})*`,
      `- **Caching Tier:** ${cacheChoice} *(Khuyến nghị: ${tpl.recommendedCache})*`,
      `- **Consistency Model:** ${consistencyChoice} *(Khuyến nghị: ${tpl.recommendedConsistency})*`,
      `- **Async Queue:** ${useQueue ? tpl.recommendedQueue : 'Chưa bật (cảnh báo nghẽn đồng bộ)'}`,
      `- **Stateless App + S3 Separation + Circuit Breaker:** ${statelessApp && separateS3 && useCircuitBreaker ? 'Đạt chuẩn Production' : 'Cần bổ sung'}`,
      '',
      '## Ràng buộc bảo mật & chịu lỗi bắt buộc',
      ...tpl.requiredMitigations.map((m) => `- ${m}`),
    ].join('\n');
    downloadTextFile(`adr-${tpl.id}.md`, md);
  };

  const exportDockerCompose = () => {
    const yml = `services:
  nginx:
    image: nginx:1.27-alpine
    ports:
      - "8080:80"
    depends_on:
      - api1
      - api2
      - api3
  api1:
    build: ./web
    environment:
      - NODE_ENV=production
      - REDIS_URL=redis://redis:6379
      - CONSISTENCY_MODE=${consistencyChoice}
  api2:
    build: ./web
    environment:
      - NODE_ENV=production
      - REDIS_URL=redis://redis:6379
  api3:
    build: ./web
    environment:
      - NODE_ENV=production
      - REDIS_URL=redis://redis:6379
  redis:
    image: redis:7-alpine
    command: ["redis-server", "--maxmemory-policy", "allkeys-lru"]
# Lưu ý Ch.9: Production Database stateful nên chạy trên Managed DB / VM riêng biệt!
`;
    downloadTextFile(`docker-compose-${tpl.id}.yml`, yml, 'text/yaml;charset=utf-8');
  };

  const checklistGroups = Array.from(new Set(BACKEND_READINESS_CHECKLIST.map((c) => c.group)));
  const checkedCount = progress.beChecklistCheckedIds.length;

  const exportChecklist = () => {
    const lines = [
      `# Production Backend Readiness Audit (${checkedCount}/${BACKEND_READINESS_CHECKLIST.length})`,
      '',
      ...BACKEND_READINESS_CHECKLIST.map(
        (item) =>
          `- [${progress.beChecklistCheckedIds.includes(item.id) ? 'x' : ' '}] **[${item.priority}] ${item.title}** (${item.chapterRef}) — ${item.detail}`,
      ),
    ];
    downloadTextFile('backend-production-checklist.md', lines.join('\n'));
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-16">
      <div className="studio-card relative overflow-hidden rounded-3xl p-6 sm:p-7 space-y-4">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-violet-600 via-purple-500 to-indigo-500" />
        <button
          type="button"
          onClick={() => onNavigate('#/backend')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 dark:text-violet-400 hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Quay lại Tổng quan Backend
        </button>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              System Design Capstone, Architect &amp; Senior Career Hub
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
              Tổng hợp toàn bộ Chương 11–12: lộ trình 6 bước <strong>Pizza Place v2 at Scale</strong>,
              trình thiết kế kiến trúc xuất ADR + <code>docker-compose.yml</code>, Checklist 20 tiêu chí
              và bộ ôn phỏng vấn Senior 4 Module.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {[
            { id: 'pizza' as CapstoneTab, label: '1. Pizza Place v2 (6 Chặng)', icon: Trophy },
            { id: 'architect' as CapstoneTab, label: '2. System Design Architect (.md/.yml)', icon: Cpu },
            { id: 'career' as CapstoneTab, label: '3. 20-Item Checklist & Interview Hub', icon: Briefcase },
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
                    ? 'bg-violet-600 text-white shadow-xs'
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

      {/* TAB 1: Pizza Place v2 6-Stage Blueprint */}
      {tab === 'pizza' && (
        <div className="space-y-5">
          <BackendDiagram diagramKey="be-pizza-v2-hld" />

          <div className="space-y-3.5">
            {BACKEND_CAPSTONE_STAGES.map((st) => {
              const done = progress.beCapstoneCompletedStages.includes(st.stage);
              return (
                <div key={st.stage} className="studio-card rounded-2xl p-5 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-[11px] font-bold text-violet-700 dark:text-violet-400">
                        CHẶNG {st.stage}/6 • {st.bookRef}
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
                          : 'border border-violet-300 dark:border-violet-700 text-violet-700 dark:text-violet-300 hover:bg-violet-50'
                      }`}
                    >
                      {done ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Circle className="h-3.5 w-3.5" />}
                      {done ? 'Đã nắm vững' : 'Đánh dấu xong'}
                    </button>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {st.summary}
                  </p>
                  <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                    {st.keyDecisions.map((d, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-violet-500 shrink-0" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="rounded-xl bg-violet-50/70 dark:bg-violet-950/40 px-3 py-2 text-[11px] font-mono font-bold text-violet-800 dark:text-violet-200">
                    Output: {st.metricsOrArtifact}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: Interactive System Design Architect */}
      {tab === 'architect' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {BACKEND_ARCHITECT_TEMPLATES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedTplId(item.id)}
                className={`rounded-2xl border p-4 text-left transition-all ${
                  selectedTplId === item.id
                    ? 'border-violet-500 bg-violet-50/70 dark:bg-violet-950/50 shadow-xs'
                    : 'border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-violet-300'
                }`}
              >
                <div className="text-sm font-extrabold text-slate-900 dark:text-white">{item.name}</div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 line-clamp-2">{item.tagline}</p>
                <div className="mt-2 font-mono text-[11px] font-bold text-violet-700 dark:text-violet-300">
                  {item.scaleProfile.dau.toLocaleString()} DAU • {item.scaleProfile.qps} QPS
                </div>
              </button>
            ))}
          </div>

          <div className="studio-card rounded-3xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  Cấu hình Kiến trúc cho {tpl.name}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Workload: {tpl.scaleProfile.readWriteRatio} • Payload TB: {tpl.scaleProfile.payloadKb} KB
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={exportAdr}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-violet-700"
                >
                  <Download className="h-3.5 w-3.5" /> Xuất ADR (.md)
                </button>
                <button
                  type="button"
                  onClick={exportDockerCompose}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-violet-300 dark:border-violet-700 px-3.5 py-2 text-xs font-bold text-violet-700 dark:text-violet-300 hover:bg-violet-50 dark:hover:bg-violet-950/40"
                >
                  <Download className="h-3.5 w-3.5" /> Xuất docker-compose.yml
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 dark:text-slate-300">1. Cơ sở dữ liệu</label>
                <select
                  value={dbChoice}
                  onChange={(e) => setDbChoice(e.target.value as 'sql' | 'mongo' | 'polyglot')}
                  className="w-full rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-slate-900 dark:text-white"
                >
                  <option value="sql">PostgreSQL (ACID Relational)</option>
                  <option value="mongo">MongoDB (Sharded Document)</option>
                  <option value="polyglot">Polyglot (SQL + NoSQL)</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 dark:text-slate-300">2. Chiến lược Redis Cache</label>
                <select
                  value={cacheChoice}
                  onChange={(e) => setCacheChoice(e.target.value as 'none' | 'aside' | 'writethrough')}
                  className="w-full rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-slate-900 dark:text-white"
                >
                  <option value="none">Không dùng Cache</option>
                  <option value="aside">Cache-Aside + TTL + LRU</option>
                  <option value="writethrough">Write-Through + LRU</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="font-bold text-slate-700 dark:text-slate-300">3. Mô hình Consistency</label>
                <select
                  value={consistencyChoice}
                  onChange={(e) => setConsistencyChoice(e.target.value as 'strong' | 'eventual')}
                  className="w-full rounded-xl border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-slate-900 dark:text-white"
                >
                  <option value="strong">Strong Consistency</option>
                  <option value="eventual">Eventual Consistency</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              {[
                { label: 'Stateless App Server (Session lưu ở Redis)', val: statelessApp, set: setStatelessApp },
                { label: 'Bật Message Queue (Kafka / RabbitMQ)', val: useQueue, set: setUseQueue },
                { label: 'Tách file ảnh sang S3 + CDN (0 BLOB trong DB)', val: separateS3, set: setSeparateS3 },
                { label: 'Bật Circuit Breaker & Sidecar Resilience', val: useCircuitBreaker, set: setUseCircuitBreaker },
              ].map((sw) => (
                <label
                  key={sw.label}
                  className="flex items-center gap-2.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-stone-50/70 dark:bg-slate-800/40 px-3.5 py-2.5 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={sw.val}
                    onChange={(e) => sw.set(e.target.checked)}
                    className="h-4 w-4 accent-violet-600"
                  />
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{sw.label}</span>
                </label>
              ))}
            </div>

            {/* Live Audit Result */}
            <div className="rounded-2xl border border-violet-200 dark:border-violet-800 bg-violet-50/50 dark:bg-slate-900/70 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-violet-800 dark:text-violet-300">
                  Kết quả Auto-Audit chuẩn Pedro Marquez-Soto
                </span>
                <span
                  className={`rounded-full px-3 py-0.5 text-xs font-extrabold ${
                    auditScore >= 85
                      ? 'bg-emerald-600 text-white'
                      : 'bg-amber-500 text-white'
                  }`}
                >
                  {auditScore}/100 điểm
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
                      {c.pass ? <CheckCircle2 className="h-3.5 w-3.5 shrink-0" /> : <ShieldAlert className="h-3.5 w-3.5 shrink-0" />}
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

      {/* TAB 3: 20-Item Readiness Checklist & Senior Career / Interview Hub */}
      {tab === 'career' && (
        <div className="space-y-6">
          {/* 20-Item Production Backend Checklist */}
          <section className="studio-card rounded-3xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <ClipboardCheck className="h-5 w-5 text-violet-600" />
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  Production Backend Readiness Checklist ({checkedCount}/{BACKEND_READINESS_CHECKLIST.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={exportChecklist}
                className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-violet-700"
              >
                <Download className="h-3.5 w-3.5" /> Xuất Audit (.md)
              </button>
            </div>

            <div className="space-y-4">
              {checklistGroups.map((grp) => (
                <div key={grp} className="space-y-2">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                    {grp}
                  </h3>
                  <div className="space-y-2">
                    {BACKEND_READINESS_CHECKLIST.filter((c) => c.group === grp).map((item) => {
                      const checked = progress.beChecklistCheckedIds.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => onToggleChecklist(item.id)}
                          className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-colors ${
                            checked
                              ? 'border-emerald-300 bg-emerald-50/50 dark:border-emerald-900 dark:bg-emerald-950/20'
                              : 'border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 hover:border-violet-300'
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

          {/* 7 Senior Traits Self-Assessment */}
          <section className="studio-card rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-amber-500" />
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Tự Đánh Giá 7 Đặc Điểm Senior Developer (Ch.12)
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {SENIOR_TRAITS.map((tr) => {
                const score = traitScores[tr.id] ?? 3;
                return (
                  <div key={tr.id} className="rounded-2xl border border-stone-200 dark:border-slate-700 p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-violet-700 dark:text-violet-300">
                        #{tr.order} {tr.title} ({tr.englishTitle})
                      </span>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <button
                            key={n}
                            type="button"
                            onClick={() => setTraitScores((prev) => ({ ...prev, [tr.id]: n }))}
                            className={`h-6 w-6 rounded-md text-[11px] font-bold ${
                              score === n
                                ? 'bg-violet-600 text-white'
                                : 'bg-stone-100 dark:bg-slate-800 text-slate-500'
                            }`}
                          >
                            {n}
                          </button>
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300">{tr.description}</p>
                    <p className="text-[11px] text-amber-800 dark:text-amber-300 bg-amber-50/70 dark:bg-amber-950/30 rounded-lg p-2">
                      {tr.juniorVsSenior}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Big-O Cheat Sheet */}
          <section className="studio-card rounded-3xl p-6 space-y-3 overflow-x-auto">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-violet-500" /> Bảng Tra Cứu Big-O Cho Phỏng Vấn Backend
            </h2>
            <table className="w-full text-left text-xs min-w-[640px]">
              <thead>
                <tr className="border-b border-stone-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                  <th className="p-2.5">Cấu trúc dữ liệu</th>
                  <th className="p-2.5">Search</th>
                  <th className="p-2.5">Insert / Delete</th>
                  <th className="p-2.5">Ứng dụng Backend thật</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-slate-800">
                {BIG_O_CHEATSHEET.map((row) => (
                  <tr key={row.structure}>
                    <td className="p-2.5 font-bold text-slate-900 dark:text-white">{row.structure}</td>
                    <td className="p-2.5 font-mono text-violet-700 dark:text-violet-300">{row.search}</td>
                    <td className="p-2.5 font-mono text-indigo-700 dark:text-indigo-300">{row.insert}</td>
                    <td className="p-2.5 text-slate-600 dark:text-slate-300">{row.backendExample}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* 4 Interview Modules + Reverse Questions */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {INTERVIEW_MODULES.map((m) => (
              <div key={m.id} className="studio-card rounded-2xl p-5 space-y-2.5">
                <div className="flex items-center justify-between text-[11px] font-bold text-violet-700 dark:text-violet-300">
                  <span>{m.bookRef}</span>
                  <span>⏱ {m.duration}</span>
                </div>
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">{m.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">{m.goal}</p>
                <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300">
                  {m.playbook.map((p, i) => (
                    <li key={i}>• {p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="studio-card rounded-3xl p-6 space-y-3">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              5 Câu Hỏi Ngược Thông Minh Cho Người Phỏng Vấn (Ch.12)
            </h3>
            <div className="space-y-2.5">
              {INTERVIEWER_QUESTIONS.map((q) => (
                <div key={q.id} className="rounded-xl border border-stone-200 dark:border-slate-700 p-3.5 space-y-1">
                  <div className="text-[11px] font-bold text-violet-700 dark:text-violet-300">{q.category}</div>
                  <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">&ldquo;{q.question}&rdquo;</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">→ {q.whatItSignals}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
