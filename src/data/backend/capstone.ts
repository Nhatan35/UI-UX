export interface BackendCapstoneStage {
  stage: number;
  title: string;
  bookRef: string;
  summary: string;
  keyDecisions: string[];
  metricsOrArtifact: string;
}

export const BACKEND_CAPSTONE_STAGES: BackendCapstoneStage[] = [
  {
    stage: 1,
    title: 'Requirements & Constraints (Pizza Place v2 at Scale)',
    bookRef: 'Ch. 11 (pp. 456–460)',
    summary:
      'Mở rộng Pizza Place v1 (~100 đơn/ngày) lên chuỗi toàn quốc 150.000 khách hàng với 6 yêu cầu chức năng (1 tài khoản toàn chuỗi, menu theo chi nhánh, báo cáo tập trung, điểm thưởng chung, tự đặt nguyên liệu, lưu ảnh giao không tiếp xúc) và 3 ràng buộc phi chức năng cốt lõi.',
    keyDecisions: [
      'Chốt rõ ranh giới tính năng với Domain Experts trước khi vẽ kiến trúc để tránh over-engineering.',
      'Phân tách yêu cầu nhất quán: Strong Consistency cho tồn kho/tự động đặt nguyên liệu, Eventual Consistency cho điểm thưởng & báo cáo.',
      'Đưa tính năng chụp ảnh bằng chứng giao hàng (contactless delivery photo) vào phạm vi ngay từ đầu vì ảnh chiếm >99% dung lượng lưu trữ.',
      'Đặt mục tiêu độ sẵn sàng cao (resilience) để sự cố một chi nhánh hoặc một dịch vụ phụ không làm sập luồng đặt hàng chính.',
    ],
    metricsOrArtifact:
      '6 Functional Requirements + 3 Non-functional Pillars (High Throughput, Inventory Strong Consistency, High Resilience)',
  },
  {
    stage: 2,
    title: 'Abstract Interface & Finding Gaps',
    bookRef: 'Ch. 11 (pp. 460–462)',
    summary:
      'Thiết kế giao diện trừu tượng (Contract-first) độc lập với ngôn ngữ lập trình và giao thức mạng, đồng thời rà soát vòng đời thực tế của đơn hàng để phát hiện các khoảng trống nghiệp vụ ẩn.',
    keyDecisions: [
      'Định nghĩa hành động cốt lõi: `StatusCode create_order(Order, User, Location)` nhận thông tin đơn, người dùng và chi nhánh.',
      'Phát hiện gap lớn khi truy vết trạng thái đơn hàng sau khi tạo: thiếu cơ chế theo dõi vòng đời bất đồng bộ.',
      'Bổ sung ngay `OrderStatus check_order_status(Order)` với 5 trạng thái chuẩn: `received → rejected → in process → out for delivery → fulfilled`.',
      'Giữ interface gọn sạch để dễ dàng triển khai dưới dạng REST cho client công khai hoặc gRPC cho giao tiếp nội bộ.',
    ],
    metricsOrArtifact:
      'Abstract API Contract: create_order() + check_order_status() với State Machine 5 trạng thái',
  },
  {
    stage: 3,
    title: 'Data Models & File Separation',
    bookRef: 'Ch. 11 (pp. 462–464)',
    summary:
      'Chuẩn hóa mô hình dữ liệu dạng JSON document cho `Order` và `Order Updates` để phục vụ luồng ghi cường độ cao, đồng thời tách triệt để tệp nhị phân (ảnh giao hàng) ra khỏi cơ sở dữ liệu.',
    keyDecisions: [
      'Thiết kế cấu trúc JSON phi chuẩn hóa (denormalized) cho `Order` (id, userId, locationId, items, total, createdAt) nhằm tối ưu tốc độ đọc/ghi theo đơn.',
      'Tách bảng/collection `Order Updates` lưu vết lịch sử chuyển trạng thái và `deliveryPhotoUrl` thay vì ghi đè mất lịch sử.',
      'Tuyệt đối không lưu ảnh giao hàng (~200 KB/ảnh) dưới dạng BLOB trong DB — chuyển toàn bộ tệp gốc sang Object Storage (AWS S3) và chỉ lưu URL/metadata trong DB.',
      'Phân tách rạch ròi dữ liệu giao dịch nóng (hot order data) với tệp tĩnh phục vụ qua CDN (CloudFront).',
    ],
    metricsOrArtifact:
      'JSON Schemas (Order + Order Updates) & S3 Metadata-Pointer Pattern (0 BLOB in DB)',
  },
  {
    stage: 4,
    title: 'Back-of-the-Envelope Scale Math',
    bookRef: 'Ch. 11 (pp. 464–471)',
    summary:
      'Ước lượng nhanh tải lượng, dung lượng lưu trữ 3 năm, băng thông và kích thước bộ nhớ đệm Redis theo nguyên lý Pareto 80/20 để chọn đúng hạ tầng mà không đoán mò.',
    keyDecisions: [
      'Quy mô: 150.000 khách hàng hoạt động → ~50.000 đơn hàng/ngày (workload thiên về ghi — Write-intensive).',
      'Dung lượng văn bản: ~1 KB/đơn × 50.000 = ~50 MB/ngày → ~18 GB/năm → ~54 GB cho 3 năm (dễ dàng lưu trữ trên cụm DB chuẩn).',
      'Dung lượng ảnh giao hàng: ~200 KB/ảnh × 50.000 = ~9.5 GB/ngày → ~3.5 TB/năm (khẳng định quyết định tách S3 + lifecycle policy là sống còn).',
      'Định cỡ Redis Cache theo quy luật Pareto 80/20: 20% dữ liệu nóng trong 54 GB ≈ 11 GB RAM, cấu hình Write-through + chính sách thu hồi LRU.',
    ],
    metricsOrArtifact:
      '50K orders/day • Text ~54 GB/3 yrs • Photos ~9.5 GB/day (S3) • Redis Hot Cache ~11 GB RAM (20% Pareto)',
  },
  {
    stage: 5,
    title: 'HLD/LLD & Sharding / Consistent Hashing',
    bookRef: 'Ch. 11 (pp. 472–481)',
    summary:
      'Chuyển đổi số liệu ước lượng thành Kiến trúc Tổng thể (HLD) và Chi tiết (LLD): tính số lượng server theo ngưỡng an toàn, tách Microservices trên Kubernetes, và phân mảnh dữ liệu theo vùng địa lý.',
    keyDecisions: [
      'Áp dụng công thức `Servers = Total QPS / QPS per server`; duy trì tải vận hành thường trực ở 60–70% và thiết lập Auto-scaling kích hoạt ở 80–90%.',
      'Tách Microservices đóng gói Docker/Kubernetes (Orders Service, Loyalty Service, File Management Service) sau lớp Reverse Proxy định tuyến vùng và Load Balancer.',
      'Kết nối bất đồng bộ qua Apache Kafka để giải phóng luồng đặt hàng khỏi tác vụ tính điểm thưởng, gửi thông báo và cập nhật báo cáo.',
      'Dùng MongoDB denormalized kết hợp Region-based Sharding (phân mảnh theo khu vực địa lý), Consistent Hashing để giảm dịch chuyển khóa khi thêm/bớt node, cùng Local & Global Cold Replicas.',
    ],
    metricsOrArtifact:
      'HLD/LLD Blueprint: Reverse Proxy → LB → K8s Microservices ↔ Kafka ↔ Redis ↔ MongoDB Shards + S3/CloudFront',
  },
  {
    stage: 6,
    title: '7 SPOF Failures & Resilience Patterns',
    bookRef: 'Ch. 11 (pp. 482–491)',
    summary:
      'Thực hiện diễn tập phá hủy 7 điểm lỗi đơn (Single Points of Failure) từ tầng Web Server đến cả Cloud Region và áp dụng các mẫu thiết kế chịu lỗi chuẩn production.',
    keyDecisions: [
      'Sập Web Server / Container: nhờ thiết kế Stateless hoàn toàn, Load Balancer chuyển tải tức thì và Kubernetes tự khởi tạo pod thay thế.',
      'Sập S3 / File Storage: kích hoạt Degraded Mode (vẫn cho đặt/giao hàng, tạm xếp hàng tải ảnh lại sau hoặc failover đa đám mây).',
      'Sập Queue Node (Kafka) / Redis Node / DB Shard: dùng cụm replication đa node, promote follower tự động và Cache-aside fallback khi Redis gián đoạn.',
      'Sập toàn bộ Cloud Region & lỗi dây chuyền: triển khai Circuit Breaker Pattern (ngắt mạch tránh cascading failure), Sidecar Pattern (tách proxy/logging/retry), Global Cold Replica và Chaos Testing định kỳ.',
    ],
    metricsOrArtifact:
      '7 SPOF Failure Matrix + Circuit Breaker + Sidecar Pattern + Degraded Mode + Chaos Testing',
  },
];

