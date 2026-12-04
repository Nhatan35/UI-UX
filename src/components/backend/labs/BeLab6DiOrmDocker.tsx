import React, { useEffect, useState } from 'react';
import {
  AlertOctagon,
  Boxes,
  CheckCircle2,
  Container,
  Database,
  Download,
  Layers,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { LabMission, LabShell } from '../../labs/LabShell';
import { downloadTextFile } from '../../../utils/exportMarkdown';

interface Props {
  isCompleted: boolean;
  onComplete: () => void;
}

type DbImplKey = 'mysql' | 'mongo' | 'mock';
type FetchStrategy = 'lazy' | 'eager' | 'join_fetch';

const DB_IMPLEMENTATIONS: Record<
  DbImplKey,
  {
    name: string;
    badge: string;
    latency: string;
    queryTrace: string;
    note: string;
    codeSnippet: string;
  }
> = {
  mysql: {
    name: 'MySQLDB',
    badge: 'Production RDBMS',
    latency: '14 ms',
    queryTrace:
      "SQL> INSERT INTO orders (pizza, qty, status) VALUES ('Margherita', 2, 'CONFIRMED'); -- Tx COMMIT",
    note: 'Phù hợp giao dịch ACID, khóa ngoại chặt chẽ giữa Order và Payment.',
    codeSnippet: `class MySQLDB implements DBService {\n  async saveOrder(o: Order) {\n    return pool.execute('INSERT INTO orders VALUES (?, ?)', [o.pizza, o.qty]);\n  }\n}`,
  },
  mongo: {
    name: 'MongoDB',
    badge: 'NoSQL Document',
    latency: '9 ms',
    queryTrace:
      "MONGO> db.orders.insertOne({ pizza: 'Margherita', qty: 2, toppings: ['basil'], status: 'CONFIRMED' })",
    note: 'Linh hoạt schema cho topping tùy biến, mở rộng ngang dễ dàng.',
    codeSnippet: `class MongoDB implements DBService {\n  async saveOrder(o: Order) {\n    return collection.insertOne({ ...o, createdAt: new Date() });\n  }\n}`,
  },
  mock: {
    name: 'MockDB',
    badge: 'Unit Test In-Memory',
    latency: '0.1 ms',
    queryTrace:
      "MEM> this.store.push({ id: 'mock-1', pizza: 'Margherita', qty: 2 }) // Không cần cài DB server!",
    note: 'Chạy 500 unit tests trong <1 giây trên CI/CD mà không phụ thuộc mạng hay Docker DB.',
    codeSnippet: `class MockDB implements DBService {\n  private store: Order[] = [];\n  async saveOrder(o: Order) { this.store.push(o); return o; }\n}`,
  },
};

const ORM_STRATEGIES: Record<
  FetchStrategy,
  {
    title: string;
    queries: number;
    latencyMs: number;
    payloadKb: number;
    verdict: 'bad' | 'warn' | 'good';
    summary: string;
    sqlPreview: string[];
  }
> = {
  lazy: {
    title: 'FetchType.LAZY (Vòng lặp N+1)',
    queries: 101,
    latencyMs: 420,
    payloadKb: 185,
    verdict: 'bad',
    summary:
      '1 câu lấy 100 Orders + 100 câu SELECT lẻ tẻ lấy OrderItems trong vòng lặp for → 101 SQL queries! Gây nghẽn Connection Pool cực nặng.',
    sqlPreview: [
      'Q#001: SELECT id, customer_id, total FROM orders LIMIT 100;',
      'Q#002: SELECT * FROM order_items WHERE order_id = 1;',
      'Q#003: SELECT * FROM order_items WHERE order_id = 2;',
      '... (lặp thêm 97 lần round-trip mạng tới DB!) ...',
      'Q#101: SELECT * FROM order_items WHERE order_id = 100;',
    ],
  },
  eager: {
    title: 'FetchType.EAGER (Tải thừa mặc định)',
    queries: 101,
    latencyMs: 390,
    payloadKb: 960,
    verdict: 'warn',
    summary:
      'Trong JPQL findAll(), EAGER vẫn có thể sinh N+1 query hoặc kéo theo hàng loạt quan hệ nặng (items, payments, logs) ngay cả ở màn hình chỉ cần đếm số đơn!',
    sqlPreview: [
      'Q#001: SELECT o.* FROM orders o LIMIT 100;',
      'Q#002..101: Tự động SELECT toàn bộ items + toppings + audit_logs cho từng order dù API không dùng tới!',
      '-- Cảnh báo: Payload phình to 960 KB & khó kiểm soát hiệu năng toàn cục.',
    ],
  },
  join_fetch: {
    title: 'LAZY + JOIN FETCH (Tối ưu 1 Query)',
    queries: 1,
    latencyMs: 9,
    payloadKb: 185,
    verdict: 'good',
    summary:
      'Giữ mặc định LAZY trên Entity, chỉ dùng JOIN FETCH đúng ở query cần hiển thị OrderItems → gom gọn còn đúng 1 SQL query duy nhất (~46x nhanh hơn)!',
    sqlPreview: [
      'Q#001: SELECT o.id, o.total, i.id, i.pizza_name, i.qty',
      '       FROM orders o',
      '       INNER JOIN order_items i ON i.order_id = o.id',
      '       WHERE o.id IN (SELECT id FROM orders ORDER BY id DESC LIMIT 100);',
      '-- Hoàn tất toàn bộ 100 Orders + Items trong đúng 1 round-trip (9 ms)!',
    ],
  },
};

export const BeLab6DiOrmDocker: React.FC<Props> = ({ isCompleted, onComplete }) => {
  // Section 1: DI Swapper
  const [selectedDb, setSelectedDb] = useState<DbImplKey>('mysql');
  const [testedDbs, setTestedDbs] = useState<DbImplKey[]>([]);
  const [diLogs, setDiLogs] = useState<string[]>([]);

  // Section 2: ORM N+1 Visualizer
  const [ormStrategy, setOrmStrategy] = useState<FetchStrategy>('lazy');
  const [inspectedStrategies, setInspectedStrategies] = useState<FetchStrategy[]>(['lazy']);

  // Section 3: Docker Compose + Nginx Builder
  const [replicas, setReplicas] = useState<number>(1);
  const [lbAlgo, setLbAlgo] = useState<'round_robin' | 'least_conn'>('round_robin');
  const [runProdDbInDocker, setRunProdDbInDocker] = useState<boolean>(false);
  const [sawStatelessViolation, setSawStatelessViolation] = useState<boolean>(false);
  const [activeConfigTab, setActiveConfigTab] = useState<'compose' | 'nginx'>('compose');

  const missions: LabMission[] = [
    {
      id: 'di-3-impls',
      label: 'Tiêm & chạy thử đủ 3 DB implementation (MySQLDB, MongoDB, MockDB) qua DBService',
      done: testedDbs.length === 3,
    },
    {
      id: 'orm-n-plus-1',
      label: 'Kiểm tra cả LAZY (101 queries), EAGER và chọn giải pháp tối ưu JOIN FETCH (1 query)',
      done: inspectedStrategies.length === 3 && ormStrategy === 'join_fetch',
    },
    {
      id: 'docker-stateless',
      label: 'Scale lên ≥ 3 replicas và xác nhận Stateless Rule (thử bật cảnh báo DB trong Docker rồi tắt)',
      done: replicas >= 3 && sawStatelessViolation && !runProdDbInDocker,
    },
  ];

  const allDone = missions.every((m) => m.done);

  useEffect(() => {
    if (allDone && !isCompleted) {
      onComplete();
    }
  }, [allDone, isCompleted, onComplete]);

  const handleRunOrderService = () => {
    const impl = DB_IMPLEMENTATIONS[selectedDb];
    setTestedDbs((prev) => (prev.includes(selectedDb) ? prev : [...prev, selectedDb]));
    setDiLogs((prev) => [
      `[${impl.name} | ${impl.latency}] ${impl.queryTrace}`,
      ...prev.slice(0, 5),
    ]);
  };

  const handleSelectOrm = (strategy: FetchStrategy) => {
    setOrmStrategy(strategy);
    setInspectedStrategies((prev) => (prev.includes(strategy) ? prev : [...prev, strategy]));
  };

  const handleToggleDbInDocker = () => {
    setRunProdDbInDocker((prev) => {
      const next = !prev;
      if (next) setSawStatelessViolation(true);
      return next;
    });
  };

  const generateDockerCompose = () => {
    const appServices = Array.from({ length: replicas }, (_, idx) => {
      const n = idx + 1;
      return `  pizza-app-${n}:
    image: pizza-place/backend:1.5
    restart: unless-stopped
    environment:
      - NODE_ENV=production
      - INSTANCE_ID=pizza-app-${n}
      - DATABASE_URL=${
        runProdDbInDocker
          ? 'postgres://pizza:secret@prod-db-in-docker:5432/pizza'
          : '${MANAGED_RDS_DATABASE_URL}'
      }
    expose:
      - "8080"`;
    }).join('\n\n');

    const dbBlock = runProdDbInDocker
      ? `
  # [!] ANTI-PATTERN: Không nên chạy Production DB trong Docker container cùng app tier!
  prod-db-in-docker:
    image: postgres:16
    environment:
      - POSTGRES_DB=pizza
      - POSTGRES_USER=pizza
      - POSTGRES_PASSWORD=secret`
      : `
  # Stateless App Tier: Production DB chạy trên Managed RDS/Cloud SQL tách biệt ngoài Docker Compose.`;

    return `version: "3.9"
services:
  nginx-lb:
    image: nginx:1.27-alpine
    ports:
      - "80:80"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
    depends_on:
${Array.from({ length: replicas }, (_, i) => `      - pizza-app-${i + 1}`).join('\n')}

${appServices}
${dbBlock}
`;
  };

  const generateNginxConf = () => {
    const upstreams = Array.from(
      { length: replicas },
      (_, i) => `    server pizza-app-${i + 1}:8080 max_fails=3 fail_timeout=15s;`
    ).join('\n');

    return `events { worker_connections 1024; }

http {
  upstream pizza_backend {
    ${lbAlgo === 'least_conn' ? 'least_conn;' : '# default: round_robin'}
${upstreams}
  }

  server {
    listen 80;
    location /api/ {
      proxy_pass http://pizza_backend;
      proxy_set_header Host $host;
      proxy_set_header X-Real-IP $remote_addr;
      proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
  }
}
`;
  };

  const handleReset = () => {
    setSelectedDb('mysql');
    setTestedDbs([]);
    setDiLogs([]);
    setOrmStrategy('lazy');
    setInspectedStrategies(['lazy']);
    setReplicas(1);
    setLbAlgo('round_robin');
    setRunProdDbInDocker(false);
    setSawStatelessViolation(false);
    setActiveConfigTab('compose');
  };

  const activeImpl = DB_IMPLEMENTATIONS[selectedDb];
  const activeOrm = ORM_STRATEGIES[ormStrategy];

  const getExportMarkdown = () => `# BE Lab 6 — DI Decoupler, ORM N+1 & Docker + Nginx Builder

## 1. Dependency Injection (OrderService -> DBService)
- Đã kiểm chứng các implementation: ${testedDbs.map((k) => DB_IMPLEMENTATIONS[k].name).join(', ') || 'Chưa chạy'}
- Nguyên lý: \`OrderService\` chỉ phụ thuộc vào interface \`DBService\`, thay DB không sửa 1 dòng nghiệp vụ.

## 2. ORM Fetch Strategy
- Đang chọn: **${activeOrm.title}** (${activeOrm.queries} SQL queries, ${activeOrm.latencyMs} ms)

## 3. docker-compose.yml (${replicas} replicas, Production DB in Docker: ${runProdDbInDocker ? 'VI PHẠM' : 'KHÔNG - CHUẨN STATELESS'})
\`\`\`yaml
${generateDockerCompose()}
\`\`\`

## 4. nginx.conf (${lbAlgo})
\`\`\`nginx
${generateNginxConf()}
\`\`\`
`;

  return (
    <LabShell
      title="BE Lab 6: DI Decoupler, ORM EAGER/LAZY & Docker + Nginx Builder"
      subtitle="Chương 8–9 — Tách phụ thuộc bằng IoC/DI, diệt lỗi N+1 Query trên ORM và đóng gói cụm Pizza Place Stateless với Docker Compose + Nginx."
      missions={missions}
      hints={[
        'Phần 1: Lần lượt chọn MySQLDB, MongoDB, MockDB và bấm "Chạy OrderService.placeOrder()" cho từng loại.',
        'Phần 2: Xem cả 3 chế độ LAZY, EAGER và kết thúc bằng việc chọn "JOIN FETCH (1 Query)" tối ưu.',
        'Phần 3: Kéo số replicas lên 3, thử bật "Chạy Production DB trong Docker?" để đọc cảnh báo đỏ, rồi tắt đi để đạt chuẩn Stateless.',
      ]}
      isCompleted={isCompleted}
      onReset={handleReset}
      exportFilename="be_lab6_di_orm_docker.md"
      getExportMarkdown={getExportMarkdown}
    >
      <div className="space-y-6">
        {/* Section 1: IoC/DI Swapper */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Boxes className="w-5 h-5 text-indigo-500" />
              <h3 className="font-bold text-slate-900 dark:text-white">
                1. IoC / DI Swapper: Đổi DB không sửa 1 dòng nghiệp vụ ({testedDbs.length}/3 đã chạy)
              </h3>
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
              OrderService: 0 dòng thay đổi
            </span>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {/* Fixed Business Logic */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-500 uppercase">
                Tầng nghiệp vụ cố định (Decoupled via DBService)
              </div>
              <pre className="rounded-xl bg-slate-900 text-slate-100 p-3.5 text-xs font-mono overflow-x-auto leading-relaxed border border-emerald-500/30">
                <code>{`interface DBService {
  saveOrder(order: Order): Promise<Order>;
}

class OrderService {
  // Tiêm phụ thuộc qua Constructor (Dependency Injection)
  constructor(private readonly db: DBService) {}

  async placeOrder(pizza: string, qty: number) {
    if (qty <= 0) throw new Error('Invalid quantity');
    return this.db.saveOrder({ pizza, qty, status: 'CONFIRMED' });
  }
}`}</code>
              </pre>
            </div>

            {/* IoC Container Wiring */}
            <div className="space-y-3">
              <div className="text-xs font-bold text-slate-500 uppercase">
                IoC Container — Chọn Implementation để tiêm vào OrderService
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(['mysql', 'mongo', 'mock'] as DbImplKey[]).map((key) => {
                  const impl = DB_IMPLEMENTATIONS[key];
                  const tested = testedDbs.includes(key);
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setSelectedDb(key)}
                      className={`p-2.5 rounded-xl border text-left transition-all ${
                        selectedDb === key
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      <div className="text-xs font-bold flex items-center justify-between">
                        {impl.name}
                        {tested && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                      </div>
                      <div
                        className={`text-[10px] mt-0.5 ${
                          selectedDb === key ? 'text-indigo-100' : 'text-slate-500'
                        }`}
                      >
                        {impl.badge}
                      </div>
                    </button>
                  );
                })}
              </div>

              <pre className="rounded-xl bg-slate-900 text-sky-200 p-3 text-[11px] font-mono overflow-x-auto">
                <code>{`${activeImpl.codeSnippet}\n\n// IoC Wiring:\nconst orderService = new OrderService(new ${activeImpl.name}());`}</code>
              </pre>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs text-slate-600 dark:text-slate-400">{activeImpl.note}</span>
                <button
                  type="button"
                  onClick={handleRunOrderService}
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5"
                >
                  <Play className="w-3.5 h-3.5" /> Chạy placeOrder(&apos;Margherita&apos;, 2)
                </button>
              </div>
            </div>
          </div>

          {diLogs.length > 0 && (
            <div className="rounded-xl bg-slate-950 text-emerald-300 p-3 text-xs font-mono space-y-1">
              {diLogs.map((l, i) => (
                <div key={i}>{l}</div>
              ))}
            </div>
          )}
        </div>

        {/* Section 2: ORM N+1 Visualizer */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5 space-y-4">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-amber-500" />
            <h3 className="font-bold text-slate-900 dark:text-white">
              2. ORM N+1 Query Visualizer (100 Orders + OrderItems)
            </h3>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-3">
            {(['lazy', 'eager', 'join_fetch'] as FetchStrategy[]).map((key) => {
              const item = ORM_STRATEGIES[key];
              const active = ormStrategy === key;
              const visited = inspectedStrategies.includes(key);
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleSelectOrm(key)}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    active
                      ? key === 'join_fetch'
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : key === 'lazy'
                          ? 'bg-rose-600 text-white border-rose-600'
                          : 'bg-amber-600 text-white border-amber-600'
                      : 'bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  <div className="text-xs font-bold flex items-center justify-between">
                    {item.title}
                    {visited && <CheckCircle2 className="w-3.5 h-3.5 opacity-80" />}
                  </div>
                  <div className={`text-[11px] mt-1 ${active ? 'text-white/90' : 'text-slate-500'}`}>
                    {item.queries} SQL queries • {item.latencyMs} ms
                  </div>
                </button>
              );
            })}
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700">
              <div className="text-[11px] font-bold uppercase text-slate-500">Tổng SQL Queries</div>
              <div
                className={`text-2xl font-extrabold mt-1 ${
                  activeOrm.verdict === 'good'
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-rose-600 dark:text-rose-400'
                }`}
              >
                {activeOrm.queries} {activeOrm.queries === 1 ? 'query' : 'queries'}
              </div>
              <div className="mt-2 h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    activeOrm.verdict === 'good' ? 'bg-emerald-500' : 'bg-rose-500'
                  }`}
                  style={{ width: `${Math.max(3, (activeOrm.queries / 101) * 100)}%` }}
                />
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700">
              <div className="text-[11px] font-bold uppercase text-slate-500">DB Latency</div>
              <div className="text-2xl font-extrabold mt-1 text-slate-900 dark:text-white">
                {activeOrm.latencyMs} ms
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                {activeOrm.verdict === 'good' ? 'Giảm 97.8% độ trễ so với N+1' : 'Nghẽn round-trip tới DB'}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700">
              <div className="text-[11px] font-bold uppercase text-slate-500">Network Payload</div>
              <div className="text-2xl font-extrabold mt-1 text-indigo-600 dark:text-indigo-400">
                {activeOrm.payloadKb} KB
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                {ormStrategy === 'eager' ? 'Dư thừa dữ liệu quan hệ không dùng' : 'Vừa đủ dữ liệu cần thiết'}
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-slate-900 text-slate-200 p-3.5 space-y-2">
            <div className="text-xs font-semibold text-amber-300">{activeOrm.summary}</div>
            <pre className="text-[11px] font-mono text-emerald-200 overflow-x-auto leading-relaxed">
              <code>{activeOrm.sqlPreview.join('\n')}</code>
            </pre>
          </div>
        </div>

        {/* Section 3: Docker Compose + Nginx Builder */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Container className="w-5 h-5 text-sky-500" />
              <h3 className="font-bold text-slate-900 dark:text-white">
                3. Pizza Place Docker Compose + Nginx Load Balancer Builder
              </h3>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() =>
                  downloadTextFile('docker-compose.yml', generateDockerCompose(), 'text/yaml;charset=utf-8')
                }
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold flex items-center gap-1"
              >
                <Download className="w-3.5 h-3.5" /> docker-compose.yml
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadTextFile('nginx.conf', generateNginxConf(), 'text/plain;charset=utf-8')
                }
                className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold flex items-center gap-1"
              >
                <Download className="w-3.5 h-3.5" /> nginx.conf
              </button>
            </div>
          </div>

          {/* Builder Controls */}
          <div className="grid gap-4 md:grid-cols-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700">
            <div>
              <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2 flex items-center justify-between">
                <span>Số Replicas Pizza App</span>
                <span className="text-indigo-600 dark:text-indigo-400 font-extrabold">{replicas} instances</span>
              </div>
              <input
                type="range"
                min={1}
                max={4}
                step={1}
                value={replicas}
                onChange={(e) => setReplicas(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                <span>1 (SPOF)</span>
                <span>2</span>
                <span>3 (Chuẩn HA)</span>
                <span>4</span>
              </div>
            </div>

            <div>
              <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                Thuật toán Nginx Upstream
              </div>
              <div className="flex gap-2">
                {(['round_robin', 'least_conn'] as const).map((algo) => (
                  <button
                    key={algo}
                    type="button"
                    onClick={() => setLbAlgo(algo)}
                    className={`flex-1 py-2 px-2.5 rounded-lg text-xs font-bold border ${
                      lbAlgo === algo
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {algo}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                Chạy Production DB trong Docker Container?
              </div>
              <button
                type="button"
                onClick={handleToggleDbInDocker}
                className={`w-full py-2 px-3 rounded-lg text-xs font-bold border transition-all ${
                  runProdDbInDocker
                    ? 'bg-rose-600 text-white border-rose-600'
                    : 'bg-emerald-600 text-white border-emerald-600'
                }`}
              >
                {runProdDbInDocker ? 'ĐANG BẬT (Có DB trong Docker)' : 'ĐANG TẮT (Dùng Managed RDS ngoài)'}
              </button>
            </div>
          </div>

          {/* Stateless Container Rule Warning / Pass */}
          {runProdDbInDocker ? (
            <div className="rounded-xl border-2 border-rose-500 bg-rose-50 dark:bg-rose-950/50 p-4 flex items-start gap-3">
              <AlertOctagon className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div className="space-y-1 text-xs">
                <div className="font-extrabold text-rose-800 dark:text-rose-200">
                  CẢNH BÁO ĐỎ: VI PHẠM STATELESS CONTAINER RULE!
                </div>
                <p className="text-rose-700 dark:text-rose-300">
                  Docker Container được thiết kế <strong>ephemeral (phù du — tạo mới &amp; hủy bất kỳ lúc nào)</strong>. Đặt Production Database chung container làm tăng rủi ro mất dữ liệu khi container restart, khó backup point-in-time, khó failover Primary/Replica. Hãy tắt tùy chọn này để dùng Managed DB (AWS RDS / Cloud SQL) tách biệt!
                </p>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 p-3.5 flex items-center gap-2 text-xs text-emerald-800 dark:text-emerald-200 font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              Chuẩn Stateless Container Rule: {replicas} instance Pizza App hoàn toàn không giữ trạng thái cục bộ, kết nối Managed DB qua biến môi trường.
            </div>
          )}

          {/* Topology Mini-Visual */}
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-center gap-3 text-xs font-bold">
            <span className="px-3 py-1.5 rounded-lg bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300">
              Nginx LB ({lbAlgo})
            </span>
            <span className="text-slate-400">→</span>
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: replicas }, (_, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1.5 rounded-lg bg-sky-100 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 flex items-center gap-1"
                >
                  <Layers className="w-3.5 h-3.5" /> pizza-app-{i + 1}:8080
                </span>
              ))}
            </div>
            <span className="text-slate-400">→</span>
            <span
              className={`px-3 py-1.5 rounded-lg ${
                runProdDbInDocker
                  ? 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-400'
                  : 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
              }`}
            >
              {runProdDbInDocker ? '⚠ Docker DB Container' : 'Managed PostgreSQL (RDS)'}
            </span>
          </div>

          {/* Generated Files Preview */}
          <div>
            <div className="flex gap-2 mb-2">
              <button
                type="button"
                onClick={() => setActiveConfigTab('compose')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                  activeConfigTab === 'compose'
                    ? 'bg-slate-900 text-white dark:bg-indigo-600'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                docker-compose.yml
              </button>
              <button
                type="button"
                onClick={() => setActiveConfigTab('nginx')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                  activeConfigTab === 'nginx'
                    ? 'bg-slate-900 text-white dark:bg-indigo-600'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                nginx.conf
              </button>
            </div>
            <pre className="rounded-xl bg-slate-950 text-emerald-200 p-4 text-[11px] font-mono overflow-x-auto leading-relaxed">
              <code>{activeConfigTab === 'compose' ? generateDockerCompose() : generateNginxConf()}</code>
            </pre>
          </div>

          {allDone && (
            <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 p-3.5 flex items-center gap-2 text-xs font-bold text-emerald-800 dark:text-emerald-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              Tuyệt vời! Bạn đã hoàn thành BE Lab 6 — DI Decoupler, ORM N+1 &amp; Docker + Nginx Builder.
            </div>
          )}
        </div>
      </div>
    </LabShell>
  );
};
