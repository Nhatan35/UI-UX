export interface RestApiCapstoneStage {
  stage: number;
  chapterRef: string;
  title: string;
  summary: string;
  beforeState: string;
  afterState: string;
  keyDecisions: string[];
  deliverables: string[];
}

export const RESTAPI_CAPSTONE_STAGES: RestApiCapstoneStage[] = [
  {
    stage: 1,
    chapterRef: 'Ch. 3 & Ch. 4',
    title: 'Lifecycle 7 Bước, Blueprint 8 Bước & DDD Experience Checkout',
    summary:
      'Chuyển đổi Magic Items Store từ tư duy dự án code-first lộ bảng DB sang vòng đời API 7 bước (Design-first với OAS làm SSOT) và áp dụng Domain-Driven Design (DDD) gom quy trình mua hàng thành Experience-based API nguyên tử.',
    beforeState:
      'Client (Web/Mobile) phải tự điều phối 4 lời gọi CRUD rời rạc (POST /cart/add → POST /shipping/cost → POST /discount/apply → POST /payment/process), dễ lệch trạng thái, không có kế hoạch deprecation và lộ khe hở OWASP API Top 10.',
    afterState:
      'Một giao dịch nghiệp vụ duy nhất `POST /checkout` có `Idempotency-Key`, ranh giới Bounded Context rõ ràng (Catalog, Checkout, Fulfillment, IAM) và Aggregate invariants chống scalper gom hàng.',
    keyDecisions: [
      'Áp dụng Checklist Blueprint 8 bước cho Magic e-Store: đa kênh (Web/App/Marketplace), OAS làm SSOT, chuẩn JSON + RFC 9457 + HAL, OAuth 2.0/OIDC qua API Gateway.',
      'Kiên định 4 quy tắc vàng Non-breaking Update (không xóa bớt, không đổi quy tắc xử lý, không biến optional thành required, mọi bổ sung phải optional theo Postel’s Law).',
      'Xây dựng Ubiquitous Language dùng chung từ Business → Code → API, tách Entity (Order có immutable ID), Value Object (Money) và Aggregate Root kiểm soát toàn vẹn nghiệp vụ.',
      'Chặn trực tiếp OWASP API Top 10: BOLA theo domain ownership, Property-Level Authorization qua Aggregate encapsulation và giới hạn số lượng mua chống scalper.',
    ],
    deliverables: [
      'Magic e-Store 8-Step Lifecycle Blueprint',
      'Bounded Context Map & Ubiquitous Language Glossary',
      'Experience API Contract `POST /checkout` thay thế 4 CRUD endpoints',
    ],
  },
  {
    stage: 2,
    chapterRef: 'Ch. 7 – Ch. 10',
    title: 'Domain Model 6 Bước → OpenAPI 3.1 SSOT & 4-Gate Shift-Left CI/CD',
    summary:
      'Thiết kế mô hình miền 6 bước theo nguyên lý Minimal API Surface (YAGNI), biên dịch thành hợp đồng OpenAPI 3.1.0 + SLA4OAI 1.0.0 và khóa chặt chất lượng trên mọi Pull Request bằng Pipeline Shift-Left 4 cổng.',
    beforeState:
      'Payload sản phẩm bị over-engineered phơi bày cả tồn kho nội bộ, nhà cung cấp (Excessive Data Exposure), lỗi trả về không thống nhất, không có rate limit theo gói cước và kiểm tra breaking changes bằng mắt thường.',
    afterState:
      'Central API Design Repository làm Single Source of Truth với OpenAPI 3.1 + SLA4OAI (`base/free/pro`), lỗi chuẩn RFC 9457 `application/problem+json`, Cursor Pagination O(1), Async `202/303` + `callbacks`, được bảo vệ tự động bởi 4-Gate CI/CD.',
    keyDecisions: [
      'Thực thi Minimal API Surface (YAGNI kiểu Adidas): `ProductSummary` chỉ phơi bày các trường tối cần thiết (`id`, `sku`, `name`, `category`, `price`, `currency`, `url`).',
      'Mã hóa quy tắc kinh doanh trực tiếp trong OAS 3.1 (`multipleOf: 0.01`, `readOnly: true`, `deepObject` filter, OAuth2 scopes OR/AND, đa `examples` phân biệt Wand vs. Staff of Fireballs).',
      'Gắn SLA4OAI 1.0.0 khai báo minh bạch Rate Limit vs. Quota và mã `429 Too Many Requests` kèm `Retry-After` cho gói `free` và `pro`.',
      'Thiết lập 4-Gate Shift-Left CI/CD: Gate 1 (`spectral` + `OPA Rego`) → Gate 2 (`openapi-changes`) → Gate 3 (`prism`) → Gate 4 (`schemathesis --checks all`).',
    ],
    deliverables: [
      'magic-store-openapi-3.1.yaml & magic-store-sla4oai-1.0.yaml',
      'rfc9457-problem-catalog.json (`400/403/409/429`)',
      'shift-left-4gate-ci.yaml (GitHub Actions workflow)',
    ],
  },
  {
    stage: 3,
    chapterRef: 'Ch. 11 & Ch. 12',
    title: 'JSON Schema 2020-12 & AI-Navigable Hypermedia (HAL-FORMS)',
    summary:
      'Nâng cấp mô hình đối tượng bằng sức mạnh đầy đủ của JSON Schema Draft 2020-12 (hiệu năng & bảo mật chống DoS) và tiến hóa lên RMM Level 3 để phục vụ đồng thời Human Developers lẫn Autonomous AI Agents (LLMs).',
    beforeState:
      'API dừng ở mức "REST-ish" (RMM Level 2): client và AI Agent phải hardcode URL chuyển trạng thái, đọc tài liệu dài dòng gây phình context window và không phân biệt được hành động nào đang hợp lệ theo trạng thái đơn.',
    afterState:
      'Response Hypermedia-lite / HAL-FORMS (`application/prs.hal-forms+json`) phản ánh State Machine `brewing → ready`, cung cấp `_links`, `_actions` nhạy ngữ cảnh, `_templates` tự mô tả input và đối chiếu rõ vai trò với Arazzo 1.0.0.',
    keyDecisions: [
      'Dùng Composition (`allOf/anyOf/oneOf`) và Conditional (`if/then/else`) trong JSON Schema 2020-12, xác thực trong CI bằng `ajv --spec=draft2020`, luôn đặt giới hạn chiều sâu chống Recursive Schema DoS & ReDoS.',
      'Áp dụng Incremental Adoption (Hypermedia-lite) bằng Content Negotiation (`Accept: application/vnd.magicitems.hypermedia+json`) để không phá vỡ client cũ.',
      'Thiết kế cho AI Agents: điểm vào gốc `/`, `/schema` tự mô tả, Progressive Disclosure giảm tải token, `_actions` giải thích lý do khóa (`available: false, reason`) và `_templates` chỉ rõ HTTP method + schema.',
      'Phân định rạch ròi: dùng Arazzo 2024 cho chuỗi orchestration tĩnh định trước, dùng Hypermedia động cho AI Agents cần thích nghi trạng thái tại runtime.',
    ],
    deliverables: [
      'JSON Schema 2020-12 Validation Suite (AJV CLI)',
      'ai-navigable-hal-forms.json (State Machine `brewing → ready`)',
      'arazzo-2024-checkout-workflow.yaml đối chiếu Static vs. Dynamic Navigation',
    ],
  },
  {
    stage: 4,
    chapterRef: 'Ch. 13',
    title: 'API Change Management, Versioning & Sunset (/catalog → /products → 410 Gone)',
    summary:
      'Giải quyết triệt để nợ kỹ thuật đời đầu của Magic Items Store (endpoint `/catalog` lẫn lộn banner/promotion, trộn `camelCase`/`snake_case`, đổi ad hoc) bằng quy trình Change Management bài bản, ân hạn 6 tháng và khai tử an toàn bằng `410 Gone`.',
    beforeState:
      'Endpoint cũ `/catalog` pha trộn sản phẩm với banner tiếp thị, dùng lẫn lộn quy ước đặt tên và trước đây từng thay đổi đột ngột gây gãy tích hợp đối tác.',
    afterState:
      'Chính sách 3 nguyên tắc (*Backward compatibility first*, *Consistent extension rules*, *Transparent deprecation*), chuyển dịch mượt mà `/catalog` → `/products` qua Dual-Channel Signaling và kết thúc bằng `410 Gone` chuẩn RFC 9457.',
    keyDecisions: [
      'Tránh anti-pattern hardcode global `/v1/` toàn hệ thống; áp dụng Evolution-only dựa trên Postel’s Law và tạo tài nguyên mới `/products` cho mô hình đã chuẩn hóa.',
      'Áp dụng nguyên tắc Deprecate Narrowest Viable Unit và chu kỳ ân hạn tối thiểu 6 tháng kèm hướng dẫn migration viết cho "một lập trình viên mệt mỏi vào 5 giờ chiều thứ Sáu".',
      'Kích hoạt Dual-Channel Signaling: Runtime HTTP headers (`Deprecation: true`, `Sunset` chuẩn RFC 8594, `Link` rel `sunset`/`successor-version`) song song kênh tĩnh (OAS `deprecated: true`, SDK warnings, email, dashboard).',
      'Theo dõi usage telemetry đến khi traffic `/catalog` về ngưỡng an toàn, sau đó trả mã `410 Gone` kèm `replacement_url` và `migration_guide` thay vì im lặng trả `404`.',
    ],
    deliverables: [
      '3-Principle API Evolution & Deprecation Policy',
      'Dual-Channel RFC 8594 Sunset Headers trên `/catalog`',
      'Migration Playbook `/catalog → /products` & `410 Gone` Problem Response',
    ],
  },
];

