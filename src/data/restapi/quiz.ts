import type { QuizQuestion } from '../../types/curriculum';

export const RESTAPI_QUIZ: QuizQuestion[] = [
  {
    id: 'api-q1',
    conceptTag: 'Ch.1 • Singular vs. Global Standards',
    question: 'Sự khác biệt cốt lõi giữa Singular Standards (như SCIM) và Global Standards (như HAL hay RFC 9457) trong kiến trúc API là gì?',
    options: [
      {
        id: 'A',
        text: 'Singular Standards chỉ dùng cho API nội bộ, còn Global Standards chỉ dùng cho API công khai.',
        explanation: 'Sai. Cả hai loại chuẩn đều có thể dùng nội bộ hoặc công khai tùy mục tiêu tích hợp.',
      },
      {
        id: 'B',
        text: 'Singular Standards ràng buộc chặt endpoints/schema cho một bài toán cụ thể để đảm bảo tương tác liên thông; Global Standards cung cấp khung định hướng chung toàn tổ chức.',
        explanation: 'Chính xác (Ch.1)! SCIM phải bám sát từng endpoint/schema để interoperable, còn HAL/RFC 9457 định hình chuẩn chung mà không triệt tiêu tính sáng tạo.',
      },
      {
        id: 'C',
        text: 'Global Standards bắt buộc mọi API trong doanh nghiệp phải có cùng cấu trúc payload và URL.',
        explanation: 'Sai. Sách chỉ ra đây chính là anti-pattern: Global Standard quá gò bó sẽ triệt tiêu sáng tạo và không khớp nghiệp vụ.',
      },
      {
        id: 'D',
        text: 'Singular Standards luôn thay thế hoàn toàn OpenAPI Specification.',
        explanation: 'Sai. Singular Standards vẫn được mô tả và kiểm chứng bằng OpenAPI.',
      },
    ],
    correctId: 'B',
  },
  {
    id: 'api-q2',
    conceptTag: 'Ch.1 • 7 Reasons NOT to Build an API',
    question: 'Tình huống nào dưới đây nằm trong "7 lý do KHÔNG nên xây dựng API" theo Jarzyna & Amzani?',
    options: [
      {
        id: 'A',
        text: 'Xây dựng API GraphQL mới chỉ vì công nghệ này đang "hot" (Trendiness) dù REST hiện có đã đáp ứng tốt, hoặc cố monetize nguồn dữ liệu kém chất lượng.',
        explanation: 'Chính xác (Ch.1)! 7 lý do gồm: trùng lặp chức năng, chi phí vượt giá trị, tăng phức tạp/phụ thuộc đệ quy, chạy theo trendiness, overengineering, rào cản pháp lý và dữ liệu kém chất lượng.',
      },
      {
        id: 'B',
        text: 'Muốn tách presentation layer khỏi data layer để tái sử dụng cho Web, Mobile và IoT.',
        explanation: 'Sai. Đây là động lực kỹ thuật chính đáng để xây dựng API.',
      },
      {
        id: 'C',
        text: 'Chuyển quy trình gửi ticket IT thủ công sang nền tảng self-service tự động hóa.',
        explanation: 'Sai. Case Health Research Center trong Ch.1 chứng minh đây là lý do tuyệt vời để làm API.',
      },
      {
        id: 'D',
        text: 'Cần mô-đun hóa bước đệm khi tách hệ thống monolith sang microservices.',
        explanation: 'Sai. Modularization là lợi ích cốt lõi được khuyến khích trong Ch.1.',
      },
    ],
    correctId: 'A',
  },
  {
    id: 'api-q3',
    conceptTag: 'Ch.1 • API Sprawl & Internal = External',
    question: 'Nguyên nhân gốc rễ của hiện tượng "API Sprawl" trong tổ chức là gì, và best practice nào giúp phòng ngừa hiệu quả nhất?',
    options: [
      {
        id: 'A',
        text: 'Do doanh nghiệp tạo quá 50 endpoints trên một API Gateway.',
        explanation: 'Sai. Số lượng API nhiều không tự động tạo ra API Sprawl nếu được quản trị tốt.',
      },
      {
        id: 'B',
        text: 'Do dùng kiến trúc REST thay vì gRPC cho các dịch vụ nội bộ.',
        explanation: 'Sai. Giao thức không phải nguyên nhân gây API Sprawl.',
      },
      {
        id: 'C',
        text: 'Do thiếu API Governance (không biết có bao nhiêu API, ở đâu, thiếu monitoring); nên đối xử với Internal API ngang chuẩn External API ngay từ đầu.',
        explanation: 'Chính xác (Ch.1 & Ch.8)! Quản trị tập trung (SSOT) và áp chuẩn docs/policy/observability cho Internal API như External API chặn đứng API Sprawl.',
      },
      {
        id: 'D',
        text: 'Do mở rộng một API hiện có thay vì lúc nào cũng xây mới từ đầu.',
        explanation: 'Sai. Xây mới tràn lan không kiểm soát mới làm tăng nguy cơ trùng lặp.',
      },
    ],
    correctId: 'C',
  },
  {
    id: 'api-q4',
    conceptTag: 'Ch.2 • DX & Developer Journey',
    question: 'Trong 6 giai đoạn Developer Journey của tư duy API-as-a-Product, nhóm lập trình viên nào thường bị bỏ quên nhất và cần được phục vụ bằng yếu tố gì?',
    options: [
      {
        id: 'A',
        text: 'Nhóm Novice — thường bị bỏ quên vì không có trang chủ giới thiệu sản phẩm.',
        explanation: 'Sai. Phần lớn tổ chức lại tập trung nhiều vào Novice (Quickstart / Time to Hello World).',
      },
      {
        id: 'B',
        text: 'Nhóm Intermediate — vì họ chỉ đọc mã nguồn mở mà không cần tài liệu.',
        explanation: 'Sai. Nhóm Intermediate thường được phục vụ qua tutorials thực tế.',
      },
      {
        id: 'C',
        text: 'Nhóm Support Engineers — vì họ không bao giờ đọc changelog.',
        explanation: 'Sai. Support Engineers là 1 trong 5 personas, không phải phân bậc trình độ developer trong DX.',
      },
      {
        id: 'D',
        text: 'Nhóm Expert — thường bị bỏ quên; họ cần tài liệu API Reference đầy đủ chi tiết và khả năng tùy biến sâu thay vì chỉ các hướng dẫn cơ bản.',
        explanation: 'Chính xác (Ch.2)! DX xuất sắc phải phục vụ trọn vẹn Novice (Time to Hello World), Intermediate (tutorials) và Expert (reference đầy đủ & customization).',
      },
    ],
    correctId: 'D',
  },
  {
    id: 'api-q5',
    conceptTag: 'Ch.2 • Rate Limit vs. Quota',
    question: 'Khi thiết kế API Packaging & Plans (như Twilio SendGrid hoặc Magic Cloud), sự khác biệt chính xác giữa Rate Limit và Quota là gì?',
    options: [
      {
        id: 'A',
        text: 'Rate Limit giới hạn số request trong cửa sổ thời gian ngắn (giây/phút) để bảo vệ hạ tầng; Quota giới hạn tổng số request trong chu kỳ dài (ngày/tháng) gắn với gói cước.',
        explanation: 'Chính xác (Ch.2 & Ch.8)! Ví dụ gói Free có thể giới hạn Rate Limit 15 req/phút và Quota 1.000 req/ngày.',
      },
      {
        id: 'B',
        text: 'Rate Limit chỉ áp dụng cho gói trả phí Pro, còn Quota chỉ áp dụng cho gói Free.',
        explanation: 'Sai. Cả gói Free lẫn Pro đều cần cả Rate Limit và Quota ở các ngưỡng khác nhau.',
      },
      {
        id: 'C',
        text: 'Rate Limit tính theo dung lượng băng thông (GB), còn Quota tính theo số lượng API key.',
        explanation: 'Sai. Cả hai chủ yếu đo theo số request (hoặc tài nguyên tiêu thụ) nhưng khác nhau ở khung thời gian và mục đích.',
      },
      {
        id: 'D',
        text: 'Vượt Rate Limit trả về `500 Internal Server Error`, còn vượt Quota trả về `404 Not Found`.',
        explanation: 'Sai. Cả hai đều chuẩn hóa trả về `429 Too Many Requests` kèm thông tin `Retry-After` / hướng dẫn nâng cấp.',
      },
    ],
    correctId: 'A',
  },
  {
    id: 'api-q6',
    conceptTag: 'Ch.2 • API PO & Design Consistency',
    question: 'Ba phản mẫu (anti-patterns) thiết kế nào phá hỏng tính nhất quán (Consistency) của API như các mảnh ghép LEGO theo Chương 2?',
    options: [
      {
        id: 'A',
        text: 'Dùng JSON thay XML, đặt URI số nhiều và cung cấp Sandbox thử nghiệm.',
        explanation: 'Sai. Đây đều là các thực hành tốt.',
      },
      {
        id: 'B',
        text: 'Trộn lẫn `snake_case` và `camelCase`, đổi cấu trúc payload không có versioning, và ẩn hoặc thay đổi đột ngột rate limits.',
        explanation: 'Chính xác (Ch.2)! Ba lỗi này làm giảm mạnh niềm tin của developer và tăng chi phí tích hợp.',
      },
      {
        id: 'C',
        text: 'Bổ nhiệm API Product Owner, xuất bản Changelog và công khai Status Page.',
        explanation: 'Sai. Đây là trụ cột của API-as-a-Product và nguyên tắc Transparency của API Portal.',
      },
      {
        id: 'D',
        text: 'Dùng định giá Hybrid và cung cấp Pricing Calculator minh bạch.',
        explanation: 'Sai. Đây là khuyến nghị tốt cho chiến lược API Monetization.',
      },
    ],
    correctId: 'B',
  },
  {
    id: 'api-q7',
    conceptTag: 'Ch.3 • 7-Step API Lifecycle',
    question: 'Trong mô hình Vòng đời API 7 bước (Design → Dev/Test → Deploy → Publish → Consume/Monitor → Update → Retire), giai đoạn nào thường kéo dài lâu nhất và điều gì cần lưu ý về Retirement?',
    options: [
      {
        id: 'A',
        text: 'Giai đoạn Design kéo dài lâu nhất; Retirement chỉ cần bàn tới khi sắp tắt server.',
        explanation: 'Sai. Design cần nhanh và lặp sớm; Retirement phải được hoạch định từ đầu vòng đời.',
      },
      {
        id: 'B',
        text: 'Giai đoạn Deployment kéo dài lâu nhất; Retirement có thể thực hiện ngay lập tức qua 1 email.',
        explanation: 'Sai. Tắt đột ngột là phản mẫu phá vỡ hợp đồng với consumer.',
      },
      {
        id: 'C',
        text: 'Giai đoạn Consuming & Monitoring kéo dài lâu nhất; Retirement (Sunsetting) phải diễn ra từ từ, báo trước sớm và có phương án thay thế rõ ràng.',
        explanation: 'Chính xác (Ch.3 & Ch.13)! Phần lớn vòng đời API nằm ở vận hành/giám sát traffic, lỗi, bảo mật và cuối cùng phải sunset minh bạch.',
      },
      {
        id: 'D',
        text: 'Giai đoạn Development kéo dài lâu nhất; Retirement không áp dụng cho Internal API.',
        explanation: 'Sai. Internal API cũng cần kế hoạch sunset để không làm sập các đội nhóm nội bộ.',
      },
    ],
    correctId: 'C',
  },
  {
    id: 'api-q8',
    conceptTag: 'Ch.3 • 4 Golden Rules of Non-Breaking Updates',
    question: 'Thay đổi nào sau đây VI PHẠM một trong "4 Quy tắc vàng Non-breaking Update" ở Chương 3?',
    options: [
      {
        id: 'A',
        text: 'Thêm một thuộc tính `loyalty_points` mới ở dạng tùy chọn (optional) vào response JSON.',
        explanation: 'Sai. Thêm trường optional tuân thủ quy tắc số 4 (Anything added MUST be optional).',
      },
      {
        id: 'B',
        text: 'Chuyển trường `phone_number` trong request body từ tùy chọn (optional) sang bắt buộc (`required`).',
        explanation: 'Chính xác (Ch.3, p. 94)! Vi phạm trực tiếp quy tắc số 3: "MUST NOT make optional things required" — sẽ làm hỏng lập tức mọi client cũ không gửi trường này.',
      },
      {
        id: 'C',
        text: 'Bổ sung một query parameter lọc mới không bắt buộc với giá trị mặc định giữ nguyên hành vi cũ.',
        explanation: 'Sai. Đây là mở rộng tương thích ngược an toàn.',
      },
      {
        id: 'D',
        text: 'Tạo một endpoint tài nguyên mới song song mà không động vào endpoint hiện tại.',
        explanation: 'Sai. Tạo tài nguyên mới giữ nguyên hợp đồng cũ là cách tiến hóa an toàn.',
      },
    ],
    correctId: 'B',
  },
  {
    id: 'api-q9',
    conceptTag: 'Ch.3 • Design-First vs. Code-First',
    question: 'Tại sao sách khẳng định nên chọn Design-first (OpenAPI làm SSOT) thay vì lấy mã nguồn backend (Code-first) làm Single Source of Truth?',
    options: [
      {
        id: 'A',
        text: 'Vì Code-first không thể sinh ra được file JSON nào cả.',
        explanation: 'Sai. Code-first vẫn có công cụ annotation sinh OAS, nhưng nó sinh ra sau khi đã lỡ viết code.',
      },
      {
        id: 'B',
        text: 'Vì Design-first giúp bỏ hoàn toàn bước viết unit test và integration test.',
        explanation: 'Sai. Design-first thúc đẩy contract testing chứ không bỏ qua kiểm thử.',
      },
      {
        id: 'C',
        text: 'Vì Code khó đọc với stakeholder phi kỹ thuật, không biểu đạt intended usage và thay đổi liên tục; còn OAS ở pha Design sinh ngay Mock Servers, Docs và Client SDK để nhận feedback sớm.',
        explanation: 'Chính xác (Ch.3)! Vòng phản hồi nhanh (Quick Feedback Loop) từ Mock Server giúp phát hiện sai sót thiết kế trước khi tốn chi phí code backend.',
      },
      {
        id: 'D',
        text: 'Vì OpenAPI chỉ hoạt động khi không có bất kỳ mã nguồn backend nào.',
        explanation: 'Sai. Backend vẫn triển khai và được kiểm chứng khớp với OAS contract.',
      },
    ],
    correctId: 'C',
  },
  {
    id: 'api-q10',
    conceptTag: 'Ch.4 • DDD Building Blocks',
    question: 'Trong áp dụng DDD cho thiết kế API ngân hàng (Banking Domain), phát biểu nào mô tả đúng nhất sự khác biệt giữa Bounded Context, Entity và Value Object?',
    options: [
      {
        id: 'A',
        text: 'Bounded Context cho phép một thuật ngữ như `Customer` mang ngữ nghĩa riêng ở từng ngữ cảnh; Entity được định danh bằng immutable ID (vd `Transaction`); Value Object không có ID và so sánh theo giá trị (vd `Money`).',
        explanation: 'Chính xác (Ch.4)! Ngoài ra Aggregate Root (vd `LoanApplication`) kiểm soát ranh giới nhất quán giao dịch cho các đối tượng bên trong.',
      },
      {
        id: 'B',
        text: 'Entity và Value Object đều bắt buộc phải có khóa chính tự tăng riêng biệt trong API.',
        explanation: 'Sai. Value Object (như `Money` gồm amount + currency) không có identity ID riêng và bất biến (immutable).',
      },
      {
        id: 'C',
        text: 'Bounded Context yêu cầu toàn bộ công ty phải dùng duy nhất một schema `Customer` giống hệt nhau mọi nơi.',
        explanation: 'Sai. Bounded Context sinh ra chính để tách ranh giới ngữ nghĩa thay vì ép 1 mô hình khổng lồ duy nhất.',
      },
      {
        id: 'D',
        text: 'Generic Subdomain (như Auth/Notification) luôn phải tự code từ đầu thay vì mua sẵn.',
        explanation: 'Sai. Core Subdomain mới là nơi tự xây để tạo lợi thế cạnh tranh; Generic Subdomain nên mua sẵn hoặc dùng dịch vụ chuẩn.',
      },
    ],
    correctId: 'A',
  },
  {
    id: 'api-q11',
    conceptTag: 'Ch.4 • DDD Experience API vs. CRUD Anti-Pattern',
    question: 'Khi thiết kế luồng thanh toán thương mại điện tử theo DDD, vì sao `POST /checkout` (Experience-based API) vượt trội hơn chuỗi 4 lời gọi CRUD rời rạc (`/cart/add`, `/shipping/cost`, `/discount/apply`, `/payment/process`)?',
    options: [
      {
        id: 'A',
        text: 'Vì chuẩn REST cấm dùng quá 3 endpoints trong cùng một ứng dụng.',
        explanation: 'Sai. REST không giới hạn số endpoints; vấn đề nằm ở ranh giới nghiệp vụ và giao dịch.',
      },
      {
        id: 'B',
        text: 'Vì REST resources có thể đại diện cho business workflows chứ không chỉ bảng DB; gói trọn checkout vào 1 transaction giảm độ trễ mạng, tránh rò rỉ logic nghiệp vụ sang client và giữ toàn vẹn trạng thái.',
        explanation: 'Chính xác (Ch.4)! Anti-pattern CRUD ép client tự quản lý trạng thái nửa chừng giữa 4 lời gọi rời rạc.',
      },
      {
        id: 'C',
        text: 'Vì `POST /checkout` tự động được trình duyệt cache giống như `GET`.',
        explanation: 'Sai. `POST` mặc định không được cache như `GET`.',
      },
      {
        id: 'D',
        text: 'Vì Experience-based API không cần kiểm tra xác thực hay tồn kho.',
        explanation: 'Sai. Trái lại, nó kiểm soát toàn vẹn tồn kho và quy tắc nghiệp vụ tập trung ngay trong Aggregate.',
      },
    ],
    correctId: 'B',
  },
  {
    id: 'api-q12',
    conceptTag: 'Ch.4 • OWASP API Security Top 10 & DDD',
    question: 'Thiết kế theo DDD giúp giảm thiểu trực tiếp các lỗ hổng OWASP API Security Top 10 nào sau đây?',
    options: [
      {
        id: 'A',
        text: 'Chỉ giúp chống tấn công DDoS tầng mạng L3/L4.',
        explanation: 'Sai. DDoS tầng mạng do hạ tầng/CDN/WAF xử lý, không phải trọng tâm của DDD.',
      },
      {
        id: 'B',
        text: 'Loại bỏ hoàn toàn nhu cầu sử dụng HTTPS/TLS và OAuth 2.0.',
        explanation: 'Sai. DDD bổ trợ và tách rõ IAM domain dùng OAuth/JWT, không thay thế mã hóa đường truyền.',
      },
      {
        id: 'C',
        text: 'BOLA (phân quyền theo từng domain/entity), Broken Object Property-Level Authorization (encapsulation qua Aggregates) và Unrestricted Access to Sensitive Business Flows (chống scalper bằng Aggregate invariants & domain events).',
        explanation: 'Chính xác (Ch.4)! Sách minh họa rõ case chống bot scalper mua máy chơi game nhờ kiểm soát chặt business invariants ngay ở tầng Domain.',
      },
      {
        id: 'D',
        text: 'Chỉ ngăn chặn lỗi biên dịch TypeScript trên trình duyệt.',
        explanation: 'Sai.',
      },
    ],
    correctId: 'C',
  },
  {
    id: 'api-q13',
    conceptTag: 'Ch.5 • 4 API Styles & GraphQL Trade-offs',
    question: 'So sánh GraphQL (Query-based) với REST (Resource-based) ở Chương 5, đánh đổi (trade-off) lớn nhất cần cân nhắc khi chọn GraphQL là gì?',
    options: [
      {
        id: 'A',
        text: 'GraphQL không thể giải quyết vấn đề over-fetching và under-fetching.',
        explanation: 'Sai. Giải quyết over-fetching và under-fetching chính là thế mạnh số 1 của GraphQL.',
      },
      {
        id: 'B',
        text: 'GraphQL bắt buộc phải truyền dữ liệu bằng định dạng XML giống SOAP.',
        explanation: 'Sai. GraphQL trao đổi dữ liệu dạng JSON.',
      },
      {
        id: 'C',
        text: 'GraphQL chỉ chạy được trên giao thức UDP nên không hỗ trợ trình duyệt web.',
        explanation: 'Sai. GraphQL chạy phổ biến trên HTTP.',
      },
      {
        id: 'D',
        text: 'Khó tận dụng HTTP native caching (thường dùng `POST /graphql`), phức tạp hóa rate limiting/bảo mật độ sâu truy vấn (query depth) và không hỗ trợ hypermedia controls.',
        explanation: 'Chính xác (Ch.5)! Trong khi đó REST (86% thị phần) tận dụng tối đa HTTP caching và HATEOAS.',
      },
    ],
    correctId: 'D',
  },
  {
    id: 'api-q14',
    conceptTag: 'Ch.5 • AsyncAPI 3.0 & Dead Letter Queues',
    question: 'Trong đặc tả AsyncAPI 3.0.0 cho kiến trúc Event-Driven (ví dụ `Account Service` ở Chương 5), đâu là cấu trúc lõi và cơ chế xử lý lỗi quan trọng cần có?',
    options: [
      {
        id: 'A',
        text: 'Khai báo `channels`, `operations` (`send`/`receive`), `messages` tách bạch nhau; và trang bị Dead Letter Queues (DLQs) để cách ly sự kiện xử lý lỗi không làm tắc pipeline.',
        explanation: 'Chính xác (Ch.5)! AsyncAPI 3.0 tách `channels` khỏi `operations` để tái sử dụng sạch sẽ, còn DLQ là thành phần sống còn cho độ tin cậy EDA.',
      },
      {
        id: 'B',
        text: 'Dùng `paths` và HTTP status codes `200/404` giống hệt OpenAPI 3.1.',
        explanation: 'Sai. AsyncAPI mô tả messaging bất đồng bộ qua `channels`/`operations`/`messages`, không dùng REST `paths`.',
      },
      {
        id: 'C',
        text: 'Cấm dùng Kafka hoặc RabbitMQ vì AsyncAPI chỉ dành cho WebSockets trình duyệt.',
        explanation: 'Sai. AsyncAPI hỗ trợ đa giao thức gồm Kafka, RabbitMQ (AMQP), MQTT, WebSockets, AWS SNS/SQS.',
      },
      {
        id: 'D',
        text: 'Xóa bỏ ngay mọi sự kiện thất bại mà không lưu vết để tiết kiệm bộ nhớ broker.',
        explanation: 'Sai. Bỏ qua sự kiện lỗi gây mất dữ liệu nghiêm trọng — cần DLQ để điều tra và phát lại.',
      },
    ],
    correctId: 'A',
  },
  {
    id: 'api-q15',
    conceptTag: 'Ch.5 • Mixing Styles & REST Data Complexity',
    question: 'Một hệ thống thương mại điện tử hiện đại áp dụng "Mixing Styles" như thế nào cho hiệu quả, và REST có công cụ gì để xử lý bài toán dữ liệu phức tạp mà không phải bỏ REST?',
    options: [
      {
        id: 'A',
        text: 'Bắt buộc chọn duy nhất 1 style cho toàn công ty để tránh phải học nhiều công cụ.',
        explanation: 'Sai. Chương 5 khẳng định hệ thống thực tế hiếm khi chỉ dùng 1 style mà nên phối hợp theo điểm mạnh từng bài toán.',
      },
      {
        id: 'B',
        text: 'Kết hợp REST (Orders/Checkout chuẩn hóa, cache tốt) + GraphQL (tổng hợp dữ liệu trang sản phẩm phức tạp cho mobile/web) + Webhooks/EDA (thông báo trạng thái real-time); REST xử lý data complexity bằng Sparse Fieldsets và Content Negotiation.',
        explanation: 'Chính xác (Ch.5)! Decision Framework 8 chiều cũng lưu ý đến nhóm consumer mới là Intelligent Agents (IAs).',
      },
      {
        id: 'C',
        text: 'Dùng SOAP cho ứng dụng mobile, gRPC cho trình duyệt công khai và REST cho mọi message queue.',
        explanation: 'Sai. Cách ghép này đi ngược hoàn toàn ưu thế từng style.',
      },
      {
        id: 'D',
        text: 'Dùng polling `GET` mỗi 100ms thay cho Webhooks/EDA để đơn giản hóa kiến trúc.',
        explanation: 'Sai. Polling dày đặc gây lãng phí băng thông và quá tải máy chủ.',
      },
    ],
    correctId: 'B',
  },
  {
    id: 'api-q16',
    conceptTag: 'Ch.6 • HTTP/2 & HTTP/3 (QUIC)',
    question: 'Khi nâng cấp hạ tầng từ HTTP/1.1 lên HTTP/2 và HTTP/3 (chạy trên QUIC/UDP), đội ngũ thiết kế REST API cần thay đổi cấu trúc endpoints và hợp đồng OpenAPI như thế nào?',
    options: [
      {
        id: 'A',
        text: 'Phải viết lại toàn bộ URI sang định dạng nhị phân và đổi toàn bộ `GET` thành `POST`.',
        explanation: 'Sai. Ngữ nghĩa HTTP (methods, URIs, status codes) được giữ nguyên vẹn.',
      },
      {
        id: 'B',
        text: 'Phải bỏ toàn bộ JSON và chuyển sang Protocol Buffers vì HTTP/3 dùng UDP.',
        explanation: 'Sai. HTTP/3 vận chuyển hoàn toàn bình thường JSON, HAL hay bất kỳ media type nào.',
      },
      {
        id: 'C',
        text: 'KHÔNG cần thay đổi thiết kế REST API — HTTP/2 (multiplexing, header compression) và HTTP/3 (QUIC giảm độ trễ & chống packet loss tốt trên mobile) được xử lý minh bạch ở tầng hạ tầng server/network.',
        explanation: 'Chính xác (Ch.6)! Đây là điểm nhấn quan trọng: đầu tư vào chuẩn REST bền vững không bị lỗi thời khi giao thức vận chuyển nâng cấp.',
      },
      {
        id: 'D',
        text: 'Phải tắt toàn bộ cơ chế caching (`ETag`, `Cache-Control`) vì QUIC không hỗ trợ cache.',
        explanation: 'Sai. Caching HTTP vẫn hoạt động hoàn toàn tương thích.',
      },
    ],
    correctId: 'C',
  },
  {
    id: 'api-q17',
    conceptTag: 'Ch.6 • PATCH: RFC 6902 vs. RFC 7396',
    question: 'So sánh hai chuẩn cập nhật một phần cho `PATCH` là RFC 6902 (JSON Patch) và RFC 7396 (JSON Merge Patch), nhận định nào sau đây CHÍNH XÁC?',
    options: [
      {
        id: 'A',
        text: 'RFC 7396 (`application/merge-patch+json`) tự nhiên idempotent và dùng giá trị `null` để xóa trường (nhưng thay toàn bộ mảng); RFC 6902 (`application/json-patch+json`) gửi danh sách lệnh `add/remove/replace/move/test` và có thể đạt idempotency khi kết hợp lệnh `test` cùng chỉ số tường minh.',
        explanation: 'Chính xác (Ch.6)! Hiểu rõ hai RFC này giúp tránh bug mất phần tử mảng hoặc xóa nhầm trường `null` trên production.',
      },
      {
        id: 'B',
        text: 'RFC 6902 luôn tự nhiên idempotent trong mọi trường hợp kể cả khi thêm phần tử vào cuối mảng `/-`.',
        explanation: 'Sai. Thêm `/-` lặp lại sẽ chèn nhiều phần tử trùng; mặc định RFC 6902 không idempotent trừ khi có guard như lệnh `test`.',
      },
      {
        id: 'C',
        text: 'RFC 7396 cho phép gán giá trị `null` thực sự cho một thuộc tính mà không xóa thuộc tính đó.',
        explanation: 'Sai. Hạn chế đặc trưng của RFC 7396 là `null` mang nghĩa "xóa khóa này khỏi object đích".',
      },
      {
        id: 'D',
        text: 'Cả hai chuẩn đều dùng chung Content-Type là `application/json` để server tự đoán.',
        explanation: 'Sai. Phải dùng đúng media type tường minh `application/json-patch+json` hoặc `application/merge-patch+json`.',
      },
    ],
    correctId: 'A',
  },
  {
    id: 'api-q18',
    conceptTag: 'Ch.6 • 6 Roy Fielding REST Constraints',
    question: 'Trong 6 ràng buộc kiến trúc REST của Roy Fielding (2000), ràng buộc nào là TÙY CHỌN (optional) và yếu tố nào nằm trong ràng buộc "Uniform Interface" giúp AI tự khám phá API?',
    options: [
      {
        id: 'A',
        text: 'Stateless là tùy chọn; JSON Schema nằm trong Uniform Interface.',
        explanation: 'Sai. Stateless là ràng buộc bắt buộc cốt lõi của REST.',
      },
      {
        id: 'B',
        text: 'Cacheable là tùy chọn; GraphQL nằm trong Uniform Interface.',
        explanation: 'Sai. Cacheable là 1 trong 5 ràng buộc bắt buộc; GraphQL là một API style khác.',
      },
      {
        id: 'C',
        text: 'Layered System là tùy chọn; OAuth 2.0 nằm trong Uniform Interface.',
        explanation: 'Sai. Layered System là ràng buộc bắt buộc cho phép chèn Gateway/Proxy/CDN minh bạch.',
      },
      {
        id: 'D',
        text: 'Code on Demand là ràng buộc tùy chọn duy nhất; HATEOAS (Hypermedia as the Engine of Application State) nằm trong Uniform Interface giúp cả human và AI tự khám phá hành động hợp lệ.',
        explanation: 'Chính xác (Ch.6)! 6 ràng buộc gồm: Client-server, Stateless, Cacheable, Uniform interface (có HATEOAS), Layered system và Code on demand (optional).',
      },
    ],
    correctId: 'D',
  },
  {
    id: 'api-q19',
    conceptTag: 'Ch.6 • RMM vs. WADMM Maturity Models',
    question: 'Sự khác biệt về góc nhìn giữa Richardson Maturity Model (RMM L0–L3) và Mike Amundsen’s Web API Design Maturity Model (WADMM L0–L3) là gì?',
    options: [
      {
        id: 'A',
        text: 'RMM đánh giá mức độ tận dụng kỹ thuật giao thức HTTP/Web (L0 POX → L1 Resources → L2 HTTP Verbs → L3 Hypermedia); WADMM đánh giá tư duy thiết kế theo hướng nghiệp vụ/người dùng (L0 Database-centric → L1 Object-centric → L2 Resource-centric → L3 Affordance-centric).',
        explanation: 'Chính xác (Ch.6)! RMM L3 là REST thực thụ về mặt kỹ thuật, còn WADMM L3 (Affordance-centric) bảo đảm API phản ánh đúng hành động nghiệp vụ người dùng cần.',
      },
      {
        id: 'B',
        text: 'RMM có 10 cấp độ, còn WADMM chỉ áp dụng cho GraphQL.',
        explanation: 'Sai. Cả hai đều gồm 4 cấp độ từ Level 0 đến Level 3.',
      },
      {
        id: 'C',
        text: 'Theo RMM, chỉ cần đạt Level 2 (HTTP Verbs & Status Codes) là đã là REST thực thụ đầy đủ.',
        explanation: 'Sai. Chương 6 & 12 nhấn mạnh Level 2 mới chỉ là "REST-ish"; chỉ Level 3 (Hypermedia) mới là REST thực thụ.',
      },
      {
        id: 'D',
        text: 'WADMM khuyến khích thiết kế L0 Database-centric vì phản ánh trung thực nhất cấu trúc bảng SQL.',
        explanation: 'Sai. Database-centric là mức trưởng thành thấp nhất (L0) cần vượt qua.',
      },
    ],
    correctId: 'A',
  },
  {
    id: 'api-q20',
    conceptTag: 'Ch.7 • Minimal API Surface Principle (YAGNI)',
    question: 'Nguyên lý Minimal API Surface & YAGNI (lấy cảm hứng từ Adidas API Guidelines ở Chương 7) khuyến nghị điều gì khi thiết kế payload `Product`?',
    options: [
      {
        id: 'A',
        text: 'Trả về toàn bộ các cột trong bảng DB (`stock_quantity`, `supplier_cost`, `relatedProducts`...) phòng khi sau này client cần.',
        explanation: 'Sai. Đây chính là phản mẫu Over-engineered gây phình payload, khó bỏ về sau và dẫn tới lỗ hổng Excessive Data Exposure.',
      },
      {
        id: 'B',
        text: 'Chỉ phơi bày tối thiểu các thuộc tính thực sự cần cho nhu cầu hiện tại (ví dụ `id`, `name`, `price`, `url`), rồi mở rộng dần có kiểm soát vì trường đã công bố rất khó thu hồi.',
        explanation: 'Chính xác (Ch.7)! Kết hợp quy tắc Non-breaking #1 ("MUST NOT take anything away"), Minimal Surface bảo vệ API gọn nhẹ và an toàn dài hạn.',
      },
      {
        id: 'C',
        text: 'Mã hóa toàn bộ thuộc tính JSON thành chuỗi base64 duy nhất để giảm số lượng key.',
        explanation: 'Sai. Làm mất tính tự mô tả, khó debug và phá vỡ contract schema.',
      },
      {
        id: 'D',
        text: 'Bỏ hẳn trường `id` và `url` để tiết kiệm tối đa dung lượng JSON.',
        explanation: 'Sai. Vẫn cần đủ thuộc tính định danh và liên kết đáp ứng use case thực tế.',
      },
    ],
    correctId: 'B',
  },
  {
    id: 'api-q21',
    conceptTag: 'Ch.7 • Logical vs. Physical Model & 6-Step Modeling',
    question: 'Trong quy trình xây dựng API Design Domain Model (Chương 7), tại sao cần tách Logical Model khỏi Physical Model và đi đủ 6 bước DDD Modeling trước khi viết OAS?',
    options: [
      {
        id: 'A',
        text: 'Logical Model giữ ổn định các thực thể, quan hệ và trạng thái theo Ubiquitous Language của nghiệp vụ; Physical Model mới tối ưu chi tiết kỹ thuật payload/wire format và biên dịch ra OAS ở bước cuối.',
        explanation: 'Chính xác (Ch.7)! 6 bước cho Magic Items Store: Ubiquitous Language → Use Cases → Verbs/State Machine → JSON Schema → State Transitions → Biên dịch OAS.',
      },
      {
        id: 'B',
        text: 'Logical Model là file YAML OpenAPI, còn Physical Model là phần cứng máy chủ triển khai.',
        explanation: 'Sai. Physical Model trong API Modeling đề cập đến cấu trúc biểu diễn dữ liệu/payload cụ thể trên dây mạng.',
      },
      {
        id: 'C',
        text: 'API Profiles thay thế hoàn toàn nhu cầu xác định Use Cases và State Machine.',
        explanation: 'Sai. API Profiles đóng gói SLA, Security, Scope theo nhóm consumer chứ không thay thế mô hình nghiệp vụ.',
      },
      {
        id: 'D',
        text: 'Nên viết file OpenAPI trước tiên rồi mới phỏng vấn chuyên gia nghiệp vụ tìm thuật ngữ.',
        explanation: 'Sai. Bước 1 luôn là thu thập Ubiquitous Language từ 5 nguồn (stakeholders, docs, quy trình hiện hữu, domain experts, feedback).',
      },
    ],
    correctId: 'A',
  },
  {
    id: 'api-q22',
    conceptTag: 'Ch.8 • SLA4OAI 1.0.0 & x- Extensions',
    question: 'Vai trò của chuẩn `SLA4OAI 1.0.0` và các `x-` OpenAPI Extensions trong Chương 8 là gì?',
    options: [
      {
        id: 'A',
        text: 'Thay thế hoàn toàn ngôn ngữ lập trình backend bằng cấu hình YAML.',
        explanation: 'Sai. SLA4OAI mô tả hợp đồng SLA/gói cước, không thay thế logic backend.',
      },
      {
        id: 'B',
        text: 'Chỉ dùng để đổi màu giao diện tài liệu SwaggerUI.',
        explanation: 'Sai. Chúng phục vụ mục đích quản trị hợp đồng, SLA và tích hợp công cụ/gateway.',
      },
      {
        id: 'C',
        text: 'Mã hóa tường minh các cam kết kinh doanh (gói `base`/`free`/`pro`, rate limits, quotas, hành vi `429`) và siêu dữ liệu tùy biến gắn liền với OpenAPI Contract để tự động đồng bộ API Gateway.',
        explanation: 'Chính xác (Ch.8)! Một API Contract đầy đủ gồm 5 trụ cột: Endpoints, Data Models, Security, Business Commitments (SLA4OAI) và Legal/Compliance.',
      },
      {
        id: 'D',
        text: 'Các `x-` extensions bị cấm hoàn toàn trong OpenAPI 3.1.0.',
        explanation: 'Sai. OpenAPI 3.1 vẫn hỗ trợ chính thức Specification Extensions bắt đầu bằng tiền tố `x-`.',
      },
    ],
    correctId: 'C',
  },
  {
    id: 'api-q23',
    conceptTag: 'Ch.8 • Contract ROI & Central API Repo SSOT',
    question: 'Theo số liệu thực chứng Postman State of the API 2023 được trích dẫn ở Chương 8, việc quản trị API Contract tập trung (Central API Design Repo SSOT + CI/CD) mang lại tác động nào?',
    options: [
      {
        id: 'A',
        text: 'Chậm tốc độ ra mắt thị trường 50% vì phải viết đặc tả trước khi code.',
        explanation: 'Sai. Thực tế ngược lại: thời gian ra mắt thị trường (TTM) nhanh hơn rõ rệt nhờ làm việc song song trên contract.',
      },
      {
        id: 'B',
        text: 'Không ảnh hưởng tới bảo mật hay tuân thủ pháp lý (GDPR/HIPAA/PCI DSS).',
        explanation: 'Sai. Contract tập trung giúp giảm mạnh sự cố bảo mật và gắn kết sớm ràng buộc pháp lý/termsOfService.',
      },
      {
        id: 'C',
        text: 'Chỉ hữu ích với các tập đoàn lớn trên 10.000 kỹ sư, không hợp với nhóm vừa và nhỏ.',
        explanation: 'Sai. Nhóm nhỏ càng hưởng lợi lớn từ SSOT + Spectral + Prism tự động hóa.',
      },
      {
        id: 'D',
        text: 'Tăng `+70%` tốc độ ra mắt thị trường (TTM), giảm `-65%` sự cố production, giảm `-55%` sự cố bảo mật và giảm `-60%` thời gian onboarding.',
        explanation: 'Chính xác (Ch.8)! Minh họa thực tế qua Netflix, Stripe, Shopify, Twilio, Adidas, Spotify và Back Market.',
      },
    ],
    correctId: 'D',
  },
  {
    id: 'api-q24',
    conceptTag: 'Ch.9 • OAS 3.1 Response Headers & Default Response',
    question: 'Theo đặc tả OpenAPI 3.1 ở Chương 9, điều gì xảy ra nếu bạn khai báo header `Content-Type` bên trong đối tượng `responses.<code >.headers`, và vì sao nên tránh lạm dụng `default` response?',
    options: [
      {
        id: 'A',
        text: 'OAS 3.1 tự động bỏ qua `Content-Type` trong `headers` vì media type được quyết định bởi đối tượng `content`; lạm dụng `default` response làm hợp đồng mơ hồ thay vì khai báo tường minh từng mã lỗi `400/401/403/404/409/429`.',
        explanation: 'Chính xác (Ch.9)! Trong `responses.content`, media type cụ thể (như `application/problem+json`) luôn thắng wildcard (`*/*`).',
      },
      {
        id: 'B',
        text: 'OAS 3.1 bắt buộc phải khai báo lặp lại `Content-Type` trong cả `headers` lẫn `content`.',
        explanation: 'Sai. Đặc tả OAS quy định rõ `Content-Type` trong `headers` sẽ bị bỏ qua.',
      },
      {
        id: 'C',
        text: 'Nên thay thế toàn bộ mã `4xx`/`5xx` bằng duy nhất một mục `default` để file YAML ngắn gọn nhất.',
        explanation: 'Sai. Sách cảnh báo đây là anti-pattern khiến client, mock server và SDK không biết các tình huống lỗi cụ thể.',
      },
      {
        id: 'D',
        text: 'Trường `description` bên trong mỗi response là tùy chọn không bắt buộc trong OAS 3.1.',
        explanation: 'Sai. `description` (hỗ trợ Markdown) là trường bắt buộc trong mọi Response Object.',
      },
    ],
    correctId: 'A',
  },
  {
    id: 'api-q25',
    conceptTag: 'Ch.9 • OAS 3.1 Security Logic (OR vs. AND)',
    question: 'Trong OpenAPI 3.1, cách diễn giải logic của khối `security` nào dưới đây là ĐÚNG?',
    options: [
      {
        id: 'A',
        text: 'Nhiều phần tử trong mảng `security` mang nghĩa AND (phải thỏa mãn tất cả); nhiều scope trong cùng một scheme mang nghĩa OR.',
        explanation: 'Sai — bị đảo ngược hoàn toàn!',
      },
      {
        id: 'B',
        text: 'Nhiều phần tử object trong mảng `security` mang nghĩa OR (chỉ cần thỏa 1 phương án); nhiều scheme/scopes trong cùng 1 object mang nghĩa AND; `security: []` ở cấp operation mở công khai (public override).',
        explanation: 'Chính xác (Ch.9)! Sách cũng khuyến nghị `oauth2` là scheme tốt nhất nhờ hỗ trợ fine-grained scopes & delegation.',
      },
      {
        id: 'C',
        text: 'Gắn `security: []` ở cấp operation nghĩa là khóa hoàn toàn endpoint, cấm mọi người gọi.',
        explanation: 'Sai. `security: []` xóa bỏ yêu cầu bảo mật kế thừa từ cấp global để đánh dấu endpoint công khai.',
      },
      {
        id: 'D',
        text: 'OpenAPI 3.1 không cho phép ghi đè (override) global `security` ở từng operation riêng lẻ.',
        explanation: 'Sai. Operation-level `security` hoàn toàn ghi đè global `security`.',
      },
    ],
    correctId: 'B',
  },
  {
    id: 'api-q26',
    conceptTag: 'Ch.9 • deepObject, components/$ref & Arazzo 2024',
    question: 'Khi thiết kế tham số lọc phức tạp, tái sử dụng thành phần và mô tả chuỗi gọi nhiều bước trong hệ sinh thái OpenAPI 2024–2025, tổ hợp nào sau đây là chuẩn xác?',
    options: [
      {
        id: 'A',
        text: 'Tham số `in: path` có thể đặt `required: false`; dùng Swagger 2.0 thay cho Arazzo.',
        explanation: 'Sai. Tham số `path` luôn BẮT BUỘC `required: true`.',
      },
      {
        id: 'B',
        text: 'Copy-paste toàn bộ schema lỗi lặp lại vào mọi path vì `$ref` không hỗ trợ file ngoài.',
        explanation: 'Sai. `$ref` hỗ trợ cả local lẫn external references cho 9 nhóm `components`.',
      },
      {
        id: 'C',
        text: 'Dùng `style: deepObject` + `explode: true` cho query object (`filter[category]=wands`), tái sử dụng 9 nhóm `components` qua `$ref`, và dùng chuẩn Arazzo Specification (2024) để mô tả chuỗi workflow nhiều bước gọi nối tiếp.',
        explanation: 'Chính xác (Ch.9)! Đồng thời phân biệt rõ: OpenAPI là chuẩn đặc tả, còn Swagger là bộ công cụ (SwaggerUI/Editor/Codegen).',
      },
      {
        id: 'D',
        text: 'Arazzo Specification (2024) là thư viện thay thế HTTP/3 trên trình duyệt.',
        explanation: 'Sai. Arazzo là đặc tả chính thức của OpenAPI Initiative để mô tả multi-step API workflows.',
      },
    ],
    correctId: 'C',
  },
  {
    id: 'api-q27',
    conceptTag: 'Ch.10 • Shift-Left 4-Gate CI/CD Pipeline',
    question: 'Thứ tự và nhiệm vụ chuẩn của 4 cổng kiểm soát trong Shift-Left CI/CD Pipeline cho OpenAPI Contract ở Chương 10 là gì?',
    options: [
      {
        id: 'A',
        text: 'Gate 1 `spectral lint` (+ OPA Rego policy) → Gate 2 `openapi-changes` (chặn breaking changes) → Gate 3 `prism` (kiểm chứng request/response khớp contract) → Gate 4 `schemathesis --checks all` (property-based fuzz testing tìm edge cases & lỗi `5xx`).',
        explanation: 'Chính xác (Ch.10)! Phát hiện lỗi ngay từ PR trên Central API Design Repo giúp giảm tối đa chi phí sửa lỗi trên production.',
      },
      {
        id: 'B',
        text: 'Chạy fuzz testing `schemathesis` trên production trước, rồi mới chạy `spectral lint` sau khi deploy.',
        explanation: 'Sai. Đi ngược nguyên tắc Shift-Left và gây rủi ro lớn khi fuzz trực tiếp lên production.',
      },
      {
        id: 'C',
        text: 'Chỉ cần dùng `SwaggerUI` là đủ thay thế cả 4 cổng kiểm tra tự động.',
        explanation: 'Sai. SwaggerUI là công cụ hiển thị tài liệu (Docs Generator), không thực hiện linting, breaking-change diff hay fuzzing.',
      },
      {
        id: 'D',
        text: '`openapi-changes` dùng để sinh mock server, còn `prism` dùng để đo độ phủ code unit test.',
        explanation: 'Sai vai trò công cụ: `openapi-changes` phát hiện breaking changes; `prism` là mock/contract validator.',
      },
    ],
    correctId: 'A',
  },
  {
    id: 'api-q28',
    conceptTag: 'Ch.10 • RFC 9457 Problem Details',
    question: 'Khi trả về lỗi nghiệp vụ như hết hàng `409 Conflict` theo chuẩn `RFC 9457` (kế nhiệm `RFC 7807`), cấu trúc phản hồi nào sau đây đạt chuẩn công nghiệp?',
    options: [
      {
        id: 'A',
        text: 'Trả HTTP `200 OK` kèm body `{ "success": false, "msg": "Out of stock" }`.',
        explanation: 'Sai. Trả `200 OK` cho lỗi là anti-pattern kinh điển phá vỡ HTTP semantics và caching/monitoring.',
      },
      {
        id: 'B',
        text: 'Trả `text/plain` kèm toàn bộ stack trace của máy chủ để developer dễ sửa.',
        explanation: 'Sai. Rò rỉ stack trace là lỗ hổng bảo mật nghiêm trọng và không thể parse tự động.',
      },
      {
        id: 'C',
        text: 'Trả `Content-Type: application/problem+json` với các trường chuẩn `type` (URI), `title`, `status`, `detail`, `instance` cùng các extension fields đặc thù miền (như `product_id`, `available_quantity`).',
        explanation: 'Chính xác (Ch.10)! Chuẩn hóa lỗi bằng `application/problem+json` giúp cả developer lúc 2h sáng lẫn AI Agent xử lý lỗi nhất quán.',
      },
      {
        id: 'D',
        text: 'Chỉ trả về đúng 1 mã số lỗi nội bộ `{ "err": 9042 }` không kèm URI giải thích.',
        explanation: 'Sai. Mã số nội bộ không tự mô tả và ép client phải tra bảng thủ công.',
      },
    ],
    correctId: 'C',
  },
  {
    id: 'api-q29',
    conceptTag: 'Ch.10 • Cursor vs. Offset Pagination',
    question: 'Vì sao Cursor-based Pagination được ưu tiên hơn Offset-based Pagination (`limit`/`offset`) cho các tập dữ liệu lớn hoặc thay đổi liên tục theo thời gian thực?',
    options: [
      {
        id: 'A',
        text: 'Vì Cursor-based Pagination cho phép người dùng nhảy trực tiếp đến trang bất kỳ như trang số 47.',
        explanation: 'Sai. Nhảy trang tùy ý là ưu điểm của Offset-based; Cursor tối ưu duyệt tuần tự.',
      },
      {
        id: 'B',
        text: 'Vì Offset-based bị chậm dần ở trang sâu (quét/bỏ qua hàng triệu dòng) và bị lệch/trùng bản ghi khi có item mới chèn vào; Cursor-based đạt hiệu năng ổn định O(1) và nhất quán trên dữ liệu động.',
        explanation: 'Chính xác (Ch.10)! Đặc biệt quan trọng cho lịch sử giao dịch, feed đơn hàng và AI Agents duyệt catalog.',
      },
      {
        id: 'C',
        text: 'Vì OpenAPI 3.1 không hỗ trợ khai báo tham số số nguyên `offset`.',
        explanation: 'Sai. OpenAPI 3.1 hỗ trợ cả hai kiểu, nhưng Cursor vượt trội về hiệu năng và tính nhất quán.',
      },
      {
        id: 'D',
        text: 'Vì Cursor-based tự động loại bỏ nhu cầu đánh Index trong cơ sở dữ liệu.',
        explanation: 'Sai. Cursor vẫn dựa vào cột có index (như timestamp/ID) để truy xuất O(1)/seek nhanh.',
      },
    ],
    correctId: 'B',
  },
  {
    id: 'api-q30',
    conceptTag: 'Ch.10 • No Bulk Operations Anti-Pattern',
    question: 'Tại sao Chương 10 cảnh báo tránh thiết kế các endpoint "Bulk Operations" tùy tiện (như nhồi 500 thao tác hỗn hợp vào một `POST /bulk`) trong REST API?',
    options: [
      {
        id: 'A',
        text: 'Vì giao thức HTTP không cho phép gửi mảng JSON trong request body.',
        explanation: 'Sai. HTTP vẫn gửi được mảng JSON bình thường.',
      },
      {
        id: 'B',
        text: 'Vì Bulk Operations luôn chạy nhanh hơn HTTP/2 multiplexing 100 lần.',
        explanation: 'Sai. HTTP/2 & HTTP/3 multiplexing đã giải quyết rất tốt chi phí nhiều request nhỏ mà vẫn giữ ngữ nghĩa sạch.',
      },
      {
        id: 'C',
        text: 'Vì Bulk tùy tiện làm giảm số lượng mã lỗi HTTP cần viết trong tài liệu.',
        explanation: 'Sai. Trái lại nó làm xử lý lỗi phức tạp hơn rất nhiều.',
      },
      {
        id: 'D',
        text: 'Vì nó phá vỡ ngữ nghĩa HTTP (khó trả 1 status code duy nhất khi partial failure), làm phức tạp hóa idempotency, caching, phân quyền từng item và rate limiting.',
        explanation: 'Chính xác (Ch.10)! Khi thực sự cần xử lý lô lớn, hãy cân nhắc mô hình Job bất đồng bộ (`202 Accepted`) có theo dõi trạng thái rõ ràng.',
      },
    ],
    correctId: 'D',
  },
  {
    id: 'api-q31',
    conceptTag: 'Ch.10 • Long-Running Async (202/303/Callbacks)',
    question: 'Mẫu thiết kế chuẩn công nghiệp cho một tác vụ chạy lâu (Long-running Asynchronous Operation) như pha chế thuốc hay xuất báo cáo lớn trong OpenAPI 3.1 là gì?',
    options: [
      {
        id: 'A',
        text: 'Giữ kết nối HTTP mở 5 phút cho tới khi chạy xong rồi trả về `200 OK`.',
        explanation: 'Sai. Dễ gây timeout ở proxy/gateway/client và cạn kiệt worker threads.',
      },
      {
        id: 'B',
        text: 'Trả ngay `202 Accepted` kèm header `Location` (URL kiểm tra tiến độ) và `Retry-After`; khi hoàn tất endpoint status trả `303 See Other` trỏ tới resource kết quả, đồng thời có thể hỗ trợ OAS `callbacks` (`{$request.body#/callbackUrl}`) hoặc `webhooks` để đẩy thông báo không cần polling.',
        explanation: 'Chính xác (Ch.10)! Kết hợp thêm `Idempotency-Key` và cơ chế cancellation để đảm bảo an toàn khi retry.',
      },
      {
        id: 'C',
        text: 'Trả ngay `201 Created` giả lập dù tác vụ chưa chạy và để client tự đoán khi nào dữ liệu xuất hiện.',
        explanation: 'Sai. `201 Created` khẳng định resource đích đã được tạo xong, gây sai lệch trạng thái cho client.',
      },
      {
        id: 'D',
        text: 'Trả `301 Moved Permanently` trong suốt thời gian tác vụ đang xử lý.',
        explanation: 'Sai. `301` bị trình duyệt/proxy cache vĩnh viễn và mang ngữ nghĩa chuyển hướng URL cố định.',
      },
    ],
    correctId: 'B',
  },
  {
    id: 'api-q32',
    conceptTag: 'Ch.11 • Open-World JSON Schema 2020-12 & OAS 3.1',
    question: 'Điểm khác biệt căn bản về triết lý mô hình hóa của JSON Schema (tương thích 100% Draft 2020-12 từ OAS 3.1.0) so với XML Schema truyền thống là gì?',
    options: [
      {
        id: 'A',
        text: 'JSON Schema mang bản chất Open-World (mặc định cho phép thuộc tính mở rộng trừ khi khóa bằng `additionalProperties: false`) và hỗ trợ nullable tự nhiên bằng `"type": ["string", "null"]`.',
        explanation: 'Chính xác (Ch.11)! Bản chất open-world hỗ trợ tiến hóa tương thích ngược thuận lợi, nhưng cần cân nhắc kỹ trade-off khi bật `additionalProperties: false` cho input bảo mật cao.',
      },
      {
        id: 'B',
        text: 'JSON Schema đóng chặt hoàn toàn (Closed-World), mặc định từ chối mọi thuộc tính không khai báo.',
        explanation: 'Sai. Mặc định của JSON Schema là open-world (`additionalProperties` mặc định cho phép).',
      },
      {
        id: 'C',
        text: 'Từ OAS 3.1.0 phải dùng từ khóa `nullable: true` cũ thay vì mảng kiểu `["string", "null"]`.',
        explanation: 'Sai. OAS 3.0 mới dùng `nullable: true`; OAS 3.1 tương thích 100% JSON Schema 2020-12 nên dùng `"type": ["string", "null"]`.',
      },
      {
        id: 'D',
        text: 'JSON Schema chỉ có 3 kiểu dữ liệu: string, number và object.',
        explanation: 'Sai. JSON Schema có 7 kiểu dữ liệu: `string`, `number`, `integer`, `boolean`, `array`, `object`, `null`.',
      },
    ],
    correctId: 'A',
  },
  {
    id: 'api-q33',
    conceptTag: 'Ch.11 • Composition & Conditional Validation',
    question: 'Trong JSON Schema 2020-12, sự khác biệt chính xác giữa `allOf`, `anyOf`, `oneOf` và cơ chế `if / then / else` là gì?',
    options: [
      {
        id: 'A',
        text: '`anyOf` bắt buộc khớp duy nhất 1 schema (XOR), còn `oneOf` chỉ cần khớp ít nhất 1 schema (OR).',
        explanation: 'Sai — bị đảo ngược giữa `anyOf` và `oneOf`!',
      },
      {
        id: 'B',
        text: '`allOf` tương đương AND (phải khớp mọi subschema — hay dùng để gộp/kế thừa), `anyOf` là OR (khớp ít nhất 1), `oneOf` là XOR (khớp DUY NHẤT 1), còn `if/then/else` áp dụng ràng buộc động phụ thuộc giá trị thực tế của dữ liệu.',
        explanation: 'Chính xác (Ch.11)! Ví dụ dùng `if/then/else` để bắt buộc `tax_id` chỉ khi `country == "EU"`.',
      },
      {
        id: 'C',
        text: '`if/then/else` không được hỗ trợ trong JSON Schema Draft 2020-12 mà chỉ có ở Python.',
        explanation: 'Sai. `if/then/else` là từ khóa chuẩn cực mạnh của JSON Schema 2020-12.',
      },
      {
        id: 'D',
        text: 'Dùng `oneOf` lồng 20 nhánh có hiệu năng nhanh nhất nên được khuyến khích cho mọi endpoint tải cao.',
        explanation: 'Sai. Chương 11 cảnh báo phải thận trọng chi phí tính toán của `anyOf`/`oneOf` phức tạp vì validator phải thử nhiều nhánh.',
      },
    ],
    correctId: 'B',
  },
  {
    id: 'api-q34',
    conceptTag: 'Ch.11 • Schema Security (Recursive DoS / ReDoS) & AJV',
    question: 'Cảnh báo bảo mật và hiệu năng nào ở Chương 11 đặc biệt quan trọng khi đưa JSON Schema vào kiểm định production & CI/CD (AJV CLI)?',
    options: [
      {
        id: 'A',
        text: 'Biên dịch lại (compile) JSON Schema trên từng HTTP request đến để đảm bảo dữ liệu luôn mới nhất.',
        explanation: 'Sai. Phải compile & cache schema MỘT LẦN khi khởi động ứng dụng để tối ưu hiệu năng.',
      },
      {
        id: 'B',
        text: 'Cho phép Recursive Schemas đệ quy không giới hạn chiều sâu để mô tả cây danh mục linh hoạt tối đa.',
        explanation: 'Sai. Đây chính là lỗ hổng Recursive Schema DoS bị cảnh báo nghiêm trọng ở Chương 11.',
      },
      {
        id: 'C',
        text: 'Phải thiết lập giới hạn chiều sâu lồng nhau tối đa (chống Recursive Schema DoS), tránh regex phức tạp gây ReDoS, compile & cache schema một lần khi khởi động và tự động kiểm chứng bằng AJV CLI trong CI/CD.',
        explanation: 'Chính xác (Ch.11)! Kết hợp whitelist `pattern`, `minLength`/`maxLength`, `format` và giới hạn biên số học giúp chặn SQLi/XSS và DoS hiệu quả.',
      },
      {
        id: 'D',
        text: 'Không nên kiểm định đầu vào bằng JSON Schema trên các API tài chính vì tốn CPU.',
        explanation: 'Sai. Sách khuyên cân bằng strict validation cho dữ liệu trọng yếu (tài chính) và relaxed validation cho dữ liệu phụ.',
      },
    ],
    correctId: 'C',
  },
  {
    id: 'api-q35',
    conceptTag: 'Ch.12 • Hypermedia Formats & Incremental Adoption',
    question: 'Đâu là đặc trưng chính xác của 4 định dạng Hypermedia (HAL, JSON-LD, Siren, JSON:API) và cách tiếp cận "Hypermedia-lite" không phá vỡ client cũ?',
    options: [
      {
        id: 'A',
        text: 'HAL gọn nhẹ (`_links`/`_embedded`); JSON-LD giàu ngữ nghĩa Linked Data/Schema.org mạnh cho AI; Siren hỗ trợ tường minh `actions` (method & fields); JSON:API chuẩn hóa toàn diện relationships/sparse fieldsets; nâng cấp dần bằng Content Negotiation (`Accept: application/vnd...`).',
        explanation: 'Chính xác (Ch.12)! Hypermedia-lite kết hợp vendor media type cho phép tiến hóa lên RMM Level 3 hoàn toàn tương thích ngược.',
      },
      {
        id: 'B',
        text: 'HAL là định dạng duy nhất hỗ trợ `actions` kèm biểu mẫu HTML, còn Siren không có `actions`.',
        explanation: 'Sai. HAL cơ bản chỉ có `_links` và `_embedded` (cần HAL-FORMS mới có `_templates`), trong khi Siren nổi bật với `actions` tường minh.',
      },
      {
        id: 'C',
        text: 'Muốn áp dụng Hypermedia bắt buộc phải đập đi xây lại toàn bộ API sang version v2 mới.',
        explanation: 'Sai. Incremental Adoption ("Hypermedia-lite") bổ sung `_links` dần hoặc dùng header `Accept` để tránh big-bang rewrite.',
      },
      {
        id: 'D',
        text: 'JSON:API không tương thích với chuẩn báo lỗi `problem+json` và không hỗ trợ phân trang.',
        explanation: 'Sai. JSON:API chuẩn hóa rất chặt cả pagination, sparse fieldsets và tương thích tốt với error patterns.',
      },
    ],
    correctId: 'A',
  },
  {
    id: 'api-q36',
    conceptTag: 'Ch.12 • AI-Navigable APIs & Arazzo vs. Hypermedia',
    question: 'Khi thiết kế API cho Autonomous AI Agents / LLMs ở Chương 12, vì sao cần Progressive Disclosure, `_actions` / HAL-FORMS `_templates`, và chúng khác gì với Arazzo Specification (2024)?',
    options: [
      {
        id: 'A',
        text: 'AI Agents cần nhồi toàn bộ cơ sở dữ liệu vào 1 response duy nhất để tiết kiệm số lượt gọi API.',
        explanation: 'Sai. Nhồi quá tải làm tràn context window, tăng chi phí token và gây ảo giác — cần Progressive Disclosure.',
      },
      {
        id: 'B',
        text: 'Arazzo (2024) thay thế hoàn toàn Hypermedia vì AI Agents không bao giờ gặp tình huống thay đổi trạng thái tại runtime.',
        explanation: 'Sai. Ngược lại, AI Agents cần thích nghi linh hoạt khi tồn kho, quyền hạn hoặc trạng thái thay đổi lúc chạy.',
      },
      {
        id: 'C',
        text: 'AI Agents suy đoán quy trình tốt hơn con người nên không cần metadata HTTP method hay mô tả trường nhập.',
        explanation: 'Sai. Con người có thể suy đoán từ ngữ cảnh ngầm, còn AI cần semantic clarity và input template tường minh.',
      },
      {
        id: 'D',
        text: 'Progressive Disclosure (từ root `/` + `/schema`) tránh quá tải context window; `_actions` & `_templates` (HAL-FORMS) cung cấp điều hướng ĐỘNG theo trạng thái runtime, bổ trợ cho Arazzo vốn mô tả chuỗi workflow TĨNH ngoài băng (out-of-band).',
        explanation: 'Chính xác (Ch.12)! Đây là điểm nhấn hiện đại nhất của ấn bản 2025: kết hợp Arazzo cho orchestration cố định và Hypermedia động cho autonomous AI.',
      },
    ],
    correctId: 'D',
  },
  {
    id: 'api-q37',
    conceptTag: 'Ch.13 • Global /v1/ Anti-Pattern & Postel’s Law',
    question: 'Vì sao hardcode Global Versioning `/v1/` ngay trong base URL toàn hệ thống thường bị coi là anti-pattern, và cách tiếp cận Evolution-only dựa trên nguyên lý nào?',
    options: [
      {
        id: 'A',
        text: 'Global `/v1/` buộc phải nhân bản toàn bộ API và phình to nợ kỹ thuật khi chỉ 1 endpoint thay đổi; Evolution-only dựa trên Postel’s Law ("Be conservative in what you send, be liberal in what you accept") và tạo resource variant mới khi buộc phải phá vỡ.',
        explanation: 'Chính xác (Ch.13)! Minh họa trực tiếp ở Capstone Magic Items Store: thay vì tạo `/v2/catalog`, hệ thống tạo tài nguyên sạch mới `/products`.',
      },
      {
        id: 'B',
        text: 'Global `/v1/` vi phạm chuẩn RFC 9110 của HTTP khiến trình duyệt không gọi được.',
        explanation: 'Sai. Trình duyệt vẫn gọi bình thường, nhưng chi phí bảo trì và nhân bản phiên bản tăng vọt.',
      },
      {
        id: 'C',
        text: 'Postel’s Law khuyên server hãy từ chối nghiêm ngặt mọi trường không biết và tự do xóa trường cũ trong response.',
        explanation: 'Sai — ngược hoàn toàn với Postel’s Law (Robustness Principle).',
      },
      {
        id: 'D',
        text: 'Evolution-only nghĩa là cấm tuyệt đối việc thêm tính năng mới vào API sau khi go-live.',
        explanation: 'Sai. Evolution-only tiến hóa liên tục bằng các thay đổi tương thích ngược (additive/optional).',
      },
    ],
    correctId: 'A',
  },
  {
    id: 'api-q38',
    conceptTag: 'Ch.13 • Stripe Acacia Hybrid Versioning',
    question: 'Mô hình Hybrid Versioning nổi tiếng của Stripe (như bản phát hành **Acacia** ở Chương 13) vận hành theo cơ chế nào?',
    options: [
      {
        id: 'A',
        text: 'Không bao giờ phát hành breaking changes trong suốt lịch sử công ty.',
        explanation: 'Sai. Stripe vẫn cần các bản major để hiện đại hóa nhưng tổ chức chúng theo nhịp điệu có thể dự báo.',
      },
      {
        id: 'B',
        text: 'Phát hành breaking changes ngẫu nhiên mỗi tuần để ép lập trình viên cập nhật liên tục.',
        explanation: 'Sai. Đây là phản mẫu gây mất niềm tin cộng đồng.',
      },
      {
        id: 'C',
        text: 'Kết hợp cập nhật tương thích ngược (non-breaking) hàng tháng với các bản major release định kỳ 6 tháng có tên riêng (vd Acacia) đồng bộ chặt với SDK.',
        explanation: 'Chính xác (Ch.13)! Giúp doanh nghiệp nhận tính năng mới liên tục mà vẫn lập kế hoạch nâng cấp major chủ động hai lần mỗi năm.',
      },
      {
        id: 'D',
        text: 'Ép toàn bộ khách hàng trên thế giới tự động chuyển sang bản mới trong vòng 24 giờ sau khi thông báo.',
        explanation: 'Sai. Stripe nổi tiếng với hỗ trợ đa phiên bản ghim theo tài khoản và thời gian chuyển đổi dài.',
      },
    ],
    correctId: 'C',
  },
  {
    id: 'api-q39',
    conceptTag: 'Ch.13 • Dual-Channel Deprecation (RFC 8594 & 410 Gone)',
    question: 'Trong quá trình khai tử `/catalog` chuyển sang `/products` của Magic Items Store, chiến lược Dual-Channel Deprecation & Sunsetting chuẩn xác gồm những yếu tố nào?',
    options: [
      {
        id: 'A',
        text: 'Chỉ cần đánh dấu `deprecated: true` trong file OpenAPI, không cần thêm HTTP headers vì không ai đọc headers.',
        explanation: 'Sai. Cần tín hiệu kênh kép (Dual-Channel): cả runtime headers lẫn kênh tĩnh/DX để công cụ giám sát tự phát hiện.',
      },
      {
        id: 'B',
        text: 'Gắn runtime headers `Deprecation: true`, `Sunset` (chuẩn RFC 8594) và `Link` (`rel="sunset"`/migration guide) song song kênh tĩnh (OAS/SDK/email), chỉ deprecate Narrowest Viable Unit, duy trì ân hạn 6 tháng và trả mã `410 Gone` khi sunset chính thức.',
        explanation: 'Chính xác (Ch.13)! Trả `410 Gone` kèm hướng dẫn di chuyển rõ ràng hơn hẳn `404 Not Found` vì khẳng định tài nguyên đã ngừng vĩnh viễn.',
      },
      {
        id: 'C',
        text: 'Âm thầm tắt endpoint `/catalog` và trả mã `500 Internal Server Error` để ép khách hàng liên hệ bộ phận hỗ trợ.',
        explanation: 'Sai. Gây gián đoạn nghiêm trọng và phá hủy uy tín sản phẩm API.',
      },
      {
        id: 'D',
        text: 'Luôn khai tử toàn bộ API cùng lúc thay vì deprecate từng trường hay từng endpoint nhỏ nhất.',
        explanation: 'Sai. Nguyên tắc vàng là "Deprecate Narrowest Viable Unit" để giảm thiểu ảnh hưởng tới consumer.',
      },
    ],
    correctId: 'B',
  },
  {
    id: 'api-q40',
    conceptTag: 'Ch.13 • Security Evolution (HMAC-SHA1) & Apideck Migration',
    question: 'Về nâng cấp bảo mật API và quản trị di chuyển SDK thực tế ở Chương 13 (Twilio, Stripe, Apideck 2025), nhận định nào sau đây ĐÚNG?',
    options: [
      {
        id: 'A',
        text: 'Twilio bảo vệ webhook bằng chữ ký xác thực `HMAC-SHA1` kết hợp HTTPS/TLS; Stripe nâng cấp Idempotency v1→v2; và Apideck (2025) chuyển đổi sang Speakeasy SDK thành công nhờ 6 bước bắt đầu từ phân tích usage telemetry trước khi sunset.',
        explanation: 'Chính xác (Ch.13)! Kết hợp bảo mật kênh bất đồng bộ, tài liệu migration viết cho "lập trình viên mệt mỏi lúc 5h chiều thứ Sáu" và theo dõi telemetry là chuẩn mực Change Management.',
      },
      {
        id: 'B',
        text: 'Webhooks chỉ cần gửi qua HTTP không mã hóa vì dữ liệu sự kiện không quan trọng.',
        explanation: 'Sai. Webhook không có TLS và chữ ký HMAC rất dễ bị giả mạo (spoofing) hoặc nghe lén.',
      },
      {
        id: 'C',
        text: 'Apideck (2025) tắt SDK cũ trước rồi mới gửi khảo sát hỏi xem có khách hàng nào bị ảnh hưởng không.',
        explanation: 'Sai. Bước 1 của Apideck là phân tích usage telemetry để biết chính xác từng khách hàng đang gọi bản nào.',
      },
      {
        id: 'D',
        text: 'Hệ thống legacy chỉ tiêu tốn khoảng 5% ngân sách IT nên nên viết lại big-bang toàn bộ thay vì tái cấu trúc lặp từng bước.',
        explanation: 'Sai. Chương 13 nêu rõ hệ thống legacy ngốn 60–80% ngân sách IT và khuyến nghị hiện đại hóa lặp từng bước (iterative modernization) thay vì big-bang rewrite.',
      },
    ],
    correctId: 'A',
  },
];