export interface BackendArchitectTemplate {
  id: string;
  name: string;
  tagline: string;
  scaleProfile: {
    dau: number;
    qps: number;
    payloadKb: number;
    readWriteRatio: string;
  };
  recommendedDb: string;
  recommendedCache: string;
  recommendedQueue: string;
  recommendedConsistency: 'strong' | 'eventual';
  requiredMitigations: string[];
}

export const BACKEND_ARCHITECT_TEMPLATES: BackendArchitectTemplate[] = [
  {
    id: 'finio-wallet',
    name: 'Finio Wallet Backend',
    tagline: 'Ví tài chính cá nhân & chuyển khoản tức thì yêu cầu độ chính xác tuyệt đối, chống ghi đè số dư và dấu vết kiểm toán bất biến.',
    scaleProfile: {
      dau: 250000,
      qps: 1800,
      payloadKb: 2,
      readWriteRatio: '70:30 (Read-heavy balance, Strict transactional writes)',
    },
    recommendedDb: 'PostgreSQL (ACID Relational + Leader-Follower Sync Replica + Double-entry Ledger)',
    recommendedCache: 'Redis Cluster (Read-through cho danh mục & session; tuyệt đối không cache số dư khi trừ tiền)',
    recommendedQueue: 'Apache Kafka (Bất đồng bộ gửi biên lai, cảnh báo gian lận & đồng bộ Data Warehouse)',
    recommendedConsistency: 'strong',
    requiredMitigations: [
      'Idempotency Key bắt buộc cho mọi API chuyển tiền (POST /transfers) để chống trừ tiền 2 lần khi retry mạng.',
      'Mã hóa TLS 1.3 in-transit, AES-256 at-rest, lưu mật khẩu bằng Hash + Salt chuẩn NIST và bật MFA.',
      'Tuyệt đối không log số thẻ, PIN, JWT hay dữ liệu PII vào ELK Stack (tuân thủ OWASP Logging Cheat Sheet).',
      'Circuit Breaker cô lập cổng thanh toán ngân hàng bên thứ ba khi độ trễ p99 vượt ngưỡng 1.000 ms.',
    ],
  },
  {
    id: 'focusly-saas',
    name: 'Focusly SaaS Multi-tenant',
    tagline: 'Nền tảng quản lý lịch họp, tài liệu và tác vụ nhóm đa tổ chức (B2B SaaS) với yêu cầu cô lập dữ liệu tenant và phản hồi < 300 ms.',
    scaleProfile: {
      dau: 120000,
      qps: 2400,
      payloadKb: 8,
      readWriteRatio: '85:15 (Read-dominant workspaces & real-time updates)',
    },
    recommendedDb: 'PostgreSQL Multi-tenant (Row-Level Security + Read Replicas) + AWS S3 cho tệp đính kèm',
    recommendedCache: 'Redis (Cache-aside + TTL + LRU eviction cho workspace settings, RBAC permissions & sessions)',
    recommendedQueue: 'RabbitMQ / Kafka (Gửi email nhắc lịch, xuất PDF biên bản họp & tích hợp Webhook)',
    recommendedConsistency: 'eventual',
    requiredMitigations: [
      'Kiểm soát truy cập đa tầng RBAC + Tenant Scopes ở API Layer (mọi request đều xác thực `org_id` chống Broken Access Control).',
      'Federated SSO với OAuth2 Authorization Code Flow + OpenID Connect / SAML cho khách hàng doanh nghiệp.',
      'Tách biệt Web/API Containers hoàn toàn Stateless sau Nginx Load Balancer để auto-scale theo giờ hành chính.',
      'Thiết lập RUM + Synthetic Testing theo dõi p90/p99 và Gradual Rollout (10% → 50% → 100%) mỗi lần phát hành.',
    ],
  },
  {
    id: 'high-scale-ecommerce',
    name: 'High-Scale E-Commerce',
    tagline: 'Hệ thống thương mại điện tử chịu đột biến lưu lượng Flash Sale, tách bạch danh mục sản phẩm đọc cực lớn và luồng đặt hàng chịu tải cao.',
    scaleProfile: {
      dau: 1000000,
      qps: 15000,
      payloadKb: 16,
      readWriteRatio: '92:8 (Extreme read catalog, bursty checkout writes)',
    },
    recommendedDb: 'Polyglot: MongoDB/Elasticsearch (Catalog) + PostgreSQL Sharded theo Region (Orders & Inventory) + S3/CloudFront (Images)',
    recommendedCache: 'Redis Cluster (Write-through cho tồn kho nóng, Cache-aside + Cache Warming trước Flash Sale) + Global CDN',
    recommendedQueue: 'Apache Kafka (Đệm đơn hàng Flash Sale, tách Order Fulfillment, Loyalty & Email Notifications)',
    recommendedConsistency: 'eventual',
    requiredMitigations: [
      'Strong Consistency cục bộ cho bước giữ chỗ tồn kho (Inventory Reservation) kết hợp Eventual Consistency cho giỏ hàng, review & điểm thưởng.',
      'Consistent Hashing phân mảnh cơ sở dữ liệu tránh Hot Shard và thiết kế vận hành ở 60–70% tải, auto-scale tại 80–90%.',
      'Rate Limiting & API Gateway chống bot/DDoS, áp dụng Graceful Degradation (ẩn gợi ý cá nhân hóa khi quá tải).',
      'Triển khai Sidecar Pattern cho observability tập trung (ELK) và diễn tập Chaos Testing trước các đợt sale lớn.',
    ],
  },
];

