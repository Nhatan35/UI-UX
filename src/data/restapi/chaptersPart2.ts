import type { RestApiChapter } from '../../types/curriculum';

export const RESTAPI_CHAPTERS_PART2: RestApiChapter[] = [
  {
    id: 5,
    partNumber: 2,
    partTitle: 'Part 2: The Wizard’s Grimoire — Nền tảng REST, Mô hình miền & Contract',
    title: 'Comparing and Choosing the Right API Style',
    vietnameseTitle: '4 Họ API Style, AsyncAPI 3.0, Khung Quyết định 8 Chiều & Kiến trúc Lai',
    pages: 'PDF pp. 137–168',
    readingMinutes: 15,
    rfcBadges: ['AsyncAPI 3.0'],
    objectives: [
      'Phân tích sâu 4 họ API Style (Function-based, Resource-based, Query-based, Event-based) kèm số liệu thị phần thực tế từ Postman State of the API 2023.',
      'Đọc và viết được đặc tả AsyncAPI 3.0.0 chuẩn cho kiến trúc Event-Driven (channels, operations, messages).',
      'Áp dụng Decision Framework 8 chiều (bao gồm Intelligent Agents, Sparse Fieldsets, Content Negotiation và Dead Letter Queues) để chọn đúng style.',
      'Thiết kế kiến trúc lai (Mixing Styles) kết hợp sức mạnh của REST, GraphQL và Webhooks/EDA trong hệ thống thương mại điện tử thực tế.',
    ],
    summary:
      'Không có một API style duy nhất thống trị mọi bài toán. Chương 5 đặt REST lên bàn cân khách quan cùng RPC/gRPC/SOAP, GraphQL và Event-Driven (AsyncAPI 3.0), cung cấp khung đánh giá 8 chiều có hệ thống và chỉ ra cách các kiến trúc hiện đại pha trộn khéo léo nhiều phong cách trong cùng một sản phẩm.',
    sections: [
      {
        id: '5.1',
        heading: '5.1 4 Họ API Style Families & Số liệu Postman State of the API 2023',
        paragraphs: [
          'Hệ sinh thái API hiện đại được phân thành 4 họ phong cách kiến trúc (API Style Families) dựa trên đơn vị trừu tượng trung tâm — từ lời gọi hàm (Function), tài nguyên (Resource), truy vấn đồ thị (Query) cho đến dòng sự kiện bất đồng bộ (Event):',
        ],
        bullets: [
          '1. Function-based (`RPC`, `SOAP`, `gRPC`): Tập trung vào *actions* (lời gọi thủ tục từ xa). **gRPC** chạy trên HTTP/2 + Protocol Buffers cho hiệu năng cực cao giữa các microservices nội bộ nhưng đánh đổi bằng *tight coupling*, learning curve cao và độ trưởng thành tooling trình duyệt thấp. **SOAP** (XML/WSDL) nặng nề, ngày nay chủ yếu tồn tại để bảo trì hệ thống ngân hàng/bảo hiểm legacy.',
          '2. Resource-based (`REST` — **86% thị phần** theo Postman 2023, `OData`): Tập trung thao tác trên *resources* qua URI và HTTP verbs chuẩn. Nhờ tính **stateless**, tận dụng tối đa **HTTP native caching** (CDN/Proxy) và hỗ trợ **HATEOAS**, REST đạt cấp độ trưởng thành và độ phổ cập cao nhất cho public/partner APIs.',
          '3. Query-based (`GraphQL` — **29% thị phần**): Cho phép client chỉ định chính xác từng trường dữ liệu và các quan hệ lồng nhau trong một request duy nhất, giải quyết triệt để *over-fetching* và *under-fetching* (rất mạnh cho Mobile App, SPA, CMS). Đánh đổi: phá vỡ HTTP native caching theo URL, phức tạp hóa rate limiting & bảo mật độ sâu truy vấn (query depth attack), và không có hypermedia controls.',
          '4. Event-based (`Webhooks`, `WebSockets`, `EDA` với `Kafka`/`RabbitMQ`/`AWS SNS-SQS`): Đẩy thông báo bất đồng bộ hoặc giao tiếp real-time hai chiều mà không cần client polling liên tục. Chuẩn công nghiệp để đặc tả hợp đồng sự kiện là **AsyncAPI 3.0.0**.',
        ],
      },
      {
        id: '5.2',
        heading: '5.2 Chuẩn hóa Event-Driven Architecture với AsyncAPI 3.0.0',
        paragraphs: [
          'Nếu OpenAPI là chuẩn hợp đồng vàng cho REST thì **AsyncAPI 3.0.0** (nơi đồng tác giả Samir Amzani là thành viên Technical Steering Committee) đóng vai trò tương đương cho hệ thống Event-Driven (Kafka, RabbitMQ, WebSockets, MQTT).',
          'Trong AsyncAPI 3.0.0, cấu trúc tách bạch rõ ràng giữa `channels` (kênh truyền/topic), `operations` (hành động `send` hoặc `receive` gắn với channel) và `messages` (schema payload sự kiện) giúp nhiều dịch vụ tái sử dụng cùng định nghĩa kênh mà không bị trùng lặp.',
        ],
        codeSnippet: {
          language: 'yaml',
          title: 'Đặc tả AsyncAPI 3.0.0 cho Account Service (channels, operations, messages)',
          code: `asyncapi: 3.0.0
info:
  title: Account Service
  version: 1.0.0
  description: Event-driven API phát thông báo khi tài khoản người dùng mới được đăng ký.
channels:
  userSignedup:
    address: user/signedup
    messages:
      UserSignedUp:
        $ref: '#/components/messages/UserSignedUp'
operations:
  sendUserSignedup:
    action: send
    channel:
      $ref: '#/channels/userSignedup'
    messages:
      - $ref: '#/channels/userSignedup/messages/UserSignedUp'
components:
  messages:
    UserSignedUp:
      name: UserSignedUp
      contentType: application/json
      payload:
        type: object
        required: [userId, email]
        properties:
          userId:
            type: string
            format: uuid
          email:
            type: string
            format: email
          displayName:
            type: string`,
        },
      },
      {
        id: '5.3',
        heading: '5.3 Decision Framework 8 Chiều: Từ Intelligent Agents đến DLQs',
        paragraphs: [
          'Để chọn API style dựa trên bằng chứng kỹ thuật thay vì cảm tính hay chạy theo trào lưu, các tác giả đề xuất **Decision Framework 8 chiều**. Điểm đáng chú ý là framework này giải quyết luôn cách tối ưu REST khi dữ liệu phức tạp (không nhất thiết phải bỏ REST sang GraphQL ngay lập tức) và tính đến nhóm consumer mới là **Intelligent Agents (IAs / AI Agents)**.',
        ],
        bullets: [
          '1. Business Requirements: Cần chuẩn hóa mở rộng cho đối tác bên ngoài (REST) hay tối ưu màn hình UI thay đổi nhanh (GraphQL)?',
          '2. Loại Consumers (bao gồm **Intelligent Agents / IAs**): Trình duyệt/đối tác truyền thống và AI Agents tự khám phá hưởng lợi lớn từ REST + Hypermedia; dịch vụ nội bộ băng thông lớn hợp gRPC.',
          '3. Latency: Yêu cầu độ trễ siêu thấp nội bộ ưu tiên gRPC (binary Protobuf); giao tiếp tức thời hai chiều chọn WebSockets.',
          '4. Sync vs. Async: Yêu cầu phản hồi ngay lập tức dùng REST/gRPC/GraphQL; tác vụ dài hạn hoặc luồng thông báo đẩy dùng Event-based/Webhooks.',
          '5. Data Complexity: Khi REST gặp bài toán payload cồng kềnh, hãy áp dụng **Sparse Fieldsets** (`GET /items?fields=id,name,price`) và **Content Negotiation** (cả *proactive* qua header `Accept` lẫn *reactive* qua `300 Multiple Choices` / `406 Not Acceptable`) trước khi nhảy sang GraphQL.',
          '6. Coupling: REST (đặc biệt ở mức Hypermedia) đạt loose coupling cao nhất; gRPC tạo tight coupling theo file `.proto`.',
          '7. Scalability: REST tận dụng tầng HTTP/CDN caching cực tốt cho workload đọc nhiều; EDA phân tán tải đỉnh (load leveling) qua message broker.',
          '8. DX & Xử lý lỗi: REST có mã trạng thái HTTP trực quan; với Event-based, bắt buộc thiết kế cơ chế retry + **Dead Letter Queues (DLQs)** để cô lập và xử lý lại các message lỗi mà không làm tắc toàn bộ queue.',
        ],
        patternVsAntiPattern: {
          pattern:
            'Dùng Sparse Fieldsets (`?fields=...`) và Content Negotiation để tinh gọn REST payload khi mobile cần tiết kiệm băng thông, chỉ đưa GraphQL vào khi bài toán đồ thị dữ liệu thực sự phức tạp.',
          antiPattern:
            'Áp đặt duy nhất một style (vd ép toàn công ty dùng GraphQL cho cả webhook, upload file lẫn backend-to-backend) hoặc bỏ qua Dead Letter Queue (DLQ) trong hệ thống Event-Driven khiến mất dữ liệu ngầm.',
        },
      },
      {
        id: '5.4',
        heading: '5.4 Mixing Styles: Kiến trúc Lai trong Hệ thống E-Commerce Hiện đại',
        paragraphs: [
          'Trong thực chiến production, các nền tảng quy mô lớn hiếm khi cực đoan chỉ chọn một phong cách duy nhất. Chiến lược tối ưu là **Mixing Styles** — đặt mỗi API style vào đúng phân khúc nơi nó phát huy thế mạnh vượt trội nhất trong cùng một hệ sinh thái sản phẩm.',
        ],
        bullets: [
          'REST cho lõi nghiệp vụ & tích hợp đối tác: Quản lý đơn hàng, giỏ hàng, thanh toán Checkout, quản trị tồn kho — nơi cần tính chuẩn hóa cao, bảo mật rõ ràng, idempotency và tận dụng HTTP caching.',
          'GraphQL cho tầng tổng hợp giao diện (BFF / Storefront): Tải trang chi tiết sản phẩm gồm thông tin hàng + đánh giá + gợi ý liên quan + giá khuyến mãi trong một lượt truy vấn cho Mobile App và Web SPA.',
          'Webhooks & Event-Driven (Kafka / RabbitMQ / AsyncAPI): Bắn thông báo trạng thái đơn hàng, xác nhận thanh toán từ cổng Payment Gateway và đồng bộ dữ liệu bất đồng bộ giữa Kho hàng, Vận chuyển và Kế toán.',
        ],
        caseStudyBox:
          'Kiến trúc Lai E-Commerce: Thay vì tranh cãi "REST hay GraphQL tốt hơn", kiến trúc sư dùng REST cho các Domain APIs bền vững, đặt một lớp GraphQL BFF phục vụ trải nghiệm UI đa thiết bị khi cần thiết, và dùng Webhooks/AsyncAPI cho mọi sự kiện bất đồng bộ.',
      },
    ],
    architectWarning:
      'Đừng triển khai Event-Driven API mà thiếu hợp đồng AsyncAPI và cơ chế Dead Letter Queue (DLQ); cũng đừng bỏ REST sang GraphQL chỉ vì payload hơi lớn trước khi thử Sparse Fieldsets và HTTP Caching.',
    recommendedLabId: 3,
    crossLink: {
      label: 'Track 5 Ch.3: gRPC, SOAP, REST & GraphQL',
      targetHash: '#/backend/chapter/3',
    },
  },
  {
    id: 6,
    partNumber: 2,
    partTitle: 'Part 2: The Wizard’s Grimoire — Nền tảng REST, Mô hình miền & Contract',
    title: 'REST Design Constraints and Maturity Models',
    vietnameseTitle: 'HTTP/1.1–3 (QUIC), PATCH RFC 6902/7396, 6 Ràng buộc Fielding & RMM/WADMM',
    pages: 'PDF pp. 169–202',
    readingMinutes: 17,
    rfcBadges: ['HTTP/3 QUIC', 'RFC 6902', 'RFC 7396'],
    diagram: 'api-maturity-matrix',
    objectives: [
      'Nắm vững nền tảng HTTP (6 đặc tính, URI 5 phần, status codes, 7 methods & idempotency) và hiểu vì sao nâng cấp lên HTTP/2 & HTTP/3 (QUIC) không đòi hỏi đổi thiết kế REST API.',
      'Phân biệt chính xác 2 chuẩn cập nhật một phần PATCH: RFC 6902 (JSON Patch) vs. RFC 7396 (JSON Merge Patch) và điều kiện đạt idempotency.',
      'Giải mã trọn vẹn 6 ràng buộc kiến trúc REST của Roy Fielding (2000), đặc biệt vai trò cốt lõi của HATEOAS đối với AI Agents.',
      'Đánh giá API trên cả 2 thước đo Richardson Maturity Model (RMM L0–L3) và Mike Amundsen WADMM (L0–L3), kèm lộ trình 5 bước nâng cấp từng phần.',
    ],
    summary:
      'Chương 6 đưa bạn về đúng bản chất gốc của REST theo luận án tiến sĩ năm 2000 của Roy Fielding. Từ tầng vận chuyển HTTP/3 QUIC, sự khác biệt sống còn giữa JSON Patch (RFC 6902) và JSON Merge Patch (RFC 7396), đến hai thang đo trưởng thành RMM và WADMM — đây là bộ công cụ chuẩn mực để phân biệt một RESTful API thực thụ với một API "giả REST" (REST-ish).',
    sections: [
      {
        id: '6.1',
        heading: '6.1 Nền tảng HTTP/1.1–2–3 (QUIC), Cấu trúc URI 5 Phần & 7 HTTP Methods',
        paragraphs: [
          'REST tận dụng trọn vẹn sức mạnh của giao thức HTTP với 6 đặc tính nền tảng (client-server, stateless, extensible, connectionless/persistent, media-independent, human-readable headers). Một **URI chuẩn gồm 5 thành phần**: `scheme` (`https`), `authority` (`api.magicstore.io:443`), `path` (`/v1/potions/42`), `query` (`?currency=EUR`), và `fragment` (`#ingredients` — xử lý phía client).',
          'Về mã trạng thái HTTP: REST sử dụng 4 nhóm `2xx` (thành công), `3xx` (điều hướng/cache), `4xx` (lỗi phía client) và `5xx` (lỗi phía server) — lưu ý nhóm `1xx` (Informational) **không được dùng trong REST API**. 7 HTTP methods chuẩn chia rõ tính **Idempotency** (gọi 1 lần hay N lần cho cùng trạng thái tài nguyên): `GET`, `HEAD`, `OPTIONS` (Safe & Idempotent); `PUT`, `DELETE` (Idempotent nhưng không Safe); `POST` (không Safe, không Idempotent); và `PATCH` (phụ thuộc cách thiết kế).',
          'Về tiến hóa tầng vận chuyển: **HTTP/2** bổ sung *binary framing*, *multiplexing* (nhiều stream song song trên 1 TCP connection), *HPACK header compression* và *server push*. **HTTP/3** thay TCP bằng giao thức **QUIC chạy trên UDP**, loại bỏ head-of-line blocking cấp TCP, rút ngắn bắt tay kết nối (0-RTT/1-RTT) và chống mất gói (packet loss) vượt trội trên mạng di động. **Điểm quan trọng nhất:** Nâng cấp từ HTTP/1.1 lên HTTP/2 hoặc HTTP/3 **không đòi hỏi bất kỳ thay đổi nào đối với thiết kế REST API** — mọi cải tiến đều do hạ tầng server/CDN/network xử lý trong suốt.',
        ],
        bullets: [
          'Safe vs. Idempotent: Mọi Safe method (`GET`, `HEAD`, `OPTIONS`) đều đương nhiên Idempotent; `DELETE` idempotent về mặt trạng thái tài nguyên (xóa xong thì tài nguyên không còn, dù lần gọi thứ 2 có thể trả `404`).',
          'HTTP/3 (QUIC): Rất lý tưởng cho Mobile API chuyển đổi liên tục giữa Wi-Fi và 4G/5G nhờ Connection Migration, trong khi hợp đồng OpenAPI giữ nguyên 100%.',
        ],
      },
      {
        id: '6.2',
        heading: '6.2 Chuyên sâu `PATCH`: RFC 6902 (JSON Patch) vs. RFC 7396 (JSON Merge Patch)',
        paragraphs: [
          'Khác với `PUT` đòi hỏi gửi lại toàn bộ biểu diễn tài nguyên (full replacement), `PATCH` cho phép cập nhật từng phần. Tuy nhiên, nếu dùng `PATCH` tùy tiện không theo chuẩn, bạn sẽ gặp hàng loạt lỗi mờ ám về xóa trường `null`, sửa phần tử mảng và mất tính idempotency. Sách phân tích chi tiết 2 chuẩn RFC chính thức cho `PATCH`:',
        ],
        bullets: [
          '**RFC 6902 — JSON Patch (`Content-Type: application/json-patch+json`):** Gửi một mảng các phép toán nguyên tử gồm `add`, `remove`, `replace`, `move`, `copy`, `test`. Mặc định **không idempotent** (ví dụ lệnh `add` vào cuối mảng `/-` chạy 2 lần sẽ chèn 2 phần tử), nhưng **có thể biến thành idempotent** bằng cách đặt trước phép toán `test` kiểm tra giá trị/phiên bản hiện tại kết hợp chỉ số mảng tường minh.',
          '**RFC 7396 — JSON Merge Patch (`Content-Type: application/merge-patch+json`):** Gửi một object JSON chỉ chứa các trường cần đổi; **tự nhiên idempotent** và cực dễ đọc. Quy ước đặc biệt: gán giá trị `null` nghĩa là **XÓA (delete) trường đó** khỏi tài nguyên. Hạn chế cố hữu: không thể gán giá trị `null` thực sự cho một trường, và không thể sửa từng phần tử trong mảng (buộc phải gửi thay thế toàn bộ mảng).',
        ],
        codeSnippet: {
          language: 'json',
          title: 'So sánh RFC 6902 (JSON Patch có `test` idempotent) vs. RFC 7396 (JSON Merge Patch)',
          code: `// 1) RFC 6902 — Content-Type: application/json-patch+json
// Dùng "test" đảm bảo điều kiện tiên quyết → an toàn & idempotent!
[
  { "op": "test", "path": "/price", "value": 49.99 },
  { "op": "replace", "path": "/price", "value": 39.99 },
  { "op": "remove", "path": "/tags/1" }
]

// 2) RFC 7396 — Content-Type: application/merge-patch+json
// Tự nhiên idempotent; đặt "discount_code": null sẽ XÓA trường này khỏi object!
{
  "price": 39.99,
  "discount_code": null
}`,
        },
        patternVsAntiPattern: {
          pattern:
            'Chọn RFC 7396 (Merge Patch) cho cập nhật object phẳng đơn giản, và chọn RFC 6902 (JSON Patch kèm `test`) khi cần thao tác chính xác trên mảng hoặc yêu cầu kiểm tra điều kiện lạc quan (optimistic concurrency).',
          antiPattern:
            'Dùng `PATCH` với `application/json` tự chế mà không quy định rõ ý nghĩa của giá trị `null` (xóa trường hay bỏ qua?) hoặc dùng `PUT` chỉ để sửa 1 trường duy nhất.',
        },
      },
      {
        id: '6.3',
        heading: '6.3 6 Ràng buộc REST của Roy Fielding (2000) & Hộp chuyên đề "HATEOAS and AI"',
        paragraphs: [
          'Để một kiến trúc được gọi là RESTful theo định nghĩa học thuật chuẩn mực của Roy Fielding, nó phải thỏa mãn 5 ràng buộc bắt buộc và 1 ràng buộc tùy chọn:',
          'Đặc biệt, sách dành hẳn hộp chuyên đề **"HATEOAS and AI"** để giải đáp câu hỏi nóng nhất năm 2025: Vì sao HATEOAS từng bị nhiều developer bỏ qua suốt 15 năm nay lại trở thành yếu tố sống còn trong kỷ nguyên AI? Câu trả lời nằm ở cách **Autonomous AI Agents** vận hành: con người có thể đọc docs và nhớ quy trình ngầm trong đầu, còn AI Agent cần API tự mô tả các đường dẫn và hành động hợp lệ tiếp theo ngay trong response để tự khám phá (self-discovery) mà không bị ảo giác (hallucinate) gọi sai endpoint.',
        ],
        bullets: [
          '1. Client-Server: Tách biệt mối quan tâm giữa giao diện người dùng (Client) và lưu trữ/xử lý dữ liệu (Server) để tiến hóa độc lập.',
          '2. Stateless: Mọi request từ client phải chứa đầy đủ ngữ cảnh để server hiểu và xử lý (token, tham số), server không giữ session state của client giữa các request.',
          '3. Cacheable: Response phải khai báo tường minh khả năng lưu đệm qua `Cache-Control`, `ETag` và `Last-Modified` để giảm tải server và tăng tốc độ phản hồi.',
          '4. Uniform Interface: Ràng buộc cốt lõi làm nên bản sắc REST gồm 4 nhánh nhỏ — định danh tài nguyên (URI), thao tác qua biểu diễn (representations), thông điệp tự mô tả (self-descriptive messages), và **HATEOAS** (Hypermedia as the Engine of Application State).',
          '5. Layered System: Client không cần biết đang nói chuyện trực tiếp với origin server hay qua chuỗi Load Balancer, API Gateway, CDN và WAF ở giữa.',
          '6. Code on Demand (Tùy chọn): Server có thể tạm thời mở rộng chức năng client bằng cách gửi mã thực thi (như JavaScript) về chạy tại client.',
        ],
      },
      {
        id: '6.4',
        heading: '6.4 2 Mô hình Trưởng thành (RMM & Amundsen WADMM) & Lộ trình 5 Bước Nâng cấp',
        paragraphs: [
          'Để định vị chính xác mức độ trưởng thành của một Web API, kiến trúc sư kết hợp hai mô hình bổ trợ nhau: **Richardson Maturity Model (RMM)** đo chiều sâu kỹ thuật giao thức HTTP, còn **Mike Amundsen’s Web API Design Maturity Model (WADMM)** đo chiều sâu tư duy thiết kế miền và trải nghiệm nghiệp vụ.',
        ],
        bullets: [
          'Richardson Maturity Model (RMM): **L0** Swamp of POX (1 endpoint duy nhất gửi mọi lệnh kiểu RPC, vd `POST /api`) → **L1** Resources (tách thành nhiều URI tài nguyên nhưng vẫn dùng mỗi `POST`) → **L2** HTTP Verbs & Status Codes (dùng chuẩn `GET/POST/PUT/DELETE` và mã `200/201/404` — phần lớn API thực tế dừng ở mức "REST-ish" này) → **L3** Hypermedia Controls (HATEOAS — theo Roy Fielding, chỉ L3 mới là REST thực thụ).',
          'Mike Amundsen’s WADMM: **L0** Database-centric (ánh xạ thô từng bảng DB) → **L1** Object-centric (ánh xạ các class nội bộ) → **L2** Resource-centric (mô hình hóa tài nguyên miền sạch sẽ) → **L3** Affordance-centric (tập trung vào hành động nghiệp vụ và ngữ cảnh mục tiêu của người dùng/AI).',
          'Lộ trình 5 bước nâng cấp Maturity thực dụng: (1) Đánh giá hiện trạng trên cả RMM & WADMM → (2) Xác định mức đích phù hợp bài toán & ROI (không ép mọi API nội bộ lên L3 ngay lập tức) → (3) Lập kế hoạch chuyển đổi từng pha → (4) Triển khai tăng dần (*Pha 1:* bổ sung `_links` nhẹ vào các high-traffic endpoints; *Pha 2:* deprecate dần các endpoint RPC cũ kiểu `/getOrder`) → (5) Giám sát metrics adoption & lặp lại.',
        ],
        caseStudyBox:
          'Nâng cấp Maturity an toàn: Đừng đập đi xây lại toàn bộ hệ thống từ RMM L1 lên L3 trong một đợt. Hãy ưu tiên bổ sung siêu liên kết `_links` vào các tài nguyên lưu lượng lớn nhất trước (Pha 1), đo phản hồi developer, rồi mới thu hồi dần các endpoint kiểu RPC như `POST /getOrder` (Pha 2).',
      },
    ],
    architectWarning:
      'Gọi một API chỉ dừng ở RMM Level 2 là "RESTful" về mặt học thuật là chưa chính xác — đó mới là "REST-ish". Tuy nhiên, hãy nâng cấp lên Level 3 (HATEOAS) theo lộ trình có tính toán ROI thay vì áp đặt mù quáng.',
    recommendedLabId: 3,
  },
  {
    id: 7,
    partNumber: 2,
    partTitle: 'Part 2: The Wizard’s Grimoire — Nền tảng REST, Mô hình miền & Contract',
    title: 'Constructing an API Design Domain Model',
    vietnameseTitle: 'API Modeling vs. Design, Minimal Surface (YAGNI) & Quy trình 6 Bước Magic Items Store',
    pages: 'PDF pp. 203–241',
    readingMinutes: 15,
    rfcBadges: ['YAGNI', 'JSON Schema'],
    objectives: [
      'Phân biệt rạch ròi API Modeling (tầng khái niệm/nghiệp vụ) với API Design (tầng đặc tả kỹ thuật), cùng vai trò của API Profiles và Logical vs. Physical Models.',
      'Áp dụng kỷ luật Minimal API Surface Principle & YAGNI (lấy cảm hứng từ Adidas API Guidelines) để chống phình payload và lỗ hổng Excessive Data Exposure.',
      'Thực hành thành thạo quy trình 6 bước DDD Domain Modeling xuyên suốt cho Magic Items Store từ thu thập Ubiquitous Language đến biên dịch OpenAPI 3.0.',
    ],
    summary:
      'Trước khi gõ từng dòng YAML OpenAPI, bạn cần một bản thiết kế mô hình miền (API Design Domain Model) vững chắc. Chương 7 tách bạch tầng Modeling khỏi tầng Design, khắc sâu nguyên lý tối giản bề mặt API (Minimal API Surface / YAGNI) và hướng dẫn từng bước quy trình 6 bước xây dựng mô hình hoàn chỉnh cho cửa hàng Magic Items Store.',
    sections: [
      {
        id: '7.1',
        heading: '7.1 API Modeling vs. API Design, API Profiles & Logical vs. Physical Models',
        paragraphs: [
          'Nhiều đội nhảy thẳng từ yêu cầu nghiệp vụ sang viết OpenAPI YAML mà bỏ qua bước **API Modeling** — giống như xây nhà mà bỏ qua bản vẽ kiến trúc tổng thể. **API Modeling** hoạt động ở tầng trừu tượng cao hơn để chốt 4 trụ cột cốt lõi: *Data structures* (cấu trúc dữ liệu), *Endpoints* (ranh giới tài nguyên), *Operations* (các hành động hợp lệ) và *Relationships* (mối liên hệ và luồng chuyển trạng thái giữa tài nguyên). Sau khi mô hình đã đồng thuận, **API Design** mới chuyển hóa nó thành đặc tả kỹ thuật chi tiết (OpenAPI, headers, status codes, schema formats).',
          'Để phục vụ nhiều phân khúc người dùng trên cùng một năng lực cốt lõi, kiến trúc sư sử dụng **API Profiles** — gói cấu hình đóng gói đồng bộ SLA, cơ chế Security và Scope dữ liệu cho từng nhóm consumer (vd Public Partner Profile vs. Internal Admin Profile). Đồng thời, luôn tách bạch **Logical Model** (ổn định theo quy luật nghiệp vụ, độc lập công nghệ) khỏi **Physical Model** (chi tiết tối ưu payload, wire format JSON/Protobuf, cấu trúc phân trang thực tế).',
        ],
        bullets: [
          'Logical Model: Bền vững qua nhiều năm vì bản chất nghiệp vụ ít đổi (vd `MagicItem`, `Order`, `Customer`).',
          'Physical Model: Có thể tinh chỉnh để tối ưu hiệu năng truyền tải, định dạng trường hoặc chia tách schema JSON mà không làm méo mô hình nghiệp vụ lõi.',
          'JSON Schema nhập môn: Cầu nối chuẩn hóa giúp chuyển cấu trúc thuộc tính từ Logical Model sang định nghĩa kiểu dữ liệu máy đọc được (machine-readable) ngay trước khi lắp vào OpenAPI.',
        ],
      },
      {
        id: '7.2',
        heading: '7.2 Minimal API Surface Principle & YAGNI (Adidas API Guidelines)',
        paragraphs: [
          'Một trong những nguyên tắc đắt giá nhất chương 7 — lấy cảm hứng trực tiếp từ **Adidas API Guidelines** — là **Minimal API Surface Principle** kết hợp triết lý **YAGNI (You Aren’t Gonna Need It)**. Nguyên tắc này phát biểu: *chỉ phơi bày đúng những endpoints và thuộc tính thực sự cần thiết cho use case hiện tại*.',
          'Lý do sống còn nằm ở tính bất đối xứng của vòng đời API (liên hệ trực tiếp Quy tắc 1 Non-breaking Update ở Chương 3): **thêm một trường mới sau này là non-breaking và gần như miễn phí, nhưng xóa một trường đã lỡ phơi bày là một breaking change cực kỳ đắt đỏ**. Nhồi nhét dư thừa trường dữ liệu không chỉ làm phình băng thông mà còn tạo trực tiếp lỗ hổng **Excessive Data Exposure** (lộ dữ liệu tồn kho nội bộ, thông tin nhà cung cấp).',
        ],
        codeSnippet: {
          language: 'json',
          title: 'Minimal API Surface (4 trường cốt lõi) vs. Over-engineered Payload (Chống Excessive Data Exposure)',
          code: `// ✅ MINIMAL API SURFACE (Đúng nhu cầu hiển thị danh sách sản phẩm)
{
  "id": "wand-001",
  "name": "Wand of Fireballs",
  "price": { "amount": 250.00, "currency": "GOLD" },
  "url": "/products/wand-001"
}

// ❌ OVER-ENGINEERED (Nhồi thừa dữ liệu nội bộ → phình payload & lộ thông tin nhạy cảm!)
{
  "id": "wand-001",
  "name": "Wand of Fireballs",
  "price": { "amount": 250.00, "currency": "GOLD" },
  "stock_quantity": 3,
  "supplier": { "id": "sup-99", "cost_price": 80.00, "warehouse": "Dungeon-B2" },
  "relatedProducts": [ /* 15 object lồng sâu không cần thiết */ ]
}`,
        },
        patternVsAntiPattern: {
          pattern:
            'Khởi đầu với tập thuộc tính tối giản nhất thỏa mãn use case hiện tại (`id`, `name`, `price`, `url`), sẵn sàng mở rộng thêm trường optional khi xuất hiện nhu cầu thực tế được kiểm chứng.',
          antiPattern:
            'Tư duy "cứ trả hết các cột trong bảng DB lên cho chắc, nhỡ sau này frontend cần" — gây phình payload, lộ `cost_price`/`supplier` nội bộ và tự khóa tay khi cần thay đổi backend.',
        },
      },
      {
        id: '7.3',
        heading: '7.3 Quy trình 6 Bước DDD Domain Modeling cho Magic Items Store → OAS 3.0',
        paragraphs: [
          'Chương 7 trình diễn trọn vẹn quy trình 6 bước thực chiến chuyển hóa bài toán kinh doanh **Magic Items Store** từ ý tưởng ban đầu thành bản đặc tả **OpenAPI 3.0** sạch sẽ, nhất quán:',
        ],
        bullets: [
          'Bước 1 — Thu thập Ubiquitous Language từ 5 nguồn: (a) Phỏng vấn stakeholders kinh doanh, (b) Tài liệu nghiệp vụ hiện có, (c) Quan sát quy trình vận hành hiện hữu, (d) Tham vấn Domain Experts, và (e) Phản hồi thực tế từ khách hàng/support.',
          'Bước 2 — Xác định & ưu tiên Use Cases: Tách rạch ròi nhu cầu theo nhóm tác nhân — **Customer** (duyệt vật phẩm, lọc theo độ hiếm/loại phép, đặt hàng, theo dõi trạng thái) và **Admin** (thêm mới vật phẩm, điều chỉnh giá, cập nhật tồn kho, thu hồi vật phẩm bị cấm).',
          'Bước 3 — Ánh xạ REST Verbs + State Machine: Gắn từng use case với HTTP method chuẩn (`GET/POST/PATCH/DELETE`) và vẽ sơ đồ máy trạng thái hợp lệ cho từng thực thể (vd Order: `pending → confirmed → shipped → delivered` hoặc `cancelled`).',
          'Bước 4 — Định nghĩa JSON Schema: Chốt kiểu dữ liệu, định dạng (`uuid`, `date-time`), ràng buộc biên (`minimum`, `enum`) cho các đối tượng lõi (`MagicItem`, `Order`, `Money`).',
          'Bước 5 — Mô hình hóa State Transitions: Chỉ rõ hành động nào được phép kích hoạt ở từng trạng thái để ngăn chuyển trạng thái phi pháp (vd không thể hủy đơn đã `shipped`).',
          'Bước 6 — Biên dịch thành đặc tả OpenAPI 3.0: Lắp ráp toàn bộ paths, schemas, parameters và responses thành file OAS hoàn chỉnh sẵn sàng chạy mock server và review.',
        ],
        caseStudyBox:
          'Magic Items Store Domain Model: Qua 6 bước kỷ luật này, mọi thuật ngữ trong file OpenAPI (`potion`, `wand`, `rarity`, `enchantment_level`) khớp 100% với ngôn ngữ của chủ cửa hàng và bộ phận kho — không còn hiện tượng dịch lệch kiểu `item_tbl_v2` hay `flg_status`.',
      },
    ],
    architectWarning:
      'Mỗi thuộc tính bạn thêm vào API response là một lời hứa dài hạn rất khó rút lại. Khi phân vân có nên thêm một trường "phòng hờ tương lai" hay không, câu trả lời theo YAGNI và Minimal API Surface luôn là KHÔNG.',
    recommendedLabId: 4,
    crossLink: {
      label: 'Track 4 Ch.10: Database Design & Modeling',
      targetHash: '#/db/chapter/10',
    },
  },
  {
    id: 8,
    partNumber: 2,
    partTitle: 'Part 2: The Wizard’s Grimoire — Nền tảng REST, Mô hình miền & Contract',
    title: 'Designing and Managing Effective API Contracts',
    vietnameseTitle: '5 Trụ cột API Contract, SLA4OAI 1.0, Tuân thủ Pháp lý & SSOT CI/CD Repo',
    pages: 'PDF pp. 242–279',
    readingMinutes: 15,
    rfcBadges: ['SLA4OAI 1.0', 'GDPR/PCI'],
    diagram: 'api-4gate-cicd',
    objectives: [
      'Nắm vững 5 thành phần cấu thành một API Contract hoàn chỉnh (từ kỹ thuật đến SLA và pháp lý) cùng cách mở rộng bằng `x-` OpenAPI Extensions.',
      'Dùng các số liệu thực chứng từ Postman 2023 và bài học từ Netflix, Stripe, Shopify, Back Market để thuyết phục tổ chức đầu tư vào Contract-First.',
      'Khai báo cam kết dịch vụ chuẩn máy đọc được bằng SLA4OAI 1.0.0 (`base/free/pro`, `429 Too Many Requests`) và tích hợp yêu cầu GDPR/HIPAA/PCI DSS.',
      'Giải quyết tận gốc bài toán API Sprawl bằng mô hình Single Source of API Truth (SSOT) trên Central API Design Repository kết hợp GitHub Actions (Spectral + Prism).',
    ],
    summary:
      'Một file OpenAPI chỉ mô tả mỗi URL và JSON là chưa đủ để trở thành bản hợp đồng doanh nghiệp thực thụ. Chương 8 mở rộng khái niệm API Contract ra đủ 5 trụ cột (bao gồm SLA4OAI và tuân thủ pháp lý GDPR/PCI DSS), chứng minh ROI bằng số liệu thực tế và thiết lập quy trình quản trị tập trung SSOT tự động hóa bằng CI/CD để xóa sổ API Sprawl.',
    sections: [
      {
        id: '8.1',
        heading: '8.1 5 Thành phần của API Contract, `x-` Extensions & Tác động Kinh doanh (Postman 2023)',
        paragraphs: [
          'API Contract là bản cam kết chính thức giữa nhà cung cấp (Provider) và người tiêu thụ (Consumer). Thay vì chỉ dừng ở đặc tả kỹ thuật, một API Contract cấp doanh nghiệp gồm trọn vẹn **5 trụ cột**: (1) **Endpoints** (đường dẫn, HTTP methods, parameters); (2) **Data Models / Schemas** (cấu trúc payload & ràng buộc kiểm định); (3) **Security** (cơ chế xác thực, scopes, mã hóa); (4) **Business Commitments** (SLA uptime, gói cước Plans, rate limits, quotas); và (5) **Legal / Compliance** (điều khoản sử dụng, bản quyền, tuân thủ quy định bảo vệ dữ liệu).',
          'Khi cần bổ sung siêu dữ liệu đặc thù doanh nghiệp mà đặc tả OpenAPI lõi chưa có (như mã chủ sở hữu team, phân loại độ nhạy dữ liệu PII, hoặc cấu hình SLA/Gateway), OpenAPI hỗ trợ cơ chế mở rộng chính thức thông qua **Specification Extensions bắt đầu bằng tiền tố `x-`** (vd `x-owner-team`, `x-data-classification`, `x-sla`).',
        ],
        bullets: [
          'Số liệu thực chứng từ báo cáo **Postman State of the API 2023** khi tổ chức áp dụng chuẩn mực API Contract-First:',
          '**+70%** tốc độ đưa sản phẩm ra thị trường (Time-to-Market — TTM) nhờ phát triển song song frontend/backend.',
          '**-65%** sự cố phát sinh trên môi trường production nhờ chặn lệch hợp đồng ngay từ trước khi deploy.',
          '**-55%** sự cố bảo mật nhờ áp dụng kiểm tra security schema và policy-as-code đồng bộ.',
          '**-60%** thời gian onboarding lập trình viên mới nhờ tài liệu luôn chính xác tuyệt đối với runtime.',
        ],
        caseStudyBox:
          'Thực chứng doanh nghiệp đầu ngành: Netflix, Stripe, Shopify, Twilio, Adidas, Spotify và Back Market đều đặt API Contracts làm xương sống cho quy mô kỹ thuật của mình — giúp hàng trăm nhóm kỹ sư độc lập phát hành thay đổi mỗi ngày mà không phá vỡ trải nghiệm đối tác toàn cầu.',
      },
      {
        id: '8.2',
        heading: '8.2 Cam kết Kinh doanh với SLA4OAI 1.0.0 & Ràng buộc Pháp lý (GDPR, HIPAA, PCI DSS)',
        paragraphs: [
          'Thay vì viết các cam kết hạn mức gọi API nằm rời rạc trong hợp đồng PDF khiến API Gateway phải cấu hình tay đầy sai sót, chuẩn mở **SLA4OAI 1.0.0** (Service Level Agreement for OpenAPI) cho phép định nghĩa các gói `base`, `free`, `pro` (kèm rate limits, quotas, chi phí và chính sách phản hồi **`429 Too Many Requests`**) dưới dạng YAML máy đọc được, gắn trực tiếp cạnh đặc tả OpenAPI.',
          'Ở trụ cột thứ 5 — **Legal & Compliance** — API Contract phải phản ánh rõ các rào cản pháp lý ngành dọc ngay trong thiết kế: **GDPR** (quyền được lãng quên, tối thiểu hóa dữ liệu cá nhân PII tại châu Âu), **HIPAA** (bảo vệ dữ liệu sức khỏe PHI tại Mỹ), **PCI DSS** (không bao giờ lưu/log số thẻ thanh toán thô trong URL hay response) và liên kết tường minh trường `info.termsOfService` trỏ tới điều khoản pháp lý chính thức.',
        ],
        codeSnippet: {
          language: 'yaml',
          title: 'Khai báo gói dịch vụ chuẩn SLA4OAI 1.0.0 (base / free / pro & 429)',
          code: `sla: 1.0.0
context:
  id: magic-items-store-sla
  type: plans
  api: ./openapi.yaml
metrics:
  requests:
    type: integer
    format: int64
    description: Tổng số lượng HTTP requests
plans:
  free:
    pricing:
      cost: 0
      currency: USD
    rates:
      /products:
        get:
          requests:
            - max: 10
              period: second
    quotas:
      /products:
        get:
          requests:
            - max: 1000
              period: day
  pro:
    pricing:
      cost: 49
      currency: USD
      billing: monthly
    rates:
      /products:
        get:
          requests:
            - max: 100
              period: second
    quotas:
      /products:
        get:
          requests:
            - max: 250000
              period: month
# Khi vượt rate/quota → API Gateway tự động trả HTTP 429 Too Many Requests + Retry-After`,
        },
      },
      {
        id: '8.3',
        heading: '8.3 Xóa sổ API Sprawl bằng SSOT Central API Design Repo & GitHub Actions CI/CD',
        paragraphs: [
          'Cách bền vững nhất để trị tận gốc căn bệnh API Sprawl (đã phân tích ở Chương 1) là thiết lập một **Central API Design Repository** đóng vai trò **Single Source of API Truth (SSOT)** cho toàn tổ chức. Mọi thay đổi hợp đồng API bắt buộc đi qua quy trình Pull Request có review chéo (API Guild / Architecture Review) giống hệt quy trình quản lý mã nguồn.',
          'Kết hợp với **GitHub Actions CI/CD**, ngay khi một Pull Request chỉnh sửa file OpenAPI được mở, pipeline tự động thực thi chuỗi kiểm định và phát hành hoàn toàn khép kín: chạy **Spectral** để lint tuân thủ style guide tổ chức, dựng **Stoplight Prism** để cung cấp mock server & kiểm tra contract validation, sau đó tự động sinh tài liệu cập nhật lên API Portal và đồng bộ cấu hình provisioning (routes, rate limits từ SLA4OAI) thẳng lên API Gateway.',
        ],
        codeSnippet: {
          language: 'yaml',
          title: 'GitHub Actions CI/CD cho Central API Design Repository (Spectral + Prism)',
          code: `name: API Contract Governance Pipeline
on:
  pull_request:
    paths: ['apis/**/*.yaml']

jobs:
  validate-contract:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Lint OpenAPI Style Guide (Spectral)
        run: npx @stoplight/spectral-cli lint apis/magic-store/openapi.yaml --fail-severity=error
      - name: Verify Mock & Contract Boot (Stoplight Prism)
        run: |
          npx @stoplight/prism-cli mock apis/magic-store/openapi.yaml -p 4010 &
          sleep 3
          curl -f http://localhost:4010/products`,
        },
        patternVsAntiPattern: {
          pattern:
            'Quản lý tập trung mọi file OpenAPI + SLA4OAI trong Central API Design Repository làm SSOT, tự động hóa Spectral linting, Prism mocking, portal publishing và API Gateway provisioning qua GitOps CI/CD.',
          antiPattern:
            'Để mỗi đội tự cất file Swagger rời rạc trong từng repo backend hoặc Wiki Confluence, cấu hình rate limit bằng tay trên màn hình Gateway dẫn tới lệch pha giữa docs, code và vận hành.',
        },
      },
    ],
    architectWarning:
      'Một hợp đồng API không được tự động kiểm định trong CI/CD sẽ trở nên lỗi thời chỉ sau vài tuần. Hãy biến API Style Guide và SLA4OAI thành mã kiểm định tự động (Policy-as-Code) tại Central API Design Repo.',
    recommendedLabId: 4,
  },
];