export interface RestApiRealWorldCase {
  id: string;
  company: string;
  title: string;
  chapterRef: string;
  challenge: string;
  patternApplied: string;
  measurableImpact: string;
  takeaway: string;
}

export const RESTAPI_REAL_WORLD_CASES: RestApiRealWorldCase[] = [
  {
    id: 'case-adidas',
    company: 'Adidas',
    title: 'API-as-a-Product, Đào Tạo API PO 5 Bước & Minimal API Surface (YAGNI)',
    chapterRef: 'Ch. 1, Ch. 2, Ch. 7 & Ch. 8',
    challenge:
      'Hệ thống tích hợp điểm-tới-điểm (point-to-point) cũ kỹ giữa bán lẻ trực tuyến, marketplace (Amazon/Zalando), trải nghiệm AR thử giày và logistics nội bộ gây nợ kỹ thuật lớn, thiếu chủ sở hữu sản phẩm API và phình payload dư thừa.',
    patternApplied:
      'Chuyển sang mô hình API-as-a-Product với lộ trình 5 bước đào tạo Product Owner nội bộ thành API PO; ban hành Adidas API Guidelines nhấn mạnh nguyên lý Minimal API Surface & YAGNI (chỉ phơi bày đúng thuộc tính hiện tại cần dùng) và quản trị qua hợp đồng tập trung.',
    measurableImpact:
      'Mở khóa tốc độ tích hợp đa kênh đối tác toàn cầu, ngăn chặn Excessive Data Exposure và giảm đáng kể chi phí bảo trì nhờ mở rộng dần theo nhu cầu thực thay vì phơi bày toàn bộ lược đồ CSDL.',
    takeaway:
      'Nội bộ cũng phải đạt chuẩn như API bên ngoài; trường dữ liệu đã phơi bày ra ngoài thì gần như không thể rút lại nếu không tạo breaking change.',
  },
  {
    id: 'case-stripe',
    company: 'Stripe',
    title: 'Acacia Hybrid Versioning, Video Soi DX Friction & Idempotency v1→v2',
    chapterRef: 'Ch. 2, Ch. 4, Ch. 8 & Ch. 13',
    challenge:
      'Phục vụ hàng triệu nhà phát triển toàn cầu xử lý thanh toán thời gian thực: vừa phải ra mắt năng lực mới liên tục và nâng cấp bảo mật (idempotency), vừa không được phép làm gãy luồng thanh toán của doanh nghiệp đang chạy production.',
    patternApplied:
      'Kết hợp Hybrid Versioning Model (cập nhật non-breaking hàng tháng + major release định kỳ 6 tháng có tên riêng như Acacia release đồng bộ chặt với SDK), tổ chức API Portal theo Bounded Context bundles, quay video lập trình viên tích hợp thực tế để khử ma sát DX và nâng cấp Idempotency v1→v2 an toàn.',
    measurableImpact:
      'Thiết lập chuẩn mực vàng toàn ngành về Developer Experience (Time to Hello World tính bằng phút), giữ tỷ lệ giữ chân cao và giúp khách hàng dự đoán chính xác lịch trình nâng cấp thay vì bị đánh úp.',
    takeaway:
      'Hybrid Versioning kết hợp lộ trình phát hành có thể dự báo (predictable cadence) và quan sát hành vi thực tế của developer là chìa khóa cho API sống bền vững nhiều thập kỷ.',
  },
  {
    id: 'case-twilio-sendgrid',
    company: 'Twilio & SendGrid',
    title: 'API Packaging (Plans & Quotas), Pay-as-You-Go & Bảo Mật Webhook HMAC-SHA1',
    chapterRef: 'Ch. 1, Ch. 2, Ch. 8 & Ch. 13',
    challenge:
      'Đóng gói dịch vụ nhắn tin (Twilio SMS/WhatsApp) và gửi email quy mô lớn (SendGrid) sao cho cả startup mới thử nghiệm lẫn tập đoàn lớn đều dễ tiếp cận, minh bạch chi phí và chống giả mạo webhook sự kiện bất đồng bộ.',
    patternApplied:
      'Xây dựng phân tầng API Packaging minh bạch (SendGrid: Free 100 email/ngày → Essentials $19.95 → Pro $89.95 kèm dedicated IP → Premier custom; Twilio Pay-as-you-go $0.0042/WhatsApp msg), phân rõ Rate Limit vs. Quota và bảo vệ kênh bất đồng bộ bằng HTTPS/TLS, HTTP Basic Auth cho media cùng chữ ký xác thực Webhook `HMAC-SHA1`.',
    measurableImpact:
      'Biến hạ tầng viễn thông phức tạp thành mô hình self-service dễ dự toán chi phí (giảm rào cản onboarding) trong khi bảo vệ khách hàng khỏi tấn công giả mạo callback và lạm dụng gói Free.',
    takeaway:
      'Đóng gói gói cước minh bạch đi đôi với bảo mật chữ ký HMAC cho webhook là trụ cột thương mại hóa API bền vững.',
  },
  {
    id: 'case-apideck-2025',
    company: 'Apideck (2025)',
    title: 'Chuyển Đổi Speakeasy SDK 6 Bước Dựa Trên Usage Telemetry',
    chapterRef: 'Ch. 13',
    challenge:
      'Di chuyển hệ sinh thái khách hàng tích hợp đa nền tảng từ bộ SDK thế hệ cũ sang Speakeasy SDK mới sinh tự động từ OpenAPI mà không gây gián đoạn hệ thống production của các nhóm kỹ sư bận rộn.',
    patternApplied:
      'Thực thi quy trình 6 bước chuẩn mực: (1) Phân tích usage telemetry xác định chính xác ai đang dùng phiên bản nào → (2) Thông báo sớm đa kênh → (3) Viết tài liệu migration cụ thể từng bước → (4) Hỗ trợ trực tiếp khách hàng trọng yếu → (5) Theo dõi tiến độ chuyển đổi theo thời gian thực → (6) Sunset an toàn khi traffic cũ cạn.',
    measurableImpact:
      'Hoàn tất đợt chuyển đổi SDK quy mô lớn năm 2025 không xảy ra sự cố cắt đột ngột kiểu phản mẫu (như các vụ đóng API gây tranh cãi trong ngành), nâng cao niềm tin cộng đồng developer.',
    takeaway:
      'Không bao giờ sunset theo cảm tính — usage telemetry kết hợp đồng cảm kỹ thuật quyết định thành bại của mọi chiến dịch API migration.',
  },
];

