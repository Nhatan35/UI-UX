import type { BackendChapter } from '../../types/curriculum';

export const BACKEND_CHAPTERS_PART1: BackendChapter[] = [
  {
    id: 1,
    partNumber: 1,
    partTitle: 'Phần 1: Nền tảng Backend',
    title: 'Building Multi-User Apps',
    vietnameseTitle: 'Xây dựng Ứng dụng Đa người dùng: Tư duy Bài toán, Yêu cầu & 7 Khối Backend',
    pages: 'PDF pp. 28–53',
    readingMinutes: 14,
    objectives: [
      'Hiểu bản chất Digital & Software Transformation và tư duy giải quyết vấn đề ("You are not your user").',
      'Phân biệt Functional vs. Non-functional Requirements như các ràng buộc kiến trúc (Linear Programming) để tránh over-engineering và future-proofing.',
      'Thực hành chu trình lấy yêu cầu 5 bước lặp: Domain Expert, Shadowing quy trình thật và Low-fidelity Prototypes đến Source of Truth.',
      'Tách rạch ròi vai trò Frontend vs. Backend trên case study Pizza Place v1 và nắm vững 7 Building Blocks của mọi hệ thống Backend hiện đại.',
    ],
    summary:
      'Mở đầu hành trình Backend bằng tư duy kỹ sư thực chiến: phần mềm chỉ là công cụ giải quyết bài toán kinh doanh thực tế. Chương 1 dẫn dắt từ cách khai thác yêu cầu chuẩn xác qua Shadowing & Prototype trên dự án The Pizza Place v1 cho đến bức tranh toàn cảnh 7 khối kiến trúc cốt lõi của một hệ thống Backend đa người dùng.',
    diagram: 'be-7-blocks',
    sections: [
      {
        id: '1.1',
        heading: '1.1 Digital & Software Transformation và Tư duy Giải quyết Vấn đề',
        paragraphs: [
          'Chuyển đổi số (Digital Transformation) và chuyển đổi phần mềm (Software Transformation) không đơn thuần là viết code thay thế giấy tờ, mà là tái cấu trúc cách doanh nghiệp vận hành để phục vụ nhiều người dùng đồng thời một cách tin cậy. Phần mềm là công cụ phục vụ mục tiêu kinh doanh, không phải đích đến tự thân.',
          'Pedro Marquez-Soto nhấn mạnh nguyên tắc sống còn: "You are not your user" (Bạn không phải người dùng của chính mình). Kỹ sư thường có thiên kiến kỹ thuật — thích chọn công nghệ mới nhất hoặc xây những tính năng phức tạp theo giả định chủ quan thay vì quan sát nỗi đau thật của người vận hành.',
          'Hai cái bẫy đắt giá nhất ngay từ ngày đầu dự án là Over-engineering (thiết kế kiến trúc quá cồng kềnh so với quy mô thực tế) và Future-proofing (cố gắng xây sẵn mọi tính năng cho tương lai "biết đâu sẽ cần"). Hệ quả là sinh ra hàng đống dead code không ai dùng, kéo dài thời gian ra mắt và tích tụ nợ kỹ thuật (technical debt).',
        ],
        bullets: [
          'Luôn bám sát YAGNI (You Aren’t Gonna Need It): giải quyết dứt điểm bài toán hiện tại với kiến trúc đủ sạch để mở rộng khi thực sự có dữ liệu chứng minh.',
          'Đánh giá thành công của Backend bằng giá trị nghiệp vụ mang lại (giảm thời gian xử lý đơn, tránh mất đơn giờ cao điểm) chứ không phải số lượng microservice hay framework thời thượng.',
        ],
      },
      {
        id: '1.2',
        heading: '1.2 Functional vs. Non-functional Requirements & Chu trình Lấy Yêu cầu 5 Bước',
        paragraphs: [
          'Yêu cầu hệ thống chia làm hai nhóm bổ trợ chặt chẽ: Functional Requirements (hệ thống LÀM GÌ — đặt pizza, xem thực đơn, tính tiền) và Non-functional Requirements (hệ thống hoạt động NHƯ THẾ NÀO — chịu tải 100 đơn/ngày, thời gian phản hồi dưới 1 giây, ngân sách vận hành thấp, bảo mật dữ liệu thẻ).',
          'Hãy hình dung bài toán thiết kế kiến trúc giống như Quy hoạch tuyến tính (Linear Programming): mỗi yêu cầu chức năng và phi chức năng là một bất đẳng thức ràng buộc giúp thu hẹp không gian nghiệm để tìm ra giải pháp tối ưu dưới giới hạn ngân sách, nhân lực và quy mô.',
          'Để không xây nhầm sản phẩm, tác giả đề xuất chu trình lấy yêu cầu 5 bước lặp liên tục cho đến khi mọi bên ký xác nhận tài liệu Source of Truth:',
        ],
        bullets: [
          'Bước 1 — Tìm bài toán gốc (Root Problem): Hỏi "tại sao" thay vì nhận ngay danh sách tính năng từ stakeholder.',
          'Bước 2 — Hiểu bức tranh kinh doanh & ngân sách: Xác định ROI, giới hạn chi phí hạ tầng, thời hạn bàn giao và quy mô người dùng thật.',
          'Bước 3 — Yêu cầu làm việc trực tiếp với Domain Expert: Đừng chỉ nghe qua quản lý trung gian; hãy nói chuyện với người trực tiếp làm công việc đó mỗi ngày (ví dụ: nhân viên nghe điện thoại và đầu bếp tiệm pizza).',
          'Bước 4 — Shadowing (Quan sát thực địa): Ngồi cạnh Domain Expert trong ca làm thật để phát hiện những "hacks/tricks" ngầm (tờ giấy note dán cạnh lò nướng, cách ưu tiên đơn quen) mà họ quên kể khi phỏng vấn.',
          'Bước 5 — Lặp với Low-fidelity Prototypes: Dùng phác thảo giấy/wireframe rẻ tiền, sửa nhanh trong vài phút để phản hồi sớm trước khi viết bất kỳ dòng code nào, cuối cùng đóng băng thành tài liệu Source of Truth.',
        ],
        tradeOffTable: {
          title: 'So sánh Functional vs. Non-functional Requirements',
          leftHeader: 'Functional Requirements (Chức năng)',
          rightHeader: 'Non-functional Requirements (Phi chức năng)',
          rows: [
            {
              aspect: 'Câu hỏi trọng tâm',
              left: 'Hệ thống phải cung cấp tính năng và hành vi nghiệp vụ nào?',
              right: 'Hệ thống phải đạt chất lượng vận hành ở mức nào?',
            },
            {
              aspect: 'Ví dụ tại Pizza Place',
              left: 'Khách xem menu, đặt đơn, hủy đơn; nhân viên cập nhật trạng thái nướng bánh.',
              right: 'Phản hồi < 1s, phục vụ ~100 đơn/ngày, chạy tốt trên di động 4G, ngân sách server < $50/tháng.',
            },
            {
              aspect: 'Tác động kiến trúc',
              left: 'Quyết định API endpoints, bảng dữ liệu và luồng business logic.',
              right: 'Quyết định chọn Monolith vs. Microservices, SQL vs. NoSQL, Caching, HTTPS và hạ tầng deploy.',
            },
            {
              aspect: 'Hệ quả nếu bỏ sót',
              left: 'Thiếu tính năng người dùng cần, phải viết bổ sung module.',
              right: 'Hệ thống sập giờ cao điểm, rò rỉ dữ liệu hoặc đội chi phí cloud vượt ngân sách.',
            },
          ],
        },
      },
      {
        id: '1.3',
        heading: '1.3 Case Study Pizza Place v1 & "Getting Frontend Out of the Way"',
        paragraphs: [
          'Case study xuyên suốt cuốn sách là The Pizza Place (hay Pizza Corner) — khởi đầu ở phiên bản v1 là một tiệm pizza địa phương xử lý khoảng 100 đơn/ngày qua điện thoại đang gặp tình trạng nghẽn line giờ ăn tối và ghi nhầm địa chỉ. Yêu cầu đặt ra là có ứng dụng Web/Mobile để khách tự đặt hàng.',
          'Nhờ bước Shadowing và duyệt Low-fidelity Prototype trực tiếp cùng chủ tiệm và đầu bếp, nhóm phát triển đã mạnh dạn cắt bỏ tính năng "tự phối 20 loại topping tùy biến từng nửa bánh" vì thực tế 95% khách chỉ chọn từ thực đơn có sẵn, còn tính năng kia sẽ làm rối màn hình bếp và tăng gấp ba độ phức tạp Backend.',
          'Trong phần "Getting Frontend Out of the Way", tác giả làm rõ ranh giới để kỹ sư tập trung đúng vào Backend: Frontend (Web SPA, iOS, Android) chịu trách nhiệm trình diễn UI, trải nghiệm tương tác và thu thập input người dùng; trong khi toàn bộ việc xác thực danh tính, kiểm tra tồn kho, áp dụng quy tắc giá, lưu trữ bền vững và đảm bảo tính nhất quán khi nhiều người cùng đặt phải nằm ở Backend.',
        ],
        caseNote:
          'Pizza Place v1 chốt phạm vi gọn gàng: ~100 đơn/ngày, menu cố định dễ cập nhật, Web/Mobile gọi chung một lớp API duy nhất. Nhờ cắt bỏ tính năng thừa từ vòng Low-fi Prototype, đội kỹ thuật tránh được over-engineering và rút ngắn thời gian ra mắt sản phẩm đầu tiên.',
      },
      {
        id: '1.4',
        heading: '1.4 7 Building Blocks của Hệ thống Backend Hiện đại',
        paragraphs: [
          'Dù hệ thống phục vụ 100 người hay 100 triệu người, kiến trúc Backend hiện đại đều được ghép lại từ 7 khối xây dựng cơ bản (7 Building Blocks). Ở quy mô nhỏ (v1), nhiều khối có thể gộp trong một tiến trình đơn; khi mở rộng (v2), từng khối sẽ tách thành dịch vụ hoặc cụm máy chủ độc lập:',
        ],
        bullets: [
          '1. Web Servers & Load Balancers: Tiếp nhận kết nối HTTP/HTTPS từ client, nén dữ liệu, chấm dứt TLS và điều phối lưu lượng đều xuống các máy chủ phía sau.',
          '2. API Layer (Gateway / Auth / Rate Limiting): Cửa ngõ định nghĩa hợp đồng giao tiếp (REST/GraphQL/gRPC), kiểm tra xác thực/phân quyền và chặn lưu lượng bất thường.',
          '3. Message Queues (Kafka, RabbitMQ): Bộ đệm bất đồng bộ tách rời các tác vụ chậm (gửi email, xử lý đơn bếp, tính điểm) để tăng tốc phản hồi và chống sập dây chuyền.',
          '4. Logging & Monitoring Services (ELK Stack, Metrics): Thu thập log có cấu trúc, theo dõi lỗi và độ trễ theo thời gian thực để chẩn đoán sự cố production.',
          '5. Business Services: Trái tim chứa logic nghiệp vụ cốt lõi (xử lý đơn hàng, tính khuyến mãi, quản lý thực đơn) — hoàn toàn độc lập với giao diện người dùng.',
          '6. Database & File Storage: Nơi lưu dữ liệu có cấu trúc/phi cấu trúc (SQL, NoSQL, Redis Cache) tách riêng khỏi tệp nhị phân/ảnh (AWS S3, Blob Storage).',
          '7. CI/CD & Infrastructure (VCS, VMs, Containers): Git quản lý mã nguồn, pipeline kiểm thử tự động, đóng gói Docker và triển khai lặp lại an toàn.',
        ],
        codeSnippet: {
          language: 'yaml',
          title: 'Bản đồ 7 Building Blocks — Từ Pizza Place v1 (Gọn nhẹ) → v2 (Quy mô lớn)',
          code: `pizza_place_architecture:
  v1_local_shop: # ~100 đơn/ngày (Tránh over-engineering)
    web_and_api: "Single Node.js/Express server + Nginx HTTPS"
    business_logic: "Monolith Modular (Menu, Order, Member)"
    data_layer: "1 Relational DB (PostgreSQL/MySQL)"
    ops: "Git + Basic CI tests + Automated DB Backup"

  v2_national_chain: # ~50,000 đơn/ngày (Mở rộng đủ 7 khối)
    edge: "CDN (CloudFront) + Reverse Proxy + Load Balancers"
    api_layer: "API Gateway + OAuth2/OIDC + Rate Limiter"
    async_queue: "Apache Kafka (Order events, Loyalty, Inventory)"
    observability: "ELK Stack (Logstash + Elasticsearch + Kibana)"
    services: "Kubernetes Microservices (Orders, Loyalty, Files)"
    data_storage: "MongoDB Region Shards + Redis Cache + AWS S3"
    cicd: "Git Hooks -> CI Tests -> Docker Registry -> Gradual Rollout"`,
        },
      },
    ],
    productionPitfall:
      'Bắt tay vào thiết kế Microservices, Kafka và Kubernetes ngay từ v1 cho một tiệm chỉ có 100 đơn/ngày (over-engineering & future-proofing) khiến dự án đốt sạch ngân sách và không bao giờ kịp ra mắt. Luôn đo yêu cầu thực tế bằng Domain Expert & Shadowing trước khi chọn kiến trúc.',
    recommendedLabId: 1,
    bookQuestions: [
      {
        question:
          '1. Tại sao bước Shadowing với Domain Expert lại quan trọng hơn việc chỉ đọc tài liệu yêu cầu do quản lý viết sẵn?',
        answer:
          'Quản lý thường mô tả quy trình lý tưởng trên giấy, còn người trực tiếp vận hành (Domain Expert) nắm các ngoại lệ thực tế và những "hacks/tricks" ngầm (cách xử lý đơn gấp, sửa sai giờ cao điểm). Shadowing giúp kỹ sư phát hiện những yêu cầu ẩn này trước khi code.',
      },
      {
        question:
          '2. Vì sao tác giả ví Functional và Non-functional Requirements giống như bài toán Linear Programming?',
        answer:
          'Bởi mỗi yêu cầu đóng vai trò một đường biên ràng buộc (constraint) về tính năng, độ trễ, tải trọng, bảo mật và ngân sách. Khi đặt tất cả ràng buộc cạnh nhau, vùng nghiệm khả thi thu hẹp lại giúp kỹ sư chọn đúng kiến trúc vừa đủ, tránh xây thừa (over-engineering) hoặc xây thiếu.',
      },
    ],
    crossLink: {
      label: 'Track 1 Ch.2: Design Thinking & User Research',
      targetHash: '#/chapter/2/lesson/2.1',
    },
  },
  {
    id: 2,
    partNumber: 1,
    partTitle: 'Phần 1: Nền tảng Backend',
    title: 'The Client-Server Architecture',
    vietnameseTitle: 'Kiến trúc Client-Server: HTTP/TCP, Web Server Đa luồng, Stateless & P2P',
    pages: 'PDF pp. 54–94',
    readingMinutes: 16,
    objectives: [
      'Nhìn xuyên nhiều tầng trừu tượng của mô hình Client-Server (Browser ↔ HTTP Server ↔ DB Server qua JDBC/ODBC).',
      'Tự xây mental model hoạt động bên trong Web Server bằng Java ServerSocket(8080) từ đơn luồng đến đa luồng với ThreadPoolExecutor.',
      'Triển khai Production Server với Node.js Express, nén gzip, mã hóa HTTPS/SSL/TLS và phân tầng Layered Architecture.',
      'Thiết kế Stateless Web Server kết hợp Redis Session thay thế Sticky Sessions và so sánh Client-Server với Peer-to-Peer (P2P).',
    ],
    summary:
      'Bóc tách hộp đen mang tên "Web Server" bằng cách tự lập trình một HTTP Server chạy trên TCP socket bằng Java thuần, nâng cấp lên đa luồng, rồi chuyển sang Express + HTTPS cho môi trường production. Chương học đồng thời thiết lập hai nền móng kiến trúc quan trọng nhất của Backend hiện đại: Layered Architecture và Statelessness.',
    diagram: 'be-thread-stateless',
    sections: [
      {
        id: '2.1',
        heading: '2.1 Nhiều Tầng Trừu tượng (Abstraction Layers) & Giao thức HTTP trên nền TCP',
        paragraphs: [
          'Mô hình Client-Server không chỉ tồn tại giữa trình duyệt web và máy chủ web; nó lặp lại ở nhiều tầng trừu tượng trong cùng một hệ thống. Khi Web Server nhận yêu cầu từ Browser, nó đóng vai trò Server; nhưng ngay sau đó, khi Web Server gọi truy vấn SQL qua driver JDBC/ODBC tới Database Server, chính Web Server lại trở thành Client của Database.',
          'Giao thức HTTP hoạt động ở tầng ứng dụng dựa trên kết nối tin cậy của TCP (Transmission Control Protocol). Mọi request HTTP cơ bản đều là chuỗi văn bản có cấu trúc bắt đầu bằng dòng đầu tiên `VERB RESOURCE HTTP_VERSION` (ví dụ `GET /index.html HTTP/1.1`), theo sau là các Headers (`Host`, `Accept-Encoding`, `Authorization`) và tùy chọn Body.',
          'Phản hồi HTTP trả về tương ứng gồm Status Line (`HTTP/1.1 200 OK` hoặc `404 Not Found`), Response Headers (`Content-Type`, `Content-Length`, `Content-Encoding`) và nội dung payload (HTML, JSON, ảnh).',
        ],
        bullets: [
          'TCP đảm bảo các gói tin đến đúng thứ tự và không bị mất mát trước khi HTTP phân tích cú pháp.',
          'Một tiến trình có thể đồng thời giữ cả hai vai trò Client và Server trong kiến trúc phân tán (ví dụ API Gateway là Server của Mobile App nhưng là Client của Order Service).',
        ],
      },
      {
        id: '2.2',
        heading: '2.2 Tự xây Web Server bằng Java Thuần: Từ Single-Thread đến ThreadPoolExecutor',
        paragraphs: [
          'Để hiểu sâu cơ chế hoạt động bên dưới mọi framework web, tác giả hướng dẫn tự viết HTTP Server bằng Java `ServerSocket(8080)`. Lưu ý kỹ thuật quan trọng: cần đọc dòng từ `BufferedReader` theo vòng lặp `while` và dừng khi gặp dòng trống `""`, TRÁNH dùng Java Stream API (`reader.lines()`) trực tiếp trên socket vì TCP stream không tự đóng EOF sau header, khiến server bị treo (hang) vĩnh viễn.',
          'Phiên bản đơn luồng (Single-threaded) bộc lộ ngay điểm nghẽn chết người: nếu endpoint `/dynamic.html` có tác vụ chậm mô phỏng bằng `Thread.sleep(10000)` (10 giây), toàn bộ các client khác gọi `index.html` hay nhận `404 Not Found` đều phải xếp hàng chờ tuần tự.',
          'Giải pháp là chuyển sang kiến trúc đa luồng (Multi-threaded) bằng `ThreadPoolExecutor` (ví dụ `Executors.newCachedThreadPool()` hoặc pool cố định giới hạn số luồng tối đa): luồng chính chỉ làm nhiệm vụ `accept()` kết nối TCP rồi giao ngay `Socket` cho một worker thread trong pool xử lý song song.',
        ],
        codeSnippet: {
          language: 'java',
          title: 'Multi-threaded HTTP Server thuần bằng Java ServerSocket + ThreadPoolExecutor',
          code: `import java.io.*;
import java.net.*;
import java.util.concurrent.*;

public class SimpleMultiThreadServer {
  public static void main(String[] args) throws IOException {
    ExecutorService pool = Executors.newCachedThreadPool(); // hoặc newFixedThreadPool(32)
    try (ServerSocket server = new ServerSocket(8080)) {
      System.out.println("HTTP Server listening on port 8080...");
      while (true) {
        Socket client = server.accept(); // Chỉ nhận kết nối, không block xử lý
        pool.submit(() -> handleRequest(client));
      }
    }
  }

  private static void handleRequest(Socket client) {
    try (client;
         BufferedReader in = new BufferedReader(new InputStreamReader(client.getInputStream()));
         PrintWriter out = new PrintWriter(client.getOutputStream())) {
      String requestLine = in.readLine(); // VD: "GET /dynamic.html HTTP/1.1"
      if (requestLine == null) return;
      String line;
      while ((line = in.readLine()) != null && !line.isEmpty()) { /* đọc hết headers */ }

      String resource = requestLine.split(" ")[1];
      if ("/index.html".equals(resource)) {
        writeResponse(out, "200 OK", "<h1>Welcome to Pizza Place</h1>");
      } else if ("/dynamic.html".equals(resource)) {
        Thread.sleep(2000); // Tác vụ nặng không chặn các client khác
        writeResponse(out, "200 OK", "<p>Dynamic time: " + System.currentTimeMillis() + "</p>");
      } else {
        writeResponse(out, "404 Not Found", "<h1>404 - Resource Not Found</h1>");
      }
    } catch (Exception e) {
      e.printStackTrace();
    }
  }

  private static void writeResponse(PrintWriter out, String status, String body) {
    out.printf("HTTP/1.1 %s\\r\\nContent-Type: text/html; charset=UTF-8\\r\\n"
        + "Content-Length: %d\\r\\n\\r\\n%s", status, body.length(), body);
    out.flush();
  }
}`,
        },
      },
      {
        id: '2.3',
        heading: '2.3 Production Server (Express + gzip + HTTPS/TLS) & Layered Architecture',
        paragraphs: [
          'Không ai dùng raw `ServerSocket` tự code tay cho production vì thiếu hàng loạt tính năng thiết yếu như nén băng thông (`gzip`), quản lý kết nối keep-alive và mã hóa đường truyền. Với Node.js Express, chỉ cần gắn middleware `compression()` để nén payload và chạy qua module `https` với chứng chỉ SSL/TLS.',
          'Chứng chỉ self-signed tạo bằng `openssl` chỉ được phép dùng trên máy dev nội bộ. Ở môi trường production, BẮT BUỘC dùng chứng chỉ do Certificate Authority (CA) uy tín cấp (Paid CA hoặc miễn phí với Let’s Encrypt). Tuyệt đối cấm chạy HTTP trơn ở production vì kẻ tấn công dùng packet sniffer trên Wi-Fi công cộng có thể đọc nguyên văn mật khẩu và session token.',
          'Về tổ chức mã nguồn, tác giả chỉ ra phản mẫu kinh điển của PHP procedural xưa kia: trộn lẫn câu truy vấn SQL, xử lý nghiệp vụ và thẻ `<html>` trong cùng một file khiến hệ thống không thể kiểm thử hay thay đổi giao diện. Giải pháp là Layered Architecture tách thành 3 tầng rõ rệt: Presentation (Controller/Routes) → Business Logic (Services) → Persistence (Data Access/Repositories).',
          'Quy tắc phân chia tính toán Client vs. Server: hãy luôn bắt đầu bằng việc đặt 100% business logic ở Server để đảm bảo bảo mật và nhất quán dữ liệu; chỉ đẩy một phần xử lý nhẹ CPU về Client (ví dụ validation hình thức form, lọc nhanh danh sách đã tải) khi cần giảm độ trễ mạng (network latency).',
        ],
        codeSnippet: {
          language: 'javascript',
          title: 'Production-ready Express Server với nén gzip và HTTPS/TLS',
          code: `const fs = require('fs');
const https = require('https');
const express = require('express');
const compression = require('compression');

const app = express();
app.use(compression()); // Tự động nén gzip khi client gửi Accept-Encoding: gzip
app.use(express.json());

// Presentation Layer chỉ điều phối, gọi xuống Business Service
app.get('/api/menu', async (req, res) => {
  const pizzas = await menuService.listAvailablePizzas();
  res.json({ data: pizzas });
});

// Dev: openssl req -x509 -newkey rsa:4096 ... | Prod: Let's Encrypt / Paid CA
const tlsOptions = {
  key: fs.readFileSync('./certs/server.key'),
  cert: fs.readFileSync('./certs/server.cert'),
};

https.createServer(tlsOptions, app).listen(443, () => {
  console.log('Secure HTTPS Server running on port 443');
});`,
        },
      },
      {
        id: '2.4',
        heading: '2.4 Stateless Web Servers + Redis Session vs. Sticky Sessions & P2P',
        paragraphs: [
          'Khi ứng dụng mở rộng từ 1 server lên cụm 3–10 server sau một Load Balancer (chạy thuật toán Round-Robin), việc lưu trạng thái đăng nhập (session) trong bộ nhớ RAM của từng web server sẽ gây lỗi ngay lập tức: request 1 vào Server A (đã login), request 2 bị chia sang Server B (bị đá ra màn hình đăng nhập vì RAM Server B không có session).',
          'Một cách chữa cháy cũ là cấu hình Sticky Sessions trên Load Balancer để ép mọi request của một user luôn đi về đúng Server A. Tuy nhiên Sticky Sessions phá vỡ cân bằng tải đồng đều và khiến toàn bộ người dùng đang bám Server A bị mất phiên làm việc nếu Server A gặp sự cố.',
          'Kiến trúc chuẩn là **Stateless Web Servers**: các web server không giữ bất kỳ trạng thái phiên nào trong RAM mà đọc/ghi session tập trung ra một cụm **Redis** bên ngoài. Nhờ đó mọi server đều bình đẳng, Load Balancer phân tải tự do và ta có thể thêm/bớt server tức thì.',
          'Cuối chương, tác giả đối chiếu Client-Server với kiến trúc **Peer-to-Peer (P2P)** (như BitTorrent, Blockchain): mọi nút (peer) vừa là client vừa là server giúp loại bỏ Single Point of Failure (SPOF) và phân tán băng thông, nhưng đánh đổi bằng độ phức tạp đồng bộ, bảo mật và không tận dụng được hạ tầng HTTP/CDN sẵn có của Internet.',
        ],
        tradeOffTable: {
          title: 'So sánh Sticky Sessions vs. Stateless Web Servers + Redis',
          leftHeader: 'Stateful + Sticky Sessions',
          rightHeader: 'Stateless + External Redis Session',
          rows: [
            {
              aspect: 'Nơi lưu Session',
              left: 'Trực tiếp trong RAM của từng máy chủ Web Server.',
              right: 'Tập trung trong cụm In-memory Store (Redis) tách biệt.',
            },
            {
              aspect: 'Cân bằng tải (Load Balancing)',
              left: 'Bị lệch tải nếu các user nặng cùng dính vào một server.',
              right: 'Phân tải tự do hoàn toàn (Round-Robin, Least Connections).',
            },
            {
              aspect: 'Khả năng chịu lỗi (Fault Tolerance)',
              left: 'Server chết → toàn bộ user đang gắn trên server đó mất phiên làm việc.',
              right: 'Server chết → request tiếp theo tự động chuyển sang server khác không gián đoạn.',
            },
            {
              aspect: 'Auto-scaling & Deploy',
              left: 'Khó scale-in hoặc rolling restart vì phải chờ drain session.',
              right: 'Bật/tắt container tức thì, cực kỳ lý tưởng cho Docker & Kubernetes.',
            },
          ],
        },
        caseNote:
          'Dù Pizza Place v1 ban đầu chỉ chạy 1 server, thiết kế code theo hướng Stateless ngay từ đầu (không lưu giỏ hàng hay session trong biến toàn cục RAM) giúp quá trình nâng cấp lên 3 replicas sau Nginx ở Chương 9 diễn ra không cần viết lại logic.',
      },
    ],
    productionPitfall:
      'Chạy ứng dụng production trên HTTP không mã hóa (hoặc dùng self-signed cert) và lưu session/giỏ hàng trong biến RAM nội bộ của Web Server. Khi bật thêm replica phía sau Load Balancer, người dùng sẽ liên tục bị đăng xuất ngẫu nhiên.',
    recommendedLabId: 1,
    bookQuestions: [
      {
        question: '1. Một máy chủ (Server) có thể đồng thời đóng vai trò là Client không? Cho ví dụ.',
        answer:
          'Có. Trong mô hình nhiều tầng trừu tượng, Web Server là Server đối với trình duyệt web nhưng đồng thời là Client khi mở kết nối JDBC/ODBC tới Database Server hoặc gọi sang API của dịch vụ thanh toán bên thứ ba.',
      },
      {
        question: '2. Tại sao Single-threaded Web Server lại gặp vấn đề nghiêm trọng khi có request xử lý chậm?',
        answer:
          'Vì chỉ có một luồng duy nhất xử lý tuần tự từng socket, một request tốn 10 giây (như truy vấn DB nặng hoặc chờ mạng) sẽ chặn toàn bộ các request đơn giản khác như tải trang chủ HTML, đẩy độ trễ toàn hệ thống tăng vọt.',
      },
      {
        question: '3. Tại sao không nên dùng Java Stream API (reader.lines()) để đọc HTTP request trực tiếp từ TCP Socket?',
        answer:
          'Kết nối TCP giữ mở (không gửi tín hiệu EOF ngay sau phần HTTP header), nên Stream API sẽ tiếp tục chờ dữ liệu vô thời hạn và làm treo (hang) luồng xử lý của server.',
      },
      {
        question: '4. Điểm khác biệt giữa chứng chỉ SSL self-signed và chứng chỉ từ CA (hoặc Let’s Encrypt) là gì?',
        answer:
          'Self-signed cert tự ký không có bên thứ ba tin cậy bảo chứng nên trình duyệt báo lỗi bảo mật và không chống được tấn công Man-in-the-Middle — chỉ dùng cho dev. Production bắt buộc dùng chứng chỉ ký bởi CA uy tín (trả phí hoặc miễn phí như Let’s Encrypt).',
      },
      {
        question: '5. Quy tắc phân bổ business logic giữa Client và Server mà tác giả khuyến nghị là gì?',
        answer:
          'Bắt đầu đặt toàn bộ business logic ở phía Server để dễ kiểm soát bảo mật và đồng nhất trên mọi nền tảng (Web/iOS/Android); chỉ chuyển các thao tác nhẹ CPU xuống Client khi cần giảm độ trễ mạng cho trải nghiệm người dùng.',
      },
      {
        question: '6. Tại sao kiến trúc Stateless + Redis Session vượt trội hơn Sticky Sessions khi scale ngang?',
        answer:
          'Sticky Sessions làm mất cân bằng tải và gây rớt phiên người dùng khi một server gặp sự cố. Stateless kết hợp Redis cho phép mọi web server xử lý bất kỳ request nào, dễ dàng thêm/bớt server và phục hồi tức thì khi có node hỏng.',
      },
    ],
    crossLink: {
      label: 'Track 6 Ch.6: HTTP/2–3 & REST Constraints',
      targetHash: '#/restapi/chapter/6',
    },
  },
  {
    id: 3,
    partNumber: 1,
    partTitle: 'Phần 1: Nền tảng Backend',
    title: 'Designing APIs',
    vietnameseTitle: 'Thiết kế API: Contract-First, Local APIs, gRPC, SOAP, REST, GraphQL & Headless',
    pages: 'PDF pp. 95–142',
    readingMinutes: 18,
    objectives: [
      'Nắm vững bản chất API là một Hợp đồng (Contract = Models + Actions) và áp dụng Local APIs qua Interfaces, IoC/DI cùng 3 GoF patterns (Adapter, Facade, Proxy).',
      'So sánh sâu 4 trường phái Remote API: gRPC (Protobuf/HTTP2), SOAP (XML/WSDL), REST (Idempotency, Versioning, Caching, HATEOAS) và GraphQL (SDL/Resolvers).',
      'Hiểu vai trò Standalone APIs như Headless CMS (Strapi, Ghost) và dịch vụ xác thực SaaS (Auth0).',
      'Thực hành thiết kế Contract-first từ yêu cầu nghiệp vụ ra 5 REST endpoints chuẩn chỉnh cho case study Pizza Corner.',
    ],
    summary:
      'API là bề mặt giao tiếp quyết định khả năng bảo trì và mở rộng của cả hệ sinh thái phần mềm. Chương 3 đi từ tầng code nội bộ (Interfaces & GoF patterns) ra đến 4 phong cách Remote API phổ biến nhất hiện nay (gRPC, SOAP, REST, GraphQL), kết thúc bằng thiết kế hoàn chỉnh 5 endpoint cho Pizza Corner.',
    sections: [
      {
        id: '3.1',
        heading: '3.1 Bản chất API = Contract, Local APIs, DI & 3 GoF Patterns',
        paragraphs: [
          'Ở mức căn bản nhất, API (Application Programming Interface) là một **Hợp đồng (Contract)** giữa bên cung cấp và bên tiêu thụ, luôn cấu thành từ hai phần: **Models** (cấu trúc dữ liệu trao đổi) và **Actions** (các thao tác được phép thực hiện trên dữ liệu đó). Hợp đồng tốt che giấu chi tiết cài đặt bên trong để hai bên có thể tiến hóa độc lập.',
          'Trước khi nói đến mạng lưới, mọi kỹ sư đều viết **Local APIs** hằng ngày thông qua chữ ký hàm (function signatures) và Interfaces. Kết hợp Interface với **Inversion of Control / Dependency Injection (DI)** giúp tách rời `OrderService` khỏi `MySQLService` thông qua một hợp đồng trung gian `DBService` — nhờ vậy có thể hoán đổi sang MongoDB, Remote API hoặc Mock khi viết Unit Test mà không sửa một dòng code nào trong `OrderService`.',
          'Ba mẫu thiết kế Gang of Four (GoF) cực kỳ đắc lực khi xây dựng và bọc lớp API gồm:',
        ],
        bullets: [
          'Adapter Pattern: Chuyển đổi giao diện không tương thích của một thư viện/dịch vụ cũ sang hợp đồng mới mà hệ thống đang mong đợi.',
          'Facade Pattern: Cung cấp một giao diện mặt tiền đơn giản che giấu hàng loạt lời gọi phức tạp tới nhiều hệ thống con phía sau.',
          'Proxy Pattern: Đứng chắn trước đối tượng/dịch vụ thật để bổ sung kiểm soát truy cập, caching, logging hoặc lazy-loading mà không đổi chữ ký API.',
        ],
      },
      {
        id: '3.2',
        heading: '3.2 Remote APIs: gRPC (Protocol Buffers + Go) & SOAP (Legacy)',
        paragraphs: [
          '**RPC / gRPC** hướng đến gọi hàm từ xa như gọi hàm nội bộ. gRPC (do Google phát triển) chạy trên **HTTP/2** kết hợp định dạng nhị phân **Protocol Buffers (`proto3`)** và bộ sinh mã `protoc` đa ngôn ngữ. Ưu điểm lớn nhất là tốc độ truyền tải cực nhanh và payload siêu nhỏ gọn; nhược điểm là *tight coupling* (client và server gắn chặt vào file `.proto`) và *low discoverability* (khó đọc bằng mắt thường hay trình duyệt). Vì vậy gRPC tỏa sáng nhất ở giao tiếp **nội bộ giữa các Microservices**.',
          '**SOAP (Simple Object Access Protocol)** sử dụng định dạng **XML Envelope** kèm tài liệu mô tả hợp đồng cực kỳ chặt chẽ **WSDL**. Dù có chuẩn bảo mật WS-Security mạnh mẽ cho doanh nghiệp ngân hàng/viễn thông truyền thống, SOAP rất nặng nề ("chatty", tốn băng thông parse XML) nên ngày nay chủ yếu xuất hiện khi tích hợp hoặc bảo trì hệ thống **legacy**.',
        ],
        codeSnippet: {
          language: 'protobuf',
          title: 'Định nghĩa hợp đồng gRPC (pizza.proto) và triển khai Go Server rút gọn',
          code: `// --- pizza.proto (proto3) ---
syntax = "proto3";
package pizza;
option go_package = "./pizzapb";

service OrderService {
  rpc PlaceOrder (OrderRequest) returns (OrderReply);
}
message OrderRequest { string member_id = 1; repeated string pizza_ids = 2; }
message OrderReply   { string order_id = 1; string status = 2; }

// --- server.go (Go gRPC Handler) ---
// func (s *server) PlaceOrder(ctx context.Context, req *pb.OrderRequest) (*pb.OrderReply, error) {
//   id := createOrderInDB(req.GetMemberId(), req.GetPizzaIds())
//   return &pb.OrderReply{OrderId: id, Status: "RECEIVED"}, nil
// }`,
        },
      },
      {
        id: '3.3',
        heading: '3.3 REST Mastery (Idempotency, Versioning, Caching, HATEOAS) & GraphQL',
        paragraphs: [
          '**REST (Representational State Transfer)** lấy tài nguyên (Resources — danh từ) làm trung tâm và tận dụng triệt để ngữ nghĩa sẵn có của HTTP. Tên tài nguyên cần nhất quán (chọn số ít như `/member` hoặc số nhiều như `/members` thống nhất toàn dự án; biểu diễn quan hệ qua đường dẫn lồng `/members/42/orders` hoặc query params `/orders?memberId=42&sort=createdAt`).',
          'Một khái niệm cốt lõi của REST là **Idempotency (Tính lũy đẳng)**: gọi lặp lại nhiều lần một request cho ra cùng một trạng thái tài nguyên cuối cùng. `GET`, `PUT`, `DELETE` có tính idempotent (gọi `PUT /order/99` hay `DELETE /order/99` 3 lần vẫn cho 1 kết quả), còn `POST` là **non-idempotent** (gọi `POST /orders` 3 lần khi mạng chập chờn có thể tạo ra 3 đơn pizza trùng nhau!).',
          'Để API tiến hóa an toàn và chạy nhanh, REST cung cấp 3 cơ chế chuẩn: **Versioning** qua URI (`/v2/menu` dễ thấy, dễ test) hoặc HTTP Header (`Accept-Version: 2.0` giữ URL sạch); **HTTP Caching** qua `Expires`, `Cache-Control: max-age=3600` và `ETag` (trả `304 Not Modified` tiết kiệm băng thông); và **HATEOAS** (như chuẩn **HAL `_links`**, JSON-LD, Collection+JSON) đính kèm các liên kết hành động kế tiếp giúp client tự khám phá API.',
          '**GraphQL** định nghĩa một **SDL (Schema Definition Language)** gồm `type`, `Query`, `Mutation` và các hàm `Resolvers`. Client chỉ định chính xác những trường cần lấy trong 1 request duy nhất — giải quyết triệt để vấn đề **over-fetching** (tải thừa dữ liệu) và nhiều round-trip trên mạng di động yếu hoặc dữ liệu đồ thị nhiều cấp. Đánh đổi lớn nhất của GraphQL là mọi request thường đi qua `POST /graphql`, khiến việc tận dụng cơ chế HTTP caching tự nhiên trở nên khó khăn hơn nhiều so với REST.',
        ],
        codeSnippet: {
          language: 'graphql',
          title: 'GraphQL SDL cho Pizza Corner & So sánh phản hồi REST HAL (_links)',
          code: `# GraphQL Schema Definition Language (SDL)
type Pizza { id: ID!, name: String!, price: Float! }
type Order { id: ID!, status: String!, items: [Pizza!]! }

type Query {
  menu: [Pizza!]!
  ordersByMember(memberId: ID!): [Order!]!
}
type Mutation {
  placeOrder(memberId: ID!, pizzaIds: [ID!]!): Order!
}

# --- Phản hồi REST theo chuẩn HAL (HATEOAS) ---
# {
#   "id": "ord-102", "status": "RECEIVED",
#   "_links": {
#     "self":   { "href": "/v1/order/ord-102" },
#     "cancel": { "href": "/v1/order/ord-102/cancel" }
#   }
# }`,
        },
        tradeOffTable: {
          title: 'Đánh đổi giữa RESTful API và GraphQL',
          leftHeader: 'REST (HTTP-native)',
          rightHeader: 'GraphQL (Query-driven)',
          rows: [
            {
              aspect: 'Lấy dữ liệu phức tạp',
              left: 'Dễ gặp over-fetching/under-fetching hoặc cần nhiều request nối tiếp.',
              right: 'Client chọn chính xác field cần thiết trong 1 round-trip duy nhất.',
            },
            {
              aspect: 'HTTP Caching',
              left: 'Tận dụng trực tiếp Cache-Control, ETag, CDN ở tầng HTTP GET.',
              right: 'Khó cache ở tầng HTTP chuẩn (thường dùng POST); cần cache tầng client/app.',
            },
            {
              aspect: 'Độ phức tạp triển khai',
              left: 'Đơn giản, phổ biến, mọi lập trình viên & công cụ đều hỗ trợ sẵn.',
              right: 'Cần kiểm soát query depth, N+1 resolver (DataLoader) và rate-limit theo độ phức tạp.',
            },
            {
              aspect: 'Trường hợp lý tưởng',
              left: 'Public API, CRUD rõ ràng, hệ thống cần tận dụng CDN/HTTP cache.',
              right: 'Ứng dụng Mobile nhiều màn hình khác nhau, dữ liệu liên kết dạng đồ thị.',
            },
          ],
        },
      },
      {
        id: '3.4',
        heading: '3.4 Standalone APIs (Headless CMS, Auth0) & Case Study Pizza Corner (5 Endpoints)',
        paragraphs: [
          'Không phải API nào cũng cần tự xây từ con số 0. Hệ sinh thái **Standalone APIs** giúp tăng tốc đáng kể: **Headless CMS** (như **Strapi, Ghost, Netlify CMS**) tách hoàn toàn phần quản trị nội dung khỏi giao diện hiển thị và tự xuất sẵn REST/GraphQL API; trong khi các Public SaaS API như **Auth0** lo trọn gói xác thực, quản lý người dùng và OAuth2.',
          'Áp dụng tư duy **Contract-first** cho Pizza Corner v1: trước khi viết code hay chọn framework, ta định nghĩa 3 Models (`Member`, `Pizza`, `Order`) và 5 Actions cốt lõi, sau đó chọn **REST** (vì đơn giản, tương thích Web/Mobile và tận dụng cache cho thực đơn ít thay đổi) để chốt gọn 5 endpoints:',
        ],
        bullets: [
          '`GET /member/:id` — Lấy thông tin thành viên và địa chỉ giao hàng.',
          '`GET /menu` — Trả danh sách pizza hiện có (phù hợp gắn `Cache-Control` & `ETag`).',
          '`GET /order?memberId=...` — Tra cứu lịch sử đơn hàng của một thành viên.',
          '`PUT /order` — Tạo mới hoặc cập nhật đơn hàng với tính lũy đẳng cao hơn khi client retry.',
          '`PUT /menu` — Quản trị viên cập nhật/bổ sung món mới trên thực đơn.',
        ],
        caseNote:
          'Việc thiết kế hợp đồng 3 Models + 5 Endpoints trước giúp team Frontend (Web/Mobile) có thể tạo mock server và làm song song ngay lập tức trong lúc team Backend triển khai Database và Business Services.',
      },
    ],
    productionPitfall:
      'Quên tính Idempotency cho các API thanh toán/đặt hàng (`POST /order` không có idempotency key): khi mạng 4G của khách chập chờn và ứng dụng tự động retry 3 lần, bếp nướng liền 3 chiếc pizza giống hệt nhau và trừ tiền 3 lần!',
    recommendedLabId: 2,
    bookQuestions: [
      {
        question:
          '1. Khi nào nên ưu tiên chọn gRPC thay vì REST, và vì sao gRPC ít được dùng trực tiếp từ trình duyệt công cộng?',
        answer:
          'Nên chọn gRPC cho giao tiếp nội bộ giữa các Microservices cần hiệu năng cao, độ trễ cực thấp và hợp đồng kiểu dữ liệu chặt chẽ nhờ HTTP/2 + Protocol Buffers nhị phân. Trình duyệt web khó gọi trực tiếp gRPC thuần (cần gRPC-Web proxy), payload nhị phân khó debug trực tiếp và tính khám phá (discoverability) thấp hơn REST.',
      },
      {
        question:
          '2. Sự khác biệt về Idempotency giữa HTTP POST và PUT có ý nghĩa thực tế gì khi thiết kế API đặt đơn hàng?',
        answer:
          'PUT có tính idempotent (gửi lặp lại cùng yêu cầu với cùng định danh chỉ tạo/cập nhật 1 tài nguyên duy nhất), còn POST không idempotent (mỗi lần gửi lặp đều tạo thêm bản ghi mới). Vì thế khi dùng POST cho thao tác đặt hàng/thanh toán, Backend bắt buộc phải hỗ trợ Idempotency Key hoặc cân nhắc thiết kế PUT với ID sinh từ client.',
      },
    ],
    crossLink: {
      label: 'Track 6: Chuyên sâu RESTful API & OpenAPI 3.1',
      targetHash: '#/restapi',
    },
  },
  {
    id: 4,
    partNumber: 1,
    partTitle: 'Phần 1: Nền tảng Backend',
    title: 'End-to-End Data Management',
    vietnameseTitle: 'Quản trị Dữ liệu Đầu-Cuối: RAM/Redis, SQL vs. NoSQL, Indexing & Backup',
    pages: 'PDF pp. 143–189',
    readingMinutes: 17,
    objectives: [
      'Phân biệt vòng đời dữ liệu giữa RAM/Heap (volatile) và Disk (persistent), thiết kế In-memory Cache (TTL, Pre-warming) và hiểu 2 cơ chế lưu đĩa của Redis (Snapshot vs. AOF).',
      'Áp dụng tư duy "No Free Lunch" để chọn đúng hệ CSDL: Document (MongoDB), Relational (SQL), Graph (Neo4j Cypher) và File Storage (AWS S3).',
      'Chứng minh sức mạnh của B-Tree Index qua benchmark 100.000 dòng SQLite (O(n) → O(logN)) và chọn đúng 1 trong 4 chiến lược Backup & Recovery.',
      'Hiểu kiến trúc tách Database server, Embedded DB, Polyglot Persistence, đồng bộ Offline-first (PouchDB/CouchDB) và thiết kế schema Pizza Menu.',
    ],
    summary:
      'Dữ liệu là tài sản đắt giá nhất của ứng dụng. Chương 4 đi trọn vòng đời dữ liệu từ bộ nhớ RAM và Redis, Serialization ra tệp tin, nghệ thuật chọn đúng công nghệ Database theo hình dáng dữ liệu, thực nghiệm Indexing O(logN), 4 chiến lược sao lưu phục hồi đến thiết kế bảng thực đơn Pizza Corner.',
    sections: [
      {
        id: '4.1',
        heading: '4.1 RAM/Heap vs. Disk, In-Memory Cache/Redis & Serialization',
        paragraphs: [
          'Trạng thái ứng dụng (Application State) nằm trên hai tầng vật lý đối lập: **RAM/Heap** có tốc độ truy xuất tính bằng nanosecond nhưng dễ bay hơi (**volatile** — mất sạch khi tắt điện/restart); **Disk (HDD/SSD)** chậm hơn nhiều bậc nhưng bền vững (**persistent**).',
          'Để hưởng tốc độ RAM mà không mất tính chính xác, Backend dùng **In-memory Cache** kèm thời gian hết hạn **TTL (Time-To-Live)**, luôn tôn trọng **Single Source of Truth** (Database gốc), và thực hiện **Pre-warming** (nạp sẵn dữ liệu nóng vào cache trước khi mở tải).',
          '**Redis** là In-memory Database đa năng hàng đầu dùng làm Distributed Cache, Session Store và Message Broker. Để không mất dữ liệu khi khởi động lại, Redis hỗ trợ 2 cơ chế ghi xuống đĩa: **Snapshot dump (RDB)** chụp toàn bộ bộ nhớ theo chu kỳ (nhanh khi khôi phục, có thể mất vài phút dữ liệu gần nhất) và **Ordered Action Log / AOF (Append-Only File)** ghi tuần tự từng lệnh ghi để replay lại (bền vững hơn, file lớn hơn).',
          'Với tệp tin (logs, configs, backups), kỹ sư cần chọn định dạng **Serialization** phù hợp: **Text (CSV, JSON, XML)** dễ đọc bằng mắt và đa ngôn ngữ, hoặc **Binary** (như `Serializable` trong Java) gọn nhẹ hơn nhưng gắn chặt với runtime/phiên bản class.',
        ],
      },
      {
        id: '4.2',
        heading: '4.2 Chọn Database Theo Dữ liệu ("No Free Lunch"): SQL, MongoDB, Neo4j & S3',
        paragraphs: [
          'Không có một hệ quản trị CSDL nào tốt nhất cho mọi bài toán ("No Free Lunch"). Kiến trúc sư chọn DB dựa trên hình dáng dữ liệu, mẫu truy vấn và cả **yếu tố phi kỹ thuật** (năng lực sẵn có của đội ngũ kỹ sư & hạ tầng công ty đang vận hành):',
        ],
        bullets: [
          'Document DB (MongoDB): Dữ liệu có độ cục bộ cao (high locality — quan hệ 1:N nhúng chung vào 1 JSON document), ít ràng buộc chéo, cấu trúc linh hoạt (`schema-on-read`), dễ mở rộng ngang (horizontal scaling).',
          'Relational DB (PostgreSQL/MySQL): Dữ liệu có nhiều thực thể độc lập, quan hệ N:M chặt chẽ, cấu trúc ổn định; áp dụng Chuẩn hóa (Normalization) để giữ Single Source of Truth (ví dụ đổi tên game `"The pipe game"` cho cả `Mario` và `Luigi` chỉ cần sửa đúng 1 dòng thay vì cập nhật hàng trăm document trùng lặp).',
          'Graph DB (Neo4j): Dữ liệu đa chiều N:M:O (mạng xã hội, gợi ý phim, phát hiện gian lận) nơi bản thân mối quan hệ là công dân hạng nhất (first-class citizens) với truy vấn duyệt đồ thị cực nhanh bằng ngôn ngữ Cypher.',
          'File Storage Repositories (AWS S3, Azure Blob, Amazon Athena): TUYỆT ĐỐI tránh nhồi ảnh/video dung lượng lớn (`BLOB`) vào trong bảng Database làm phình bộ nhớ đệm và chậm backup; hãy lưu file gốc trên S3 và chỉ lưu đường dẫn URL/metadata trong DB.',
        ],
        codeSnippet: {
          language: 'cypher',
          title: 'Truy vấn Graph DB (Neo4j Cypher) — Quan hệ là First-Class Citizens',
          code: `// Tìm tất cả đạo diễn và bộ phim họ từng chỉ đạo
MATCH (p:Person)-[d:DIRECTED]->(m:Movie)
WHERE m.released >= 2010
RETURN p.name AS director, m.title AS movie, m.released
ORDER BY m.released DESC
LIMIT 10;`,
        },
        tradeOffTable: {
          title: 'So sánh Relational DB (SQL) vs. Document DB (MongoDB)',
          leftHeader: 'Relational DB (SQL)',
          rightHeader: 'Document DB (MongoDB)',
          rows: [
            {
              aspect: 'Lược đồ (Schema)',
              left: 'Schema-on-write chặt chẽ, ép đúng kiểu và khóa ngoại từ đầu.',
              right: 'Schema-on-read linh hoạt, các document cùng collection có thể khác trường.',
            },
            {
              aspect: 'Quan hệ & Chuẩn hóa',
              left: 'Mạnh về JOIN, N:M, Normalization giữ Single Source of Truth.',
              right: 'Tối ưu dữ liệu lồng nhau 1:N (Denormalized / High locality), hạn chế JOIN.',
            },
            {
              aspect: 'Khả năng mở rộng',
              left: 'Thường mở rộng dọc (Scale-up) trước, Sharding phức tạp hơn.',
              right: 'Thiết kế sẵn cho mở rộng ngang (Horizontal Sharding) tự nhiên.',
            },
            {
              aspect: 'Trường hợp tiêu biểu',
              left: 'Giao dịch tài chính, Pizza Place v1, tồn kho, quan hệ đa bảng.',
              right: 'Catalog đa biến thể, log sự kiện, đơn hàng tự chứa ở quy mô lớn (Pizza v2).',
            },
          ],
        },
      },
      {
        id: '4.3',
        heading: '4.3 SQLite 100k Index Benchmark (O(n) vs. O(logN)) & 4 Chiến lược Backup/Recovery',
        paragraphs: [
          'Chỉ mục (Index) là đòn bẩy hiệu năng lớn nhất trong Database. Tác giả thực hiện thí nghiệm thực tế trên bảng SQLite chứa **100.000 dòng**: khi tìm kiếm không có Index, DB buộc phải quét toàn bộ bảng (Full Table Scan — độ phức tạp tuyến tính `O(n)`), thời gian tăng tỉ lệ thuận với số dòng dữ liệu. Khi tạo **B-Tree Index** trên cột tìm kiếm, độ phức tạp giảm xuống `O(logN)` — đường cong thời gian truy vấn gần như nằm phẳng ngay cả khi bảng phình to gấp hàng chục lần (đánh đổi bằng thêm dung lượng đĩa và một chút chi phí cập nhật index khi ghi `INSERT/UPDATE`).',
          'Để bảo vệ dữ liệu trước sự cố phần cứng, xóa nhầm hay ransomware, tác giả phân tích 4 chiến lược Backup & Recovery:',
        ],
        bullets: [
          '1. File-level Copy: Sao chép trực tiếp tệp dữ liệu trên ổ đĩa — đơn giản nhưng BẮT BUỘC phải tạm dừng DB để tránh file bị hỏng (corrupt) khi đang ghi dở.',
          '2. Activity Log Replay: Lưu nhật ký các lệnh thay đổi (SQL dump, MongoDB Oplog) rồi chạy lại từ đầu để tái tạo dữ liệu — không cần tắt DB nhưng thời gian khôi phục rất chậm nếu log dài nhiều tháng.',
          '3. Live Replication + Promote: Sao chép liên tục sang máy chủ dự phòng (Replica); khi máy chính sập thì thăng cấp (promote) máy phụ lên thay ngay (giảm downtime gần như bằng 0, nhưng không chống được lỗi xóa nhầm bảng bị nhân bản sang replica!).',
          '4. Hybrid Strategy (Khuyến nghị cho Production): Kết hợp Periodic Full Backup (ví dụ mỗi đêm) + lưu liên tục Activity Log cho khoảng thời gian giữa hai lần backup (gap) để vừa phục hồi nhanh vừa không mất giao dịch phút cuối.',
        ],
        codeSnippet: {
          language: 'sql',
          title: 'Thực nghiệm SQLite Benchmark 100.000 dòng: Linear Scan O(n) vs. B-Tree Index O(logN)',
          code: `-- 1. Bảng 100.000 bản ghi khách hàng chưa đánh index trên email
EXPLAIN QUERY PLAN
SELECT * FROM members WHERE email = 'chef99821@pizzaplace.com';
-- => SCAN members  (O(n): quét tuần tự toàn bộ 100,000 dòng!)

-- 2. Tạo B-Tree Index trên cột email thường xuyên lọc WHERE
CREATE INDEX idx_members_email ON members(email);

-- 3. Chạy lại cùng truy vấn sau khi đánh index
EXPLAIN QUERY PLAN
SELECT * FROM members WHERE email = 'chef99821@pizzaplace.com';
-- => SEARCH members USING INDEX idx_members_email (email=?)  (O(logN): vài bước nhảy!)`,
        },
      },
      {
        id: '4.4',
        heading: '4.4 Tách DB Deployment, Polyglot Persistence, Offline-first & Pizza Menu Schema',
        paragraphs: [
          'Khi triển khai thực tế, nguyên tắc đầu tiên là **tách Database ra máy chủ riêng biệt với App Server**: đặt chung cả hai trên 1 máy vừa tạo Single Point of Failure (SPOF), vừa gây tranh chấp gay gắt tài nguyên RAM và I/O đĩa. Ngoại lệ là **Embedded DB** (như SQLite/Realm nhúng ngay trong app mobile hoặc thiết bị IoT). Với hệ thống phức tạp, kỹ sư áp dụng **Polyglot Persistence** — dùng đồng thời nhiều loại DB chuyên biệt (SQL cho giao dịch, Redis cho cache, S3 cho ảnh, Elasticsearch cho tìm kiếm).',
          'Với ứng dụng cần hoạt động khi mất mạng (**Offline-first**), tác giả giới thiệu cặp đôi **PouchDB** (chạy ngay trong trình duyệt/client) tự động đồng bộ hai chiều với **CouchDB** trên server khi có mạng trở lại — đi kèm bài toán hóc búa là xử lý xung đột đồng bộ (**merge conflicts**) khi hai người cùng sửa một bản ghi lúc offline.',
          'Áp dụng vào **Case Study Pizza Menu Schema**, tác giả so sánh 3 cách thiết kế thuộc tính `Ingredients` (nguyên liệu) của mỗi chiếc pizza: (1) dùng `enum` cố định trong code ❌ (phải deploy lại mỗi khi thêm nguyên liệu mới); (2) lưu mảng `list<String>` ❌ (dễ gõ sai chính tả `"Chesse"` vs `"Cheese"`, không gắn được tồn kho hay cảnh báo dị ứng); (3) tách thành bảng thực thể **`Ingredient`** độc lập liên kết N:M với `Pizza` ✅. Vì Pizza Place v1 cần quản lý quan hệ N:M chuẩn hóa giữa Pizza–Ingredient và Order–Pizza, **Relational DB** là lựa chọn chiến thắng cho v1.',
        ],
        caseNote:
          'Pizza Menu Schema v1 chuẩn hóa thành các bảng `pizzas`, `ingredients`, bảng nối `pizza_ingredients` (N:M), `members`, `orders` và `order_items` trên RDBMS. Cách này đảm bảo Single Source of Truth khi cập nhật tên/giá nguyên liệu và kiểm soát dị ứng chính xác tuyệt đối.',
      },
    ],
    productionPitfall:
      'Chỉ dựa vào Live Replication mà không có Hybrid Backup định kỳ: khi một câu lệnh `DROP TABLE` hoặc `DELETE` thiếu mệnh đề `WHERE` chạy nhầm trên Primary, lệnh phá hủy đó sẽ được nhân bản tức thì sang toàn bộ các Replica trong vài mili-giây!',
    recommendedLabId: 2,
    bookQuestions: [
      {
        question:
          '1. Tình huống A (p.189): Hệ thống quản lý học sinh, lớp học, giáo viên và bảng điểm có nhiều quan hệ chéo N:M cần báo cáo chính xác. Nên chọn loại DB nào?',
        answer:
          'Relational Database (SQL). Dữ liệu có cấu trúc rõ ràng, nhiều thực thể độc lập liên kết N:M và yêu cầu tính nhất quán cao (Normalization / ACID).',
      },
      {
        question:
          '2. Tình huống B (p.189): Nền tảng blog/sản phẩm thương mại điện tử nơi mỗi bài viết hoặc mặt hàng có tập thuộc tính rất khác nhau và thường đọc nguyên khối theo trang. Nên chọn gì?',
        answer:
          'Document Database (như MongoDB). Tận dụng schema-on-read linh hoạt và tính cục bộ dữ liệu cao (high locality) để đọc toàn bộ bài viết/sản phẩm trong một lần truy vấn.',
      },
      {
        question:
          '3. Tình huống C (p.189): Mạng xã hội tìm "bạn của bạn đang thích cùng địa điểm du lịch" qua 3–4 bậc liên kết. Chọn loại DB nào?',
        answer:
          'Graph Database (như Neo4j). Truy vấn duyệt sâu nhiều bậc quan hệ trên SQL cần rất nhiều phép SELF-JOIN tốn kém, trong khi Graph DB lưu quan hệ trực tiếp dưới dạng cạnh nối cho tốc độ gần như tức thì.',
      },
      {
        question:
          '4. Tình huống D (p.189): Ứng dụng lưu hàng triệu ảnh độ phân giải cao và video hóa đơn giao hàng của tài xế. Có nên lưu dạng BLOB trong SQL không?',
        answer:
          'Không. Nên lưu tệp nhị phân trên File/Object Storage chuyên dụng (AWS S3, Azure Blob) kết hợp CDN, và chỉ lưu đường dẫn URL + metadata nhẹ trong Database để giữ hiệu năng và chi phí backup thấp.',
      },
    ],
    crossLink: {
      label: 'Track 4 Ch.8: Indexing & SQL Tuning chuyên sâu',
      targetHash: '#/db/chapter/8',
    },
  },
];
