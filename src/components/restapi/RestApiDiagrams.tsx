import React from 'react';
import type { RestApiDiagramKey } from '../../types/curriculum';

interface RestApiDiagramProps {
  diagramKey: RestApiDiagramKey;
}

export const RestApiDiagram: React.FC<RestApiDiagramProps> = ({ diagramKey }) => {
  return (
    <div className="rounded-2xl border border-rose-200/80 dark:border-rose-900/60 bg-rose-50/40 dark:bg-slate-900/80 p-4 sm:p-5 overflow-x-auto">
      {diagramKey === 'api-7-lifecycle' && (
        <svg viewBox="0 0 760 205" className="w-full min-w-[600px] h-auto" role="img" aria-label="7 bước vòng đời API Lifecycle">
          <text x="380" y="22" textAnchor="middle" className="fill-rose-800 dark:fill-rose-300 text-[13px] font-bold">
            Vòng Đời API 7 Bước — Design-First Làm Single Source of Truth (Ch.3)
          </text>
          {[
            { x: 16, y: 48, t: '1. Design', s: 'OAS 3.1 SSOT', c: '#ffe4e6', b: '#e11d48' },
            { x: 140, y: 48, t: '2. Dev & Test', s: 'Contract Tests', c: '#ede9fe', b: '#7c3aed' },
            { x: 264, y: 48, t: '3. Deploy', s: 'CI/CD Gates', c: '#e0f2fe', b: '#0284c7' },
            { x: 388, y: 48, t: '4. Publish', s: 'Gateway & SLA', c: '#ecfdf5', b: '#059669' },
            { x: 512, y: 48, t: '5. Consume', s: 'Monitor & DX', c: '#fef3c7', b: '#d97706' },
            { x: 636, y: 48, t: '6. Update', s: 'Non-Breaking', c: '#f3e8ff', b: '#9333ea' },
          ].map((st, i) => (
            <g key={st.t}>
              <rect x={st.x} y={st.y} width="108" height="62" rx="12" fill={st.c} stroke={st.b} strokeWidth="1.5" />
              <text x={st.x + 54} y={st.y + 26} textAnchor="middle" className="fill-slate-900 text-[10.5px] font-bold">{st.t}</text>
              <text x={st.x + 54} y={st.y + 44} textAnchor="middle" className="fill-slate-600 text-[9.5px]">{st.s}</text>
              {i < 5 && <line x1={st.x + 108} y1="79" x2={st.x + 124} y2="79" stroke="#64748b" strokeWidth="1.8" />}
            </g>
          ))}
          <path d="M 690 110 L 690 132 L 70 132 L 70 112" fill="none" stroke="#e11d48" strokeWidth="1.8" strokeDasharray="5 3" />
          <text x="380" y="148" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[10px] font-bold">
            Vòng lặp liên tục: OAS sinh Mock Server + Docs + Client SDK ngay từ bước 1!
          </text>
          <rect x="235" y="160" width="290" height="32" rx="10" fill="#fef2f2" stroke="#dc2626" />
          <text x="380" y="180" textAnchor="middle" className="fill-red-900 text-[10.5px] font-bold">
            7. Retirement (Sunset): RFC 8594 → Grace Period → 410 Gone
          </text>
        </svg>
      )}

      {diagramKey === 'api-ddd-experience' && (
        <svg viewBox="0 0 760 215" className="w-full min-w-[600px] h-auto" role="img" aria-label="CRUD Anti-pattern vs Experience-based API">
          <text x="380" y="22" textAnchor="middle" className="fill-rose-800 dark:fill-rose-300 text-[13px] font-bold">
            CRUD DB-Centric Anti-Pattern vs. DDD Experience-Based API (Ch.4)
          </text>
          <rect x="18" y="42" width="345" height="156" rx="14" fill="#fef2f2" stroke="#ef4444" strokeWidth="1.5" />
          <text x="190" y="64" textAnchor="middle" className="fill-red-900 text-[11px] font-bold">❌ CRUD Anti-Pattern (4 Round-Trips Rời Rạc)</text>
          {[
            '1. POST /cart/add',
            '2. POST /shipping/cost',
            '3. POST /discount/apply',
            '4. POST /payment/process',
          ].map((call, idx) => (
            <g key={call}>
              <rect x="44" y={76 + idx * 28} width="292" height="22" rx="6" fill="#ffffff" stroke="#fca5a5" />
              <text x="190" y={91 + idx * 28} textAnchor="middle" className="fill-red-800 text-[10px] font-mono font-bold">{call}</text>
            </g>
          ))}

          <rect x="396" y="42" width="345" height="156" rx="14" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.5" />
          <text x="568" y="64" textAnchor="middle" className="fill-emerald-900 text-[11px] font-bold">✅ Experience-Based API (1 Transaction Gọn)</text>
          <rect x="424" y="84" width="290" height="44" rx="10" fill="#ffffff" stroke="#10b981" strokeWidth="1.8" />
          <text x="569" y="103" textAnchor="middle" className="fill-emerald-800 text-[11px] font-mono font-bold">POST /checkout</text>
          <text x="569" y="119" textAnchor="middle" className="fill-slate-600 text-[9.5px]">items + address + discountCode + paymentDetails</text>
          <text x="568" y="154" textAnchor="middle" className="fill-emerald-800 text-[10px] font-semibold">• Đóng gói nghiệp vụ & Aggregate Invariants</text>
          <text x="568" y="172" textAnchor="middle" className="fill-emerald-800 text-[10px] font-semibold">• Bảo vệ client khỏi thay đổi bảng DB nội bộ</text>
        </svg>
      )}

      {diagramKey === 'api-maturity-matrix' && (
        <svg viewBox="0 0 760 215" className="w-full min-w-[600px] h-auto" role="img" aria-label="Richardson Maturity Model và Mike Amundsen WADMM">
          <text x="380" y="22" textAnchor="middle" className="fill-rose-800 dark:fill-rose-300 text-[13px] font-bold">
            Thang Trưởng Thành REST: Richardson (RMM) &amp; Mike Amundsen (WADMM) (Ch.6)
          </text>
          {[
            { x: 20, lvl: 'Level 0', rmm: 'Swamp of POX', wadmm: 'DB-Centric', ex: 'POST /api (1 URI)', c: '#f1f5f9', b: '#94a3b8' },
            { x: 204, lvl: 'Level 1', rmm: 'Resources', wadmm: 'Object-Centric', ex: 'POST /items/42', c: '#fef3c7', b: '#f59e0b' },
            { x: 388, lvl: 'Level 2', rmm: 'HTTP Verbs', wadmm: 'Resource-Centric', ex: 'GET/PATCH/DELETE + 2xx/4xx', c: '#e0f2fe', b: '#0284c7' },
            { x: 572, lvl: 'Level 3 ★', rmm: 'Hypermedia (HATEOAS)', wadmm: 'Affordance-Centric', ex: '_links + _actions (True REST)', c: '#ffe4e6', b: '#e11d48' },
          ].map((col, idx) => (
            <g key={col.lvl}>
              <rect x={col.x} y={110 - idx * 20} width="168" height={86 + idx * 20} rx="12" fill={col.c} stroke={col.b} strokeWidth="1.6" />
              <text x={col.x + 84} y={132 - idx * 20} textAnchor="middle" className="fill-slate-900 text-[11.5px] font-extrabold">{col.lvl}</text>
              <text x={col.x + 84} y={151 - idx * 20} textAnchor="middle" className="fill-slate-800 text-[10px] font-bold">RMM: {col.rmm}</text>
              <text x={col.x + 84} y={167 - idx * 20} textAnchor="middle" className="fill-slate-700 text-[9.5px]">WADMM: {col.wadmm}</text>
              <text x={col.x + 84} y="185" textAnchor="middle" className="fill-slate-600 text-[9px] font-mono">{col.ex}</text>
            </g>
          ))}
        </svg>
      )}

      {diagramKey === 'api-4gate-cicd' && (
        <svg viewBox="0 0 760 190" className="w-full min-w-[600px] h-auto" role="img" aria-label="4-Gate Shift-Left OpenAPI CI/CD Pipeline">
          <text x="380" y="22" textAnchor="middle" className="fill-rose-800 dark:fill-rose-300 text-[13px] font-bold">
            Shift-Left 4-Gate CI/CD Pipeline Cho OpenAPI Contract (Ch.10)
          </text>
          {[
            { x: 18, g: 'Gate 1: Lint', t: 'Spectral / OPA Rego', d: 'Style guide & naming', c: '#ffe4e6', b: '#e11d48' },
            { x: 204, g: 'Gate 2: Breaking', t: 'openapi-changes', d: 'Chặn phá client cũ', c: '#fef3c7', b: '#d97706' },
            { x: 390, g: 'Gate 3: Contract', t: 'Stoplight Prism', d: 'Validate req/res live', c: '#e0f2fe', b: '#0284c7' },
            { x: 576, g: 'Gate 4: Fuzzing', t: 'Schemathesis', d: 'Tìm edge-case & 5xx', c: '#ecfdf5', b: '#059669' },
          ].map((gate, i) => (
            <g key={gate.g}>
              <rect x={gate.x} y="52" width="166" height="86" rx="14" fill={gate.c} stroke={gate.b} strokeWidth="1.6" />
              <text x={gate.x + 83} y="78" textAnchor="middle" className="fill-slate-900 text-[11px] font-extrabold">{gate.g}</text>
              <text x={gate.x + 83} y="98" textAnchor="middle" className="fill-slate-800 text-[10.5px] font-mono font-bold">{gate.t}</text>
              <text x={gate.x + 83} y="118" textAnchor="middle" className="fill-slate-600 text-[9.5px]">{gate.d}</text>
              {i < 3 && <line x1={gate.x + 166} y1="95" x2={gate.x + 186} y2="95" stroke="#64748b" strokeWidth="2" />}
            </g>
          ))}
          <text x="380" y="168" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10.5px]">
            Pull Request chỉ được Merge khi xanh cả 4/4 cổng — phát hiện lỗi thiết kế trước khi lên Production!
          </text>
        </svg>
      )}

      {diagramKey === 'api-async-202-303' && (
        <svg viewBox="0 0 760 225" className="w-full min-w-[600px] h-auto" role="img" aria-label="Long-Running Async Operations 202 Accepted và 303 See Other">
          <text x="380" y="20" textAnchor="middle" className="fill-rose-800 dark:fill-rose-300 text-[13px] font-bold">
            Long-Running Async Pattern: 202 Accepted → Poll / Callback → 303 See Other (Ch.10)
          </text>
          {[
            { x: 45, t: 'API Consumer' },
            { x: 315, t: 'Magic Store API' },
            { x: 585, t: 'Async Brew Worker' },
          ].map((a) => (
            <g key={a.t}>
              <rect x={a.x} y="34" width="130" height="30" rx="8" fill="#ffe4e6" stroke="#e11d48" strokeWidth="1.5" />
              <text x={a.x + 65} y="53" textAnchor="middle" className="fill-slate-900 text-[10.5px] font-bold">{a.t}</text>
              <line x1={a.x + 65} y1="64" x2={a.x + 65} y2="210" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 4" />
            </g>
          ))}
          <text x="245" y="86" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[10px] font-mono">1. POST /potions/brew (+ Idempotency-Key)</text>
          <line x1="110" y1="92" x2="380" y2="92" stroke="#e11d48" strokeWidth="2" />
          <text x="515" y="102" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[9.5px]">Đẩy job #42 vào Queue</text>
          <line x1="380" y1="108" x2="650" y2="108" stroke="#d97706" strokeWidth="1.8" strokeDasharray="4 2" />
          <text x="245" y="128" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-mono font-bold">2. 202 Accepted + Location: /jobs/42 + Retry-After: 5</text>
          <line x1="380" y1="134" x2="110" y2="134" stroke="#059669" strokeWidth="2" />
          <text x="245" y="160" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[10px] font-mono">3. GET /jobs/42 (hoặc nhận Webhook callback)</text>
          <line x1="110" y1="166" x2="380" y2="166" stroke="#0284c7" strokeWidth="1.8" />
          <text x="245" y="192" textAnchor="middle" className="fill-violet-700 dark:fill-violet-300 text-[10px] font-mono font-bold">4. 303 See Other → Location: /potions/potion-99</text>
          <line x1="380" y1="198" x2="110" y2="198" stroke="#7c3aed" strokeWidth="2.2" />
        </svg>
      )}

      {diagramKey === 'api-ai-hypermedia' && (
        <svg viewBox="0 0 760 205" className="w-full min-w-[600px] h-auto" role="img" aria-label="AI-Navigable Hypermedia State Machine">
          <text x="380" y="22" textAnchor="middle" className="fill-rose-800 dark:fill-rose-300 text-[13px] font-bold">
            AI-Navigable Hypermedia API: Progressive Disclosure &amp; HAL-FORMS (Ch.12)
          </text>
          {[
            { x: 18, t: 'Entry: GET /', s: '_links: catalog, orders, schema', c: '#ffe4e6', b: '#e11d48' },
            { x: 204, t: 'State: brewing', s: '_actions: track, cancel', c: '#fef3c7', b: '#d97706' },
            { x: 390, t: 'State: ready', s: '_templates: pickup (POST)', c: '#ecfdf5', b: '#059669' },
            { x: 576, t: 'State: completed', s: '_links: receipt, reorder', c: '#ede9fe', b: '#7c3aed' },
          ].map((s, i) => (
            <g key={s.t}>
              <rect x={s.x} y="54" width="166" height="84" rx="14" fill={s.c} stroke={s.b} strokeWidth="1.6" />
              <text x={s.x + 83} y="82" textAnchor="middle" className="fill-slate-900 text-[11px] font-extrabold">{s.t}</text>
              <text x={s.x + 83} y="106" textAnchor="middle" className="fill-slate-700 text-[9.5px] font-mono">{s.s}</text>
              {i < 3 && <line x1={s.x + 166} y1="96" x2={s.x + 186} y2="96" stroke="#64748b" strokeWidth="2" />}
            </g>
          ))}
          <text x="380" y="172" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10.5px]">
            AI Agents không cần hardcode URL hay đọc docs dài — tự điều hướng an toàn theo State Machine &amp; Semantic Affordances!
          </text>
        </svg>
      )}
    </div>
  );
};