export interface BackendReadinessItem {
  id: string;
  group: string;
  title: string;
  detail: string;
  chapterRef: string;
  priority: 'P0' | 'P1';
}

export const BACKEND_READINESS_CHECKLIST: BackendReadinessItem[] = [
  // Group 1: Architecture & Scalability (5 items)
  {
    id: 'be-chk-1',
    group: 'Architecture & Scalability',
    title: 'Web/API Servers hoàn toàn Stateless, không lưu Session trong RAM',
    detail: 'Đẩy toàn bộ session ra Redis cluster dùng chung thay vì dựa vào sticky sessions để Load Balancer xoay vòng tự do và thay thế container tức thì.',
    chapterRef: 'Ch. 2 & Ch. 9',
    priority: 'P0',
  },
  {
    id: 'be-chk-2',
    group: 'Architecture & Scalability',
    title: 'Thiết kế API Contract-first, đảm bảo Idempotency cho thao tác nhạy cảm',
    detail: 'Tuân thủ chuẩn HTTP methods (GET/PUT/DELETE idempotent, POST có idempotency key khi thanh toán/đặt đơn) và có chiến lược Versioning rõ ràng.',
    chapterRef: 'Ch. 3',
    priority: 'P0',
  },
  {
    id: 'be-chk-3',
    group: 'Architecture & Scalability',
    title: 'Tách Business Logic qua Interfaces & Dependency Injection (IoC)',
    detail: 'Không gắn chặt service nghiệp vụ với driver CSDL cụ thể; dùng Interface để dễ hoán đổi hạ tầng và viết Unit Test nhanh, xác định.',
    chapterRef: 'Ch. 3 & Ch. 8',
    priority: 'P1',
  },
  {
    id: 'be-chk-4',
    group: 'Architecture & Scalability',
    title: 'Định cỡ tải vận hành ở 60–70% và cấu hình Auto-scaling tại 80–90%',
    detail: 'Tính toán năng lực dựa trên QPS thực tế, duy trì biên độ an toàn cho lưu lượng đột biến và tách tải nặng sang Message Queue (Kafka/RabbitMQ).',
    chapterRef: 'Ch. 10 & Ch. 11',
    priority: 'P0',
  },
  {
    id: 'be-chk-5',
    group: 'Architecture & Scalability',
    title: 'Loại bỏ tác vụ tuần tự không cần thiết bằng Async/Parallel Execution',
    detail: 'Gộp các lời gọi I/O độc lập bằng `Promise.all` hoặc `CompletableFuture.supplyAsync` để kéo thời gian phản hồi xuống ngưỡng mục tiêu < 1 giây.',
    chapterRef: 'Ch. 10',
    priority: 'P1',
  },

  // Group 2: Data & Caching (5 items)
  {
    id: 'be-chk-6',
    group: 'Data & Caching',
    title: 'Tách biệt Database khỏi App Server và không chạy DB trọng yếu trên Container tạm',
    detail: 'Tránh tranh chấp RAM/CPU và SPOF; vận hành Database stateful trên VM chuyên biệt hoặc Managed Service thay vì stateless container.',
    chapterRef: 'Ch. 4 & Ch. 9',
    priority: 'P0',
  },
  {
    id: 'be-chk-7',
    group: 'Data & Caching',
    title: 'Không lưu tệp nhị phân (BLOB/Ảnh/Video) trực tiếp trong Database',
    detail: 'Đẩy toàn bộ tệp đa phương tiện lên Object Storage (AWS S3/Azure Blob) kèm CDN (CloudFront) và chỉ lưu URL/metadata trong CSDL.',
    chapterRef: 'Ch. 4 & Ch. 11',
    priority: 'P0',
  },
  {
    id: 'be-chk-8',
    group: 'Data & Caching',
    title: 'Đánh Index cho cột truy vấn nóng và kiểm soát ORM FetchType (LAZY vs EAGER)',
    detail: 'Chuyển quét tuyến tính O(n) sang B-Tree O(log N) và rà soát câu SQL do ORM sinh ra để tránh tải dư thừa hoặc bùng nổ truy vấn N+1.',
    chapterRef: 'Ch. 4 & Ch. 8',
    priority: 'P0',
  },
  {
    id: 'be-chk-9',
    group: 'Data & Caching',
    title: 'Áp dụng chiến lược Cache chuẩn (Pattern + TTL + LRU/LFU + Warming)',
    detail: 'Chọn rõ Cache-aside, Read-through, Write-through hay Write-behind kèm ngưỡng dung lượng (Pareto 80/20) và chính sách thu hồi tránh tràn RAM.',
    chapterRef: 'Ch. 4 & Ch. 10',
    priority: 'P1',
  },
  {
    id: 'be-chk-10',
    group: 'Data & Caching',
    title: 'Thiết lập Hybrid Backup & Kiểm thử phục hồi định kỳ',
    detail: 'Kết hợp sao lưu toàn phần định kỳ (Periodic Full Backup) với Activity Log Replay (Oplog/WAL) và Read Replicas để giảm thiểu mất dữ liệu (RPO/RTO).',
    chapterRef: 'Ch. 4 & Ch. 10',
    priority: 'P0',
  },

  // Group 3: Security & Auth (5 items)
  {
    id: 'be-chk-11',
    group: 'Security & Auth',
    title: 'Bắt buộc HTTPS/TLS với chứng chỉ CA hợp lệ (cấm HTTP trơn trên Production)',
    detail: 'Mã hóa mọi lưu lượng in-transit bằng chứng chỉ trả phí hoặc Let’s Encrypt để chặn nghe lén gói tin (packet sniffing) đánh cắp token.',
    chapterRef: 'Ch. 2 & Ch. 6',
    priority: 'P0',
  },
  {
    id: 'be-chk-12',
    group: 'Security & Auth',
    title: 'Tuân thủ chuẩn mật khẩu NIST: One-way Hash + Salt, hỗ trợ Copy-Paste & Giới hạn thử sai',
    detail: 'Lưu mật khẩu bằng hàm băm một chiều có Salt riêng cho từng user, không ép ký tự đặc biệt/đổi định kỳ vô ích, chặn brute-force ≤100 lần thử.',
    chapterRef: 'Ch. 6',
    priority: 'P0',
  },
  {
    id: 'be-chk-13',
    group: 'Security & Auth',
    title: 'Áp dụng RBAC + Least Privilege và xác thực lại ở mọi tầng (đặc biệt API Layer)',
    detail: 'Luôn coi mọi request đến API là chưa đáng tin cậy; kiểm tra quyền ở cả URL-level, Code-level và API-level với phân quyền tối thiểu.',
    chapterRef: 'Ch. 6',
    priority: 'P0',
  },
  {
    id: 'be-chk-14',
    group: 'Security & Auth',
    title: 'Dùng OAuth2 Authorization Code Flow + OIDC cho ứng dụng có Backend',
    detail: 'Thực hiện đổi authorization code lấy access token qua kênh back-channel bảo mật bằng `client_id` + `client_secret`, tránh lộ token trên trình duyệt.',
    chapterRef: 'Ch. 6',
    priority: 'P1',
  },
  {
    id: 'be-chk-15',
    group: 'Security & Auth',
    title: 'Thực hiện Threat Modeling (STRIDE/DREAD) và rà soát OWASP Top 10',
    detail: 'Phân loại mối đe dọa, chấm điểm rủi ro theo DREAD và vá triệt để Broken Access Control, Injection, SSRF và Security Misconfiguration.',
    chapterRef: 'Ch. 6',
    priority: 'P1',
  },

  // Group 4: Reliability & CI/CD (5 items)
  {
    id: 'be-chk-16',
    group: 'Reliability & CI/CD',
    title: 'Cấm tuyệt đối Error Swallowing và có chiến lược Catch → Log → Recover',
    detail: 'Xử lý lỗi gần nơi phát sinh nhất; áp dụng Retry cho lỗi tạm thời, Fallback/Degraded Mode khi dịch vụ phụ sập và trả thông báo an toàn cho client.',
    chapterRef: 'Ch. 7',
    priority: 'P0',
  },
  {
    id: 'be-chk-17',
    group: 'Reliability & CI/CD',
    title: 'Structured Logging tập trung (ELK Stack) và cấm tuyệt đối ghi log PII/Secret',
    detail: 'Gắn đầy đủ cấp độ log, timestamp, ngữ cảnh và stack trace qua Logstash/Elasticsearch/Kibana, đồng thời lọc bỏ 100% mật khẩu, token và PII.',
    chapterRef: 'Ch. 7',
    priority: 'P0',
  },
  {
    id: 'be-chk-18',
    group: 'Reliability & CI/CD',
    title: 'Đạt Test Coverage thực tế 80–90% kèm Static Analysis trong CI/CD',
    detail: 'Kết hợp Unit Tests nhanh, Integration Tests sát production, bộ kiểm tra tĩnh (ESLint/Checkstyle/FindBugs) và tránh lạm dụng Mock che giấu tight coupling.',
    chapterRef: 'Ch. 5 & Ch. 9',
    priority: 'P1',
  },
  {
    id: 'be-chk-19',
    group: 'Reliability & CI/CD',
    title: 'Tự động hóa CI/CD tái lập môi trường với Docker & Reverse Proxy ẩn cổng nội bộ',
    detail: 'Đóng gói bất biến bằng Dockerfile, chỉ mở cổng công khai ở Nginx Load Balancer (ví dụ :8080) và kích hoạt Gradual Rollout (10%→50%→100%) để thu nhỏ bán kính nổ.',
    chapterRef: 'Ch. 7 & Ch. 9',
    priority: 'P0',
  },
  {
    id: 'be-chk-20',
    group: 'Reliability & CI/CD',
    title: 'Giám sát RUM + Synthetic theo phân vị p90/p99 và bảo vệ bằng Circuit Breaker',
    detail: 'Không dùng trung bình (average) để đánh giá độ trễ; kết hợp Circuit Breaker, Sidecar Pattern và diễn tập Chaos Testing cho các kịch bản SPOF.',
    chapterRef: 'Ch. 10 & Ch. 11',
    priority: 'P1',
  },
];