export interface RestApiArchitectTemplate {
  id: string;
  name: string;
  trackLink: string;
  tagline: string;
  domainContext: string;
  recommendedStyle: string;
  securityScheme: string;
  paginationStrategy: string;
  errorStandard: string;
  versioningStrategy: string;
  starterEndpoints: {
    method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
    path: string;
    summary: string;
    pattern: string;
  }[];
  requiredGates: string[];
}

export const RESTAPI_ARCHITECT_TEMPLATES: RestApiArchitectTemplate[] = [
  {
    id: 'finio-banking-api',
    name: 'Finio Banking API (Nối Track 3 Figma → Track 4 DB → Track 5 Wallet)',
    trackLink: '#/backend/capstone',
    tagline:
      'Hợp đồng OpenAPI 3.1 chuẩn ngân hàng mở (PSD2 / Open Banking) với Bounded Contexts rõ ràng, chuyển tiền nguyên tử và độ chính xác tiền tệ tuyệt đối.',
    domainContext:
      'Banking Domain tách 3 Bounded Contexts độc lập: Accounts (số dư & hạn mức), Transactions (sổ cái bất biến) và Transfers (quy trình chuyển khoản Experience API).',
    recommendedStyle: 'REST (Core Accounts & Transfers) + Webhooks có chữ ký HMAC (biến động số dư real-time)',
    securityScheme: 'OAuth 2.0 Authorization Code + OIDC + Fine-grained Scopes (`accounts:read`, `transfers:write`) + BOLA ownership check',
    paginationStrategy: 'Cursor-based Pagination (O(1), không lệch dòng trên lịch sử giao dịch liên tục)',
    errorStandard: 'RFC 9457 `application/problem+json` (mã 409 InsufficientFunds, 422 LimitExceeded, không rò rỉ thông tin tài khoản)',
    versioningStrategy: 'Hybrid Versioning (non-breaking hàng tháng + Major release định kỳ 6 tháng + RFC 8594 Sunset 12 tháng cho chuẩn tài chính)',
    starterEndpoints: [
      {
        method: 'GET',
        path: '/accounts/{account_id}/transactions',
        summary: 'Truy vấn lịch sử giao dịch theo cursor và filter deepObject',
        pattern: 'Cursor Pagination + Minimal Surface + ETag Cache',
      },
      {
        method: 'POST',
        path: '/transfers',
        summary: 'Thực thi chuyển khoản nguyên tử kèm bắt buộc `Idempotency-Key`',
        pattern: 'DDD Experience API + `multipleOf: 0.01` + Idempotency',
      },
      {
        method: 'POST',
        path: '/statements/exports',
        summary: 'Xuất sao kê PDF/CSV bất đồng bộ cho khối lượng lớn',
        pattern: 'Async `202 Accepted` + `Location` + `303 See Other` + Callback',
      },
    ],
    requiredGates: [
      'Spectral + OPA Rego bắt buộc `Idempotency-Key` trên mọi POST tài chính và cấm `float` không có `multipleOf: 0.01`.',
      'openapi-changes chặn 100% breaking changes làm gãy ứng dụng mobile banking.',
      'AJV Draft 2020-12 khóa chặt `additionalProperties: false` cho payload chuyển khoản.',
      'Schemathesis fuzz testing xác minh 0 lỗi `5xx` với biên số âm/tràn số học.',
    ],
  },
  {
    id: 'focusly-saas-api',
    name: 'Focusly SaaS API (Nối Track 3 Figma → Track 4 DB → Track 5 Multi-Tenant)',
    trackLink: '#/figma/projects/focusly',
    tagline:
      'API-as-a-Product đa tổ chức (B2B SaaS) với gói cước SLA4OAI Free/Pro, phân quyền theo tenant và thông báo sự kiện AsyncAPI 3.0.',
    domainContext:
      'Workspace Collaboration Domain gồm Organizations, Meetings, Action Items và Billing Plans phục vụ Web App, Slack/Calendar integrations và AI Meeting Assistants.',
    recommendedStyle: 'Hybrid: REST (Quản trị Workspaces/Meetings) + GraphQL (BFF tổng hợp dashboard phức tạp) + AsyncAPI 3.0 Webhooks',
    securityScheme: 'OAuth 2.0 + Tenant-scoped JWT (`org_id` claim validation) + API Keys cho tích hợp máy-tới-máy có rotation',
    paginationStrategy: 'Cursor-based Pagination kèm Sparse Fieldsets (`fields=id,title,due_at`) tối ưu băng thông & context AI',
    errorStandard: 'RFC 9457 `application/problem+json` kèm `429 Too Many Requests` + `Retry-After` đồng bộ từ SLA4OAI 1.0.0',
    versioningStrategy: 'Evolution-only (Postel’s Law) cho thuộc tính mở rộng + Deprecate Narrowest Viable Unit bằng Dual-Channel RFC 8594',
    starterEndpoints: [
      {
        method: 'GET',
        path: '/workspaces/{workspace_id}/action-items',
        summary: 'Lọc đầu việc theo người phụ trách & trạng thái với deepObject',
        pattern: 'deepObject Filter + Sparse Fieldsets + SLA4OAI Plans',
      },
      {
        method: 'PATCH',
        path: '/action-items/{item_id}',
        summary: 'Cập nhật một phần trạng thái/hạn chót bằng RFC 7396 Merge Patch',
        pattern: 'Idempotent `application/merge-patch+json` + ETag If-Match',
      },
      {
        method: 'POST',
        path: '/meetings/{meeting_id}/ai-summaries',
        summary: 'Kích hoạt tóm tắt biên bản cuộc họp bất đồng bộ và đẩy webhook',
        pattern: 'Async `202` + OAS `callbacks` + HMAC-SHA1 Webhook Signature',
      },
    ],
    requiredGates: [
      'SLA4OAI 1.0.0 đồng bộ giới hạn Free/Pro/Enterprise trực tiếp vào API Gateway.',
      'Spectral kiểm tra chuẩn naming (`camelCase` operationId, `snake_case` properties, plural `kebab-case` paths).',
      'Prism Mock Server tự động publish lên Developer Portal ngay khi chốt OAS Design.',
      'OPA Rego kiểm tra mọi endpoint workspace đều khai báo OAuth2 scope chống truy cập chéo tenant.',
    ],
  },
  {
    id: 'magic-store-checkout-api',
    name: 'Magic Store Checkout API (Capstone Xuyên Suốt Track 6)',
    trackLink: '#/restapi/specs/magic-store-openapi-3.1',
    tagline:
      'Chuẩn mực thương mại điện tử 2025 thiết kế đồng thời cho lập trình viên con người lẫn Autonomous AI Shopping Agents với HAL-FORMS và lộ trình Sunset `/catalog`.',
    domainContext:
      'Magic Items Store gồm Catalog (`/products`), Checkout Experience (`/checkout`), Potion Brewing Async (`/orders/{id}/brew`) và Legacy Sunset (`/catalog` → `410 Gone`).',
    recommendedStyle: 'REST RMM Level 3 (HAL-FORMS) + Arazzo 1.0.0 (Deterministic Checkout) + AsyncAPI 3.0 (Order/Account Events)',
    securityScheme: 'OAuth 2.0 Fine-grained Scopes (`products:read`, `checkout:execute`, `catalog:admin`) + public `security: []` cho duyệt catalog',
    paginationStrategy: 'Cursor-based Pagination + `filter[category]` deepObject + Progressive Disclosure cho AI Agents',
    errorStandard: 'RFC 9457 `application/problem+json` đầy đủ `400`, `403`, `409 OutOfStock`, `429`, `410 Gone`',
    versioningStrategy: 'Evolution-only + Resource Migration (`/catalog` → `/products`) ân hạn 6 tháng kèm RFC 8594 `Sunset`/`Deprecation`/`Link`',
    starterEndpoints: [
      {
        method: 'GET',
        path: '/products',
        summary: 'Duyệt danh mục Minimal Surface hỗ trợ đàm phán Hypermedia-lite',
        pattern: 'Minimal Surface (YAGNI) + `Accept: application/prs.hal-forms+json`',
      },
      {
        method: 'POST',
        path: '/checkout',
        summary: 'Thanh toán & giữ kho nguyên tử trong 1 lời gọi Experience API',
        pattern: 'DDD Experience API + `409 OutOfStock` + Anti-Scalper Invariant',
      },
      {
        method: 'POST',
        path: '/orders/{order_id}/brew',
        summary: 'Khởi chạy pha chế bất đồng bộ và điều hướng AI bằng `_templates`',
        pattern: 'Async `202/303` + HAL-FORMS State Machine (`brewing → ready`)',
      },
    ],
    requiredGates: [
      'Pipeline Shift-Left 4 cổng đầy đủ: Spectral + OPA → openapi-changes → AJV 2020-12 + Prism → Schemathesis.',
      'Kiểm chứng giới hạn chiều sâu schema chống Recursive DoS và loại bỏ regex gây ReDoS.',
      'Xác nhận Dual-Channel Deprecation headers (`Deprecation`, `Sunset`, `Link`) trên `/catalog` trước khi chuyển sang `410 Gone`.',
      'Kiểm thử song song Arazzo 1.0.0 workflow (static) và HAL-FORMS `_actions`/`_templates` (dynamic AI navigation).',
    ],
  },
];

