import React from 'react';
import type { BackendDiagramKey } from '../../types/curriculum';

interface BackendDiagramProps {
  diagramKey: BackendDiagramKey;
}

export const BackendDiagram: React.FC<BackendDiagramProps> = ({ diagramKey }) => {
  return (
    <div className="rounded-2xl border border-violet-200/80 dark:border-violet-900/60 bg-violet-50/40 dark:bg-slate-900/80 p-4 sm:p-5 overflow-x-auto">
      {diagramKey === 'be-7-blocks' && (
        <svg viewBox="0 0 760 220" className="w-full min-w-[600px] h-auto" role="img" aria-label="7 Building Blocks của hệ thống Backend hiện đại">
          <defs>
            <marker id="be-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed" />
            </marker>
          </defs>
          <text x="380" y="22" textAnchor="middle" className="fill-violet-800 dark:fill-violet-300 text-[13px] font-bold">
            7 Building Blocks Của Hệ Thống Backend Hiện Đại (Ch.1)
          </text>
          {[
            { x: 18, y: 50, w: 115, h: 58, t: '1. Web Server', s: '& Load Balancer', c: '#ede9fe', b: '#8b5cf6' },
            { x: 155, y: 50, w: 120, h: 58, t: '2. API Layer', s: 'AuthZ & Rate-Limit', c: '#ede9fe', b: '#7c3aed' },
            { x: 298, y: 50, w: 130, h: 58, t: '5. Business Logic', s: 'Core Services', c: '#ddd6fe', b: '#6d28d9' },
            { x: 452, y: 50, w: 130, h: 58, t: '6. Data & Storage', s: 'SQL / NoSQL / S3', c: '#e0f2fe', b: '#0284c7' },
            { x: 606, y: 50, w: 136, h: 58, t: '3. Message Queue', s: 'Kafka / RabbitMQ', c: '#fef3c7', b: '#d97706' },
          ].map((box) => (
            <g key={box.t}>
              <rect x={box.x} y={box.y} width={box.w} height={box.h} rx="12" fill={box.c} stroke={box.b} strokeWidth="1.5" />
              <text x={box.x + box.w / 2} y={box.y + 25} textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">{box.t}</text>
              <text x={box.x + box.w / 2} y={box.y + 43} textAnchor="middle" className="fill-slate-600 text-[10px]">{box.s}</text>
            </g>
          ))}
          <line x1="133" y1="79" x2="152" y2="79" stroke="#7c3aed" strokeWidth="2" markerEnd="url(#be-arrow)" />
          <line x1="275" y1="79" x2="295" y2="79" stroke="#7c3aed" strokeWidth="2" markerEnd="url(#be-arrow)" />
          <line x1="428" y1="79" x2="449" y2="79" stroke="#7c3aed" strokeWidth="2" markerEnd="url(#be-arrow)" />
          <line x1="428" y1="68" x2="603" y2="68" stroke="#d97706" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#be-arrow)" />
          <rect x="70" y="142" width="280" height="54" rx="12" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
          <text x="210" y="166" textAnchor="middle" className="fill-emerald-900 text-[11px] font-bold">4. Logging & Observability (ELK Stack)</text>
          <text x="210" y="182" textAnchor="middle" className="fill-emerald-700 text-[10px]">Structured Logs • Traces • Metrics • Alerts</text>
          <rect x="400" y="142" width="290" height="54" rx="12" fill="#fdf2f8" stroke="#db2777" strokeWidth="1.5" />
          <text x="545" y="166" textAnchor="middle" className="fill-pink-900 text-[11px] font-bold">7. CI/CD & Reproducible Infra</text>
          <text x="545" y="182" textAnchor="middle" className="fill-pink-700 text-[10px]">Git • Automated Tests • Docker • Pipeline</text>
        </svg>
      )}

      {diagramKey === 'be-thread-stateless' && (
        <svg viewBox="0 0 760 220" className="w-full min-w-[600px] h-auto" role="img" aria-label="Stateless Web Servers và Redis Session Store">
          <text x="380" y="22" textAnchor="middle" className="fill-violet-800 dark:fill-violet-300 text-[13px] font-bold">
            Stateless Web Servers + External Redis Session Store (Ch.2)
          </text>
          <rect x="20" y="74" width="110" height="62" rx="12" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="1.5" />
          <text x="75" y="102" textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">Clients</text>
          <text x="75" y="118" textAnchor="middle" className="fill-slate-600 text-[10px]">HTTPS + Cookie</text>

          <rect x="175" y="74" width="130" height="62" rx="12" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.5" />
          <text x="240" y="100" textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">Load Balancer</text>
          <text x="240" y="117" textAnchor="middle" className="fill-slate-600 text-[10px]">Round-Robin (No Sticky)</text>

          {[
            { y: 40, label: 'Web Server #1 (Thread Pool)' },
            { y: 90, label: 'Web Server #2 (Thread Pool)' },
            { y: 140, label: 'Web Server #3 (Stateless)' },
          ].map((s) => (
            <g key={s.label}>
              <rect x="360" y={s.y} width="175" height="38" rx="10" fill="#ffffff" stroke="#8b5cf6" strokeWidth="1.5" />
              <text x="447" y={s.y + 23} textAnchor="middle" className="fill-slate-800 text-[10.5px] font-bold">{s.label}</text>
              <line x1="305" y1="105" x2="360" y2={s.y + 19} stroke="#7c3aed" strokeWidth="1.5" />
              <line x1="535" y1={s.y + 19} x2="590" y2="105" stroke="#dc2626" strokeWidth="1.5" />
            </g>
          ))}
          <line x1="130" y1="105" x2="175" y2="105" stroke="#4f46e5" strokeWidth="2" />

          <rect x="590" y="64" width="150" height="82" rx="14" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.5" />
          <text x="665" y="96" textAnchor="middle" className="fill-red-900 text-[12px] font-bold">Redis Cluster</text>
          <text x="665" y="114" textAnchor="middle" className="fill-red-700 text-[10px]">Shared Session Store</text>
          <text x="665" y="130" textAnchor="middle" className="fill-red-700 text-[9.5px]">Node chết → User không rớt!</text>
        </svg>
      )}

      {diagramKey === 'be-oauth2-flow' && (
        <svg viewBox="0 0 760 235" className="w-full min-w-[600px] h-auto" role="img" aria-label="OAuth2 Authorization Code Flow">
          <text x="380" y="20" textAnchor="middle" className="fill-violet-800 dark:fill-violet-300 text-[13px] font-bold">
            OAuth2 Authorization Code Flow & OpenID Connect (Ch.6)
          </text>
          {[
            { x: 30, t: 'User / Browser', c: '#e0e7ff', b: '#4f46e5' },
            { x: 225, t: 'Client Backend', c: '#ede9fe', b: '#7c3aed' },
            { x: 430, t: 'Auth Server (IdP)', c: '#fef3c7', b: '#d97706' },
            { x: 615, t: 'Resource API', c: '#ecfdf5', b: '#059669' },
          ].map((a) => (
            <g key={a.t}>
              <rect x={a.x} y="34" width="125" height="32" rx="8" fill={a.c} stroke={a.b} strokeWidth="1.5" />
              <text x={a.x + 62} y="54" textAnchor="middle" className="fill-slate-900 text-[10.5px] font-bold">{a.t}</text>
              <line x1={a.x + 62} y1="66" x2={a.x + 62} y2="218" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="4 4" />
            </g>
          ))}
          <text x="290" y="88" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px] font-semibold">1. Redirect login (client_id + scope=openid)</text>
          <line x1="92" y1="94" x2="492" y2="94" stroke="#4f46e5" strokeWidth="2" />
          <text x="290" y="116" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-semibold">2. Trả Authorization Code tạm qua Callback URL</text>
          <line x1="492" y1="122" x2="287" y2="122" stroke="#d97706" strokeWidth="2" />
          <text x="390" y="148" textAnchor="middle" className="fill-violet-700 dark:fill-violet-300 text-[10px] font-bold">3. Back-channel bí mật: code + client_secret → Access + ID Token</text>
          <line x1="287" y1="154" x2="492" y2="154" stroke="#7c3aed" strokeWidth="2.2" />
          <text x="480" y="186" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-bold">4. Gọi API kèm Authorization: Bearer &lt;JWT&gt; → 200 OK</text>
          <line x1="287" y1="192" x2="677" y2="192" stroke="#059669" strokeWidth="2.2" />
        </svg>
      )}

      {diagramKey === 'be-elk-pipeline' && (
        <svg viewBox="0 0 760 190" className="w-full min-w-[600px] h-auto" role="img" aria-label="ELK Stack Structured Logging Pipeline">
          <text x="380" y="22" textAnchor="middle" className="fill-violet-800 dark:fill-violet-300 text-[13px] font-bold">
            ELK Stack — Structured Logging & Error Observability (Ch.7)
          </text>
          {[
            { x: 20, t: 'Backend Services', s: 'Structured JSON (No PII)', c: '#ede9fe', b: '#7c3aed' },
            { x: 205, t: 'Logstash', s: 'Multiline + Grok Filter', c: '#fef3c7', b: '#d97706' },
            { x: 390, t: 'Elasticsearch (:9200)', s: 'Index & Full-Text Search', c: '#e0f2fe', b: '#0284c7' },
            { x: 580, t: 'Kibana (:5601)', s: 'Dashboards & Spike Alerts', c: '#ecfdf5', b: '#059669' },
          ].map((n, i) => (
            <g key={n.t}>
              <rect x={n.x} y="60" width="160" height="74" rx="14" fill={n.c} stroke={n.b} strokeWidth="1.5" />
              <text x={n.x + 80} y="92" textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">{n.t}</text>
              <text x={n.x + 80} y="112" textAnchor="middle" className="fill-slate-600 text-[10px]">{n.s}</text>
              {i < 3 && <line x1={n.x + 160} y1="97" x2={n.x + 185} y2="97" stroke="#64748b" strokeWidth="2" />}
            </g>
          ))}
          <text x="380" y="168" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10.5px]">
            Nguyên tắc vàng: Catch → Log (Structured, No Password/Token) → Recover (Retry / Fallback) • CẤM Error Swallowing
          </text>
        </svg>
      )}

      {diagramKey === 'be-cache-patterns' && (
        <svg viewBox="0 0 760 210" className="w-full min-w-[600px] h-auto" role="img" aria-label="4 Chiến lược Caching trong Backend">
          <text x="380" y="22" textAnchor="middle" className="fill-violet-800 dark:fill-violet-300 text-[13px] font-bold">
            4 Chiến Lược Caching (Read-Heavy vs. Write-Heavy — Ch.10)
          </text>
          {[
            { x: 18, t: '1. Cache-Aside', r: 'App đọc Cache → Miss đọc DB → Nạp Cache', tag: 'Read-heavy • Linh hoạt', c: '#ede9fe', b: '#7c3aed' },
            { x: 204, t: '2. Read-Through', r: 'Cache tự nạp từ DB qua MapLoader (Redisson)', tag: 'Code App gọn sạch', c: '#e0f2fe', b: '#0284c7' },
            { x: 390, t: '3. Write-Through', r: 'Ghi đồng bộ vào Cache + DB cùng lúc', tag: 'Nhất quán cao • Ghi chậm hơn', c: '#ecfdf5', b: '#059669' },
            { x: 576, t: '4. Write-Behind', r: 'Ghi Cache trả ngay → Flush bất đồng bộ DB', tag: 'Write cực nhanh • Rủi ro mất RAM', c: '#fef3c7', b: '#d97706' },
          ].map((p) => (
            <g key={p.t}>
              <rect x={p.x} y="46" width="170" height="136" rx="14" fill={p.c} stroke={p.b} strokeWidth="1.5" />
              <text x={p.x + 85} y="74" textAnchor="middle" className="fill-slate-900 text-[11.5px] font-bold">{p.t}</text>
              <foreignObject x={p.x + 10} y="84" width="150" height="58">
                <div className="text-[10px] leading-snug text-slate-700 text-center">{p.r}</div>
              </foreignObject>
              <rect x={p.x + 12} y="146" width="146" height="24" rx="8" fill="#ffffff" fillOpacity="0.8" />
              <text x={p.x + 85} y="162" textAnchor="middle" className="fill-slate-800 text-[9px] font-bold">{p.tag}</text>
            </g>
          ))}
        </svg>
      )}

      {diagramKey === 'be-pizza-v2-hld' && (
        <svg viewBox="0 0 760 245" className="w-full min-w-[600px] h-auto" role="img" aria-label="Pizza Place v2 at Scale High-Level Architecture">
          <text x="380" y="20" textAnchor="middle" className="fill-violet-800 dark:fill-violet-300 text-[13px] font-bold">
            Pizza Place v2 at Scale — 150K Users • 50K Orders/Day (Ch.11 Capstone)
          </text>
          <rect x="16" y="75" width="95" height="60" rx="10" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="1.5" />
          <text x="63" y="102" textAnchor="middle" className="fill-slate-900 text-[10.5px] font-bold">Web / Mobile</text>
          <text x="63" y="118" textAnchor="middle" className="fill-slate-600 text-[9.5px]">CloudFront CDN</text>

          <rect x="135" y="75" width="115" height="60" rx="10" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.5" />
          <text x="192" y="100" textAnchor="middle" className="fill-slate-900 text-[10.5px] font-bold">Reverse Proxy</text>
          <text x="192" y="117" textAnchor="middle" className="fill-slate-600 text-[9.5px]">&amp; Load Balancer</text>

          <rect x="275" y="42" width="165" height="128" rx="14" fill="#f5f3ff" stroke="#6d28d9" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="357" y="60" textAnchor="middle" className="fill-violet-800 text-[10px] font-bold">Kubernetes Cluster (60–70% Load)</text>
          <rect x="288" y="68" width="138" height="26" rx="7" fill="#ffffff" stroke="#8b5cf6" />
          <text x="357" y="85" textAnchor="middle" className="fill-slate-800 text-[10px] font-semibold">Orders Microservice</text>
          <rect x="288" y="100" width="138" height="26" rx="7" fill="#ffffff" stroke="#8b5cf6" />
          <text x="357" y="117" textAnchor="middle" className="fill-slate-800 text-[10px] font-semibold">Loyalty &amp; Menu Svc</text>
          <rect x="288" y="132" width="138" height="26" rx="7" fill="#ffffff" stroke="#8b5cf6" />
          <text x="357" y="149" textAnchor="middle" className="fill-slate-800 text-[10px] font-semibold">File Mgmt Svc (Photos)</text>

          <rect x="470" y="40" width="120" height="48" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
          <text x="530" y="62" textAnchor="middle" className="fill-amber-950 text-[10.5px] font-bold">Apache Kafka</text>
          <text x="530" y="77" textAnchor="middle" className="fill-amber-800 text-[9px]">Async Order Events</text>

          <rect x="470" y="100" width="120" height="48" rx="10" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.5" />
          <text x="530" y="122" textAnchor="middle" className="fill-red-950 text-[10.5px] font-bold">Redis (~11GB)</text>
          <text x="530" y="137" textAnchor="middle" className="fill-red-800 text-[9px]">80/20 Pareto + LRU</text>

          <rect x="612" y="40" width="132" height="68" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
          <text x="678" y="66" textAnchor="middle" className="fill-emerald-950 text-[10.5px] font-bold">MongoDB Shards</text>
          <text x="678" y="82" textAnchor="middle" className="fill-emerald-800 text-[9px]">Region Sharding</text>
          <text x="678" y="96" textAnchor="middle" className="fill-emerald-800 text-[9px]">Consistent Hashing</text>

          <rect x="612" y="122" width="132" height="52" rx="10" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
          <text x="678" y="146" textAnchor="middle" className="fill-sky-950 text-[10.5px] font-bold">AWS S3 Storage</text>
          <text x="678" y="162" textAnchor="middle" className="fill-sky-800 text-[9px]">9.5GB ảnh/ngày</text>

          <line x1="111" y1="105" x2="135" y2="105" stroke="#4f46e5" strokeWidth="2" />
          <line x1="250" y1="105" x2="275" y2="105" stroke="#7c3aed" strokeWidth="2" />
          <line x1="440" y1="78" x2="470" y2="64" stroke="#d97706" strokeWidth="1.8" />
          <line x1="440" y1="114" x2="470" y2="124" stroke="#dc2626" strokeWidth="1.8" />
          <line x1="590" y1="64" x2="612" y2="64" stroke="#059669" strokeWidth="1.8" />
          <line x1="440" y1="146" x2="612" y2="148" stroke="#0284c7" strokeWidth="1.8" />

          <rect x="16" y="192" width="728" height="36" rx="10" fill="#fffbeb" stroke="#f59e0b" />
          <text x="380" y="214" textAnchor="middle" className="fill-amber-900 text-[10.5px] font-bold">
            Resilience cho 7 SPOF: Stateless Auto-Replace • Sidecar Pattern • Circuit Breaker • Multi-Region Cold Replicas • Chaos Testing
          </text>
        </svg>
      )}
    </div>
  );
};