export interface SeniorTrait {
  id: string;
  order: number;
  title: string;
  englishTitle: string;
  description: string;
  juniorVsSenior: string;
}

export const SENIOR_TRAITS: SeniorTrait[] = [
  {
    id: 'trait-1',
    order: 1,
    title: 'Độc lập giải quyết bài toán mơ hồ',
    englishTitle: 'Independence',
    description:
      'Tự bóc tách yêu cầu chưa hoàn chỉnh, chủ động đặt câu hỏi đúng cho Domain Expert và đề xuất phương án kỹ thuật thay vì chờ hướng dẫn từng dòng code.',
    juniorVsSenior: 'Junior hỏi "Tôi phải code hàm này thế nào?" → Senior đề xuất 2 phương án kèm đánh đổi chi phí/rủi ro.',
  },
  {
    id: 'trait-2',
    order: 2,
    title: 'Làm chủ trọn vẹn vòng đời sản phẩm',
    englishTitle: 'Ownership',
    description:
      'Chịu trách nhiệm từ thiết kế, viết test, triển khai CI/CD, giám sát log production đến khắc phục sự cố sau go-live thay vì "code xong là hết việc".',
    juniorVsSenior: 'Junior bàn giao PR xong là dừng → Senior theo dõi metrics p99, alert ELK và rollout an toàn tới 100% user.',
  },
  {
    id: 'trait-3',
    order: 3,
    title: 'Hợp tác & giải quyết xung đột xây dựng',
    englishTitle: 'Teamwork & Collaboration',
    description:
      'Lắng nghe đồng cảm trong code review và tranh luận kiến trúc, luôn đưa thảo luận về mục tiêu kinh doanh chung thay vì bảo vệ cái tôi cá nhân.',
    juniorVsSenior: 'Junior dễ rơi vào tranh cãi cú pháp cá nhân → Senior giữ cuộc thảo luận khách quan dựa trên dữ liệu và ràng buộc hệ thống.',
  },
  {
    id: 'trait-4',
    order: 4,
    title: 'Vượt qua mức tối thiểu được giao',
    englishTitle: 'Going Above and Beyond',
    description:
      'Chủ động phát hiện nợ kỹ thuật, bổ sung tài liệu, tự động hóa tác vụ lặp lại và vá các lỗ hổng edge-case trước khi chúng bùng phát thành sự cố.',
    juniorVsSenior: 'Junior chỉ làm đủ happy path trong ticket → Senior kiểm tra thêm idempotency, timeout, fallback và cảnh báo bảo mật.',
  },
  {
    id: 'trait-5',
    order: 5,
    title: 'Làm chủ nghiệp vụ & kiến trúc sâu',
    englishTitle: 'Domain Expertise',
    description:
      'Áp dụng tư duy Complexity Abstraction: hiểu bức tranh tổng thể hệ thống và đào cực sâu 1–2 mảng mũi nhọn gắn chặt với bài toán kinh doanh của tổ chức.',
    juniorVsSenior: 'Junior nhớ thuộc lòng cú pháp framework → Senior hiểu rõ nguyên lý nền tảng (HTTP, DB index, Distributed consistency) bất chấp framework.',
  },
  {
    id: 'trait-6',
    order: 6,
    title: 'Dẫn dắt, cố vấn & nâng tầm đồng đội',
    englishTitle: 'Mentoring & Leadership',
    description:
      'Giải thích khái niệm phức tạp bằng ngôn ngữ giản dị (Kỹ thuật Feynman), viết review mang tính định hướng và giúp kỹ sư mới tiến bộ nhanh hơn.',
    juniorVsSenior: 'Junior tối ưu tốc độ code cá nhân → Senior nhân gấp nhiều lần năng suất của cả đội ngũ thông qua mentorship và chuẩn hóa.',
  },
  {
    id: 'trait-7',
    order: 7,
    title: 'Tự nhận thức giới hạn & học tập liên tục',
    englishTitle: 'Self-Awareness',
    description:
      'Thẳng thắn thừa nhận điều mình chưa biết, tiếp nhận phản biện không phòng thủ, biết thời điểm cần xin hỗ trợ và duy trì phương pháp học Immersion.',
    juniorVsSenior: 'Junior ngại hỏi vì sợ lộ yếu điểm → Senior nhận diện sớm điểm mù kỹ thuật để giảm rủi ro cho toàn dự án.',
  },
];

