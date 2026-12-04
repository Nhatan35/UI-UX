import type { QuizQuestion } from '../../types/curriculum';

export const BACKEND_QUIZ: QuizQuestion[] = [
  // ======================== CHAPTER 1 (3 câu: be-q1 .. be-q3) ========================
  {
    id: 'be-q1',
    conceptTag: 'Ch.1 (pp. 31–44) • Requirements & Shadowing',
    question:
      'Trong chu trình lấy yêu cầu 5 bước cho Pizza Place v1, vì sao tác giả khuyến nghị kết hợp Shadowing (quan sát thực tế) với Low-fidelity Prototypes trước khi viết code?',
    options: [
      {
        id: 'A',
        text: 'Để tự động sinh ra toàn bộ mã nguồn backend từ bản vẽ giao diện mà không cần lập trình viên',
        explanation: 'Sai. Low-fidelity prototype chỉ là bản phác thảo rẻ và nhanh để kiểm chứng luồng nghiệp vụ, không sinh mã nguồn production.',
      },
      {
        id: 'B',
        text: 'Để phát hiện các "hacks/tricks" ẩn trong quy trình thật và cắt bỏ tính năng thừa (như tùy biến topping quá phức tạp) với chi phí thấp',
        explanation: 'Chính xác (Ch.1, pp. 38–44)! Quan sát trực tiếp domain expert giúp lộ ra thói quen vận hành không có trong tài liệu, còn prototype giúp chốt Source of Truth tránh over-engineering.',
      },
      {
        id: 'C',
        text: 'Để xây sẵn toàn bộ tính năng cho 5 năm tới (future-proofing) ngay từ phiên bản v1',
        explanation: 'Sai. Tác giả cảnh báo gay gắt về future-proofing sớm vì tạo ra dead code và nợ kỹ thuật (tech debt).',
      },
      {
        id: 'D',
        text: 'Vì kỹ sư backend không cần quan tâm đến bài toán kinh doanh hay ngân sách của chủ tiệm',
        explanation: 'Sai. Bước 2 của chu trình yêu cầu hiểu rõ bức tranh kinh doanh và giới hạn ngân sách.',
      },
    ],
    correctId: 'B',
  },
  {
    id: 'be-q2',
    conceptTag: 'Ch.1 (pp. 34–38) • Functional vs Non-Functional',
    question:
      'Pedro Marquez-Soto ví vai trò của Non-functional Requirements (tải lượng, độ trễ, ngân sách, bảo mật) trong thiết kế backend giống với khái niệm nào?',
    options: [
      {
        id: 'A',
        text: 'Các ràng buộc (constraints) trong bài toán Quy hoạch tuyến tính (Linear Programming) giúp khoanh vùng kiến trúc tối ưu',
        explanation: 'Chính xác (Ch.1, pp. 34–38)! Các ràng buộc phi chức năng giới hạn không gian nghiệm để kỹ sư chọn đúng kiến trúc phù hợp quy mô và ngân sách thay vì thiết kế mù quáng.',
      },
      {
        id: 'B',
        text: 'Các tính năng phụ chỉ cần bổ sung sau khi hệ thống đã chạy trên production 1 năm',
        explanation: 'Sai. Bỏ qua yêu cầu phi chức năng từ đầu dẫn tới phải đập đi xây lại kiến trúc khi mở rộng.',
      },
      {
        id: 'C',
        text: 'Danh sách các nút bấm và màn hình trên giao diện người dùng',
        explanation: 'Sai. Đó là phần hiển thị phục vụ Functional Requirements (tính năng hệ thống làm gì).',
      },
      {
        id: 'D',
        text: 'Các biến môi trường chỉ dùng trong lúc chạy Unit Test nội bộ',
        explanation: 'Sai. Non-functional requirements định hình toàn bộ kiến trúc vận hành thực tế.',
      },
    ],
    correctId: 'A',
  },
  {
    id: 'be-q3',
    conceptTag: 'Ch.1 (pp. 47–51) • 7 Building Blocks',
    question:
      'Tập hợp nào sau đây mô tả đúng 7 Building Blocks cốt lõi của một hệ thống Backend hiện đại theo Chương 1?',
    options: [
      {
        id: 'A',
        text: 'HTML, CSS, JavaScript, Webpack, Figma, Photoshop và trình duyệt Chrome',
        explanation: 'Sai. Đây là công cụ phía giao diện và thiết kế frontend, không phải 7 khối kiến trúc backend.',
      },
      {
        id: 'B',
        text: 'Chỉ gồm 1 máy chủ Web Server duy nhất và 1 tệp Excel lưu danh sách người dùng',
        explanation: 'Sai. Mô hình đó không đáp ứng được ứng dụng đa người dùng ở quy mô production.',
      },
      {
        id: 'C',
        text: 'Web Servers/Load Balancers, API Layer/Auth, Message Queues, Logging Services, Business Services, Database & File Storage, và CI/CD',
        explanation: 'Chính xác (Ch.1, pp. 47–51)! Đây chính là 7 khối nền tảng xuyên suốt toàn bộ 12 chương của cuốn sách.',
      },
      {
        id: 'D',
        text: 'Chỉ gồm Database, ORM, và Framework MVC đóng gói thành một tệp WAR duy nhất',
        explanation: 'Sai. Thiếu các khối thiết yếu như Load Balancer, API Layer, Message Queue, Logging và CI/CD.',
      },
    ],
    correctId: 'C',
  },

  // ======================== CHAPTER 2 (4 câu: be-q4 .. be-q7) ========================
  {
    id: 'be-q4',
    conceptTag: 'Ch.2 (pp. 62–76) • HTTP & ThreadPoolExecutor',
    question:
      'Trong thí nghiệm tự viết Java Web Server bằng `ServerSocket(8080)`, điều gì xảy ra khi gặp tác vụ chậm (`Thread.sleep(10000)`) trên mô hình Single-thread và cách khắc phục trong sách là gì?',
    options: [
      {
        id: 'A',
        text: 'Server tự động chuyển sang giao thức UDP để không phải chờ đợi',
        explanation: 'Sai. HTTP truyền thống trong bài học chạy trên kết nối TCP socket, không tự nhảy sang UDP.',
      },
      {
        id: 'B',
        text: 'Các request đến sau bị xếp hàng chờ nối tiếp 10 giây; cần nâng cấp sang Multi-threaded dùng `ThreadPoolExecutor` (ví dụ `Executors.newCachedThreadPool()`)',
        explanation: 'Chính xác (Ch.2, pp. 68–76)! Single-thread bị nghẽn toàn bộ hàng đợi khi một kết nối chậm, còn Thread Pool cho phép xử lý đồng thời nhiều request độc lập.',
      },
      {
        id: 'C',
        text: 'Chỉ cần dùng Java Stream API đọc thẳng `InputStream` của socket là hết nghẽn',
        explanation: 'Sai. Ngược lại, tác giả còn cảnh báo tránh dùng Java Stream API trên TCP socket vì dễ gây treo (hang) luồng đọc.',
      },
      {
        id: 'D',
        text: 'Tăng kích thước ổ cứng HDD trên server sẽ giúp Single-thread chạy song song',
        explanation: 'Sai. Nút cổ chai ở đây là kiến trúc xử lý đồng thời (concurrency), không phải dung lượng ổ đĩa.',
      },
    ],
    correctId: 'B',
  },
  {
    id: 'be-q5',
    conceptTag: 'Ch.2 (pp. 77–82) • Express & HTTPS/TLS',
    question:
      'Khi đưa ứng dụng Node.js/Express lên môi trường Production, nhận định nào sau đây là ĐÚNG về chứng chỉ HTTPS/SSL và tối ưu truyền tải?',
    options: [
      {
        id: 'A',
        text: 'Có thể dùng chứng chỉ tự ký (`openssl` self-signed) cho khách hàng công khai để tiết kiệm chi phí',
        explanation: 'Sai. Chứng chỉ self-signed chỉ dành cho phát triển nội bộ (dev); trình duyệt sẽ cảnh báo nguy hiểm với người dùng thật.',
      },
      {
        id: 'B',
        text: 'Chạy HTTP trơn là đủ nếu ứng dụng đã đặt mật khẩu ở trang đăng nhập',
        explanation: 'Sai. Trên HTTP trơn, kẻ tấn công dùng packet sniffer có thể đọc trực tiếp mật khẩu và token dưới dạng văn bản rõ.',
      },
      {
        id: 'C',
        text: 'Bắt buộc dùng HTTPS với chứng chỉ từ CA uy tín (trả phí hoặc Let’s Encrypt) và bật middleware `compression()` (`gzip`) giảm băng thông',
        explanation: 'Chính xác (Ch.2, pp. 77–82)! Mã hóa in-transit chặn nghe lén gói tin, còn gzip nén phản hồi giúp tăng tốc độ tải đáng kể.',
      },
      {
        id: 'D',
        text: 'Bật `compression()` sẽ tự động mã hóa đường truyền thay thế cho SSL/TLS',
        explanation: 'Sai. Nén dữ liệu (gzip) hoàn toàn khác với mã hóa bảo mật (TLS).',
      },
    ],
    correctId: 'C',
  },
  {
    id: 'be-q6',
    conceptTag: 'Ch.2 (pp. 83–87) • Layered & Server Computing',
    question:
      'Theo quy tắc vàng về phân bổ tính toán Client vs. Server và Layered Architecture ở Chương 2, đội kỹ sư nên khởi đầu một hệ thống mới như thế nào?',
    options: [
      {
        id: 'A',
        text: 'Đặt 100% business logic ở Server (tách lớp Presentation / Business / Persistence), chỉ đẩy về Client phần nhẹ CPU khi bị nghẽn network latency',
        explanation: 'Chính xác (Ch.2, pp. 83–87)! Giữ logic nghiệp vụ trên server đảm bảo kiểm soát bảo mật, đồng nhất luật chơi và dễ cập nhật mà không lệ thuộc thiết bị client.',
      },
      {
        id: 'B',
        text: 'Viết gộp câu lệnh SQL và mã HTML vào chung một tệp PHP procedural để giảm số lượng file',
        explanation: 'Sai. Đây chính là phản mẫu (anti-pattern) được tác giả trích dẫn để minh họa hệ thống khó bảo trì và khó kiểm thử.',
      },
      {
        id: 'C',
        text: 'Đưa toàn bộ logic tính giá, kiểm tra quyền và kết nối thẳng DB lên trình duyệt để giảm tải cho máy chủ',
        explanation: 'Sai. Client là môi trường không đáng tin cậy — người dùng có thể chỉnh sửa mã JavaScript để gian lận.',
      },
      {
        id: 'D',
        text: 'Dùng kiến trúc Peer-to-Peer (P2P) cho mọi ứng dụng thương mại điện tử thay cho Client-Server',
        explanation: 'Sai. P2P phù hợp chia sẻ tệp/blockchain phi tập trung, còn ứng dụng doanh nghiệp cần tận dụng hạ tầng HTTP Client-Server ổn định.',
      },
    ],
    correctId: 'A',
  },
  {
    id: 'be-q7',
    conceptTag: 'Ch.2 (pp. 88–90) • Stateless & Redis Session',
    question:
      'Tại sao việc lưu trạng thái phiên đăng nhập (session) trong RAM cục bộ của từng Web Server hoặc phụ thuộc vào Sticky Sessions lại gây cản trở mở rộng ngang?',
    options: [
      {
        id: 'A',
        text: 'Vì RAM của Web Server không thể lưu được chuỗi JSON hay đối tượng người dùng',
        explanation: 'Sai. RAM lưu được rất nhanh, nhưng dữ liệu bị cô lập trong từng máy chủ riêng lẻ.',
      },
      {
        id: 'B',
        text: 'Vì giao thức HTTP chỉ cho phép chạy tối đa 1 Web Server duy nhất phía sau Load Balancer',
        explanation: 'Sai. Load Balancer được sinh ra để phân tải cho hàng chục đến hàng nghìn Web Server.',
      },
      {
        id: 'C',
        text: 'Vì Redis không hỗ trợ lưu thông tin đăng nhập của nhiều người dùng cùng lúc',
        explanation: 'Sai. Ngược lại, Redis Cluster chính là giải pháp chuẩn để chia sẻ session tập trung.',
      },
      {
        id: 'D',
        text: 'Vì khi một Web Server sập hoặc Load Balancer xoay vòng Round-robin sang server khác, người dùng bị mất session; cần tách session ra Redis cluster để Web Server hoàn toàn Stateless',
        explanation: 'Chính xác (Ch.2, pp. 88–90)! Kiến trúc Stateless cho phép thêm/bớt hoặc thay thế bất kỳ Web Server nào mà không làm gián đoạn phiên người dùng.',
      },
    ],
    correctId: 'D',
  },

  // ======================== CHAPTER 3 (4 câu: be-q8 .. be-q11) ========================
  {
    id: 'be-q8',
    conceptTag: 'Ch.3 (pp. 99–106) • Interfaces, DI & GoF Patterns',
    question:
      'Trong thiết kế Local API ở Chương 3, việc tách `OrderService` khỏi `MySQLService` thông qua một interface chung `DBService` mang lại lợi ích cốt lõi nào?',
    options: [
      {
        id: 'A',
        text: 'Cho phép hoán đổi linh hoạt triển khai thực tế (MySQL, MongoDB, Remote API hoặc Mock trong Unit Test) mà không phải sửa code nghiệp vụ của `OrderService`',
        explanation: 'Chính xác (Ch.3, pp. 99–105)! Đây là sức mạnh của Dependency Inversion / IoC kết hợp các mẫu Adapter, Facade, Proxy.',
      },
      {
        id: 'B',
        text: 'Tự động tăng tốc độ truy vấn SQL lên gấp 10 lần mà không cần đánh Index',
        explanation: 'Sai. Interface giúp giảm phụ thuộc kiến trúc (decoupling), không thay thế việc tối ưu CSDL.',
      },
      {
        id: 'C',
        text: 'Loại bỏ hoàn toàn nhu cầu sử dụng bất kỳ cơ sở dữ liệu nào trên production',
        explanation: 'Sai. Hệ thống vẫn cần một implementation lưu trữ thật ở tầng dưới.',
      },
      {
        id: 'D',
        text: 'Chỉ áp dụng được cho ngôn ngữ lập trình Java, không áp dụng được cho Go hay TypeScript',
        explanation: 'Sai. Tư duy lập trình hướng Interface và DI là nguyên lý bất biến của kỹ thuật phần mềm ở mọi ngôn ngữ hiện đại.',
      },
    ],
    correctId: 'A',
  },
  {
    id: 'be-q9',
    conceptTag: 'Ch.3 (pp. 107–120) • gRPC vs SOAP vs REST',
    question:
      'So sánh giữa gRPC và REST khi lựa chọn giao thức Remote API, nhận định nào phản ánh đúng phân tích của Pedro Marquez-Soto?',
    options: [
      {
        id: 'A',
        text: 'gRPC chạy trên XML/WSDL giống SOAP nên rất chậm và chỉ dùng cho hệ thống legacy cũ',
        explanation: 'Sai. SOAP mới dùng XML/WSDL nặng nề ("chatty"); gRPC chạy trên HTTP/2 và Protocol Buffers nhị phân cực nhanh.',
      },
      {
        id: 'B',
        text: 'gRPC siêu nhanh nhờ HTTP/2 + Protobuf nhưng gắn kết chặt (tight coupling) và khó tự khám phá (low discoverability), nên phù hợp nhất cho giao tiếp Microservices nội bộ thay vì Public API',
        explanation: 'Chính xác (Ch.3, pp. 107–120)! Với Public API như Pizza Corner cần trình duyệt và bên thứ ba dễ tích hợp, REST là lựa chọn vượt trội hơn.',
      },
      {
        id: 'C',
        text: 'REST không thể truyền dữ liệu JSON mà chỉ hỗ trợ văn bản thuần không cấu trúc',
        explanation: 'Sai. JSON là định dạng trao đổi phổ biến nhất của REST API hiện đại.',
      },
      {
        id: 'D',
        text: 'gRPC loại bỏ hoàn toàn khái niệm Contract/Schema giữa client và server',
        explanation: 'Sai. gRPC dựa chặt chẽ vào file contract `.proto` (`proto3`) biên dịch bằng `protoc`.',
      },
    ],
    correctId: 'B',
  },
  {
    id: 'be-q10',
    conceptTag: 'Ch.3 (pp. 121–133) • REST Idempotency & Caching',
    question:
      'Trong thiết kế REST API chuẩn mực, phát biểu nào là ĐÚNG về tính lũy đẳng (Idempotency) của các HTTP Methods và cơ chế Caching/HATEOAS?',
    options: [
      {
        id: 'A',
        text: '`POST` luôn có tính idempotent vì gọi nhiều lần chỉ tạo đúng 1 tài nguyên duy nhất',
        explanation: 'Sai. `POST` mặc định KHÔNG idempotent (gọi 2 lần có thể tạo 2 đơn hàng/giao dịch trùng); `GET`, `PUT`, `DELETE` mới mang tính idempotent theo chuẩn HTTP.',
      },
      {
        id: 'B',
        text: 'REST cấm hoàn toàn việc đánh phiên bản (Versioning) qua URI `/v2/...` hoặc Header `Accept-Version`',
        explanation: 'Sai. Cả URI versioning và Header versioning đều là các chiến lược hợp lệ được trình bày rõ trong sách.',
      },
      {
        id: 'C',
        text: '`GET`, `PUT`, `DELETE` là idempotent (khác với `POST`); REST tận dụng mạnh HTTP Caching (`Cache-Control`, `ETag`, `Expires`) và có thể dẫn hướng bằng HATEOAS/HAL `_links`',
        explanation: 'Chính xác (Ch.3, pp. 121–133)! Hiểu rõ idempotency giúp thiết kế retry an toàn, còn ETag/Cache-Control giảm tải server cực hiệu quả.',
      },
      {
        id: 'D',
        text: 'Tên tài nguyên REST nên đặt bằng động từ như `/getOrderById` và `/deletePizza`',
        explanation: 'Sai. REST dùng danh từ nhất quán (ví dụ `/order`, `/menu`) và dùng HTTP verb (`GET`, `PUT`, `DELETE`) để biểu diễn hành động.',
      },
    ],
    correctId: 'C',
  },
  {
    id: 'be-q11',
    conceptTag: 'Ch.3 (pp. 134–138) • GraphQL Trade-offs',
    question:
      'GraphQL giải quyết rất tốt bài toán over-fetching và nhiều vòng gọi mạng (round-trips) cho ứng dụng di động, nhưng điểm đánh đổi (trade-off) lớn nhất của nó so với REST là gì?',
    options: [
      {
        id: 'A',
        text: 'GraphQL không thể định nghĩa schema hay kiểu dữ liệu rõ ràng cho các trường trả về',
        explanation: 'Sai. GraphQL có ngôn ngữ định nghĩa schema rất chặt chẽ (SDL với `type`, `Query`, `Mutation`).',
      },
      {
        id: 'B',
        text: 'GraphQL không chạy được trên giao thức HTTP/HTTPS',
        explanation: 'Sai. GraphQL thường chạy trực tiếp trên một endpoint HTTP/HTTPS (thường là `POST /graphql`).',
      },
      {
        id: 'C',
        text: 'GraphQL chỉ hoạt động duy nhất với cơ sở dữ liệu Graph DB như Neo4j',
        explanation: 'Sai. GraphQL Resolvers có thể kết hợp dữ liệu từ SQL, NoSQL, REST services và cache bất kỳ.',
      },
      {
        id: 'D',
        text: 'Khó tận dụng cơ chế HTTP native caching (URL/CDN/ETag) do phần lớn truy vấn linh hoạt đều gửi qua cùng một endpoint `POST`',
        explanation: 'Chính xác (Ch.3, pp. 134–138)! Vì mỗi client yêu cầu cấu trúc trường khác nhau qua một điểm vào duy nhất, caching ở tầng HTTP/CDN phức tạp hơn nhiều so với REST.',
      },
    ],
    correctId: 'D',
  },

  // ======================== CHAPTER 4 (3 câu: be-q12 .. be-q14) ========================
  {
    id: 'be-q12',
    conceptTag: 'Ch.4 (pp. 155–171) • SQL, NoSQL, Graph & S3',
    question:
      'Áp dụng nguyên lý "No Free Lunch" khi chọn công cụ lưu trữ dữ liệu ở Chương 4, cặp ghép nào sau đây là SAI?',
    options: [
      {
        id: 'A',
        text: 'Document DB (MongoDB) → Dữ liệu có tính cục bộ cao (high locality 1:N nhúng chung), ít quan hệ chéo, dễ mở rộng ngang',
        explanation: 'Đây là cặp ghép ĐÚNG (Ch.4, pp. 156–160). Document DB tỏa sáng khi cần đọc/ghi cả cụm tài liệu ít JOIN.',
      },
      {
        id: 'B',
        text: 'Relational DB (SQL) → Dữ liệu cấu trúc cố định, nhiều quan hệ N:M cần chuẩn hóa giữ Single Source of Truth (như thực đơn Pizza Place v1)',
        explanation: 'Đây là cặp ghép ĐÚNG (Ch.4, pp. 160–164, 184–187).',
      },
      {
        id: 'C',
        text: 'Lưu trực tiếp toàn bộ ảnh và video độ phân giải cao dưới dạng cột `BLOB` bên trong bảng Relational DB để tối ưu hiệu năng truy vấn',
        explanation: 'Chính xác — đây là cặp ghép SAI (Ch.4, pp. 168–171)! Nhồi BLOB làm phình to DB, chậm backup và nghẽn I/O; chuẩn production phải lưu tệp gốc trên File Storage (AWS S3/Azure Blob) và chỉ lưu metadata/link trong DB.',
      },
      {
        id: 'D',
        text: 'Graph DB (Neo4j Cypher) → Dữ liệu mạng lưới đa chiều N:M:O nơi bản thân mối quan hệ là công dân hạng nhất',
        explanation: 'Đây là cặp ghép ĐÚNG (Ch.4, pp. 164–167).',
      },
    ],
    correctId: 'C',
  },
  {
    id: 'be-q13',
    conceptTag: 'Ch.4 (pp. 172–176) • SQLite Index Benchmark',
    question:
      'Trong thực nghiệm SQLite trên 100.000 bản ghi ở Chương 4, việc tạo Index đã làm thay đổi độ phức tạp tìm kiếm như thế nào?',
    options: [
      {
        id: 'A',
        text: 'Chuyển từ tìm kiếm tuyến tính `O(n)` (thời gian tăng thẳng theo số dòng) sang cấu trúc cây B-Tree `O(log N)` (đường cong thời gian gần như phẳng)',
        explanation: 'Chính xác (Ch.4, pp. 172–176)! B-Tree Index giảm số phép so sánh từ hàng trăm nghìn xuống chỉ vài bước duyệt cây.',
      },
      {
        id: 'B',
        text: 'Giảm hoàn toàn dung lượng ổ đĩa của bảng xuống một nửa và tăng tốc mọi lệnh `INSERT`',
        explanation: 'Sai. Index tốn thêm dung lượng lưu trữ và tạo thêm chi phí cập nhật cây chỉ mục khi ghi (`INSERT`/`UPDATE`/`DELETE`).',
      },
      {
        id: 'C',
        text: 'Biến mọi truy vấn không có mệnh đề `WHERE` thành `O(1)` tức thì',
        explanation: 'Sai. Nếu không lọc theo cột đánh Index (full scan), cơ sở dữ liệu vẫn phải duyệt toàn bộ dữ liệu.',
      },
      {
        id: 'D',
        text: 'Chỉ có tác dụng trên bảng có ít hơn 50 dòng dữ liệu',
        explanation: 'Sai. Bảng càng lớn (hàng trăm nghìn tới hàng tỷ dòng), lợi ích từ `O(n)` xuống `O(log N)` càng cách biệt khổng lồ.',
      },
    ],
    correctId: 'A',
  },
  {
    id: 'be-q14',
    conceptTag: 'Ch.4 (pp. 149–153, 177–182) • Hybrid Backup & Redis',
    question:
      'Trong 4 chiến lược Backup & Recovery của Chương 4, vì sao chiến lược **Hybrid** được ưu tiên trong thực tế thay cho File-level copy đơn thuần?',
    options: [
      {
        id: 'A',
        text: 'Vì File-level copy không cần dừng DB nhưng tốn quá nhiều băng thông mạng quốc tế',
        explanation: 'Sai. File-level copy an toàn thường yêu cầu dừng hoặc khóa DB (downtime) để tránh tệp dữ liệu bị ghi nửa chừng không nhất quán.',
      },
      {
        id: 'B',
        text: 'Vì Hybrid kết hợp Periodic Full Backup định kỳ với Activity Log Replay (Oplog/SQL log) để khôi phục chính xác khoảng trống dữ liệu mới nhất mà không cần phát lại nhật ký từ ngày đầu',
        explanation: 'Chính xác (Ch.4, pp. 177–182)! Mô hình này cân bằng hoàn hảo giữa tốc độ phục hồi (RTO) và độ thất thoát dữ liệu cực thấp (RPO), tương đồng 2 cơ chế Snapshot + Ordered Action Log của Redis.',
      },
      {
        id: 'C',
        text: 'Vì Hybrid chỉ sao lưu dữ liệu nằm trong RAM Heap của ứng dụng chứ không chạm tới ổ cứng',
        explanation: 'Sai. RAM Heap là bộ nhớ bay hơi (volatile), mất sạch khi mất điện.',
      },
      {
        id: 'D',
        text: 'Vì Hybrid cho phép đặt luôn Database chung một máy chủ với App Server mà không sợ SPOF',
        explanation: 'Sai. Chương 4 nhấn mạnh luôn tách Database ra khỏi App Server để tránh SPOF và tranh chấp RAM.',
      },
    ],
    correctId: 'B',
  },

  // ======================== CHAPTER 5 (3 câu: be-q15 .. be-q17) ========================
  {
    id: 'be-q15',
    conceptTag: 'Ch.5 (pp. 192–200) • Manual Testing Strengths',
    question:
      'Dù tự động hóa kiểm thử rất quan trọng, Chương 5 khẳng định Manual Testing vẫn sở hữu 3 ưu điểm không thể thay thế bởi máy móc. Đó là 3 ưu điểm nào?',
    options: [
      {
        id: 'A',
        text: 'Chạy nhanh hơn Unit Test hàng nghìn lần, không bao giờ sai sót và không tốn nhân sự',
        explanation: 'Sai. Manual testing tốn thời gian, dễ mệt mỏi và không nhanh bằng automated tests.',
      },
      {
        id: 'B',
        text: 'Tự động sửa mã nguồn, tự tạo Docker image và tự cập nhật schema SQL',
        explanation: 'Sai. Đây không phải đặc điểm của kiểm thử thủ công.',
      },
      {
        id: 'C',
        text: 'Khả năng khám phá ngẫu hứng (Explorability), xác thực chéo toàn diện (Horizontal validation) và góc nhìn lấy người dùng làm trung tâm (User-centered vision)',
        explanation: 'Chính xác (Ch.5, pp. 196–200)! Kèm quy tắc vàng "Let others test your code" vì tác giả đoạn code thường có thiên kiến xác nhận (confirmation bias).',
      },
      {
        id: 'D',
        text: 'Khả năng tạo ra 100.000 request/giây đồng thời để giả lập tấn công DDoS',
        explanation: 'Sai. Đó là nhiệm vụ của công cụ Load Testing tự động.',
      },
    ],
    correctId: 'C',
  },
  {
    id: 'be-q16',
    conceptTag: 'Ch.5 (pp. 206–215, 224) • Stub vs Mock & Code Smell',
    question:
      'Sự khác biệt chính xác giữa **Stub** và **Mock** trong Unit Testing là gì, và việc phải mock quá nhiều phụ thuộc trong một bài test báo hiệu điều gì?',
    options: [
      {
        id: 'A',
        text: 'Stub trả về phản hồi cứng định sẵn; Mock kiểm chứng cả hành vi tương tác (số lần gọi `call_count`, tham số truyền vào); phải mock quá nhiều là code smell của thiết kế gắn kết chặt (tight coupling)',
        explanation: 'Chính xác (Ch.5, pp. 208–215, 224)! Khi một hàm cần hàng loạt mock để chạy nổi, hãy tái cấu trúc tách nhỏ trách nhiệm thay vì tiếp tục nhồi mock.',
      },
      {
        id: 'B',
        text: 'Stub luôn kết nối trực tiếp cơ sở dữ liệu production, còn Mock chỉ dùng trong kiểm thử thủ công',
        explanation: 'Sai. Cả Stub và Mock đều là Test Doubles dùng trong kiểm thử tự động để tách rời phụ thuộc chậm/không xác định.',
      },
      {
        id: 'C',
        text: 'Mock chỉ có ở Java (Mockito), còn Python `unittest` không có khái niệm Mock',
        explanation: 'Sai. Sách minh họa trực tiếp Python `@patch` và `MagicMock` bên cạnh Java JUnit 5/Mockito.',
      },
      {
        id: 'D',
        text: 'Càng mock mọi thứ trong một test case thì chất lượng kiến trúc phần mềm càng cao',
        explanation: 'Sai. "Không mock mọi thứ" là một trong 3 quy tắc vàng viết test của Chương 5.',
      },
    ],
    correctId: 'A',
  },
  {
    id: 'be-q17',
    conceptTag: 'Ch.5 (pp. 216–221) • 80–90% Coverage & TDD',
    question:
      'Vì sao Chương 5 đề xuất mục tiêu Code Coverage thực tế ở mức **80%–90%** thay vì ép buộc đạt 100% bằng mọi giá, và chu trình TDD gồm những bước nào?',
    options: [
      {
        id: 'A',
        text: 'Vì công cụ đo coverage không thể hiển thị con số lớn hơn 90%; TDD gồm Code → Deploy → Debug',
        explanation: 'Sai. Công cụ đo được tới 100%, và TDD viết test trước khi viết code cài đặt.',
      },
      {
        id: 'B',
        text: 'Vì 10% cuối cùng gặp quy luật lợi suất giảm dần (diminishing returns — tốn công test getter/boilerplate vô ích); TDD theo vòng lặp Red (viết test fail) → Green (code tối thiểu để pass) → Repeat',
        explanation: 'Chính xác (Ch.5, pp. 216–221)! Đầu tư thời gian quá mức cho 100% coverage thường tạo test giòn (brittle tests) mà không tăng tương xứng độ tin cậy.',
      },
      {
        id: 'C',
        text: 'Vì 80% coverage đồng nghĩa 100% không còn lỗi logic nào trong hệ thống',
        explanation: 'Sai. Coverage chỉ đo dòng code được chạy qua, không tự bảo đảm các assertion đã kiểm chứng đúng nghiệp vụ.',
      },
      {
        id: 'D',
        text: 'Vì TDD yêu cầu bỏ qua hoàn toàn Unit Test và chỉ viết Integration Test bằng Selenium',
        explanation: 'Sai. Chương 5 nhấn mạnh ưu tiên Unit Test hơn Integration Test khi điều kiện ngang nhau vì tốc độ nhanh và dễ cô lập lỗi.',
      },
    ],
    correctId: 'B',
  },

  // ======================== CHAPTER 6 (4 câu: be-q18 .. be-q21) ========================
  {
    id: 'be-q18',
    conceptTag: 'Ch.6 (pp. 236–249) • CIA Triad, NIST & SHA-256+Salt',
    question:
      'Theo 14 khuyến nghị mật khẩu chuẩn NIST và kỹ thuật lưu trữ mật khẩu trong Chương 6, thực hành nào sau đây là ĐÚNG chuẩn bảo mật hiện đại?',
    options: [
      {
        id: 'A',
        text: 'Bắt buộc người dùng đổi mật khẩu mỗi 30 ngày, cấm Copy-Paste ở ô nhập mật khẩu và mã hóa 2 chiều bằng AES để gửi lại mật khẩu cũ khi họ quên',
        explanation: 'Sai. NIST bác bỏ việc ép đổi mật khẩu định kỳ và cấm Copy-Paste (vì cản trở Password Manager); không bao giờ lưu mật khẩu có thể giải mã ngược.',
      },
      {
        id: 'B',
        text: 'Lưu mật khẩu dạng hàm băm một chiều (ví dụ SHA-256) kết hợp Salt riêng, cho phép Copy-Paste/Unicode/passphrases, kiểm tra deny-list và giới hạn thử sai ≤100 lần kèm thời gian chờ',
        explanation: 'Chính xác (Ch.6, pp. 240–249)! Salt chống tấn công rainbow table và lộ mật khẩu trùng nhau, còn Copy-Paste khuyến khích người dùng dùng mật khẩu dài ngẫu nhiên từ trình quản lý mật khẩu.',
      },
      {
        id: 'C',
        text: 'Chỉ cần băm SHA-256 trần (không cần Salt) vì hai người dùng đặt cùng mật khẩu sẽ có hai chuỗi băm khác nhau',
        explanation: 'Sai. Không có Salt, cùng một mật khẩu luôn tạo ra đúng một giá trị hash giống hệt nhau, rất dễ bị tra bảng rainbow table.',
      },
      {
        id: 'D',
        text: 'Giới hạn mật khẩu tối đa 8 ký tự không dấu cách để tiết kiệm bộ nhớ Database',
        explanation: 'Sai. NIST yêu cầu tối thiểu 8 ký tự và hỗ trợ chuỗi dài (passphrases) có khoảng trắng và ký tự Unicode.',
      },
    ],
    correctId: 'B',
  },
  {
    id: 'be-q19',
    conceptTag: 'Ch.6 (pp. 250–257) • RBAC & Least Privilege',
    question:
      'Khi thiết kế phân quyền RBAC nhiều lớp cho Pizza Place (4 vai trò `Anonymous`, `Registered`, `Admin`, `Executive`), nguyên tắc bảo vệ quan trọng nhất ở tầng API Layer là gì?',
    options: [
      {
        id: 'A',
        text: 'Chỉ cần ẩn nút "Xóa đơn hàng" trên giao diện Frontend là đủ vì người dùng thường không bấm vào được',
        explanation: 'Sai. Kẻ tấn công hoàn toàn có thể gọi thẳng HTTP API bằng curl/Postman bỏ qua giao diện.',
      },
      {
        id: 'B',
        text: 'Gán mặc định quyền `Admin` cho tất cả tài khoản mới đăng ký để tránh lỗi thiếu quyền',
        explanation: 'Sai. Điều này vi phạm nghiêm trọng nguyên tắc Đặc quyền tối thiểu (Least Privilege).',
      },
      {
        id: 'C',
        text: 'Áp dụng nguyên tắc Least Privilege và luôn coi mọi request đi tới API là chưa đáng tin cậy (xác thực & kiểm tra role/scope ngay tại API Layer dù đã có lớp URL-level)',
        explanation: 'Chính xác (Ch.6, pp. 250–257)! Bảo vệ theo chiều sâu (defense-in-depth) ở URL-level, Code-level và API-level ngăn chặn lỗ hổng Broken Access Control.',
      },
      {
        id: 'D',
        text: 'Không cho phép dùng Scopes đơn lẻ vì Scopes phá vỡ hoàn toàn hệ thống RBAC',
        explanation: 'Sai. Sách trình bày rõ Scopes bổ sung quyền hạt mịn (fine-grained) ghi đè hoặc tinh chỉnh trên nền Role.',
      },
    ],
    correctId: 'C',
  },
  {
    id: 'be-q20',
    conceptTag: 'Ch.6 (pp. 258–266) • OAuth2 Code vs Implicit & OIDC',
    question:
      'Trong Federated Auth với OAuth2 và OpenID Connect (OIDC), điểm khác biệt bảo mật cốt lõi giữa **Authorization Code Flow** và **Implicit Flow** là gì?',
    options: [
      {
        id: 'A',
        text: 'Authorization Code Flow chỉ trả về một `authorization code` tạm qua trình duyệt, sau đó Backend dùng `client_id` + `client_secret` đổi lấy `access token` qua kênh bí mật; Implicit Flow trả token trực tiếp về trình duyệt cho SPA tĩnh nên kém an toàn hơn',
        explanation: 'Chính xác (Ch.6, pp. 260–266)! Thêm scope `openid` trên nền OAuth2 chính là chuẩn OpenID Connect (OIDC) để xác thực danh tính người dùng.',
      },
      {
        id: 'B',
        text: 'Implicit Flow yêu cầu lưu `client_secret` bí mật trên máy chủ Backend nên an toàn hơn Authorization Code Flow',
        explanation: 'Sai. Ngược lại hoàn toàn: Implicit Flow ra đời cho ứng dụng client-side thuần không giữ được `client_secret` bí mật.',
      },
      {
        id: 'C',
        text: 'OAuth2 và SAML đều là giao thức mã hóa cơ sở dữ liệu trên ổ cứng',
        explanation: 'Sai. OAuth2 là chuẩn ủy quyền (delegated authorization), còn SAML dùng XML ký số cho Enterprise SSO.',
      },
      {
        id: 'D',
        text: 'Authorization Code Flow gửi trực tiếp mật khẩu của người dùng từ ứng dụng bên thứ ba sang Identity Provider',
        explanation: 'Sai. Người dùng đăng nhập trực tiếp tại trang của Identity Provider (Keycloak/Okta/Auth0), ứng dụng bên thứ ba không bao giờ chạm tới mật khẩu.',
      },
    ],
    correctId: 'A',
  },
  {
    id: 'be-q21',
    conceptTag: 'Ch.6 (pp. 267–275) • STRIDE, DREAD & OWASP Top 10',
    question:
      'Trong quy trình Threat Modeling 3 bước (Security by Design), **STRIDE** và **DREAD** đảm nhận hai vai trò tương ứng nào?',
    options: [
      {
        id: 'A',
        text: 'STRIDE là công cụ quét virus máy chủ, còn DREAD là tường lửa chặn SQL Injection',
        explanation: 'Sai. Cả hai đều là khung phương pháp luận phân tích mối đe dọa trong giai đoạn thiết kế.',
      },
      {
        id: 'B',
        text: 'STRIDE dùng để chấm điểm rủi ro từ 1–10, còn DREAD dùng để liệt kê 6 nhóm tấn công',
        explanation: 'Sai. Bạn đã đảo ngược vai trò của hai mô hình này.',
      },
      {
        id: 'C',
        text: 'STRIDE dùng để mã hóa mật khẩu, còn DREAD dùng để cấu hình chứng chỉ SSL/TLS',
        explanation: 'Sai. Đây không phải công cụ mật mã học.',
      },
      {
        id: 'D',
        text: 'STRIDE phân loại 6 nhóm mối đe dọa (Spoofing, Tampering, Repudiation, Information Disclosure, DoS, Elevation of Privilege), còn DREAD chấm điểm mức độ ưu tiên (1–10) để quyết định Fix / Mitigate / Accept',
        explanation: 'Chính xác (Ch.6, pp. 267–272)! Kết hợp rà soát OWASP Top 10 (2021) giúp đội ngũ tập trung nguồn lực vào các lỗ hổng nguy hiểm nhất trước.',
      },
    ],
    correctId: 'D',
  },

  // ======================== CHAPTER 7 (3 câu: be-q22 .. be-q24) ========================
  {
    id: 'be-q22',
    conceptTag: 'Ch.7 (pp. 282–296) • Go Errors & Error Swallowing',
    question:
      'Khi so sánh mô hình xử lý lỗi ở Chương 7, tại sao **Error Swallowing** (`catch (e) {}` rỗng) bị xem là anti-pattern cực kỳ nguy hiểm, và Golang xử lý lỗi theo triết lý nào?',
    options: [
      {
        id: 'A',
        text: 'Error Swallowing làm ẩn hoàn toàn nguyên nhân sự cố khiến dữ liệu hỏng âm thầm và bất khả thi khi debug; Golang coi lỗi là giá trị trả về tường minh (`if err != nil`) buộc lập trình viên chủ động xử lý',
        explanation: 'Chính xác (Ch.7, pp. 286–296)! Chu trình đúng là `Catch → Log → Recover` (Retry cho lỗi tạm thời, Fallback degraded mode, hoặc Skip + thông báo thân thiện) càng gần nơi phát sinh càng tốt.',
      },
      {
        id: 'B',
        text: 'Error Swallowing là cách tốt nhất giúp ứng dụng không bao giờ bị crash trên production',
        explanation: 'Sai. Giấu lỗi khiến hệ thống tiếp tục chạy trong trạng thái hỏng hóc khó lường và phá hủy tính toàn vẹn dữ liệu.',
      },
      {
        id: 'C',
        text: 'Golang sử dụng hệ thống Checked Exceptions kế thừa `Throwable` giống hệt Java',
        explanation: 'Sai. Java dùng phân cấp `Throwable → Exception/Error`, còn Golang loại bỏ `try/catch` để trả về `error` như giá trị thông thường.',
      },
      {
        id: 'D',
        text: 'Mọi lỗi phát sinh ở tầng Database đều phải đẩy nguyên Stack Trace thô ra màn hình cho người dùng cuối đọc',
        explanation: 'Sai. Trả Stack Trace thô ra client vừa gây trải nghiệm tệ vừa rò rỉ thông tin cấu trúc nội bộ cho kẻ tấn công.',
      },
    ],
    correctId: 'A',
  },
  {
    id: 'be-q23',
    conceptTag: 'Ch.7 (pp. 297–303) • Structured Logging & PII',
    question:
      'Theo hướng dẫn Structured Logging và OWASP Logging Cheat Sheet ở Chương 7, nguyên tắc nào bắt buộc phải tuân thủ khi ghi log ứng dụng?',
    options: [
      {
        id: 'A',
        text: 'Ghi đầy đủ mật khẩu, JWT token và số thẻ tín dụng vào log cấp độ `DEBUG` để tiện tái hiện lỗi khách hàng',
        explanation: 'Sai. Đây là vi phạm bảo mật nghiêm trọng — tuyệt đối CẤM ghi dữ liệu nhạy cảm / PII / secrets vào hệ thống log.',
      },
      {
        id: 'B',
        text: 'Ghi log theo cấu trúc nhất quán (`DEBUG/INFO/WARNING/ERROR`, Timestamp, File/Context, Message) để phân tích chuỗi thời gian phát hiện bất thường (như brute-force), nhưng tuyệt đối CẤM ghi PII hoặc secrets',
        explanation: 'Chính xác (Ch.7, pp. 297–303)! Log có cấu trúc cho phép máy móc lập chỉ mục, truy vấn nhanh và cảnh báo kịp thời mà không biến kho log thành mục tiêu rò rỉ dữ liệu.',
      },
      {
        id: 'C',
        text: 'Chỉ cần dùng `console.log("error")` là đủ cho hệ thống phân tán nhiều server',
        explanation: 'Sai. Chuỗi văn bản thiếu timestamp, mức độ log và ngữ cảnh không thể gom nhóm hay truy vết sự cố trong cụm nhiều node.',
      },
      {
        id: 'D',
        text: 'Tắt hoàn toàn việc ghi log trên môi trường Production để tiết kiệm 100% dung lượng đĩa',
        explanation: 'Sai. Không có log và giám sát thuộc top 10 lỗ hổng OWASP (Security Logging and Monitoring Failures).',
      },
    ],
    correctId: 'B',
  },
  {
    id: 'be-q24',
    conceptTag: 'Ch.7 (pp. 304–317) • ELK Grok & Gradual Rollout',
    question:
      'Trong kiến trúc ELK Stack thực hành ở Chương 7, thành phần nào chịu trách nhiệm gom log đa dòng (`multiline` stack trace) và phân tách trường bằng bộ lọc **Grok**, và làm thế nào để thu nhỏ bán kính nổ (blast radius) khi phát hành tính năng mới?',
    options: [
      {
        id: 'A',
        text: 'Kibana chạy Grok filter để lưu tệp log; phát hành trực tiếp 100% cho toàn bộ người dùng cùng một lúc',
        explanation: 'Sai. Kibana là giao diện trực quan hóa/dashboard (`:5601`), và phát hành 100% ngay lập tức tạo bán kính nổ lớn nhất.',
      },
      {
        id: 'B',
        text: 'Elasticsearch trực tiếp sửa lỗi trong mã nguồn Python; không cần A/B testing',
        explanation: 'Sai. Elasticsearch (`:9200`) là công cụ lập chỉ mục và tìm kiếm log, không tự sửa code.',
      },
      {
        id: 'C',
        text: '**Logstash** (`multiline` codec + Grok filter) xử lý & chuẩn hóa log đẩy vào **Elasticsearch** (`:9200`) để **Kibana** (`:5601`) hiển thị; dùng **A/B Testing** & **Gradual Deployment** (10% → 50% → 100%) để giảm bán kính nổ',
        explanation: 'Chính xác (Ch.7, pp. 304–317)! Kết hợp quan sát dashboard ELK trong lúc ramp lưu lượng từng bước giúp phát hiện lỗi sớm và rollback an toàn.',
      },
      {
        id: 'D',
        text: 'Python `logging` tự vẽ biểu đồ Kibana mà không cần Logstash hay Elasticsearch',
        explanation: 'Sai. Python `logging` (`exc_info=True`) chỉ là nguồn sinh log đầu vào cho pipeline ELK.',
      },
    ],
    correctId: 'C',
  },

  // ======================== CHAPTER 8 (3 câu: be-q25 .. be-q27) ========================
  {
    id: 'be-q25',
    conceptTag: 'Ch.8 (pp. 329–344) • IoC/DI & Spring WebFlux',
    question:
      'Sự khác biệt kiến trúc căn bản giữa **Spring MVC** truyền thống và **Spring WebFlux** được phân tích trong Chương 8 là gì?',
    options: [
      {
        id: 'A',
        text: 'Spring MVC dùng mô hình blocking (mỗi request chiếm một luồng xử lý) thường kết hợp view template như Thymeleaf, còn Spring WebFlux theo mô hình non-blocking reactive chạy trên Netty tối ưu cho tải đồng thời cao',
        explanation: 'Chính xác (Ch.8, pp. 338–344)! Cả hai đều tận dụng cơ chế IoC/DI cốt lõi của Spring (cấu hình qua XML, `@Configuration/@Bean` hoặc `@Component/@Autowired`).',
      },
      {
        id: 'B',
        text: 'Spring WebFlux chỉ hỗ trợ ngôn ngữ Python, còn Spring MVC chỉ hỗ trợ JavaScript',
        explanation: 'Sai. Cả Spring MVC và Spring WebFlux đều thuộc hệ sinh thái Spring trên nền JVM (Java/Kotlin).',
      },
      {
        id: 'C',
        text: 'Spring WebFlux loại bỏ hoàn toàn Dependency Injection để giảm thời gian biên dịch',
        explanation: 'Sai. IoC/DI là nền tảng cốt lõi của toàn bộ Spring Framework.',
      },
      {
        id: 'D',
        text: 'Spring MVC không thể trả về dữ liệu JSON mà chỉ xuất được file PDF',
        explanation: 'Sai. Spring MVC trả về cả HTML (Thymeleaf) lẫn REST JSON rất phổ biến.',
      },
    ],
    correctId: 'A',
  },
  {
    id: 'be-q26',
    conceptTag: 'Ch.8 (pp. 345–350, 362–365) • Downfall of MVC & Zero-cost',
    question:
      'Vì sao tác giả đặt tiêu đề phần bàn luận kiến trúc web là **"The Downfall of MVC"**, và khi nào KHÔNG nên lạm dụng framework nặng?',
    options: [
      {
        id: 'A',
        text: 'Vì mô hình MVC bị cấm sử dụng bởi chuẩn W3C từ năm 2020',
        explanation: 'Sai. Không có lệnh cấm nào; đây là sự dịch chuyển tự nhiên của kiến trúc web hiện đại.',
      },
      {
        id: 'B',
        text: 'Vì các SPA phía client (React/Angular) đã tách tầng View ra khỏi máy chủ khiến server-side MVC lỗi thời (backend tập trung làm API); không nên dùng framework khi chưa vững ngôn ngữ nền, bài toán quá nhỏ (overkill) hoặc cần hiệu năng sát phần cứng như Zero-cost abstractions (C++/Rust)',
        explanation: 'Chính xác (Ch.8, pp. 345–350, 362–365)! Dùng Hibernate cho 1 bảng đơn giản hay học framework trước khi hiểu HTTP/ngôn ngữ gốc đều gây nợ kỹ thuật và khó debug.',
      },
      {
        id: 'C',
        text: 'Vì mọi ngôn ngữ lập trình hiện đại đều có Zero-cost abstractions nên framework nặng không bao giờ tốn thêm RAM hay CPU',
        explanation: 'Sai. Phần lớn framework web dựa trên reflection/runtime abstraction đều có chi phí bộ nhớ và debug; Zero-cost abstractions là đặc sản biên dịch của C++/Rust.',
      },
      {
        id: 'D',
        text: 'Vì lập trình viên backend nên luôn tự viết lại mọi thứ từ đầu (reinvent the wheel) thay vì dùng thư viện hay package manager',
        explanation: 'Sai. Sách khuyên tránh reinventing the wheel cho bài toán phổ thông, nhưng phải chọn đúng mức trừu tượng cần thiết.',
      },
    ],
    correctId: 'B',
  },
  {
    id: 'be-q27',
    conceptTag: 'Ch.8 (pp. 351–361) • ORM, EAGER vs LAZY',
    question:
      'Trong JPA/Hibernate ORM, sự khác biệt giữa `FetchType.EAGER` và `FetchType.LAZY` là gì, và nhược điểm lớn nhất cần cảnh giác khi dùng ORM là gì?',
    options: [
      {
        id: 'A',
        text: '`EAGER` xóa dữ liệu ngay khi đọc xong, còn `LAZY` trì hoãn việc lưu xuống ổ cứng 24 giờ',
        explanation: 'Sai. `FetchType` kiểm soát thời điểm tải dữ liệu quan hệ (`@OneToMany`, `@ManyToOne`), không liên quan đến xóa hay trễ ghi 24 giờ.',
      },
      {
        id: 'B',
        text: 'ORM luôn sinh ra câu lệnh SQL tối ưu tuyệt đối hơn mọi kỹ sư viết SQL thủ công',
        explanation: 'Sai. Tác giả chỉ rõ SQL do ORM tự sinh thường kém tối ưu với truy vấn phức tạp và dễ ẩn giấu chi phí hiệu năng.',
      },
      {
        id: 'C',
        text: 'ORM chỉ dùng được cho NoSQL Document DB chứ không giải quyết được bài toán bảng quan hệ',
        explanation: 'Sai. ORM (Object-Relational Mapping) sinh ra chính để giải quyết Object-Relational Impedance Mismatch giữa đối tượng OOP và bảng SQL.',
      },
      {
        id: 'D',
        text: '`EAGER` tải ngay lập tức toàn bộ thực thể liên kết cùng đối tượng cha (dễ gây quá tải bộ nhớ/JOIN thừa), còn `LAZY` chỉ truy vấn khi thực sự truy cập; nhược điểm của ORM là lớp "magic" khó debug và SQL tự sinh kém tối ưu',
        explanation: 'Chính xác (Ch.8, pp. 351–361)! Kỹ sư dùng ORM vẫn bắt buộc phải hiểu sâu SQL và kiểm tra log truy vấn thực tế phát ra.',
      },
    ],
    correctId: 'D',
  },

  // ======================== CHAPTER 9 (3 câu: be-q28 .. be-q30) ========================
  {
    id: 'be-q28',
    conceptTag: 'Ch.9 (pp. 370–389) • CI/CD & Git Hooks',
    question:
      'Trong hành trình tiến hóa triển khai ở Chương 9, đặc trưng kiến trúc của **CI/CD Pipeline** hiện đại là gì và **Git Hooks** đóng vai trò gì trong quy trình này?',
    options: [
      {
        id: 'A',
        text: 'CI/CD hoạt động theo mô hình **Reactive & Asynchronous** (tự động build/test/deploy phản ứng theo sự kiện push code); Git Hooks như `pre-commit` kiểm tra mã tại máy dev và `post-receive` trên remote có thể kích hoạt pipeline tự động',
        explanation: 'Chính xác (Ch.9, pp. 370–389)! Cách làm này xóa bỏ hoàn toàn điểm nghẽn phụ thuộc vào một cá nhân chạy deployment script hay FTP thủ công.',
      },
      {
        id: 'B',
        text: 'CI/CD yêu cầu toàn bộ kỹ sư dừng viết code cho đến khi bản build chạy xong tuần tự trên máy cá nhân của trưởng nhóm',
        explanation: 'Sai. Đó chính là hạn chế của mô hình script thủ công đồng bộ mà CI/CD bất đồng bộ khắc phục.',
      },
      {
        id: 'C',
        text: 'Git Hooks dùng để tự động xóa lịch sử commit cũ giúp giảm dung lượng kho mã nguồn',
        explanation: 'Sai. Git Hooks là các script kích hoạt tại các mốc vòng đời của Git (`pre-commit`, `post-receive`, ...) để kiểm tra chất lượng và tự động hóa.',
      },
      {
        id: 'D',
        text: 'CI/CD chỉ hoạt động với SVN (Subversion), không tương thích với quy trình branch/merge của Git',
        explanation: 'Sai. Git cùng mô hình phân nhánh linh hoạt là nền tảng phổ biến nhất của CI/CD hiện đại.',
      },
    ],
    correctId: 'A',
  },
  {
    id: 'be-q29',
    conceptTag: 'Ch.9 (pp. 390–399) • VMs vs Docker Stateless DB Rule',
    question:
      'So sánh Virtual Machines (VMs) với Docker Containers trong Chương 9, quy tắc thực chiến quan trọng nào được tác giả nhấn mạnh đối với Database trọng yếu?',
    options: [
      {
        id: 'A',
        text: 'Docker Container mang theo toàn bộ nhân Hệ điều hành (Guest OS) đầy đủ nên nặng hơn VM gấp nhiều lần',
        explanation: 'Sai. VM chạy trên Hypervisor mang nguyên Guest OS nên nặng; Docker Container chia sẻ nhân Host OS (`Containerd`) nên khởi động siêu nhẹ và nhanh.',
      },
      {
        id: 'B',
        text: 'Nên chạy mọi Database tài chính quan trọng trong container không có volume để tự động làm sạch dữ liệu mỗi lần restart',
        explanation: 'Sai. Làm vậy sẽ mất sạch toàn bộ dữ liệu sản xuất mỗi khi container khởi động lại.',
      },
      {
        id: 'C',
        text: 'Dùng **Stateless Containers** (Docker/Kubernetes) cho App/Web Servers để tái lập môi trường và mở rộng nhanh, nhưng **tránh chạy Database stateful trọng yếu trên container** (ưu tiên VM chuyên dụng hoặc Managed DB)',
        explanation: 'Chính xác (Ch.9, pp. 390–399)! Container được thiết kế để có thể hủy và tạo mới bất kỳ lúc nào (ephemeral/stateless), không lý tưởng để tự vận hành lưu trữ stateful nhạy cảm.',
      },
      {
        id: 'D',
        text: 'Docker không giải quyết được lỗi "works on my machine" vì mỗi máy chủ vẫn phải cài tay Node.js khác phiên bản',
        explanation: 'Sai. Tạo môi trường tái lập đồng nhất (reproducible environments) chống server drift chính là giá trị số 1 của Docker.',
      },
    ],
    correctId: 'C',
  },
  {
    id: 'be-q30',
    conceptTag: 'Ch.9 (pp. 400–411) • Docker Compose & Nginx Upstream',
    question:
      'Trong kiến trúc triển khai Pizza Place bằng Docker Compose + Nginx ở Chương 9, vì sao cấu hình chỉ `expose`/publish cổng `8080` của Nginx ra ngoài và ẩn cổng `3000` của 3 container `webapp1..3`?',
    options: [
      {
        id: 'A',
        text: 'Vì Docker Compose không cho phép hai container trở lên cùng chạy ứng dụng Node.js trên cổng nội bộ `3000`',
        explanation: 'Sai. Mỗi container có không gian mạng riêng nên cả 3 `webapp1..3` đều lắng nghe cổng nội bộ `3000` bình thường.',
      },
      {
        id: 'B',
        text: 'Để buộc mọi lưu lượng bên ngoài đi qua điểm vào duy nhất là Nginx Load Balancer (`upstream` phân tải tới `webapp1..3:3000` qua `proxy_pass`), vừa cân bằng tải vừa bảo vệ các app server nội bộ khỏi truy cập trực tiếp',
        explanation: 'Chính xác (Ch.9, pp. 400–411)! Thiết kế Reverse Proxy này đồng thời giúp bật TLS, nén dữ liệu và hoán đổi bản sao backend mà client không hề hay biết.',
      },
      {
        id: 'C',
        text: 'Vì Nginx tự động biên dịch mã JavaScript của Express thành mã máy C++ trước khi chạy',
        explanation: 'Sai. Nginx đóng vai trò Reverse Proxy / Load Balancer chuyển tiếp yêu cầu HTTP.',
      },
      {
        id: 'D',
        text: 'Vì cổng `3000` bị cấm sử dụng bên trong mạng nội bộ của Docker',
        explanation: 'Sai. Cổng `3000` vẫn hoạt động bình thường trên mạng bridge nội bộ giữa Nginx và các Express containers.',
      },
    ],
    correctId: 'B',
  },

  // ======================== CHAPTER 10 (4 câu: be-q31 .. be-q34) ========================
  {
    id: 'be-q31',
    conceptTag: 'Ch.10 (pp. 416–423) • Synthetic, RUM & p99',
    question:
      'Khi đo lường hiệu năng hệ thống trước khi tối ưu (ngưỡng mục tiêu < 1 giây), vì sao cần kết hợp **Synthetic Testing** với **RUM** và đánh giá theo **Percentiles (`p90`, `p99`)** thay cho giá trị trung bình (average)?',
    options: [
      {
        id: 'A',
        text: 'Vì giá trị trung bình (average) có thể che giấu các điểm cực trị tệ hại ảnh hưởng tới nhóm khách hàng lớn nhất (ví dụ 1% request chậm 10 giây); Synthetic phát hiện hồi quy trong CI/CD cô lập, còn RUM phản ánh độ trễ mạng thật ở production',
        explanation: 'Chính xác (Ch.10, pp. 416–423)! Đo `p50/p80/p90/p99` trên cửa sổ trượt cho thấy đúng trải nghiệm thực của đa số lẫn nhóm đuôi chậm nhất (tail latency).',
      },
      {
        id: 'B',
        text: 'Vì `p99` luôn cho con số nhỏ hơn `p50` giúp báo cáo hiệu năng trông đẹp hơn trước ban lãnh đạo',
        explanation: 'Sai. `p99` là ngưỡng mà 99% request nhanh hơn mức đó, nên `p99` luôn lớn hơn hoặc bằng `p50` (median).',
      },
      {
        id: 'C',
        text: 'Vì RUM chỉ chạy trên máy lập trình viên lúc viết code, còn Synthetic Testing lấy dữ liệu trực tiếp từ trình duyệt khách hàng thật',
        explanation: 'Sai. Ngược lại: RUM (Real User Monitoring) thu thập từ người dùng thật ở production, còn Synthetic chạy kịch bản giả lập trong môi trường kiểm soát.',
      },
      {
        id: 'D',
        text: 'Vì người dùng không thể nhận ra sự khác biệt độ trễ trừ khi trang web tải chậm hơn 30 giây',
        explanation: 'Sai. Ngưỡng phản hồi tạo cảm giác tức thì/mượt mà được sách nhấn mạnh là 100–1000 ms (< 1 giây).',
      },
    ],
    correctId: 'A',
  },
  {
    id: 'be-q32',
    conceptTag: 'Ch.10 (pp. 424–434) • 4 Cache Patterns & Eviction',
    question:
      'Trong 4 mẫu thiết kế Caching (Cache-aside, Read-through, Write-through, Write-behind) và các chính sách Eviction ở Chương 10, phát biểu nào là ĐÚNG?',
    options: [
      {
        id: 'A',
        text: '**Write-behind** ghi đồng bộ xuống Database trước rồi mới cập nhật Cache nên có độ trễ ghi cao nhất',
        explanation: 'Sai. Write-behind (write-back) ghi vào Cache trước và đẩy xuống DB bất đồng bộ sau nên ghi siêu nhanh nhưng có rủi ro mất dữ liệu nếu cache sập trước khi đồng bộ.',
      },
      {
        id: 'B',
        text: '**Cache-aside** để ứng dụng chủ động đọc cache trước rồi tự nạp từ DB khi miss; **Write-through** cập nhật đồng thời Cache và DB khi ghi; **LRU** (Least Recently Used) loại bỏ phần tử lâu không được truy cập nhất khi đầy RAM',
        explanation: 'Chính xác (Ch.10, pp. 426–434)! Sách cũng minh họa thực hành Redis với Jedis (`JedisPooled`) và Redisson (`MapLoader` cho Read-through).',
      },
      {
        id: 'C',
        text: '**FIFO** luôn vượt trội hơn **LRU** và **LFU** vì giữ lại được các khóa được truy cập thường xuyên nhất bất chấp thời điểm tạo',
        explanation: 'Sai. FIFO loại bỏ khóa vào sớm nhất ngay cả khi khóa đó đang được truy cập liên tục hàng nghìn lần mỗi giây.',
      },
      {
        id: 'D',
        text: '**Memoization** là kỹ thuật lưu trữ ảnh tĩnh trên mạng phân phối nội dung toàn cầu (CDN)',
        explanation: 'Sai. Memoization là kỹ thuật đệm kết quả trả về của pure functions theo tham số đầu vào ngay trong bộ nhớ chương trình.',
      },
    ],
    correctId: 'B',
  },
  {
    id: 'be-q33',
    conceptTag: 'Ch.10 (pp. 437–444) • Replication, Sharding & Consistency',
    question:
      'So sánh **Replication** với **Sharding** và **Strong Consistency** với **Eventual Consistency** trong hệ thống phân tán, nhận định nào là CHÍNH XÁC?',
    options: [
      {
        id: 'A',
        text: 'Replication sao chép dữ liệu sang nhiều bản sao (thường 1 Write Leader + nhiều Read Replicas) để tăng tải đọc/độ sẵn sàng; Sharding chia nhỏ tập dữ liệu ra nhiều máy chủ để mở rộng dung lượng & tải ghi (cần tránh hot shard); Ngân hàng đòi hỏi Strong Consistency còn mạng xã hội chấp nhận Eventual Consistency',
        explanation: 'Chính xác (Ch.10, pp. 437–444)! Chọn đúng mô hình nhất quán theo nghiệp vụ tránh đánh đổi hiệu năng vô ích hoặc gây sai lệch tài chính.',
      },
      {
        id: 'B',
        text: 'Sharding sao chép 100% toàn bộ dữ liệu giống hệt nhau lên tất cả các máy chủ để tránh chia khóa',
        explanation: 'Sai. Đó là định nghĩa của Replication; Sharding chia phân mảnh dữ liệu theo khóa (shard key) sao cho mỗi shard chỉ giữ một phần dữ liệu.',
      },
      {
        id: 'C',
        text: 'Hệ thống chuyển khoản ngân hàng nên dùng Eventual Consistency để số dư có thể đồng bộ sau vài phút cũng không sao',
        explanation: 'Sai. Giao dịch tài chính yêu cầu Strong Consistency để ngăn chi tiêu vượt số dư (double-spending).',
      },
      {
        id: 'D',
        text: 'Eventual Consistency nghĩa là dữ liệu giữa các node sẽ vĩnh viễn không bao giờ hội tụ về trạng thái giống nhau',
        explanation: 'Sai. Eventual Consistency bảo đảm nếu không có cập nhật mới, mọi bản sao cuối cùng sẽ hội tụ về cùng một trạng thái sau độ trễ đồng bộ ngắn.',
      },
    ],
    correctId: 'A',
  },
  {
    id: 'be-q34',
    conceptTag: 'Ch.10 (pp. 445–452) • Message Queues & Promise.all',
    question:
      'Một endpoint cần gọi 3 dịch vụ độc lập, mỗi dịch vụ mất 1 giây. Bằng lập trình bất đồng bộ trong Chương 10 (`Promise.all` ở JS hoặc `CompletableFuture.supplyAsync` ở Java) kết hợp Message Queue, kết quả đạt được là gì?',
    options: [
      {
        id: 'A',
        text: 'Tổng thời gian tăng từ 3 giây lên 6 giây vì phải chờ khởi tạo hàng đợi và Promise',
        explanation: 'Sai. Chạy song song 3 tác vụ I/O độc lập rút ngắn thời gian chờ xuống gần bằng tác vụ chậm nhất (~1 giây).',
      },
      {
        id: 'B',
        text: 'Message Queue (Kafka/RabbitMQ) chỉ dùng để thay thế cho thẻ `<script>` trên trình duyệt',
        explanation: 'Sai. Message Queue là khối backend giúp tách rời (decouple) tác vụ nặng, tăng perceived performance và độ chịu lỗi.',
      },
      {
        id: 'C',
        text: 'Thay vì gọi tuần tự tốn 3 giây, chạy song song bằng `Promise.all` / `CompletableFuture.supplyAsync` giảm thời gian phản hồi xuống ~1 giây; đồng thời đẩy tác vụ phụ qua Kafka/RabbitMQ giúp tăng cảm nhận tốc độ (perceived performance) và khả năng chịu lỗi (resilience)',
        explanation: 'Chính xác (Ch.10, pp. 445–452)! Kết hợp WebSockets/Push notifications để báo lại kết quả bất đồng bộ cho người dùng.',
      },
      {
        id: 'D',
        text: 'Chỉ cần dùng `await` nối tiếp từng dòng một là 3 tác vụ sẽ tự động chạy song song cùng lúc',
        explanation: 'Sai. Viết 3 lệnh `await` nối tiếp nhau vẫn thực thi tuần tự mất đủ 3 giây; phải khởi chạy đồng thời rồi gom bằng `Promise.all`.',
      },
    ],
    correctId: 'C',
  },

  // ======================== CHAPTER 11 (3 câu: be-q35 .. be-q37) ========================
  {
    id: 'be-q35',
    conceptTag: 'Ch.11 (pp. 464–471) • Pizza v2 Scale Math & 80/20',
    question:
      'Trong bài toán ước lượng Back-of-the-Envelope của Capstone *Pizza Place v2* (150K khách, ~50.000 đơn/ngày, ~1 KB văn bản + ~200 KB ảnh giao hàng), kết quả định cỡ nào sau đây ĐÚNG với tính toán của Chương 11?',
    options: [
      {
        id: 'A',
        text: 'Văn bản chiếm ~50 MB/ngày (~54 GB trong 3 năm), ảnh chiếm ~9.5 GB/ngày (tách riêng sang S3/CloudFront); áp dụng quy luật Pareto 80/20 cần bộ nhớ Redis Cache khoảng **11 GB RAM** (20% của 54 GB)',
        explanation: 'Chính xác (Ch.11, pp. 464–471)! Bài toán định lượng nhanh này chứng minh ngay lý do phải tách ảnh khỏi DB và kích thước cụm Redis Write-through + LRU hợp lý.',
      },
      {
        id: 'B',
        text: 'Toàn bộ ảnh giao hàng trong 3 năm chỉ tốn 54 GB nên có thể lưu trực tiếp vào bảng MongoDB cùng với thông tin đơn hàng',
        explanation: 'Sai. 54 GB trong 3 năm là dữ liệu văn bản; riêng ảnh giao hàng đã lên tới ~9.5 GB MỖI NGÀY (~3.5 TB/năm).',
      },
      {
        id: 'C',
        text: 'Theo quy luật Pareto 80/20, cần mua cụm Redis chứa đủ 100% cả văn bản lẫn 3 năm ảnh (hơn 10 TB RAM)',
        explanation: 'Sai. Cache chỉ giữ phần dữ liệu văn bản truy cập nóng (~20% ≈ 11 GB RAM), không bao giờ nhồi ảnh tĩnh vào RAM Redis.',
      },
      {
        id: 'D',
        text: 'Với 50.000 đơn/ngày, hệ thống là Read-only thuần túy nên không cần quan tâm đến tải ghi',
        explanation: 'Sai. Chương 11 xác định luồng tạo và cập nhật trạng thái đơn hàng là workload thiên về ghi (Write-intensive).',
      },
    ],
    correctId: 'A',
  },
  {
    id: 'be-q36',
    conceptTag: 'Ch.11 (pp. 472–481) • Consistent Hashing & Capacity',
    question:
      'Trong thiết kế HLD/LLD của *Pizza Place v2*, mục đích của việc kết hợp **Region-based Sharding** với **Consistent Hashing** và nguyên tắc ngưỡng tải **60–70% / 80–90%** là gì?',
    options: [
      {
        id: 'A',
        text: 'Luôn chạy server ở mức 100% CPU thường trực để không lãng phí tiền thuê máy chủ',
        explanation: 'Sai. Chạy sát 100% khiến hệ thống sập ngay khi có bất kỳ đợt lưu lượng đột biến nào; cần vận hành ở 60–70% và auto-scale khi chạm 80–90%.',
      },
      {
        id: 'B',
        text: 'Consistent Hashing dùng để mã hóa mật khẩu khách hàng thay cho SHA-256 + Salt',
        explanation: 'Sai. Consistent Hashing là thuật toán phân phối khóa trên vòng băm cho hệ thống phân tán, không phải hàm băm mật khẩu.',
      },
      {
        id: 'C',
        text: 'Region-based Sharding gom dữ liệu gần khu vực chi nhánh/khách hàng, Consistent Hashing giảm thiểu tối đa số khóa phải di chuyển khi thêm/bớt shard, và vận hành ở 60–70% tải (auto-scale ở 80–90%) giữ biên độ an toàn theo công thức `Total QPS / QPS per server`',
        explanation: 'Chính xác (Ch.11, pp. 472–481)! Đây là chuẩn mực thiết kế năng lực và phân mảnh dữ liệu trong phỏng vấn System Design lẫn thực tế.',
      },
      {
        id: 'D',
        text: 'Thay thế hoàn toàn Kubernetes và Load Balancer bằng một máy chủ vật lý duy nhất đặt tại trụ sở chính',
        explanation: 'Sai. Kiến trúc v2 dùng Kubernetes quản lý Microservices phân tán sau Reverse Proxy vùng và Load Balancer.',
      },
    ],
    correctId: 'C',
  },
  {
    id: 'be-q37',
    conceptTag: 'Ch.11 (pp. 482–491) • 7 SPOF, Circuit Breaker & Sidecar',
    question:
      'Khi phân tích 7 kịch bản lỗi đơn (SPOF) của *Pizza Place v2*, bộ đôi **Circuit Breaker Pattern** và **Sidecar Pattern** giải quyết vấn đề gì?',
    options: [
      {
        id: 'A',
        text: 'Circuit Breaker tự động tăng gấp 10 lần số lượng retry vào dịch vụ đang sập để ép nó khởi động lại',
        explanation: 'Sai. Ngược lại, retry ồ ạt vào dịch vụ đang chết sẽ làm tình hình tệ hơn; Circuit Breaker ngắt mạch tạm thời để tránh lỗi dây chuyền (cascading failure).',
      },
      {
        id: 'B',
        text: 'Sidecar Pattern gộp toàn bộ mã nguồn của Orders, Loyalty và File Management thành một ứng dụng monolith khổng lồ',
        explanation: 'Sai. Sidecar là container phụ trợ chạy cạnh microservice (đảm nhiệm proxy, logging, retry, TLS) giúp giữ mã nghiệp vụ sạch và độc lập.',
      },
      {
        id: 'C',
        text: 'Cả hai mẫu thiết kế chỉ áp dụng cho cơ sở dữ liệu quan hệ SQLite chạy trên điện thoại',
        explanation: 'Sai. Đây là các mẫu thiết kế chịu lỗi kinh điển cho kiến trúc Microservices phân tán trên Kubernetes.',
      },
      {
        id: 'D',
        text: 'Circuit Breaker ngắt mạch kịp thời khi dịch vụ phụ lỗi để chống sập dây chuyền (cascading failures) và chuyển sang Degraded Mode; Sidecar tách các tác vụ hạ tầng (logging, proxy, retry) ra container đồng hành, kết hợp Chaos Testing kiểm chứng định kỳ',
        explanation: 'Chính xác (Ch.11, pp. 482–491)! Ví dụ khi S3 gián đoạn, hệ thống vẫn nhận và giao pizza bình thường ở chế độ suy giảm có kiểm soát.',
      },
    ],
    correctId: 'D',
  },

  // ======================== CHAPTER 12 (3 câu: be-q38 .. be-q40) ========================
  {
    id: 'be-q38',
    conceptTag: 'Ch.12 (pp. 495–501) • 7 Senior Developer Traits',
    question:
      'Theo Chương 12, điểm khác biệt lớn nhất phân biệt một **Senior Developer** (7 đặc điểm cốt lõi) với một Junior Developer nằm ở đâu?',
    options: [
      {
        id: 'A',
        text: 'Senior chỉ tập trung gõ code thật nhanh một mình, né tránh code review và không cần quan tâm nghiệp vụ kinh doanh',
        explanation: 'Sai. Teamwork, Domain Expertise và Mentoring là những trụ cột bắt buộc của Senior Developer.',
      },
      {
        id: 'B',
        text: 'Senior thể hiện sự độc lập, Ownership trọn vòng đời, hợp tác xây dựng, vượt mức tối thiểu, làm chủ domain (Complexity Abstraction), Mentoring đồng đội và Self-Awareness nhận diện giới hạn bản thân',
        explanation: 'Chính xác (Ch.12, pp. 496–501)! Danh hiệu Senior đến từ mức độ tác động, quyền làm chủ và khả năng nâng tầm cả đội ngũ, không chỉ từ số năm làm việc hay số dòng code.',
      },
      {
        id: 'C',
        text: 'Senior bắt buộc phải thuộc lòng mọi cú pháp của 20 framework khác nhau mà không cần hiểu lý thuyết nền tảng',
        explanation: 'Sai. Chương 12 nhấn mạnh mô hình chữ T / Complexity Abstraction: nắm bức tranh tổng thể, sâu 1–2 mảng + vững lý thuyết nền.',
      },
      {
        id: 'D',
        text: 'Senior không bao giờ thừa nhận mình thiếu kiến thức ở một lĩnh vực mới',
        explanation: 'Sai. Tự nhận thức (Self-Awareness) và sẵn sàng học hỏi là đặc điểm thứ 7 rất quan trọng của Senior.',
      },
    ],
    correctId: 'B',
  },
  {
    id: 'be-q39',
    conceptTag: 'Ch.12 (pp. 502–508) • Feynman Technique & Conflict',
    question:
      'Chương 12 khuyên kỹ sư backend vận dụng **Kỹ thuật Richard Feynman** và kỹ năng giải quyết xung đột trong công việc như thế nào?',
    options: [
      {
        id: 'A',
        text: 'Giải thích một hệ thống hay khái niệm kỹ thuật phức tạp bằng ngôn ngữ giản dị đến mức người ngoài chuyên môn cũng hiểu được (để lộ ra lỗ hổng hiểu biết của chính mình); khi có xung đột kỹ thuật thì lắng nghe đồng cảm và căn chỉnh về mục tiêu chung của sản phẩm',
        explanation: 'Chính xác (Ch.12, pp. 502–508)! Đây là vũ khí mềm cực mạnh giúp thuyết phục stakeholder, viết tài liệu sáng rõ và dẫn dắt thảo luận kiến trúc.',
      },
      {
        id: 'B',
        text: 'Dùng thật nhiều thuật ngữ học thuật phức tạp trong buổi họp để chứng minh trình độ vượt trội trước Product Manager',
        explanation: 'Sai. Làm phức tạp hóa vấn đề đi ngược hoàn toàn với tinh thần Kỹ thuật Feynman.',
      },
      {
        id: 'C',
        text: 'Khi bất đồng ý kiến kiến trúc, giữ im lặng hoàn toàn hoặc chỉ trích trực diện năng lực cá nhân của đồng nghiệp',
        explanation: 'Sai. Xung đột lành mạnh tập trung vào vấn đề, dữ liệu và mục tiêu chung thay vì công kích cá nhân.',
      },
      {
        id: 'D',
        text: 'Chỉ áp dụng Kỹ thuật Feynman cho sinh viên vật lý, không liên quan đến phỏng vấn hay làm việc nhóm phần mềm',
        explanation: 'Sai. Giao tiếp mạch lạc và giảng giải rõ ràng là yếu tố sống còn trong System Design interview và Mentoring.',
      },
    ],
    correctId: 'A',
  },
  {
    id: 'be-q40',
    conceptTag: 'Ch.12 (pp. 509–513) • Coding Interview & Big-O DSA',
    question:
      'Trong vòng phỏng vấn Coding/DSA ở Chương 12, khi thiết kế một **LRU Cache** (tra cứu khóa `O(1)` và đưa phần tử vừa dùng lên đầu/xóa phần tử cũ nhất `O(1)`) hoặc **Consistent Hashing Ring** (tìm nút kế tiếp theo thứ tự `O(log n)`), cặp cấu trúc dữ liệu nào tối ưu nhất?',
    options: [
      {
        id: 'A',
        text: 'Dùng một Mảng (Array) không sắp xếp cho cả hai bài toán vì mọi thao tác trên Array đều có độ phức tạp `O(1)`',
        explanation: 'Sai. Tìm kiếm và chèn/xóa giữa Array tốn `O(n)`, không đạt `O(1)` cho LRU Cache hay `O(log n)` cho vòng băm động.',
      },
      {
        id: 'B',
        text: 'Dùng Singly Linked List đơn lẻ để tìm kiếm khóa `O(1)` trong LRU Cache',
        explanation: 'Sai. Tìm kiếm trên Linked List tốn `O(n)` vì phải duyệt tuần tự từ đầu danh sách.',
      },
      {
        id: 'C',
        text: 'Dùng **Hash Map + Doubly Linked List** cho LRU Cache (`O(1)` tra cứu & cập nhật thứ tự) và **Balanced BST** cho Consistent Hashing Ring (`O(log n)` tìm/chèn/xóa nút kế tiếp theo thứ tự)',
        explanation: 'Chính xác (Ch.12, pp. 509–513)! Chọn đúng cấu trúc dữ liệu theo đặc tính Big-O là chìa khóa vượt qua vòng Coding/DSA và liên kết trực tiếp với hạ tầng Backend (Ch.10–11).',
      },
      {
        id: 'D',
        text: 'Dùng Binary Heap cho cả hai bài toán vì Heap tìm kiếm một khóa bất kỳ trong `O(1)`',
        explanation: 'Sai. Binary Heap chỉ xem phần tử min/max (peek) trong `O(1)`, còn tìm kiếm một khóa bất kỳ trong Heap tốn `O(n)`.',
      },
    ],
    correctId: 'C',
  },
];