export interface RestApiGovernanceItem {
  id: string;
  group: 'Product & DDD' | 'Contract & Schema' | 'Resilience & Async' | 'Hypermedia, AI & Evolution';
  title: string;
  detail: string;
  chapterRef: string;
  priority: 'P0' | 'P1';
}

export const RESTAPI_GOVERNANCE_CHECKLIST: RestApiGovernanceItem[] = [
  // Group 1: Product & DDD (5 items)
  {
    id: 'api-gov-1',
    group: 'Product & DDD',
    title: 'Đánh giá lý do xây dựng API & chống API Sprawl bằng Governance tập trung',
    detail: 'Kiểm tra 7 lý do không nên tạo API mới (tránh trùng lặp, trendiness, overengineering) và quản lý mọi API nội bộ/bên ngoài chung một danh mục có chủ sở hữu rõ ràng.',
    chapterRef: 'Ch. 1 & Ch. 8',
    priority: 'P0',
  },
  {
    id: 'api-gov-2',
    group: 'Product & DDD',
    title: 'Chỉ định API Product Owner và phục vụ đủ 3 cấp độ Developer (Novice → Expert)',
    detail: 'Quản trị API như sản phẩm dài hạn: tối ưu Time to Hello World cho Novice, tutorials thực tế cho Intermediate và tài liệu reference/tùy biến sâu cho Expert.',
    chapterRef: 'Ch. 2',
    priority: 'P1',
  },
  {
    id: 'api-gov-3',
    group: 'Product & DDD',
    title: 'Áp dụng Design-First với OpenAPI làm Single Source of Truth (SSOT)',
    detail: 'Chốt đặc tả OAS trước khi viết code backend để sinh sớm Mock Server (Prism), tài liệu và Client SDK nhằm thu nhận phản hồi nghiệp vụ sớm.',
    chapterRef: 'Ch. 3 & Ch. 8',
    priority: 'P0',
  },
  {
    id: 'api-gov-4',
    group: 'Product & DDD',
    title: 'Thiết kế Experience-Based API theo Bounded Context thay vì phơi bày CRUD bảng DB',
    detail: 'Gói quy trình nghiệp vụ đa bước (như `POST /checkout`) thành giao dịch nguyên tử và dùng Ubiquitous Language nhất quán xuyên suốt business, code và API.',
    chapterRef: 'Ch. 4',
    priority: 'P0',
  },
  {
    id: 'api-gov-5',
    group: 'Product & DDD',
    title: 'Tuân thủ nguyên lý Minimal API Surface (YAGNI) để chống Excessive Data Exposure',
    detail: 'Chỉ phơi bày đúng các thuộc tính consumer thực sự cần ở thời điểm hiện tại; tuyệt đối không trả thừa dữ liệu nội bộ (tồn kho gốc, nhà cung cấp, trường nhạy cảm).',
    chapterRef: 'Ch. 7',
    priority: 'P0',
  },

  // Group 2: Contract & Schema (5 items)
  {
    id: 'api-gov-6',
    group: 'Contract & Schema',
    title: 'Chuẩn hóa Naming Conventions, `readOnly` và tái sử dụng qua `components/$ref`',
    detail: 'Thống nhất `camelCase` cho `operationId`, `snake_case` cho properties/parameters, `PascalCase` cho schemas, plural `kebab-case` cho paths và đánh dấu `readOnly: true` cho trường server sinh.',
    chapterRef: 'Ch. 9 & Ch. 10',
    priority: 'P1',
  },
  {
    id: 'api-gov-7',
    group: 'Contract & Schema',
    title: 'Bảo mật OAuth 2.0 Fine-Grained Scopes và kiểm soát chặt OWASP API Top 10',
    detail: 'Ưu tiên OAuth2/OIDC thay vì API Key tĩnh; hiểu đúng logic `security` OR (mảng object) vs. AND (nhiều scope cùng object), gắn `security: []` rõ ràng cho endpoint public và chặn BOLA.',
    chapterRef: 'Ch. 4 & Ch. 9',
    priority: 'P0',
  },
  {
    id: 'api-gov-8',
    group: 'Contract & Schema',
    title: 'Chuẩn hóa mọi phản hồi lỗi theo RFC 9457 (`application/problem+json`)',
    detail: 'Khai báo tường minh từng mã lỗi `400/401/403/404/409/429` thay vì lạm dụng `default` mơ hồ; luôn trả `type`, `title`, `status`, `detail`, `instance` cùng extension fields hữu ích.',
    chapterRef: 'Ch. 9 & Ch. 10',
    priority: 'P0',
  },
  {
    id: 'api-gov-9',
    group: 'Contract & Schema',
    title: 'Kích hoạt đủ 4 cổng Shift-Left CI/CD (Spectral/OPA, openapi-changes, Prism, Schemathesis)',
    detail: 'Tự động chặn vi phạm style guide, policy bảo mật, breaking changes và lỗi `5xx` phát hiện bởi fuzz testing ngay trên Pull Request trước khi merge.',
    chapterRef: 'Ch. 10',
    priority: 'P0',
  },
  {
    id: 'api-gov-10',
    group: 'Contract & Schema',
    title: 'Kiểm chứng JSON Schema 2020-12 (AJV CLI) & chặn Recursive Schema DoS / ReDoS',
    detail: 'Compile & cache schema một lần khi khởi động, tránh regex gây backtracking (ReDoS), giới hạn chặt chiều sâu đệ quy (max nesting depth) và cân nhắc kỹ `additionalProperties`.',
    chapterRef: 'Ch. 11',
    priority: 'P0',
  },

  // Group 3: Resilience & Async (5 items)
  {
    id: 'api-gov-11',
    group: 'Resilience & Async',
    title: 'Chọn đúng API Style hoặc Mixing Styles theo Decision Framework 8 chiều',
    detail: 'Kết hợp có chủ đích REST (chuẩn hóa, cache HTTP), GraphQL (tổng hợp dữ liệu phức tạp) và Event-Driven/AsyncAPI 3.0 (thông báo real-time kèm Dead Letter Queue — DLQ).',
    chapterRef: 'Ch. 5',
    priority: 'P1',
  },
  {
    id: 'api-gov-12',
    group: 'Resilience & Async',
    title: 'Đảm bảo đúng ngữ nghĩa HTTP Idempotency & chuẩn `PATCH` (RFC 6902 vs. 7396)',
    detail: 'Bảo đảm `GET/PUT/DELETE` idempotent, bắt buộc `Idempotency-Key` cho `POST` nhạy cảm và ghi rõ media type `application/json-patch+json` (kèm `test` op) hoặc `application/merge-patch+json`.',
    chapterRef: 'Ch. 6 & Ch. 13',
    priority: 'P0',
  },
  {
    id: 'api-gov-13',
    group: 'Resilience & Async',
    title: 'Dùng Cursor-based Pagination cho tập dữ liệu động & tránh Anti-pattern Bulk tùy tiện',
    detail: 'Áp dụng cursor pagination để giữ hiệu năng O(1) và tránh lệch/trùng bản ghi khi dữ liệu thay đổi liên tục; không thiết kế endpoint bulk phá vỡ ngữ nghĩa HTTP và rate limiting.',
    chapterRef: 'Ch. 10',
    priority: 'P1',
  },
  {
    id: 'api-gov-14',
    group: 'Resilience & Async',
    title: 'Thiết kế tác vụ dài hạn bất đồng bộ chuẩn `202 Accepted` → `303 See Other` + Callbacks',
    detail: 'Trả `202` kèm `Location` và `Retry-After` khi nhận job, chuyển hướng `303` khi hoàn tất và hỗ trợ OAS `callbacks` / `webhooks` có chữ ký xác thực `HMAC` để loại bỏ polling thừa.',
    chapterRef: 'Ch. 10 & Ch. 13',
    priority: 'P0',
  },
  {
    id: 'api-gov-15',
    group: 'Resilience & Async',
    title: 'Khai báo minh bạch Rate Limits, Quotas & SLA trong SLA4OAI 1.0.0',
    detail: 'Phân rõ giới hạn tức thời (Rate Limit) với hạn mức chu kỳ (Quota), trả về `429` kèm `Retry-After` và tránh thay đổi ngầm giới hạn gây gãy ứng dụng đối tác.',
    chapterRef: 'Ch. 2 & Ch. 8',
    priority: 'P1',
  },

  // Group 4: Hypermedia, AI & Evolution (5 items)
  {
    id: 'api-gov-16',
    group: 'Hypermedia, AI & Evolution',
    title: 'Áp dụng Hypermedia-lite tăng dần & đàm phán bằng Vendor Media Types',
    detail: 'Bổ sung `_links` chuẩn IANA Link Relations trên các endpoint lưu lượng cao hoặc đàm phán qua header `Accept: application/vnd...` để nâng lên RMM Level 3 không gây breaking change.',
    chapterRef: 'Ch. 6 & Ch. 12',
    priority: 'P1',
  },
  {
    id: 'api-gov-17',
    group: 'Hypermedia, AI & Evolution',
    title: 'Thiết kế AI-Navigable APIs với Progressive Disclosure, `_actions` & HAL-FORMS `_templates`',
    detail: 'Cung cấp root `/`, `/schema`, ẩn bớt chi tiết thừa tránh phình context window LLM và diễn đạt trạng thái/hành động hợp lệ tường minh (HTTP method, schema, lý do bị khóa).',
    chapterRef: 'Ch. 12',
    priority: 'P1',
  },
  {
    id: 'api-gov-18',
    group: 'Hypermedia, AI & Evolution',
    title: 'Kết hợp đúng Arazzo 2024 (Static Workflow) và Hypermedia (Dynamic Navigation)',
    detail: 'Dùng Arazzo 1.0.0 để mô tả luồng tích hợp nhiều bước cố định cho SDK/E2E testing, đồng thời duy trì Hypermedia động cho Autonomous AI Agents thích nghi theo trạng thái thực.',
    chapterRef: 'Ch. 9 & Ch. 12',
    priority: 'P1',
  },
  {
    id: 'api-gov-19',
    group: 'Hypermedia, AI & Evolution',
    title: 'Tránh Anti-pattern Global `/v1/` cứng & tuân thủ 4 quy tắc vàng Non-breaking (Postel’s Law)',
    detail: 'Ưu tiên Evolution-only (tạo resource variant mới khi buộc phải phá vỡ) hoặc Hybrid Model định kỳ như Stripe Acacia thay vì nhân bản toàn bộ API mỗi lần đổi một endpoint.',
    chapterRef: 'Ch. 3 & Ch. 13',
    priority: 'P0',
  },
  {
    id: 'api-gov-20',
    group: 'Hypermedia, AI & Evolution',
    title: 'Thực thi Dual-Channel Deprecation (RFC 8594 `Sunset`/`Deprecation`/`Link`) & kết thúc bằng `410 Gone`',
    detail: 'Chỉ deprecate Narrowest Viable Unit, báo trước đủ ân hạn qua cả runtime headers lẫn OAS/SDK/email, theo dõi usage telemetry trước khi chính thức sunset về `410 Gone`.',
    chapterRef: 'Ch. 13',
    priority: 'P0',
  },
];