export interface BigOEntry {
  structure: string;
  access: string;
  search: string;
  insert: string;
  delete: string;
  space: string;
  bestUseCase: string;
  backendExample: string;
}

export const BIG_O_CHEATSHEET: BigOEntry[] = [
  {
    structure: 'Hash Map (Hash Table)',
    access: 'N/A',
    search: 'O(1) avg / O(n) worst',
    insert: 'O(1) avg / O(n) worst',
    delete: 'O(1) avg / O(n) worst',
    space: 'O(n)',
    bestUseCase: 'Tra cứu, đếm tần suất hoặc khử trùng lặp cực nhanh theo khóa không cần thứ tự.',
    backendExample: 'In-memory Session Store, Memoization Cache, Idempotency Key lookup, Redis Hash.',
  },
  {
    structure: 'Balanced BST (AVL / Red-Black)',
    access: 'O(log n)',
    search: 'O(log n)',
    insert: 'O(log n)',
    delete: 'O(log n)',
    space: 'O(n)',
    bestUseCase: 'Dữ liệu luôn duy trì có thứ tự, hỗ trợ tìm kiếm theo khoảng (range query) và phần tử liền kề.',
    backendExample: 'Consistent Hashing Ring (TreeMap), lịch biểu sắp xếp theo timestamp, bảng xếp hạng động.',
  },
  {
    structure: 'Binary Heap (Priority Queue)',
    access: 'O(1) peek min/max',
    search: 'O(n)',
    insert: 'O(log n)',
    delete: 'O(log n) extract',
    space: 'O(n)',
    bestUseCase: 'Luôn lấy ra phần tử ưu tiên cao nhất/thấp nhất mà không cần sắp xếp toàn bộ tập dữ liệu.',
    backendExample: 'Job Scheduler theo độ ưu tiên, bộ lập lịch timeout/TTL, tìm Top-K sản phẩm bán chạy.',
  },
  {
    structure: 'Linked List (Singly / Doubly)',
    access: 'O(n)',
    search: 'O(n)',
    insert: 'O(1) tại con trỏ đã biết',
    delete: 'O(1) tại con trỏ đã biết',
    space: 'O(n)',
    bestUseCase: 'Chèn/xóa phần tử thường xuyên ở đầu/cuối hoặc dịch chuyển nút khi đã giữ tham chiếu.',
    backendExample: 'Cấu trúc lõi của LRU Cache (Doubly Linked List + Hash Map), hàng đợi FIFO nội bộ.',
  },
  {
    structure: 'Array (Static / Dynamic)',
    access: 'O(1)',
    search: 'O(n) / O(log n) nếu sorted',
    insert: 'O(1) amortized cuối / O(n) giữa',
    delete: 'O(n)',
    space: 'O(n)',
    bestUseCase: 'Truy cập ngẫu nhiên tức thì theo chỉ số và tận dụng tối đa CPU cache locality.',
    backendExample: 'Ring buffer ghi log, batch payload xử lý tuần tự, phân trang dữ liệu cố định.',
  },
  {
    structure: 'B-Tree / B+Tree Index (Database)',
    access: 'O(log n)',
    search: 'O(log n)',
    insert: 'O(log n)',
    delete: 'O(log n)',
    space: 'O(n)',
    bestUseCase: 'Tối ưu đọc/ghi trên ổ đĩa theo block cho hàng triệu bản ghi và truy vấn khoảng (BETWEEN, ORDER BY).',
    backendExample: 'Primary Key & Secondary Index trong SQLite/PostgreSQL/MySQL (biến Full Scan O(n) thành O(log N)).',
  },
];

