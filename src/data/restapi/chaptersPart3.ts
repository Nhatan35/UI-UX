import type { RestApiChapter } from '../../types/curriculum';

export const RESTAPI_CHAPTERS_PART3: RestApiChapter[] = [
  {
    id: 9,
    partNumber: 3,
    partTitle: 'Part 3: The Archmage’s Circle — OpenAPI 3.1, JSON Schema, Hypermedia & Change Management',
    title: 'Understanding the OpenAPI Specification',
    vietnameseTitle: 'Giải phẫu OpenAPI 3.1, Arazzo 2024, Parameters, Responses, Security & Components',
    pages: 'PDF pp. 282–312',
    readingMinutes: 16,
    rfcBadges: ['OAS 3.1', 'Arazzo 2024', 'OAuth 2.0'],
    objectives: [
      'Phân biệt chính xác OpenAPI (chuẩn đặc tả) với Swagger (bộ công cụ) và nắm bước nhảy lịch sử của OAS 3.1 (tương thích 100% JSON Schema 2020-12).',
      'Làm chủ trọn vẹn 6 Top-level Objects (`openapi`, `info`, `servers`, `paths`, `components`, `security`) cùng chuẩn Arazzo Specification 2024 cho multi-step workflows.',
      'Thiết kế chuẩn xác `parameters` (`deepObject`/`explode`), `requestBody` (5 lợi ích của `examples`), và `responses` (tránh bẫy `Content-Type` trong `headers` và tránh lạm dụng `default`).',
      'Cấu hình đúng logic bảo mật OR/AND trong `security` (ưu tiên `oauth2`) và tái sử dụng DRY qua 9 nhóm `components` với `$ref`.',
    ],
    summary:
      'Chương 9 giải phẫu tỉ mỉ từng khối cấu trúc của OpenAPI Specification 3.1 (OAS 3.1) — ngôn ngữ chung toàn cầu của thiết kế RESTful API. Bạn sẽ nắm vững mọi chi tiết tinh tế từ cách serialize query object phức tạp, quy tắc bỏ qua `Content-Type` trong response headers, logic xác thực OR/AND, đến 9 nhóm `components` giúp bản đặc tả luôn gọn sạch và dễ mở rộng.',
    sections: [
      {
        id: '9.1',
        heading: '9.1 Tiến hóa Swagger → OAS 3.1, 6 Top-level Objects & Arazzo Specification (2024)',
        paragraphs: [
          'Ra đời năm 2011 với tên gọi **Swagger**, đặc tả này được trao tặng cho **OpenAPI Initiative (OAI)** thuộc Linux Foundation năm 2015, tiến hóa qua **OAS 3.0 (2017)** và đạt cột mốc đột phá ở **OAS 3.1 (2021)** khi đạt tương thích 100% với **JSON Schema Draft 2020-12** (loại bỏ hoàn toàn sự lệch pha giữa `nullable` của OAS 3.0 với JSON Schema gốc). Cần phân biệt rạch ròi: **OpenAPI** là bộ chuẩn đặc tả (*specification*), còn **Swagger** là thương hiệu bộ công cụ (*tooling*: SwaggerUI, Swagger Editor, Swagger Codegen).',
          'Mọi tài liệu OAS 3.1 xoay quanh **6 đối tượng cấp cao (Top-level Objects)**: `openapi` (phiên bản spec, vd `3.1.0`), `info` (`title`, `version`, `summary`, `description` hỗ trợ Markdown, `termsOfService`, `contact`, `license`), `servers` (hỗ trợ *server variables* cho `dev`/`staging`/`prod`), `paths`, `components` và `security`.',
          'Khi thiết kế `paths`, hãy bám sát quy ước: dùng danh từ số nhiều (`/magic-items`), không có dấu gạch chéo cuối (*no trailing slash*), gắn `operationId` duy nhất toàn file (để SDK generator sinh tên hàm sạch) và phân nhóm bằng `tags`. Khi nghiệp vụ đòi hỏi xâu chuỗi nhiều API calls nối tiếp nhau (như tạo giỏ hàng → áp mã giảm giá → thanh toán), OAI đã phát hành **Arazzo Specification (2024)** chuyên mô tả các multi-step workflows độc lập ngay bên cạnh OpenAPI.',
        ],
        bullets: [
          'Server Variables: Cho phép khai báo `https://{env}.magicstore.io/api` với `enum: [dev, staging, prod]` tránh lặp lại nhiều URL cứng.',
          'Arazzo Specification (2024): Chuẩn đặc tả workflow đa bước của OAI giúp mô hình hóa trình tự gọi endpoint, truyền output bước trước làm input bước sau và kiểm thử kịch bản nghiệp vụ đầu-cuối.',
        ],
      },
      {
        id: '9.2',
        heading: '9.2 Parameters (`deepObject`/`explode`), `requestBody` (5 Lợi ích `examples`) & `responses`',
        paragraphs: [
          'OpenAPI định nghĩa 4 vị trí truyền tham số trong `parameters`: `path` (**bắt buộc luôn phải có `required: true`**), `query`, `header` và `cookie`. Với các bộ lọc object/array phức tạp trên query string (vd `?filter[rarity]=legendary&filter[min_price]=100`), hãy dùng cặp cấu hình `style: deepObject` kèm `explode: true` để đặc tả chính xác cách serialize.',
          'Với `requestBody`, OAS hỗ trợ đồng thời nhiều định dạng (`application/json`, `application/xml`, `multipart/form-data`). Sách nhấn mạnh **5 lợi ích cốt lõi của việc cung cấp `examples` thực tế**: (1) Trực quan hóa sự khác biệt nghiệp vụ (như phân biệt *"Wand of Fireballs"* vs. *"Staff of Fireballs"*), (2) Nuôi trực tiếp Mock Servers trả về dữ liệu sống động thay vì chuỗi `"string"` vô nghĩa, (3) Làm tài liệu tự minh họa giúp giảm câu hỏi support, (4) Giảm mạnh lỗi tích hợp ở phía client, và (5) Làm dữ liệu hạt giống cho kiểm thử tự động.',
          'Ở mục `responses`, `description` (hỗ trợ Markdown) là trường bắt buộc; `content` áp dụng quy tắc *specific media type thắng wildcard* (`application/problem+json` ưu tiên hơn `*/*`); và `links` dùng khai báo quan hệ hypermedia. **Lưu ý cực quan trọng từ đặc tả OAS:** nếu bạn khai báo header `Content-Type` bên trong `responses.<code >.headers`, trình phân tích OpenAPI **sẽ bỏ qua nó hoàn toàn** vì `Content-Type` luôn được quyết định tự động bởi key bên trong `content`!',
        ],
        patternVsAntiPattern: {
          pattern:
            'Khai báo tường minh từng mã lỗi có thể xảy ra (`400`, `401`, `403`, `404`, `409`, `429`, `500`) kèm schema `Problem` và cung cấp `examples` sát nghiệp vụ thực tế.',
          antiPattern:
            'Lạm dụng duy nhất một nhánh `default` response mơ hồ để gom mọi mã lỗi, hoặc khai báo nhầm `Content-Type` vào mục `headers` khiến công cụ sinh code và linter bỏ qua.',
        },
      },
      {
        id: '9.3',
        heading: '9.3 Bảo mật `security` (OR/AND Scopes, OAuth 2.0) & 9 Nhóm `components` với `$ref`',
        paragraphs: [
          'Cơ chế `security` trong OAS hoạt động ở cả cấp toàn cục (Global) lẫn ghi đè ở cấp từng thao tác (Operation-level). Một mẹo thiết yếu: để mở công khai một endpoint (như `GET /health` hoặc `POST /auth/login`) trong một API có Global Security, hãy gán `security: []` ngay tại operation đó.',
          'Hiểu đúng đại số Boolean của mảng `security` giúp tránh lỗ hổng phân quyền chết người: **nhiều phần tử trong mảng = logic OR** (chỉ cần thỏa 1 cơ chế xác thực); **nhiều scheme hoặc nhiều scopes trong cùng 1 object = logic AND** (phải thỏa đồng thời tất cả). Trong 4 Security Schemes chính thức (`apiKey`, `http` gồm Basic/Bearer JWT, `oauth2` và `openIdConnect`), các tác giả **khuyên dùng `oauth2` nhất** cho API thương mại vì hỗ trợ phân quyền hạt mịn (fine-grained scopes) và ủy quyền an toàn (delegation).',
          'Để loại bỏ sao chép lặp lại (DRY), mọi định nghĩa dùng chung được tổ chức gọn vào **9 nhóm `components`**: `schemas`, `responses`, `parameters`, `examples`, `requestBodies`, `headers`, `securitySchemes`, `links`, và `callbacks` — liên kết linh hoạt bằng local `$ref` (`#/components/schemas/MagicItem`) hoặc external `$ref` (`./schemas/problem.yaml`).',
        ],
        codeSnippet: {
          language: 'yaml',
          title: 'OAS 3.1: Logic OR/AND trong `security`, `deepObject` filter & tái sử dụng `$ref`',
          code: `openapi: 3.1.0
info:
  title: Magic Items Store API
  version: 1.0.0
security:
  - OAuth2: [items:read]          # Global default
paths:
  /magic-items:
    get:
      operationId: listMagicItems
      security: []                # Ghi đè: Endpoint công khai không cần token
      parameters:
        - name: filter
          in: query
          style: deepObject
          explode: true           # ?filter[rarity]=legendary&filter[element]=fire
          schema:
            type: object
            properties:
              rarity: { type: string, enum: [common, rare, legendary] }
              element: { type: string }
      responses:
        '200':
          description: Danh sách vật phẩm phép thuật khớp bộ lọc
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/MagicItemList'
    post:
      operationId: createMagicItem
      security:
        - OAuth2: [items:write, inventory:admin]   # AND: phải có CẢ 2 scopes
        - ApiKeyAuth: []                           # OR: hoặc dùng Partner API Key
      responses:
        '201':
          description: Tạo vật phẩm thành công`,
        },
      },
    ],
    architectWarning:
      'Cẩn thận lỗi thụt lề YAML trong mảng `security`: viết 2 scheme trên 2 dòng gạch đầu dòng `-` là logic OR (chỉ cần 1 trong 2), còn viết trong cùng 1 object mới là logic AND. Nhầm lẫn này từng tạo ra lỗ hổng vượt quyền nghiêm trọng trên production.',
    recommendedLabId: 5,
  },
  {
    id: 10,
    partNumber: 3,
    partTitle: 'Part 3: The Archmage’s Circle — OpenAPI 3.1, JSON Schema, Hypermedia & Change Management',
    title: 'OpenAPI as a Contract: Best Practices and Implementation',
    vietnameseTitle: 'Executable Contract, Shift-Left 4-Gate CI/CD, RFC 9457, Pagination & Async 202/303',
    pages: 'PDF pp. 313–370',
    readingMinutes: 18,
    rfcBadges: ['RFC 9457', 'HTTP 202/303', 'OPA Rego'],
    diagram: 'api-async-202-303',
    objectives: [
      'Biến OpenAPI thành Executable Contract dịch trực tiếp quy tắc nghiệp vụ thành ràng buộc kiểm định (`enum`, `multipleOf`, `409 Conflict`) và làm chủ 6 nhóm OAS Tooling.',
      'Xây dựng pipeline Shift-Left 4-Gate CI/CD (`spectral lint` → `openapi-changes` → `prism validate` → `schemathesis`) cùng chuẩn Naming & Modularization đa file.',
      'Triển khai chuẩn công nghiệp cho Error Handling (`RFC 9457` `application/problem+json`), Pagination (Offset vs. Cursor), và nhận diện Anti-pattern Bulk Operations.',
      'Thiết kế trọn vẹn tác vụ bất đồng bộ dài hạn (`202 Accepted` + `Location` + `Retry-After` → `303 See Other`, idempotency, cancellation, OAS `callbacks` & `webhooks`).',
    ],
    summary:
      'Chương 10 — chương kỹ thuật dài và giàu mẫu thiết kế nhất cuốn sách (58 trang) — biến đặc tả OpenAPI tĩnh thành một hợp đồng sống có khả năng thực thi (Executable Contract). Từ pipeline kiểm định tự động 4 cổng, chuẩn hóa lỗi RFC 9457, phân trang tốc độ cao Cursor-based cho đến giao thức tác vụ bất đồng bộ HTTP 202/303 và webhooks, đây là cẩm nang thực chiến không thể thiếu của mọi API Architect.',
    sections: [
      {
        id: '10.1',
        heading: '10.1 Executable Contract, 6 Nhóm OAS Tooling & Shift-Left 4-Gate CI/CD Pipeline',
        paragraphs: [
          'Một đặc tả OpenAPI chỉ thực sự phát huy uy lực khi trở thành **Executable Contract**: mọi quy tắc nghiệp vụ được dịch thẳng thành ràng buộc máy kiểm chứng được — ví dụ dùng `enum` khóa trạng thái hợp lệ, dùng `multipleOf: 0.01` để chặn sai số tiền tệ vượt quá 2 chữ số thập phân, và định nghĩa rõ `409 Conflict` cho lỗi nghiệp vụ `OutOfStockError`.',
          'Hệ sinh thái công cụ vận hành quanh OAS chia thành **6 nhóm**: (1) *Docs Generators* (SwaggerUI, Redoc, GitBook); (2) *Mock Servers* (Stoplight Prism, Microcks, WireMock); (3) *Validators & Policy-as-Code* (**Spectral**, **Open Policy Agent — OPA / Rego**); (4) *Code Generators* (Client SDKs & Server Stubs); (5) *API Gateway Config Tools*; và (6) *Contract & Fuzz Testing* (Prism, **Schemathesis** — property-based fuzz testing tự sinh hàng trăm kịch bản edge case để bóc lỗi `5xx`).',
        ],
        bullets: [
          'Pipeline **Shift-Left 4-Gate CI/CD** trên GitHub Actions (chặn lỗi ngay trước khi merge):',
          '**Gate 1 (`spectral lint`):** Kiểm tra tự động chuẩn thiết kế, quy ước đặt tên và chính sách bảo mật (kết hợp OPA Rego cho policy doanh nghiệp phức tạp).',
          '**Gate 2 (`openapi-changes`):** Quét diff giữa nhánh PR và `main`, lập tức chặn nếu phát hiện bất kỳ breaking change ngoài kế hoạch nào.',
          '**Gate 3 (`prism validate`):** Chạy proxy/mock xác thực 100% request và response của backend khớp đúng schema contract.',
          '**Gate 4 (`schemathesis --checks all`):** Thực hiện fuzz testing tự động phát hiện dữ liệu biên, vi phạm schema và lỗi crash server `5xx`.',
          'Chuẩn Naming Conventions & Modularization đa file: `camelCase` cho `operationId`; `snake_case` cho parameters & JSON properties; `PascalCase` cho component schemas; danh từ số nhiều `kebab-case` cho URL paths (`/magic-items`); gắn `readOnly: true` cho trường server sinh (`id`, `created_at`). Tách spec lớn thành các file modular (`paths/`, `schemas/`, `responses/`) để tránh file YAML hàng nghìn dòng gây merge conflict.',
        ],
        codeSnippet: {
          language: 'bash',
          title: 'Shift-Left 4-Gate CI/CD Commands (Spectral → openapi-changes → Prism → Schemathesis)',
          code: `# Gate 1: Style guide & Policy linting
spectral lint openapi/root.yaml --ruleset .spectral.yaml

# Gate 2: Breaking change detection
openapi-changes summary origin/main:openapi/root.yaml openapi/root.yaml

# Gate 3: Contract validation proxy
prism proxy openapi/root.yaml http://localhost:8080 --errors

# Gate 4: Property-based fuzz testing tìm edge cases & lỗi 5xx
schemathesis run openapi/root.yaml --base-url http://localhost:8080 --checks all`,
        },
      },
      {
        id: '10.2',
        heading: '10.2 Chuẩn hóa Lỗi `RFC 9457` (`application/problem+json`), Pagination & Anti-pattern Bulk',
        paragraphs: [
          'Thay vì mỗi microservice tự sáng tác một cấu trúc JSON lỗi khác nhau (`{error}`, `{msg}`, `{err_code}`), chuẩn công nghiệp **`RFC 9457`** (cập nhật thay thế `RFC 7807`) quy định định dạng **Problem Details for HTTP APIs** với media type **`application/problem+json`**, gồm 5 trường chuẩn (`type` dạng URI định danh loại lỗi, `title`, `status`, `detail`, `instance`) cộng các trường mở rộng (extension members) đặc thù miền như `available_stock` hay `invalid_params`.',
          'Về **Pagination**, sách so sánh sắc bén hai chiến lược: **Offset-based** (`limit` & `offset` — đơn giản, hỗ trợ nhảy trực tiếp tới trang bất kỳ nhưng hiệu năng suy giảm mạnh `O(N)` khi offset lớn và dễ bỏ sót/trùng dòng khi dữ liệu đang thêm/xóa liên tục) vs. **Cursor-based** (con trỏ mã hóa opaque — hiệu năng ổn định `O(1)` nhờ index, không bao giờ lệch bản ghi trên tập dữ liệu lớn/real-time), kết hợp các tham số Filtering & Sorting định nghĩa dùng lại trong `components/parameters`.',
        ],
        codeSnippet: {
          language: 'json',
          title: 'HTTP 409 Conflict chuẩn RFC 9457 (Content-Type: application/problem+json)',
          code: `{
  "type": "https://api.magicstore.io/problems/out-of-stock",
  "title": "Magic item out of stock",
  "status": 409,
  "detail": "Requested 5 units of 'Wand of Fireballs', but only 2 remain in vault.",
  "instance": "/orders/ord_88912",
  "item_id": "wand-001",
  "requested_quantity": 5,
  "available_quantity": 2
}`,
        },
        patternVsAntiPattern: {
          pattern:
            'Dùng `RFC 9457` đồng nhất cho mọi lỗi `4xx`/`5xx`, chọn Cursor-based pagination cho danh sách biến động lớn, và xử lý từng resource độc lập hoặc qua Async Job có theo dõi trạng thái rõ ràng.',
          antiPattern:
            '**Bulk Operations tùy tiện (`POST /items/bulk-update`):** Phá vỡ HTTP semantics (trả `200` hay `207` khi 3 phần tử thành công, 2 phần tử lỗi?), làm phức tạp hóa partial failure, rollback, idempotency và vượt mặt cơ chế rate limiting/quota.',
        },
      },
      {
        id: '10.3',
        heading: '10.3 Long-running Asynchronous Operations (`202` + `303`), `callbacks` & `webhooks`',
        paragraphs: [
          'Với các tác vụ nặng tốn nhiều giây hoặc phút (như tổng hợp báo cáo kho phép thuật, xuất hóa đơn hàng loạt, gọi mô hình AI phân tích), tuyệt đối không giữ kết nối HTTP mở chờ đồng bộ gây timeout và nghẽn thread pool. Mẫu chuẩn RESTful cho Long-running Async Operation vận hành theo chuỗi trạng thái cực kỳ rạch ròi:',
          'Để loại bỏ hoàn toàn gánh nặng polling liên tục từ phía client, OpenAPI 3.1 hỗ trợ hai cơ chế đẩy thông báo chủ động: **`callbacks`** (gắn với một operation cụ thể — client gửi URL nhận thông báo trong request, OAS trích xuất bằng runtime expression như `{$request.body#/callbackUrl}`) và **`webhooks`** (đối tượng top-level mới từ OAS 3.1 dùng cho các sự kiện đăng ký sẵn ở cấp hệ thống như `order.fulfilled`).',
        ],
        bullets: [
          'Bước 1 — Khởi tạo: Client gửi `POST /exports` (kèm `Idempotency-Key` chống chạy trùng) → Server lập tức trả **`202 Accepted`** kèm header **`Location: /export-jobs/job_77`** và **`Retry-After: 5`** (gợi ý chu kỳ poll).',
          'Bước 2 — Theo dõi & Hủy: Client gọi `GET /export-jobs/job_77` nhận trạng thái `pending`/`processing` (kèm `progress` %); nếu muốn hủy có thể gửi `DELETE /export-jobs/job_77` (cancellation support).',
          'Bước 3 — Hoàn tất chuyển hướng: Khi job xong, `GET /export-jobs/job_77` trả **`303 See Other`** kèm header `Location: /exports/exp_991` dẫn thẳng client sang tài nguyên kết quả cuối cùng.',
        ],
        codeSnippet: {
          language: 'yaml',
          title: 'Khai báo Async 202 Accepted kèm OAS `callbacks` (runtime expression) & `webhooks`',
          code: `paths:
  /potions/brew-batches:
    post:
      operationId: startBrewBatch
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [formula_id, callbackUrl]
              properties:
                formula_id: { type: string }
                callbackUrl: { type: string, format: uri }
      responses:
        '202':
          description: Yêu cầu pha chế đã tiếp nhận vào hàng đợi xử lý bất đồng bộ
          headers:
            Location:
              description: URL theo dõi trạng thái job (sẽ trả 303 See Other khi hoàn tất)
              schema: { type: string, format: uri }
            Retry-After:
              description: Số giây khuyến nghị chờ trước khi poll lại
              schema: { type: integer, example: 10 }
      callbacks:
        onBatchCompleted:
          '{$request.body#/callbackUrl}':
            post:
              summary: Thông báo đẩy ngay khi mẻ pha chế hoàn tất
              requestBody:
                content:
                  application/json:
                    schema:
                      $ref: '#/components/schemas/BrewBatchResult'
              responses:
                '200':
                  description: Client xác nhận đã nhận callback`,
        },
      },
    ],
    architectWarning:
      'Đừng bao giờ thiết kế endpoint Bulk Operations ad hoc trả `200 OK` bọc danh sách lỗi ẩn bên trong, và đừng quên gắn `Retry-After` cùng `Idempotency-Key` cho mọi Async `202 Accepted` để tránh bão retry làm sập server.',
    recommendedLabId: 6,
  },
  {
    id: 11,
    partNumber: 3,
    partTitle: 'Part 3: The Archmage’s Circle — OpenAPI 3.1, JSON Schema, Hypermedia & Change Management',
    title: 'Using JSON Schema to Define Your Object Models',
    vietnameseTitle: 'JSON Schema 2020-12, Composition, Conditional, AJV CLI & Chống Recursive DoS',
    pages: 'PDF pp. 371–408',
    readingMinutes: 15,
    rfcBadges: ['JSON Schema 2020-12', 'AJV CLI'],
    objectives: [
      'Hiểu bản chất Open-world của JSON Schema (khác biệt cốt lõi với XML Schema) và sự hợp nhất 100% cùng OpenAPI từ phiên bản OAS 3.1.0.',
      'Vận dụng thành thạo 7 kiểu dữ liệu, Schema Composition (`allOf`/`anyOf`/`oneOf`/`not`), ràng buộc động `if/then/else`, `$ref` và JSON Hyper-Schema.',
      'Thiết kế tiến hóa schema tương thích ngược và tự động hóa kiểm định trong CI/CD bằng AJV CLI (`--spec=draft2020`).',
      'Tối ưu hiệu năng validation và phòng thủ bảo mật toàn diện (chống SQLi/XSS, kiểm soát `additionalProperties: false`, đặc biệt chặn Recursive Schema DoS).',
    ],
    summary:
      'Chương 11 đi sâu vào động cơ xác thực dữ liệu đứng sau OpenAPI 3.1: JSON Schema Draft 2020-12. Ngoài kỹ thuật mô hình hóa đối tượng phức tạp với Composition và Conditional validation, chương sách nhấn mạnh hai khía cạnh thực chiến sống còn trong hệ thống chịu tải cao: hiệu năng thực thi validator và bảo vệ API khỏi các đòn tấn công ReDoS / Recursive Schema DoS.',
    sections: [
      {
        id: '11.1',
        heading: '11.1 Bản chất Open-world, Tương thích OAS 3.1.0 & 7 Kiểu Dữ liệu Cốt lõi',
        paragraphs: [
          'Khác với XML Schema (XSD) vốn mang triết lý *closed-world* (mọi thẻ không khai báo trước đều bị từ chối mặc định), **JSON Schema** được xây dựng theo triết lý **open-world**: một object hợp lệ vẫn được phép chứa thêm các thuộc tính mở rộng trừ khi bạn chủ động khóa bằng `additionalProperties: false`. Triết lý mở này khớp hoàn hảo với Postel’s Law giúp API dễ tiến hóa tương thích ngược.',
          'Kể từ **OpenAPI 3.1.0**, OAS không còn duy trì một "biến thể rút gọn" riêng mà đạt **tương thích 100% với JSON Schema Draft 2020-12**. Điều này mở khóa toàn bộ sức mạnh gốc như khai báo trường có thể null bằng mảng kiểu `"type": ["string", "null"]` thay vì từ khóa chắp vá `nullable: true` của OAS 3.0.',
        ],
        bullets: [
          '7 kiểu dữ liệu chuẩn & keywords thiết yếu: `string` (`minLength`, `maxLength`, `format` như `uuid`/`email`/`date-time`, `pattern` regex); `number` & `integer` (`minimum`, `maximum`, `exclusiveMinimum`, `multipleOf`); `boolean`; `array` (`items`, `minItems`, `maxItems`, `uniqueItems: true`); `object` (`properties`, `required`, `additionalProperties`); và `null`.',
          'Khai báo Nullable chuẩn 2020-12: `"type": ["string", "null"]` chuẩn hóa hoàn toàn giữa OpenAPI validator, code generator và thư viện phía runtime.',
        ],
      },
      {
        id: '11.2',
        heading: '11.2 Schema Composition (`allOf`/`anyOf`/`oneOf`/`not`), `if/then/else` & JSON Hyper-Schema',
        paragraphs: [
          'Để mô hình hóa các quy tắc miền tinh vi mà không sao chép schema, JSON Schema cung cấp bộ tứ toán tử **Composition** kết hợp ràng buộc điều kiện động **`if` / `then` / `else`** và tái sử dụng qua **`$ref`**:',
          'Ngoài xác thực dữ liệu thuần túy, **JSON Hyper-Schema** mở rộng JSON Schema với từ khóa `links` (các *Link Description Objects — LDOs*) và *dynamic URI templates* (vd `/orders/{order_id}`), cho phép mô tả luôn cả khả năng điều hướng hypermedia ngay bên trong định nghĩa mô hình dữ liệu.',
        ],
        bullets: [
          '`allOf` (AND): Dữ liệu phải thỏa mãn TẤT CẢ schema con — thường dùng cho kế thừa/gộp schema cơ sở (`BaseEntity` + `MagicItem`).',
          '`anyOf` (OR): Dữ liệu phải khớp ÍT NHẤT 1 schema trong danh sách.',
          '`oneOf` (XOR): Dữ liệu phải khớp DUY NHẤT 1 schema — lý tưởng cho polymorphic payment methods (Thẻ tín dụng HOẶC Chuyển khoản HOẶC Ví phép thuật).',
          '`not` (NOT): Phủ định — dữ liệu không được phép khớp schema chỉ định.',
          '`if` / `then` / `else`: Xác thực có điều kiện tại runtime — vd nếu `item_type` là `"potion"` thì bắt buộc có trường `expiration_date` và `dosage_ml`.',
        ],
        codeSnippet: {
          language: 'json',
          title: 'JSON Schema 2020-12: Conditional `if/then/else` & Nullable chuẩn OAS 3.1',
          code: `{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "type": "object",
  "required": ["name", "item_type", "price"],
  "properties": {
    "name": { "type": "string", "minLength": 2, "maxLength": 120 },
    "item_type": { "enum": ["potion", "wand", "scroll"] },
    "price": { "type": "number", "minimum": 0.01, "multipleOf": 0.01 },
    "notes": { "type": ["string", "null"], "maxLength": 500 }
  },
  "if": {
    "properties": { "item_type": { "const": "potion" } }
  },
  "then": {
    "required": ["expiration_date"],
    "properties": {
      "expiration_date": { "type": "string", "format": "date" }
    }
  }
}`,
        },
      },
      {
        id: '11.3',
        heading: '11.3 Tiến hóa Tương thích ngược, CI/CD AJV CLI & Hiệu năng / Bảo mật (Chống Recursive DoS)',
        paragraphs: [
          'Để bảo vệ hợp đồng dữ liệu xuyên suốt vòng đời, hãy phân biệt rõ thay đổi tương thích ngược (thêm trường optional mới, nới lỏng `maxLength`, thêm giá trị mới vào response enum một cách thận trọng) với breaking changes (đổi `type`, thêm trường vào `required` của request, thu hẹp khoảng biên). Tích hợp **AJV CLI** trực tiếp vào CI/CD để biên dịch và kiểm định hàng loạt fixture mẫu với cờ `--spec=draft2020`.',
          'Về **Hiệu năng**, tránh biên dịch lại schema trên mỗi HTTP request — hãy *compile & cache schema một lần duy nhất khi khởi động ứng dụng*, sử dụng streaming validation cho payload khổng lồ, giữ biểu thức regex đơn giản để tránh **ReDoS** (Regular Expression Denial of Service), cân bằng giữa strict validation (giao dịch tài chính) và relaxed validation (metadata phụ), và thận trọng với chi phí kiểm tra đa nhánh của `anyOf`/`oneOf` lồng sâu.',
          'Về **Bảo mật**, JSON Schema là tuyến phòng thủ đầu tiên chặn SQL Injection và XSS thông qua whitelist `pattern` + `minLength`/`maxLength` + `format` cùng giới hạn biên số học chặt chẽ. Khi cân nhắc `additionalProperties: false`, hãy nhớ sự đánh đổi: nó chặn mass assignment tốt cho request input, nhưng trên response hoặc phía client có thể phá vỡ khả năng tiến hóa open-world. **Cảnh báo bảo mật cực quan trọng:** tuyệt đối tránh thiết kế **recursive schemas không giới hạn chiều sâu** (vd danh mục lồng danh mục con tự tham chiếu `$ref: "#"` vô hạn) vì kẻ tấn công chỉ cần gửi payload JSON lồng 10.000 cấp để gây **Recursive Schema DoS** (tràn stack / treo CPU) — luôn áp đặt giới hạn *max nesting depth* rõ ràng!',
        ],
        codeSnippet: {
          language: 'bash',
          title: 'Tích hợp AJV CLI kiểm định JSON Schema Draft 2020-12 trong CI/CD',
          code: `# 1. Kiểm tra cú pháp & biên dịch schema theo chuẩn Draft 2020-12
npx ajv compile --spec=draft2020 -s schemas/magic-item.schema.json -c ajv-formats

# 2. Xác thực bộ payload mẫu (fixtures) chống regression khi tiến hóa schema
npx ajv validate --spec=draft2020 -c ajv-formats \\
  -s schemas/magic-item.schema.json \\
  -d "tests/fixtures/valid-*.json"`,
        },
        patternVsAntiPattern: {
          pattern:
            'Compile & cache JSON Schema một lần lúc boot, dùng regex đơn giản tuyến tính, khóa `additionalProperties: false` có chọn lọc cho request nhạy cảm và giới hạn chặt độ sâu đệ quy (max nesting depth).',
          antiPattern:
            'Cho phép `$ref` tự đệ quy không giới hạn độ sâu hoặc dùng regex backtracking phức tạp (`(a+)+$`) khiến một request vài KB đủ làm treo toàn bộ server vì Recursive DoS / ReDoS.',
        },
      },
    ],
    architectWarning:
      'Một schema có `$ref` đệ quy vô hạn hoặc regex chứa catastrophic backtracking là quả bom nổ chậm DoS ngay trước tầng ứng dụng. Luôn giới hạn max nesting depth và kiểm thử schema bằng AJV CLI trong CI/CD.',
    recommendedLabId: 7,
  },
  {
    id: 12,
    partNumber: 3,
    partTitle: 'Part 3: The Archmage’s Circle — OpenAPI 3.1, JSON Schema, Hypermedia & Change Management',
    title: 'Don’t Hate Your Hypermedia: Creating APIs for Humans and AIs',
    vietnameseTitle: 'True Hypermedia (RMM L3), HAL/JSON-LD/Siren/JSON:API & AI-Navigable APIs cho LLMs',
    pages: 'PDF pp. 409–443',
    readingMinutes: 17,
    rfcBadges: ['HAL', 'JSON-LD', 'Siren', 'JSON:API', 'HAL-FORMS'],
    diagram: 'api-ai-hypermedia',
    objectives: [
      'Phân biệt True Hypermedia (RMM L3) với API "REST-ish" (RMM L2) qua 3 câu hỏi kiểm tra, quy trình 4 bước và chuẩn IANA Link Relations.',
      'Mô hình hóa State Transitions (`brewing → ready`) và Context-Sensitive Actions theo quyền & tồn kho, so sánh 4 định dạng HAL, JSON-LD, Siren và JSON:API.',
      'Triển khai từng bước không phá vỡ bằng chiến lược "Hypermedia-lite" và Vendor Media Type Content Negotiation.',
      'Làm chủ thiết kế AI-Navigable APIs năm 2025 cho LLMs & AI Agents (root `/`, `/schema`, progressive disclosure, `_actions`, HAL-FORMS `_templates`, và so sánh Arazzo vs. Hypermedia).',
    ],
    summary:
      'Chương điểm nhấn đột phá nhất của ấn bản tháng 9/2025: giải oan cho HATEOAS và chứng minh vì sao Hypermedia đang hồi sinh mạnh mẽ trở thành chuẩn giao tiếp tự nhiên nhất cho kỷ nguyên Autonomous AI Agents và LLMs. Bạn sẽ biết cách áp dụng Hypermedia thực dụng theo từng bước mà không cần viết lại cả hệ thống.',
    sections: [
      {
        id: '12.1',
        heading: '12.1 True Hypermedia (RMM L3) vs. "REST-ish" (L2), IANA Link Relations & State Transitions',
        paragraphs: [
          'Hầu hết các API được gọi là REST hiện nay thực chất chỉ là **"REST-ish" (RMM L2)**: client phải đọc tài liệu tĩnh rồi tự ghép nối (hardcode) từng URL theo kiểu `/orders/${id}/cancel`. Với **True Hypermedia (RMM L3)**, server đóng vai trò người dẫn đường chủ động — trả về dữ liệu kèm các liên kết và biểu mẫu hành động hợp lệ ngay tại trạng thái hiện tại.',
          'Để kiểm tra mức độ trưởng thành hypermedia, sách đặt ra **3 câu hỏi kiểm tra**: (1) Client có thể khám phá toàn bộ năng lực chỉ bắt đầu từ một URL gốc duy nhất không? (2) Server có thể đổi cấu trúc URL nội bộ mà không làm gãy client không? (3) Client có biết hành động nào đang hợp lệ mà không phải lặp lại business logic của server không? Quy trình 4 bước triển khai gồm: lập bản đồ state machine → gắn tên quan hệ chuẩn theo **IANA Link Relations** (`self`, `next`, `prev`, `edit`, `cancel`) → nhúng liên kết theo ngữ cảnh → để client điều hướng theo `rel` thay vì URL cứng.',
          'Trong **State Transitions & Context-Sensitive Actions**, response phản ánh trực tiếp trạng thái thực của tài nguyên (ví dụ đơn pha chế thuốc đi từ `brewing → ready`). Tùy theo **role** của người gọi và **tình trạng tồn kho**, server có thể chọn ẩn hoàn toàn link không hợp lệ hoặc trình bày tường minh lý do bị khóa (`available: false, reason: "Out of stock"`) để giao diện UI lẫn AI Agent hiểu rõ nguyên nhân thay vì đoán mò.',
        ],
      },
      {
        id: '12.2',
        heading: '12.2 So sánh 4 Định dạng Hypermedia (HAL, JSON-LD, Siren, JSON:API) & Incremental Adoption',
        paragraphs: [
          'Không cần tự sáng chế cấu trúc liên kết mới — cộng đồng REST đã chuẩn hóa 4 định dạng Hypermedia phổ biến với các điểm mạnh riêng cho từng bài toán:',
          'Đặc biệt, bạn **không cần đập đi xây lại** API hiện có để lên RMM L3. Chiến lược **Incremental Adoption ("Hypermedia-lite")** cho phép bắt đầu đơn giản bằng cách bổ sung nhẹ khối `_links` vào response JSON hiện hữu (hoàn toàn non-breaking), hoặc dùng **Vendor Media Type Content Negotiation** (`Accept: application/vnd.magicitems.hypermedia+json`) để client mới nhận đầy đủ Hypermedia trong khi client cũ vẫn nhận JSON phẳng 100% tương thích ngược.',
        ],
        bullets: [
          '**HAL (`application/hal+json`):** Nhẹ, tối giản và phổ biến nhất; chỉ thêm 2 thuộc tính chuẩn là `_links` (liên kết điều hướng) và `_embedded` (nhúng tài nguyên con tránh N+1 requests).',
          '**JSON-LD (`application/ld+json`):** Gắn ngữ cảnh ngữ nghĩa Linked Data (`@context`, `@type` theo Schema.org) — cực kỳ mạnh cho Semantic Web, Knowledge Graphs và suy luận của AI.',
          '**Siren (`application/vnd.siren+json`):** Không chỉ có `links` mà còn định nghĩa tường minh mảng `actions` chứa sẵn HTTP `method`, `href` và danh sách `fields` đầu vào như một HTML form dành cho máy.',
          '**JSON:API (`application/vnd.api+json`):** Chuẩn hóa toàn diện nhất từ cấu trúc `data`, `relationships`, `included`, sparse fieldsets, pagination đến khả năng tương thích tốt với `problem+json`.',
          'Các mẫu Hypermedia thông dụng: Collection pagination (`first/prev/next/last`), Templated filter/sort (`templated: true` theo RFC 6570), `_embedded` resources và conditional actions.',
        ],
      },
      {
        id: '12.3',
        heading: '12.3 Thiết kế AI-Navigable APIs cho LLMs & AI Agents (HAL-FORMS & Arazzo vs. Hypermedia)',
        paragraphs: [
          'Phần tâm điểm năm 2025 của chương 12 chỉ rõ khác biệt căn bản giữa **Human Developers** và **Autonomous AI Agents / LLMs**. Con người có thể đọc một trang tài liệu dài, suy đoán ngữ cảnh ngầm và ghi nhớ quy ước ngoài băng; ngược lại, AI Agents cần **semantic clarity** (ngữ nghĩa tường minh ngay trên payload), link relations nhất quán, metadata đầy đủ (HTTP method, mô tả mục đích, input template) và phải tối ưu chặt chẽ chi phí token/context window cùng độ trễ (tận dụng sparse fieldsets & caching).',
          'Các mẫu kiến trúc cốt lõi cho **AI-Navigable APIs** bao gồm: cung cấp **Root Entry Point `/`** và **`/schema`** tự mô tả; áp dụng **Progressive Disclosure** (tiết lộ thông tin theo từng tầng vừa đủ để tránh nhồi quá tải context window của LLM); và mô hình hóa workflow thành **State Machines + Decision Trees** qua mảng `_actions` hoặc chuẩn **HAL-FORMS (`_templates`)** giúp AI tự chọn bước đi hợp lệ tiếp theo mà không hallucinate tham số.',
        ],
        codeSnippet: {
          language: 'json',
          title: 'AI-Navigable Response dùng HAL-FORMS (`_links` + `_templates`) cho trạng thái `brewing → ready`',
          code: `{
  "order_id": "ord_904",
  "status": "ready",
  "item": "Elixir of Clarity",
  "_links": {
    "self": { "href": "/orders/ord_904" },
    "collection": { "href": "/orders" },
    "schema": { "href": "/schema/order" }
  },
  "_templates": {
    "pickupOrder": {
      "title": "Xác nhận nhận thuốc đã pha xong",
      "method": "POST",
      "target": "/orders/ord_904/pickup",
      "contentType": "application/json",
      "properties": [
        { "name": "pickup_code", "required": true, "prompt": "Mã nhận hàng 6 ký tự" }
      ]
    }
  },
  "_actions_unavailable": [
    {
      "action": "cancelOrder",
      "available": false,
      "reason": "Không thể hủy vì đơn pha chế đã chuyển sang trạng thái ready."
    }
  ]
}`,
        },
        caseStudyBox:
          'Hộp chuyên đề — Arazzo Spec vs. Hypermedia: Đừng xem chúng là đối thủ mà hãy hiểu đúng vai trò bổ trợ! **Arazzo Specification (2024)** mô tả các workflow tĩnh ngoài băng (*out-of-band*), rất xuất sắc cho orchestration định trước, tạo integration test và tài liệu hóa quy trình cố định. Trong khi đó, **Hypermedia (HAL-FORMS / Siren / JSON-LD)** cung cấp khả năng điều hướng động tại runtime (*in-band*) dựa trên trạng thái thật tại từng mili-giây — đây là năng lực bắt buộc để Autonomous AI Agents tự thích nghi khi điều kiện nghiệp vụ thay đổi.',
      },
    ],
    architectWarning:
      'Đừng đẩy toàn bộ hàng trăm endpoint và schema khổng lồ vào một prompt duy nhất cho AI Agent — hãy dùng Progressive Disclosure từ Root Entry Point `/` kết hợp HAL-FORMS `_templates` để giữ context window gọn nhẹ và triệt tiêu ảo giác gọi sai API.',
    recommendedLabId: 8,
  },
  {
    id: 13,
    partNumber: 3,
    partTitle: 'Part 3: The Archmage’s Circle — OpenAPI 3.1, JSON Schema, Hypermedia & Change Management',
    title: 'API Change Management: Strategies for Versioning and Evolution',
    vietnameseTitle: 'Change Management, 4 Chiến lược Versioning, Dual-Channel Sunset (RFC 8594) & Capstone',
    pages: 'PDF pp. 444–491',
    readingMinutes: 18,
    rfcBadges: ['RFC 8594', 'HMAC-SHA1', 'HTTP 410'],
    objectives: [
      'Hiểu 3 động lực tất yếu buộc API phải thay đổi (Modernization 60–80% IT budget, New Capabilities, Security Updates với Stripe idempotency & Twilio HMAC-SHA1 webhooks).',
      'So sánh sắc bén 4 chiến lược Versioning & Evolution (Global — cấm hardcode `/v1/`, Resource-based, Evolution-only theo Postel’s Law, và Hybrid Model kiểu Stripe Acacia).',
      'Thiết kế quy trình Deprecation & Sunsetting chuyên nghiệp bằng Dual-Channel Signaling (`RFC 8594 Sunset`, `Deprecation: true`, `Link`), nguyên tắc Narrowest Viable Unit và bài học Apideck (2025).',
      'Hoàn thiện Capstone cuối sách cho Magic Items Store: lộ trình di cư `/catalog` → `/products` ân hạn 6 tháng và kết thúc sạch bằng `410 Gone`.',
    ],
    summary:
      'Chương kết khép lại toàn bộ hành trình với bài toán khó nhất của mọi API sống lâu năm: quản trị sự thay đổi mà không đánh mất niềm tin cộng đồng lập trình viên. Từ bài học đau thương của Facebook/X, mô hình phát hành chuẩn mực của Stripe và Apideck (2025), đến chuẩn Dual-Channel Signaling RFC 8594 và bản Capstone cuối cùng cho Magic Items Store — bạn sẽ sở hữu đầy đủ bản lĩnh để dẫn dắt API tiến hóa bền vững qua nhiều thập kỷ.',
    sections: [
      {
        id: '13.1',
        heading: '13.1 3 Động lực Tất yếu của Change Management & Bài học Bảo mật (Stripe, Twilio)',
        paragraphs: [
          'Sự thay đổi trong API không phải ngoại lệ mà là quy luật sinh tồn. Có **3 động lực tất yếu** buộc tổ chức phải thiết lập năng lực API Change Management bài bản:',
        ],
        bullets: [
          '1. Modernization: Theo thống kê ngành, bảo trì hệ thống legacy tiêu tốn tới **60–80% ngân sách IT** doanh nghiệp. Chiến lược đúng đắn là tái cấu trúc lặp từng bước (*iterative modernization*) thay vì canh bạc *big-bang rewrite* dễ vỡ trận.',
          '2. New Capabilities: Đáp ứng nhu cầu thị trường và mô hình kinh doanh mới. Hãy đối chiếu thành công mẫu mực của **Stripe & Slack** (nâng cấp minh bạch, tôn trọng developer) với phản mẫu của **Facebook & X/Twitter** (cắt endpoint và thay đổi chính sách đột ngột gây phẫn nộ diện rộng và phá hủy hệ sinh thái đối tác).',
          '3. Security Updates: Bịt lỗ hổng và nâng chuẩn bảo mật bắt buộc. Ví dụ kinh điển: **Stripe** nâng cấp cơ chế idempotency từ v1 lên v2 để chống giao dịch trùng lặp tinh vi hơn; **Twilio** chuẩn hóa bắt buộc HTTPS/TLS hiện đại, áp dụng HTTP Basic Auth bảo vệ tài nguyên media, và buộc xác thực mọi webhook đến bằng chữ ký mã hóa **`HMAC-SHA1`** để chống giả mạo payload.',
        ],
      },
      {
        id: '13.2',
        heading: '13.2 4 Building Blocks & 4 Chiến lược Versioning (Cấm hardcode `/v1/` & Stripe Hybrid)',
        paragraphs: [
          'Một chương trình API Change Management trưởng thành dựa trên 4 khối trụ cột: (1) **Strategic Prioritization & Planning** (phân loại thay đổi theo Security/Performance/Business, đánh giá rủi ro và cân bằng nợ kỹ thuật); (2) **Clear Communication & Developer Engagement** (báo sớm, minh bạch kèm sandbox — tiêu biểu như **GitHub** khi công bố điều chỉnh rate limits); (3) **Change Process — Chiến lược Versioning & Evolution**; và (4) **Deprecation & Sunsetting**.',
          'Ở khối thứ 3, sách phân tích sâu **4 chiến lược Versioning & Evolution** để kiến trúc sư chọn đúng công cụ theo quy mô sản phẩm:',
        ],
        bullets: [
          '1. Global Versioning (URI `/v1/`, Query `?version=1`, hoặc Custom Header): Dễ nhận diện trên URL nhưng gây phân mảnh toàn hệ thống. **Anti-pattern phổ biến nhất:** *hardcode `/v1/` ngay trong base URL từ ngày đầu tiên* khiến tổ chức gánh nợ kỹ thuật khổng lồ phải nhân bản toàn bộ API lên `/v2/` ngay cả khi chỉ duy nhất 1 endpoint thay đổi!',
          '2. Resource-based Versioning: Đánh phiên bản riêng lẻ từng tài nguyên qua URI hoặc Content Negotiation (`Accept: application/vnd.magicitems.v2+json`) — linh hoạt cao nhưng tăng độ phức tạp quản trị tài liệu và routing.',
          '3. Evolution-only Approach (Continuous Evolution): Không dùng số phiên bản mà tiến hóa tương thích ngược vô hạn dựa trên **Postel’s Law** (*"Be conservative in what you send, be liberal in what you accept"*); khi buộc phải phá vỡ ngữ nghĩa hoàn toàn thì tạo một **new resource variant** song song (vd `/products` thay thế `/catalog`).',
          '4. Hybrid Model (Case Study **Stripe**): Kết hợp tinh hoa cả hai thế giới — liên tục phát hành các cập nhật non-breaking hàng tháng, song song gom các thay đổi breaking lớn vào các **major release định kỳ 6 tháng có tên riêng dễ nhớ** (vd **Acacia release**) đi kèm bộ SDK đồng bộ chặt theo đúng ngày phiên bản.',
        ],
        patternVsAntiPattern: {
          pattern:
            'Ưu tiên Evolution-only (non-breaking) làm mặc định; khi cần thay đổi lớn ở quy mô nền tảng thì gom theo chu kỳ định kỳ rõ ràng kiểu Stripe Hybrid kèm SDK pin version.',
          antiPattern:
            'Hardcode `/v1/` vào mọi URL ngay từ v1 rồi mỗi năm tung `/v2/`, `/v3/` toàn cục khiến khách hàng kiệt sức vì phải viết lại tích hợp liên tục.',
        },
      },
      {
        id: '13.3',
        heading: '13.3 Dual-Channel Deprecation (`RFC 8594`), 5 Chiến lược Migration & Case Study Apideck (2025)',
        paragraphs: [
          'Để một lộ trình khai tử không bao giờ làm khách hàng bị bất ngờ, kiến trúc sư triển khai mô hình **Dual-Channel Signaling (Tín hiệu kênh kép)** kết hợp nguyên tắc **Deprecate Narrowest Viable Unit** — chỉ đánh dấu lỗi thời đúng một trường JSON hoặc một query parameter cụ thể thay vì khai tử cả endpoint nếu không thực sự cần thiết.',
          'Khi soạn tài liệu chuyển đổi, sách đúc kết **5 chiến lược hướng dẫn migration vàng**: (1) Thông báo đa kênh chủ động và sớm; (2) Viết hướng dẫn từng bước rõ ràng, có ví dụ before/after dành cho ***"một lập trình viên mệt mỏi vào lúc 5 giờ chiều thứ Sáu"***; (3) Liên hệ cá nhân hóa trực tiếp với các khách hàng trọng yếu vẫn còn traffic cũ; (4) Mở kênh hỗ trợ phản hồi nhanh; và (5) Giữ giọng điệu đồng cảm, tôn trọng thời gian của developer.',
        ],
        bullets: [
          'Kênh 1 — Runtime HTTP Headers (phát hiện tự động tại tầng mạng/monitoring): **`Deprecation: true`**, **`Sunset`** theo chuẩn **`RFC 8594`** (ngày giờ chính xác ngừng phục vụ), và **`Link`** (`rel="sunset"` hoặc `rel="successor-version"` trỏ thẳng tới migration guide).',
          'Kênh 2 — Static / DX Channels (phát hiện sớm lúc lập trình): Gắn `deprecated: true` trong OpenAPI spec, chú thích `@deprecated` trong SDK để IDE gạch ngang cảnh báo tức thì, cộng Changelog, email thông báo và banner trên Developer Dashboard.',
        ],
        caseStudyBox:
          'Case Study thực tế — Apideck (2025) chuyển đổi Speakeasy SDK (6 bước): (1) Phân tích usage telemetry để biết chính xác khách nào đang dùng phiên bản cũ; (2) Thông báo sớm nhiều tháng; (3) Cung cấp migration guide chi tiết từng dòng code cho "dev 5 P.M. Friday"; (4) Hỗ trợ kỹ thuật 1-1 cho đối tác lớn; (5) Theo dõi biểu đồ giảm traffic cũ theo thời gian thực; và (6) Chỉ kích hoạt sunset an toàn khi lưu lượng cũ về ngưỡng gần 0.',
      },
      {
        id: '13.4',
        heading: '13.4 Capstone Cuối Sách: Magic Items Store Migration (`/catalog` → `/products` → `410 Gone`)',
        paragraphs: [
          'Bản Capstone khép lại toàn bộ hành trình 13 chương đưa **Magic Items Store** vượt qua **3 khoản nợ kỹ thuật đời đầu** điển hình của mọi startup tăng trưởng nóng: (1) Đặt tên endpoint `/catalog` lẫn lộn cả sản phẩm lẫn banner quảng cáo & promotion; (2) Trộn lẫn `camelCase` và `snake_case` trong payload; và (3) Thói quen cập nhật ad hoc không quy trình.',
          'Đội kiến trúc ban hành chính sách quản trị gồm **3 nguyên tắc bất biến** (*Backward compatibility first*, *Consistent extension rules*, *Transparent deprecation*), tạo resource mới tinh gọn `/products` chạy song song `/catalog`, mở chu kỳ ân hạn **6 tháng** với đầy đủ Dual-Channel headers (`Deprecation`, `Sunset`, `Link`), và vào đúng ngày khai tử chính thức chuyển `/catalog` sang trả mã **`410 Gone`** (kèm `RFC 9457` chỉ đường sang `/products`) thay vì `404 Not Found` mơ hồ.',
        ],
        codeSnippet: {
          language: 'http',
          title: 'Capstone Magic Items Store: Giai đoạn Ân hạn 6 tháng (RFC 8594) → Khai tử chính thức `410 Gone`',
          code: `# 1) TRONG 6 THÁNG ÂN HẠN — GET /catalog vẫn trả 200 OK kèm Dual-Channel Headers
HTTP/1.1 200 OK
Content-Type: application/json
Deprecation: true
Sunset: Wed, 01 Oct 2026 00:00:00 GMT
Link: <https://api.magicstore.io/products>; rel="successor-version",
      <https://docs.magicstore.io/migrations/catalog-to-products>; rel="sunset"

# 2) SAU NGÀY SUNSET — Trả 410 Gone chuẩn RFC 9457 (dứt khoát & có hướng dẫn)
HTTP/1.1 410 Gone
Content-Type: application/problem+json

{
  "type": "https://api.magicstore.io/problems/endpoint-retired",
  "title": "Endpoint Permanently Retired",
  "status": 410,
  "detail": "The /catalog endpoint was retired on 2026-10-01. Please migrate to /products.",
  "successor": "/products",
  "migration_guide": "https://docs.magicstore.io/migrations/catalog-to-products"
}`,
        },
      },
    ],
    architectWarning:
      'Đừng bao giờ tắt đột ngột một endpoint bằng `404 Not Found` không lời giải thích — đó là cách phá hủy uy tín sản phẩm nhanh nhất. Luôn báo trước qua Dual-Channel Signaling (`Deprecation` + `RFC 8594 Sunset` + `Link`) và kết thúc vòng đời bằng `410 Gone` kèm đường dẫn di cư rõ ràng.',
    recommendedLabId: 8,
  },
];