export interface BackendInterviewModule {
  id: string;
  order: number;
  title: string;
  duration: string;
  bookRef: string;
  goal: string;
  playbook: string[];
  commonPitfalls: string[];
}

export const INTERVIEW_MODULES: BackendInterviewModule[] = [
  {
    id: 'iv-coding',
    order: 1,
    title: 'Module 1: Coding & DSA Interview',
    duration: '45–60 phút',
    bookRef: 'Ch. 12 (pp. 509–512)',
    goal: 'Đánh giá tư duy thuật toán, khả năng chọn cấu trúc dữ liệu đúng (Hash Map, BST, Heap, Linked List), phân tích độ phức tạp Big-O và xử lý edge cases.',
    playbook: [
      'Đọc kỹ đề và làm rõ ràng buộc đầu vào (kích thước dữ liệu, giá trị âm/rỗng, trùng lặp) trước khi gõ code.',
      'Trình bày ý tưởng brute-force trước, sau đó phân tích nút cổ chai để tối ưu Big-O thời gian và bộ nhớ.',
      'Vừa code vừa nói thành tiếng luồng suy nghĩ theo phong cách rõ ràng, đặt tên biến có nghĩa.',
      'Chạy kiểm thử bằng tay (dry-run) với cả happy case lẫn edge cases (mảng rỗng, 1 phần tử, overflow).',
    ],
    commonPitfalls: [
      'Im lặng cắm đầu viết code ngay lập tức mà chưa xác nhận yêu cầu với người phỏng vấn.',
      'Quên phân tích Space Complexity hoặc bỏ sót trường hợp biên null/empty.',
    ],
  },
  {
    id: 'iv-sysdesign',
    order: 2,
    title: 'Module 2: System Design Interview',
    duration: '45–60 phút',
    bookRef: 'Ch. 11 & Ch. 12 (pp. 512–514)',
    goal: 'Kiểm chứng năng lực thiết kế hệ thống phân tán thực chiến thông qua phiên bản rút gọn 1 giờ của quy trình 6 bước Pizza Place v2 (Ch. 11).',
    playbook: [
      '10 phút đầu: Chốt Requirements (Functional + Non-functional) và làm bài toán ước lượng nhanh QPS, Storage, RAM Cache 80/20.',
      '15 phút tiếp: Định nghĩa Abstract APIs, Data Model và quyết định tách file storage (S3) / loại DB phù hợp.',
      '20 phút tiếp: Vẽ HLD (Load Balancer, Stateless Services, Cache, Queue, Sharded DB) và đi sâu LLD vào điểm nghẽn chính.',
      '10 phút cuối: Chủ động chỉ ra các điểm SPOF và cách khắc phục (Replication, Consistent Hashing, Circuit Breaker, Monitoring).',
    ],
    commonPitfalls: [
      'Nhảy thẳng vào liệt kê tên công nghệ (Kafka, K8s, Cassandra) mà không chứng minh bằng yêu cầu và số liệu ước lượng.',
      'Bỏ qua phân tích đánh đổi (trade-offs) giữa Strong vs. Eventual Consistency hoặc quên kịch bản lỗi.',
    ],
  },
  {
    id: 'iv-takehome',
    order: 3,
    title: 'Module 3: Take-Home Assignment',
    duration: '2–5 ngày',
    bookRef: 'Ch. 12 (pp. 514–515)',
    goal: 'Đo lường chất lượng kỹ thuật sát môi trường làm việc thực tế: cấu trúc mô-đun sạch, kiểm thử tự động, xử lý lỗi và tài liệu chạy dự án.',
    playbook: [
      'Tổ chức mã nguồn theo Layered Architecture + Interfaces/DI để thể hiện khả năng bảo trì và tách biệt trách nhiệm.',
      'Đính kèm Unit/Integration Tests (mục tiêu bao phủ các luồng trọng yếu), xử lý lỗi rõ ràng và Dockerfile/README chạy được ngay trong 1 lệnh.',
      'Ghi chú ngắn gọn các giả định (assumptions) và trade-offs bạn sẽ nâng cấp thêm nếu có thời gian.',
    ],
    commonPitfalls: [
      'Sao chép mã nguồn không hiểu rõ (plagiarism) — sẽ bị phát hiện ngay trong buổi follow-up review.',
      'Over-engineering quá đà khiến bài nộp trễ hạn hoặc thiếu các kiểm thử cơ bản.',
    ],
  },
  {
    id: 'iv-noncoding',
    order: 4,
    title: 'Module 4: Non-Coding, Behavioral & Reverse Q&A',
    duration: '30–45 phút',
    bookRef: 'Ch. 12 (pp. 515–518)',
    goal: 'Đánh giá mức độ trưởng thành nghề nghiệp (7 đặc điểm Senior), kỹ năng giao tiếp theo kỹ thuật Feynman, cách xử lý xung đột và mức độ phù hợp văn hóa.',
    playbook: [
      'Chuẩn bị 3–4 câu chuyện thật theo mạch Bối cảnh → Thách thức kỹ thuật/con người → Hành động cá nhân → Kết quả đo lường được.',
      'Giải thích kiến trúc phức tạp bằng ngôn ngữ đơn giản (Feynman technique) cho cả người không chuyên sâu mảng đó.',
      'Thể hiện thái độ thẳng thắn khi kể về sự cố production hoặc sai lầm quá khứ kèm bài học đã áp dụng để ngăn tái diễn.',
      'Dành 5–10 phút cuối đặt những câu hỏi ngược sắc sảo để đánh giá lại đội ngũ, nợ kỹ thuật và lộ trình phát triển.',
    ],
    commonPitfalls: [
      'Nói xấu công ty cũ hoặc đổ lỗi hoàn toàn cho đồng đội khi kể về xung đột.',
      'Trả lời "Em không có câu hỏi nào" ở cuối buổi phỏng vấn — tín hiệu của sự thiếu chủ động tìm hiểu.',
    ],
  },
];

export interface InterviewerQuestion {
  id: string;
  category: string;
  question: string;
  whatItSignals: string;
}

export const INTERVIEWER_QUESTIONS: InterviewerQuestion[] = [
  {
    id: 'iq-1',
    category: 'Architecture & Technical Debt',
    question:
      'Thách thức lớn nhất về khả năng mở rộng (scalability) hoặc nợ kỹ thuật mà hệ thống backend của team đang phải đối mặt trong 6 tháng tới là gì?',
    whatItSignals:
      'Cho thấy tư duy Senior tập trung vào bài toán thực tế của hệ thống, đồng thời giúp bạn nhìn rõ mức độ trưởng thành kiến trúc của công ty.',
  },
  {
    id: 'iq-2',
    category: 'Deployment & Reliability',
    question:
      'Quy trình từ lúc một Pull Request được merge cho đến khi chạy trên Production (CI/CD, automated tests, gradual rollout, on-call) hiện diễn ra như thế nào?',
    whatItSignals:
      'Khẳng định bạn quan tâm sâu đến chất lượng vận hành, tự động hóa và văn hóa chịu trách nhiệm (ownership) sau khi code xong.',
  },
  {
    id: 'iq-3',
    category: 'Incident Culture',
    question:
      'Gần đây nhất khi có một sự cố production nghiêm trọng, team đã xử lý, điều tra log và rút kinh nghiệm (post-mortem) theo cách nào?',
    whatItSignals:
      'Kiểm chứng xem tổ chức có văn hóa học hỏi không đổ lỗi (blameless post-mortem) và hệ thống observability đủ tốt hay không.',
  },
  {
    id: 'iq-4',
    category: 'Expectations & Impact',
    question:
      'Trong 90 ngày đầu tiên, kết quả cụ thể nào sẽ khiến anh/chị đánh giá một kỹ sư ở vị trí này đã hoàn thành xuất sắc vai trò?',
    whatItSignals:
      'Thể hiện định hướng kết quả rõ ràng, tính chủ động cao và giúp bạn căn chỉnh ngay ưu tiên học hỏi khi nhận việc.',
  },
  {
    id: 'iq-5',
    category: 'Engineering Growth & Mentorship',
    question:
      'Team cân bằng thế nào giữa việc chạy tính năng mới cho sản phẩm với việc nâng cấp hạ tầng, viết test và hoạt động mentoring nội bộ?',
    whatItSignals:
      'Cho thấy tầm nhìn dài hạn của một kỹ sư biết cân bằng giữa tốc độ kinh doanh và độ bền vững kỹ thuật của đội ngũ.',
  },
];
