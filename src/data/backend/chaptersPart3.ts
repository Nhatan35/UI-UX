import type { BackendChapter } from '../../types/curriculum';

export const BACKEND_CHAPTERS_PART3: BackendChapter[] = [
  {
    id: 9,
    partNumber: 3,
    partTitle: 'Phần 3: Triển khai, Hiệu năng, System Design & Sự nghiệp',
    title: 'Deploying Applications',
    vietnameseTitle: 'Triển khai Ứng dụng: CI/CD, Git Deep Dive, VMs vs. Docker & Pizza Place Compose',
    pages: 'PDF pp. 368–413',
    readingMinutes: 17,
    objectives: [
      'Hiểu quá trình tiến hóa từ FTP/WAR thủ công lên CI/CD Pipeline (Reactive & Asynchronous) và nguyên lý Reproducible Environments.',
      'Làm chủ trọn bộ vòng đời Git (Branch, Merge, giải quyết Conflicts, Git Hooks pre-commit/post-receive) và đối chiếu với SVN.',
      'Phân biệt Virtual Machines vs. Docker Stateless Containers và nắm chắc quy tắc sống còn về trạng thái (tránh chạy DB stateful trọng yếu trong container).',
      'Xây dựng trọn bộ hạ tầng Pizza Place Production gồm Node.js Dockerfile, Nginx Load Balancer (3 replicas), docker-compose.yml và Docker Registry.',
    ],
    summary:
      'Code chỉ tạo ra giá trị khi chạy ổn định trên production. Chương 9 loại bỏ nỗi ám ảnh "works on my machine" bằng bộ ba Git, CI/CD tự động và đóng gói Docker + Nginx Load Balancer trên bài thực hành Pizza Place Production hoàn chỉnh.',
    sections: [
      {
        id: '9.1',
        heading: '9.1 Tiến hóa Deployment, CI/CD (Reactive & Async) & Reproducible Environments',
        paragraphs: [
          'Lịch sử triển khai phần mềm trải qua 4 nấc thang: (1) chép file thủ công qua **FTP** dễ thiếu file/ghi đè lỗi; (2) đóng gói gói **WAR/EAR** chép tay lên server; (3) viết **Deployment Scripts** tự động hóa nhưng vẫn tạo điểm nghẽn cổ chai ở 1 kỹ sư trực tiếp bấm chạy; và (4) **CI/CD Pipeline** hiện đại.',
          'Một **CI/CD Pipeline** chuẩn mang hai đặc tính cốt lõi: **Reactive** (tự động phản ứng ngay khi có sự kiện `git push` hoặc Pull Request) và **Asynchronous** (chạy build, lint, unit/integration test và đẩy artifact ở nền mà không khóa tay lập trình viên chờ đợi).',
          'Mục tiêu tối thượng của hạ tầng triển khai là **Reproducible Environments** (môi trường tái lập giống hệt nhau giữa máy Dev, Staging và Production) nhằm tiêu diệt căn bệnh *"works on my machine"* và hiện tượng *shared server drift* (máy chủ dùng chung bị cài chằng chịt phiên bản thư viện khác nhau qua thời gian).',
        ],
      },
      {
        id: '9.2',
        heading: '9.2 Git Deep Dive: Branch, Merge Conflicts, Git Hooks & So sánh SVN',
        paragraphs: [
          '**Git** là hệ thống quản lý phiên bản phân tán (Distributed VCS) nơi mỗi lập trình viên giữ đầy đủ lịch sử kho mã nguồn trên máy cục bộ. Quy trình làm việc chuẩn xoay quanh bộ lệnh nền tảng: `git init`, `status`, `add`, `commit`, `diff`, `log -p`, `branch`, `checkout`, `merge`, `remote`, `push`, và `clone`.',
          'Khi hai nhánh cùng sửa vào cùng một dòng của một file, Git dừng lại báo **Merge Conflict** với các dấu đánh dấu `<<<<<<<`, `=======`, `>>>>>>>` để con người chủ động chọn giữ/gộp logic đúng trước khi commit hoàn tất.',
          'Một vũ khí ít người tận dụng hết là **Git Hooks** — các script tự kích hoạt tại các mốc sự kiện của Git: **`pre-commit`** (chạy ở client để kiểm tra ESLint/Checkstyle và Unit Test trước khi cho phép commit mã bẩn) và **`post-receive`** (chạy trên remote server ngay sau khi nhận push để tự động kích hoạt quy trình build/deploy CI/CD).',
        ],
        tradeOffTable: {
          title: 'So sánh Git (Distributed VCS) vs. SVN (Centralized VCS)',
          leftHeader: 'Git (Phân tán)',
          rightHeader: 'Subversion / SVN (Tập trung)',
          rows: [
            {
              aspect: 'Bản sao lịch sử',
              left: 'Mỗi máy dev có toàn bộ lịch sử repo — commit, branch, diff hoàn toàn offline.',
              right: 'Lịch sử nằm trên 1 server trung tâm; phần lớn thao tác cần kết nối mạng tới server.',
            },
            {
              aspect: 'Branching & Merging',
              left: 'Tạo nhánh cực nhẹ (chỉ là 1 con trỏ commit), thúc đẩy làm việc song song nhiều feature.',
              right: 'Tạo nhánh tốn kém hơn (sao chép thư mục), thường ít nhánh dài hạn.',
            },
            {
              aspect: 'Điểm lỗi đơn (SPOF)',
              left: 'Nếu server chính hỏng, bất kỳ bản clone nào của team đều có thể khôi phục kho mã.',
              right: 'Server trung tâm là SPOF nếu thiếu bản sao lưu kịp thời.',
            },
          ],
        },
      },
      {
        id: '9.3',
        heading: '9.3 Virtual Machines vs. Docker Stateless Containers & State Rule cho Database',
        paragraphs: [
          'Cả **Virtual Machines (VMs)** lẫn **Containers (Docker / chuẩn Containerd)** đều giải quyết bài toán cô lập môi trường nhưng ở hai tầng khác nhau: VM chạy trên **Hypervisor** và phải gánh trọn một hệ điều hành khách (Guest OS) đầy đủ nên khởi động chậm (tính bằng phút) và tốn hàng GB RAM; trong khi **Container** chia sẻ trực tiếp nhân hệ điều hành máy chủ (Host OS Kernel), chỉ đóng gói mã ứng dụng cùng các thư viện phụ thuộc nên nhẹ và khởi động trong tích tắc.',
          '**Quy tắc Trạng thái (State Rule) cực kỳ quan trọng của tác giả:** Containers tỏa sáng nhất khi chạy các **Stateless Application Servers** (dễ dàng điều phối bằng Kubernetes — chết container nào tạo container mới thay thế trong 2 giây). Tuy nhiên, **hãy tránh chạy các Database stateful trọng yếu trên container** (nơi dữ liệu gắn chặt ổ đĩa, yêu cầu I/O ổn định và cơ chế backup phức tạp); thay vào đó hãy triển khai Database trên **VM chuyên biệt hoặc dịch vụ Managed Database** của nhà cung cấp Cloud.',
        ],
        tradeOffTable: {
          title: 'So sánh Virtual Machines (VMs) vs. Docker Containers',
          leftHeader: 'Virtual Machines (Hypervisor)',
          rightHeader: 'Docker Containers (Containerd)',
          rows: [
            {
              aspect: 'Kiến trúc cô lập',
              left: 'Ảo hóa phần cứng, mỗi VM chạy nguyên 1 Guest OS độc lập.',
              right: 'Cô lập tiến trình ở tầng OS (namespaces/cgroups), chia sẻ chung Host OS Kernel.',
            },
            {
              aspect: 'Tốc độ & Tài nguyên',
              left: 'Nặng (GB RAM/Disk), thời gian boot tính bằng phút.',
              right: 'Siêu nhẹ (chục–trăm MB), khởi động dưới vài giây.',
            },
            {
              aspect: 'Mức độ phù hợp',
              left: 'Database stateful trọng yếu, workload cần cô lập nhân OS tuyệt đối.',
              right: 'Stateless Web/API Servers, Microservices, Worker và môi trường CI/CD.',
            },
          ],
        },
      },
      {
        id: '9.4',
        heading: '9.4 Pizza Place Production: Dockerfile, Nginx Load Balancer & Docker Registry',
        paragraphs: [
          'Áp dụng trọn vẹn lý thuyết vào **Pizza Place Production**: ứng dụng Node.js (`node:16`) được đóng gói qua `web/Dockerfile` (ở bản production có thể dùng `git clone` đúng tag release để đảm bảo bản build sạch hoàn toàn), đẩy image lên **Docker Image Registry** trong bước CI/CD, sau đó triển khai 3 bản sao (`webapp1`, `webapp2`, `webapp3`) đứng sau **Nginx Load Balancer** bằng `docker-compose.yml`.',
          'Điểm bảo mật mạng tinh tế: trong `docker-compose.yml`, **CHỈ expose port `8080` của Nginx** ra ngoài Internet; port `3000` của cả 3 container `webapp1..3` hoàn toàn ẩn trong mạng nội bộ Docker để không ai có thể truy cập vòng qua lớp bảo vệ và cân bằng tải của Nginx.',
        ],
        codeSnippet: {
          language: 'yaml',
          title: 'Pizza Place Production: Dockerfile + nginx.conf (3 replicas) + docker-compose.yml',
          code: `# === 1. web/Dockerfile ===
# FROM node:16-alpine
# WORKDIR /app
# COPY package*.json ./
# RUN npm ci --only=production
# COPY . .
# EXPOSE 3000
# CMD ["node", "server.js"]

# === 2. nginx/nginx.conf ===
# upstream pizza_backends {
#   server webapp1:3000;
#   server webapp2:3000;
#   server webapp3:3000;
# }
# server {
#   listen 80;
#   location / { proxy_pass http://pizza_backends; }
# }

# === 3. docker-compose.yml ===
version: "3.9"
services:
  webapp1: { build: ./web } # KHÔNG mở ports ra host — chỉ nhận traffic từ Nginx!
  webapp2: { build: ./web }
  webapp3: { build: ./web }
  nginx:
    build: ./nginx
    ports:
      - "8080:80" # Điểm vào công cộng duy nhất của cụm ứng dụng
    depends_on: [webapp1, webapp2, webapp3]`,
        },
      },
    ],
    productionPitfall:
      'Chạy cơ sở dữ liệu PostgreSQL/MongoDB production bên trong container Docker không có chiến lược quản lý volume/backup chuẩn hoặc expose trực tiếp port `3000`/`5432` của backend và database ra thẳng mạng công cộng thay vì đi qua Nginx/Reverse Proxy.',
    recommendedLabId: 6,
    bookQuestions: [
      {
        question: '1. (p.412) Hai đặc tính cốt lõi giúp CI/CD Pipeline vượt trội hơn Deployment Script thủ công là gì?',
        answer:
          'Reactive (tự động kích hoạt theo sự kiện git push/PR mà không phụ thuộc 1 cá nhân chạy tay) và Asynchronous (chạy build, test, đóng gói ở nền mà không chặn tiến độ làm việc của đội dev).',
      },
      {
        question: '2. (p.412) Sự khác nhau giữa Git hook `pre-commit` và `post-receive` là gì?',
        answer:
          '`pre-commit` chạy ở máy client ngay trước khi tạo commit (dùng để chạy linter/unit test chặn mã lỗi sớm), còn `post-receive` chạy trên remote server sau khi nhận push (dùng để kích hoạt pipeline CI/CD hoặc gửi thông báo triển khai).',
      },
      {
        question: '3. (p.412) Tại sao Containers khởi động nhanh và nhẹ hơn Virtual Machines rất nhiều?',
        answer:
          'Vì VM phải ảo hóa phần cứng và khởi chạy cả một Guest OS đầy đủ qua Hypervisor, trong khi Container chia sẻ chung Host OS Kernel và chỉ đóng gói tiến trình ứng dụng cùng thư viện cần thiết.',
      },
      {
        question: '4. (p.412) Tại sao tác giả khuyên tránh đặt Database stateful trọng yếu bên trong Docker container ở production?',
        answer:
          'Container được thiết kế cho workload stateless có thể bị hủy và tạo lại bất cứ lúc nào. Database cần lưu trữ đĩa bền vững ổn định, hiệu năng I/O cao và quản lý sao lưu/nâng cấp chặt chẽ — phù hợp hơn với VM chuyên dụng hoặc Managed DB.',
      },
      {
        question: '5. (p.412) Trong kiến trúc Pizza Place Docker Compose, tại sao không khai báo `ports: "3000:3000"` cho các container `webapp1..3`?',
        answer:
          'Để cô lập mạng nội bộ (defense in depth): mọi lưu lượng từ bên ngoài buộc phải đi qua cổng duy nhất của Nginx Load Balancer (port 8080) giúp đảm bảo phân tải đều, ghi log tập trung và kiểm soát bảo mật.',
      },
      {
        question: '6. (p.412) Vai trò của Docker Image Registry trong chu trình CI/CD là gì?',
        answer:
          'Là kho lưu trữ tập trung các Docker Image đã build, kiểm thử và gắn phiên bản (tag) cố định, giúp mọi máy chủ staging và production kéo về đúng một bản đóng gói bất biến giống hệt nhau (Reproducible Environments).',
      },
    ],
  },
  {
    id: 10,
    partNumber: 3,
    partTitle: 'Phần 3: Triển khai, Hiệu năng, System Design & Sự nghiệp',
    title: 'Creating High-Performance Apps',
    vietnameseTitle: 'Tối ưu Hiệu năng Cao: Percentiles, Caching Mastery, Sharding, Kafka & Async',
    pages: 'PDF pp. 414–454',
    readingMinutes: 18,
    objectives: [
      'Đo lường chuẩn xác trước khi tối ưu bằng Synthetic Testing kết hợp RUM, ngưỡng UX 100–1000ms và phân vị Percentiles (p50, p80, p90, p99).',
      'Làm chủ Caching toàn diện: Memoization, 4 Cache Patterns, Eviction Policies (LRU/LFU/FIFO), CDN và tích hợp Redis qua Java Jedis / Redisson.',
      'Hiểu bản chất Distributed Data: Replication vs. Sharding (tránh hot shard), Leader-Follower, và đánh đổi Strong vs. Eventual Consistency.',
      'Tăng thông lượng và độ mượt bằng Microservices, Message Queues (Kafka/RabbitMQ) và lập trình bất đồng bộ (JS Promise.all / Java CompletableFuture).',
    ],
    summary:
      'Không bao giờ tối ưu theo cảm tính — hãy đo bằng Percentiles trước rồi mới hành động. Chương 10 trang bị toàn bộ hộp công cụ hiệu năng cao cho Backend ở quy mô lớn: từ tầng Caching/CDN/Redis, phân tán dữ liệu Replication & Sharding cho tới hàng đợi Kafka và xử lý đồng thời bất đồng bộ.',
    diagram: 'be-cache-patterns',
    sections: [
      {
        id: '10.1',
        heading: '10.1 Đo lường Trước khi Tối ưu: Synthetic vs. RUM, Ngưỡng 100–1000ms & Percentiles',
        paragraphs: [
          'Người dùng cảm nhận ứng dụng "tức thì" ở ngưỡng **~100 ms** và bắt đầu mất tập trung nếu phản hồi vượt quá **1000 ms (1 giây)**. Để không đoán mò nguyên nhân chậm, Backend phải kết hợp **Synthetic Testing** (kịch bản giả lập chạy đều đặn trong môi trường cô lập/CI để bắt sớm hiệu năng bị thoái hóa) và **RUM — Real User Monitoring** (đo độ trễ thật từ trình duyệt/mạng 4G của khách hàng ở khắp nơi trên production).',
          'Sai lầm thống kê phổ biến nhất là theo dõi giá trị **trung bình (Average)** hay Min/Max: một vài ngoại lệ cực đoan sẽ làm méo số trung bình và che giấu nỗi khổ của nhóm khách hàng bị chậm. Kỹ sư hiệu năng bắt buộc dùng **Percentiles (`p50`, `p80`, `p90`, `p99`, `p99.99`)** trên cửa sổ trượt thời gian (sliding window): ví dụ `p99 = 850ms` nghĩa là 99% request hoàn thành dưới 850ms, giúp soi rõ đuôi trễ (tail latency) mà 1% khách hàng xui xẻo đang gánh chịu.',
        ],
        tradeOffTable: {
          title: 'So sánh Synthetic Testing vs. Real User Monitoring (RUM)',
          leftHeader: 'Synthetic Testing (Giả lập)',
          rightHeader: 'RUM (Giám sát người dùng thật)',
          rows: [
            {
              aspect: 'Môi trường đo',
              left: 'Môi trường kiểm soát, lặp lại nhất quán (CI/CD, phòng lab).',
              right: 'Production thật với đủ loại thiết bị, trình duyệt và đường truyền mạng.',
            },
            {
              aspect: 'Thời điểm phát hiện',
              left: 'Bắt sớm regression hiệu năng TRƯỚC khi code chạm tay người dùng.',
              right: 'Phát hiện sự cố mạng vùng địa lý, CDN chậm hoặc nghẽn tải thực tế.',
            },
            {
              aspect: 'Mức độ đầy đủ',
              left: 'Không phản ánh hết hành vi ngẫu nhiên và thiết bị cũ của khách.',
              right: 'Dữ liệu thực tế 100% nhưng biến động mạnh theo khung giờ traffic.',
            },
          ],
        },
      },
      {
        id: '10.2',
        heading: '10.2 Caching Mastery: Memoization, 4 Cache Patterns, Eviction, CDN & Redis (Jedis/Redisson)',
        paragraphs: [
          'Caching là vũ khí tăng tốc hiệu quả nhất ở nhiều tầng: từ **Memoization** (lưu kết quả đầu ra của pure function theo đầu vào ngay trong RAM), **Proxies & CDNs** (đưa ảnh/JS/API tĩnh ra nút mạng gần người dùng nhất), cho đến **Distributed Cache bằng Redis**.',
          'Bốn mẫu kiến trúc Cache cốt lõi gồm: **(1) Cache-aside** (app tự đọc cache, miss thì đọc DB rồi ghi lại cache — phổ biến nhất); **(2) Read-through** (cache tự biết cách gọi xuống DB khi miss); **(3) Write-through** (mọi lệnh ghi đi qua cache rồi ghi đồng bộ xuống DB — dữ liệu luôn tươi mới); và **(4) Write-behind / Write-back** (ghi vào cache trả về ngay, đồng bộ xuống DB sau theo lô — ghi siêu nhanh nhưng rủi ro mất dữ liệu nếu cache sập trước khi flush).',
          'Khi RAM đầy, cache giải phóng chỗ bằng **Eviction Policies**: **FIFO** (vào trước ra trước), **LIFO**, **RR** (ngẫu nhiên), **LRU** (Least Recently Used — bỏ khóa lâu không dùng nhất, rất phổ biến) và **LFU** (Least Frequently Used — bỏ khóa ít được truy cập nhất). Kết hợp **TTL** hợp lý, **update-on-write** và **Cache Warming** lúc khởi động để tránh cú sốc tải nguội.',
        ],
        codeSnippet: {
          language: 'java',
          title: 'Thực hành Redis trong Java: Cache-aside với Jedis & Read-through với Redisson MapLoader',
          code: `// 1. JedisPooled (Cache-aside pattern)
try (JedisPooled jedis = new JedisPooled("localhost", 6379)) {
  String menuJson = jedis.get("menu:active");
  if (menuJson == null) {
    menuJson = db.loadActiveMenuAsJson();       // Cache miss -> đọc từ DB
    jedis.setex("menu:active", 300, menuJson);  // Lưu Redis với TTL = 300 giây
  }
}

// 2. Redisson MapLoader (Read-through pattern tự động tải từ DB khi cache miss)
MapLoader<String, String> loader = new MapLoader<>() {
  @Override public String load(String key) { return db.findOrderJson(key); }
  @Override public Iterable<String> loadAllKeys() { return db.listHotOrderIds(); }
};
RMap<String, String> orderCache = redisson.getMap("orders",
    MapOptions.<String, String>defaults().loader(loader));
String order = orderCache.get("ord-901"); // Tự động load từ DB nếu chưa có trong Redis`,
        },
      },
      {
        id: '10.3',
        heading: '10.3 Distributed Data: Replication vs. Sharding, Leader-Follower & Consistency',
        paragraphs: [
          'Khi một máy chủ Database đơn lẻ chạm trần, ta mở rộng theo hai hướng bổ sung nhau: **Replication** (nhân bản toàn bộ dữ liệu sang nhiều nút) và **Sharding** (chia ngang tập dữ liệu thành nhiều mảnh nhỏ nằm trên các nút khác nhau theo một shard key — cần chọn shard key phân bố đều để tránh **hot shard**, tức một nút gánh quá tải toàn bộ lưu lượng).',
          'Với ứng dụng thiên về đọc (read-heavy), kiến trúc **Multiple Read Replicas / Single Write Replica (Leader-Follower)** cho phép mọi lệnh ghi đi vào 1 nút Leader rồi nhân bản sang nhiều nút Follower phục vụ hàng loạt truy vấn đọc song song. Khoảng trễ đồng bộ giữa Leader và Follower dẫn đến sự đánh đổi nền tảng giữa **Strong Consistency** và **Eventual Consistency**:',
        ],
        tradeOffTable: {
          title: 'So sánh Strong Consistency vs. Eventual Consistency',
          leftHeader: 'Strong Consistency (Nhất quán mạnh)',
          rightHeader: 'Eventual Consistency (Nhất quán sau cùng)',
          rows: [
            {
              aspect: 'Đảm bảo dữ liệu đọc',
              left: 'Mọi lệnh đọc ngay sau lệnh ghi chắc chắn thấy giá trị mới nhất.',
              right: 'Tạm thời có thể đọc dữ liệu cũ vài mili-giây/giây trước khi các nút hội tụ.',
            },
            {
              aspect: 'Độ trễ & Tính sẵn sàng',
              left: 'Độ trễ ghi cao hơn (phải chờ đồng bộ quorum/lock), dễ giảm availability khi đứt mạng.',
              right: 'Độ trễ cực thấp, khả năng chịu tải và tính sẵn sàng (Availability) rất cao.',
            },
            {
              aspect: 'Bài toán áp dụng',
              left: 'Số dư ngân hàng, trừ tồn kho nguyên liệu, đặt vé máy bay.',
              right: 'Bảng tin mạng xã hội, lượt thích/xem, đồng bộ điểm thưởng không khẩn cấp.',
            },
          ],
        },
      },
      {
        id: '10.4',
        heading: '10.4 Microservices, Message Queues (Kafka/RabbitMQ) & Async Concurrency',
        paragraphs: [
          '**Microservices** tách hệ thống lớn thành các dịch vụ độc lập cho phép scale riêng từng phần và chọn ngôn ngữ tối ưu cho từng bài toán (polyglot). Để các dịch vụ không chặn lẫn nhau, ta đưa vào **Message Queues** như **Apache Kafka** hoặc **RabbitMQ**: API chỉ cần đẩy sự kiện đơn hàng vào hàng đợi rồi trả phản hồi thành công ngay lập tức (tăng mạnh **perceived performance** — hiệu năng cảm nhận, đồng thời tăng **resilience** vì queue giữ tin nhắn an toàn kể cả khi service xử lý phía sau tạm sập), rồi thông báo kết quả lại cho client qua **WebSockets hoặc Push Notifications**.',
          'Ngay trong cùng một tiến trình dịch vụ, khi cần gọi 3 tác vụ I/O độc lập (ví dụ lấy thông tin khách hàng, thực đơn và khuyến mãi — mỗi tác vụ tốn 1 giây), chạy tuần tự sẽ tốn **3 giây**, còn chạy bất đồng bộ song song với **JavaScript `Promise.all` / `async-await`** hoặc **Java `CompletableFuture.supplyAsync`** rút tổng thời gian xuống chỉ còn **~1 giây**.',
        ],
        codeSnippet: {
          language: 'javascript',
          title: 'Xử lý bất đồng bộ song song: JS Promise.all & Java CompletableFuture (3s → 1s)',
          code: `// --- JavaScript: Promise.all (3 lời gọi I/O 1s chạy song song chỉ tốn ~1s) ---
async function loadCheckoutContext(memberId) {
  const [member, menu, promos] = await Promise.all([
    fetchMember(memberId),   // ~1s
    fetchActiveMenu(),       // ~1s
    fetchPromotions(memberId) // ~1s
  ]);
  return { member, menu, promos };
}

// --- Java tương đương với CompletableFuture.supplyAsync ---
// CompletableFuture<Member> f1 = CompletableFuture.supplyAsync(() -> fetchMember(id));
// CompletableFuture<Menu>   f2 = CompletableFuture.supplyAsync(() -> fetchMenu());
// CompletableFuture.allOf(f1, f2).join();`,
        },
      },
    ],
    productionPitfall:
      'Chỉ nhìn vào thời gian phản hồi trung bình (`avg = 120ms`) và tự tin hệ thống nhanh trong khi `p99 = 6.5 giây` khiến những khách hàng có đơn lớn nhất luôn bị timeout; hoặc chọn sai Shard Key (như theo ngày hiện tại) tạo ra Hot Shard làm 1 nút DB cháy CPU còn 9 nút khác nhàn rỗi.',
    recommendedLabId: 7,
    bookQuestions: [
      {
        question: '1. (p.453) Tại sao nên dùng Percentiles (p90, p99) thay vì giá trị trung bình (Average) để giám sát hiệu năng API?',
        answer:
          'Giá trị trung bình dễ bị che khuất bởi số lượng lớn request nhanh đơn giản, bỏ sót nhóm 1–10% người dùng chịu độ trễ cực lớn (tail latency). Percentiles cho biết chính xác ngưỡng chậm mà phần đông và phần đuôi người dùng đang trải nghiệm.',
      },
      {
        question: '2. (p.453) Điểm đánh đổi lớn nhất giữa Write-through và Write-behind caching là gì?',
        answer:
          'Write-through ghi đồng bộ xuống cả cache lẫn DB nên an toàn dữ liệu cao nhưng độ trễ ghi lớn hơn; Write-behind trả về ngay sau khi ghi cache rồi đẩy xuống DB bất đồng bộ nên ghi cực nhanh nhưng có rủi ro mất dữ liệu nếu node cache gặp sự cố trước khi flush.',
      },
      {
        question: '3. (p.453) Phân biệt Eviction Policy LRU và LFU khi chọn cấu hình cho Redis.',
        answer:
          'LRU (Least Recently Used) loại bỏ khóa lâu chưa được chạm tới nhất (tốt cho dữ liệu có tính thời điểm như tin mới, đơn hàng vừa đặt); LFU (Least Frequently Used) loại bỏ khóa có tần suất truy cập thấp nhất (tốt cho dữ liệu phổ biến ổn định lâu dài như danh sách món bán chạy).',
      },
      {
        question: '4. (p.453) Message Queue (Kafka/RabbitMQ) giúp cải thiện đồng thời Perceived Performance và Resilience như thế nào?',
        answer:
          'Client nhận phản hồi chấp nhận yêu cầu ngay lập tức sau khi sự kiện vào queue mà không phải chờ xử lý nặng phía sau (tăng Perceived Performance); nếu consumer phía sau tạm sập, tin nhắn vẫn được lưu bền vững trong queue chờ xử lý lại khi phục hồi (tăng Resilience).',
      },
      {
        question: '5. (p.453) Khi nào Strong Consistency là bắt buộc và khi nào Eventual Consistency là lựa chọn tốt hơn?',
        answer:
          'Strong Consistency bắt buộc cho giao dịch tài chính, trừ tồn kho, đặt chỗ để tránh chi tiêu trùng/bán âm; Eventual Consistency phù hợp cho dữ liệu đọc cực nhiều chấp nhận trễ vài giây như lượt like, feed mạng xã hội hay lịch sử hiển thị.',
      },
    ],
    crossLink: {
      label: 'Track 4 Ch.13: Partitioning, RAID & Replication',
      targetHash: '#/db/chapter/13',
    },
  },
  {
    id: 11,
    partNumber: 3,
    partTitle: 'Phần 3: Triển khai, Hiệu năng, System Design & Sự nghiệp',
    title: 'Designing a System',
    vietnameseTitle: 'Thiết kế Hệ thống (Capstone): Blueprint 6 Bước cho Pizza Place v2 at Scale',
    pages: 'PDF pp. 455–493',
    readingMinutes: 20,
    objectives: [
      'Thực hành đầy đủ khung 6 bước System Design chuẩn phỏng vấn và dự án thật trên Capstone Pizza Place v2 (150.000 khách, 50.000 đơn/ngày).',
      'Thành thạo tính toán Back-of-the-Envelope (Storage 50MB text + 9.5GB ảnh/ngày, Cache Pareto 80/20 = 11GB RAM, QPS vận hành 60–70% tải) và biết khi nào nên dừng ước lượng.',
      'Thiết kế HLD, phát hiện khoảng trống giả định (Order Status Lifecycle) và tích hợp LLD từng tầng (K8s, MongoDB Region Sharding + Consistent Hashing, S3/CloudFront, Kafka, Redis).',
      'Phân tích trọn bộ 7 kịch bản lỗi SPOF cùng các mẫu phục hồi hiện đại: Stateless Replace, Sidecar Pattern, Circuit Breaker và Chaos Testing.',
    ],
    summary:
      'Chương tổng kết kỹ thuật đỉnh cao của toàn bộ cuốn sách: biến tiệm pizza địa phương v1 thành chuỗi toàn quốc Pizza Place v2 chịu tải 50.000 đơn/ngày thông qua quy trình System Design 6 bước chặt chẽ từ yêu cầu, ước lượng quy mô đến xử lý 7 kịch bản sập hạ tầng.',
    diagram: 'be-pizza-v2-hld',
    sections: [
      {
        id: '11.1',
        heading: '11.1 Bước 1–3: Requirements, Abstract Interfaces & Data Models (Pizza Place v2)',
        paragraphs: [
          'Bước sang v2, The Pizza Place mở rộng thành chuỗi toàn quốc với **150.000 khách hàng đăng ký** và **~50.000 đơn/ngày**. **Bước 1 (Requirements)** chốt 6 yêu cầu chức năng mới: (1) một tài khoản duy nhất dùng toàn chuỗi, (2) thực đơn tùy biến theo từng chi nhánh, (3) báo cáo doanh thu tập trung, (4) tích điểm thưởng (Loyalty) liên chi nhánh, (5) tự động đặt bổ sung nguyên liệu khi tồn kho thấp, và (6) lưu ảnh chụp giao hàng không tiếp xúc (contactless delivery). Yêu cầu phi chức năng: chịu tải cao giờ cao điểm, **strong consistency** cho tồn kho, và **resilience** cao.',
          '**Bước 2 (Abstract Interfaces)** định nghĩa hợp đồng trừu tượng độc lập công nghệ (ban đầu có `StatusCode create_order(Order, User, Location)`, sau đó ở bước rà soát giả định bổ sung `OrderStatus check_order_status(Order)`). **Bước 3 (Data Models)** mô hình hóa JSON `Order` và `Order Updates` (phi chuẩn hóa nhẹ để đọc nhanh) đồng thời **tách ảnh giao hàng khỏi Database** sang dịch vụ Object Storage.',
        ],
        codeSnippet: {
          language: 'json',
          title: 'Bước 2–3: Abstract Interface & JSON Order Model (tách ảnh sang Object Storage)',
          code: `// Abstract Interfaces:
//   StatusCode  create_order(Order order, User user, Location branch)
//   OrderStatus check_order_status(String orderId)

{
  "orderId": "ord-us-west-984210",
  "userId": "usr-44102",
  "branchId": "branch-sf-04",
  "region": "us-west",
  "status": "OUT_FOR_DELIVERY",
  "items": [
    { "pizzaId": "pz-margherita", "name": "Margherita", "qty": 2, "unitPrice": 14.5 }
  ],
  "deliveryPhotoUrl": "https://cdn.pizzaplace.com/deliveries/ord-us-west-984210.jpg",
  "statusHistory": [
    { "status": "RECEIVED", "at": "2026-05-01T18:01:02Z" },
    { "status": "IN_PROCESS", "at": "2026-05-01T18:04:15Z" },
    { "status": "OUT_FOR_DELIVERY", "at": "2026-05-01T18:22:40Z" }
  ]
}`,
        },
      },
      {
        id: '11.2',
        heading: '11.2 Bước 4: Back-of-the-Envelope Estimation & Khi nào Dừng Ước lượng',
        paragraphs: [
          'Trước khi vẽ sơ đồ hộp-mũi-tên, kiến trúc sư phải tính nhẩm **Back-of-the-Envelope Math** để biết bài toán là read-heavy hay write-heavy, cần bao nhiêu RAM/Disk và bao nhiêu máy chủ:',
        ],
        bullets: [
          'Dung lượng văn bản (Text Storage): 50.000 đơn/ngày × ~1 KB JSON/đơn ≈ **50 MB/ngày** → 1 năm ~18 GB → **3 năm ≈ 54 GB** (rất gọn).',
          'Dung lượng ảnh giao hàng (Media Storage): 50.000 đơn/ngày × ~200 KB ảnh nén ≈ **9.5–10 GB/ngày** → ~3.5 TB/năm! Con số này chứng minh ngay hệ thống là **Write-intensive cho media** và bắt buộc tách ảnh ra AWS S3 + CDN.',
          'Ước lượng RAM Cache (Quy tắc Pareto 80/20): 20% dữ liệu nóng phục vụ 80% truy vấn → `20% × 54 GB ≈ 11 GB RAM` cho cụm **Redis (Write-through + LRU)** — hoàn toàn khả thi và tiết kiệm chi phí.',
          'Tính số lượng máy chủ theo QPS: Dùng công thức `Servers = Total Peak QPS / QPS per Server`. Không bao giờ định cỡ ở 100% công suất — luôn thiết kế vận hành bình thường ở **60–70% tải** và kích hoạt **Auto-scaling ở ngưỡng 80–90%** để có vùng đệm đón đỉnh đột biến.',
          'When to stop estimating (Khi nào dừng ước lượng): Dừng lại ngay khi đã chốt được **bậc độ lớn (order of magnitude)** đủ để ra quyết định kiến trúc (ví dụ 50 MB vs. 10 GB/ngày, 10 GB RAM vs. 10 TB RAM). Sa đà tính chính xác từng byte lẻ tốn thời gian phỏng vấn mà không đổi quyết định thiết kế.',
        ],
      },
      {
        id: '11.3',
        heading: '11.3 Bước 5: HLD, Finding Gaps in Assumptions & Tích hợp LLD Từng Tầng',
        paragraphs: [
          'Trong quá trình vẽ High-Level Design (HLD), bước cực kỳ ăn điểm là **Finding Gaps in Assumptions** (tự soi lỗ hổng trong giả định ban đầu): tác giả phát hiện thiết kế ban đầu mới chỉ có tạo đơn mà bỏ sót vòng đời trạng thái đầy đủ của đơn hàng (`received → rejected → in process → out for delivery → fulfilled`), từ đó bổ sung API `check_order_status` và bảng sự kiện `Order Updates`.',
          'Tiếp theo là **Low-Level Design (LLD) & Integrating Each Layer** kết nối 7 khối kiến trúc thành một thể thống nhất:',
        ],
        bullets: [
          'Tầng Edge & Điều phối: Reverse Proxy định tuyến theo vùng địa lý (Geo-routing) → Load Balancer phân tải vào các cụm Microservices chạy **Docker + Kubernetes** (tách rõ `Orders Service`, `Loyalty Service`, `File Management Service`).',
          'Tầng Bất đồng bộ & Cache: **Apache Kafka** truyền sự kiện đơn hàng giữa `Orders`, `Loyalty` (tính điểm) và hệ thống đặt nguyên liệu tồn kho; **Redis Cluster** (Write-through + LRU ~11 GB RAM) tăng tốc tra cứu đơn và thực đơn.',
          'Tầng Dữ liệu & Media: **MongoDB** lưu đơn hàng dạng Denormalized áp dụng **Region-based Sharding** (phân mảnh theo vùng miền) kết hợp **Consistent Hashing** (giảm thiểu di chuyển dữ liệu khi thêm/bớt shard) + **Local/Global Cold Replicas** phục vụ báo cáo trung tâm; ảnh giao hàng lưu trên **AWS S3** và phân phối qua **CloudFront CDN**.',
        ],
        tradeOffTable: {
          title: 'Tiến hóa Lưu trữ: Pizza Place v1 (SQL) → Pizza Place v2 at Scale (MongoDB + S3)',
          leftHeader: 'Pizza Place v1 (100 đơn/ngày)',
          rightHeader: 'Pizza Place v2 (50.000 đơn/ngày toàn chuỗi)',
          rows: [
            {
              aspect: 'Cơ sở dữ liệu chính',
              left: '1 Relational DB chuẩn hóa (Normalized SQL).',
              right: 'MongoDB Denormalized + Region-based Sharding + Consistent Hashing.',
            },
            {
              aspect: 'Lưu ảnh & File',
              left: 'Không có yêu cầu ảnh giao hàng phức tạp.',
              right: 'AWS S3 (9.5 GB/ngày) + CloudFront CDN, chỉ lưu URL trong JSON đơn.',
            },
            {
              aspect: 'Đồng bộ liên dịch vụ',
              left: 'Gọi hàm đồng bộ trực tiếp trong Monolith.',
              right: 'Kafka Event Bus nối Orders, Loyalty, Inventory và Cold Replicas báo cáo.',
            },
          ],
        },
      },
      {
        id: '11.4',
        heading: '11.4 Bước 6: 7 Kịch bản Lỗi SPOF, Sidecar, Circuit Breaker & Chaos Testing',
        paragraphs: [
          'Một bản System Design chưa hoàn chỉnh nếu chưa trả lời câu hỏi: *"Mọi thành phần đều sẽ hỏng — khi từng hộp bị rút phích điện thì hệ thống có sống không?"*. Tác giả rà soát trọn bộ **7 kịch bản Single Point of Failure (SPOF)**:',
        ],
        bullets: [
          '1. Sập Web Server / Load Balancer → Chạy cụm Active-Active / Standby Load Balancer với DNS failover.',
          '2. Sập Microservice Container → Kubernetes tự phát hiện health-check fail và tạo container mới thay thế trong vài giây (**Stateless Replace**).',
          '3. Gián đoạn AWS S3 → Chuyển sang **Degraded Mode** (vẫn nhận đặt và giao pizza bình thường, tạm hoãn upload ảnh hoặc failover sang Multi-cloud Storage).',
          '4. Sập nút Message Queue (Kafka broker) → Cụm Kafka nhiều broker có partition replication tự bầu leader mới không mất đơn.',
          '5. Sập nút Redis Cache → Chuyển sang Redis Cluster Sentinel/Replica; nếu cache trống tạm thời, điều tiết lưu lượng fallback có kiểm soát xuống DB tránh Cache Stampede.',
          '6. Sập một Database Shard → Tự động thăng cấp (promote) Replica của shard đó trong vùng lên làm Primary.',
          '7. Sập toàn bộ một Cloud Region → Chuyển định tuyến Reverse Proxy/DNS sang Region dự phòng dựa trên Global Cold/Warm Replicas.',
        ],
        caseNote:
          '3 Resilience Patterns & Extra Considerations chốt hạ Chương 11: **Sidecar Pattern** (gắn container phụ cạnh microservice để lo logging/metrics/proxy đồng nhất), **Circuit Breaker Pattern** (tự động ngắt cầu dao khi dịch vụ đích liên tục lỗi để chặn sập dây chuyền), **Chaos Testing** (chủ động đánh sập ngẫu nhiên container/node trên môi trường kiểm soát để xác minh hệ thống tự phục hồi thật sự), cùng các yếu tố mở rộng về bảo mật, tuân thủ dữ liệu (compliance), giám sát ELK và tối ưu chi phí cloud.',
      },
    ],
    productionPitfall:
      'Vẽ sơ đồ System Design đẹp mắt nhưng quên tính nhẩm dung lượng media (nhồi 9.5 GB ảnh/ngày vào DB chính) hoặc thiết kế server chạy sát 95% tải trung bình khiến chỉ cần một đợt khuyến mãi cuối tuần tăng 30% QPS là cả chuỗi sập dây chuyền vì không kịp auto-scale.',
    recommendedLabId: 8,
    bookQuestions: [
      {
        question:
          '1. (p.492) Trong bước ước lượng Back-of-the-Envelope của Pizza Place v2, con số nào chứng minh ta phải tách ảnh giao hàng ra khỏi Database chính?',
        answer:
          'Với 50.000 đơn/ngày, dữ liệu văn bản JSON chỉ tốn ~50 MB/ngày (~54 GB/3 năm), nhưng ảnh chụp giao hàng (200 KB/ảnh) tiêu tốn tới ~9.5 GB/ngày (~3.5 TB/năm) — gấp gần 200 lần dữ liệu text. Nhồi ảnh vào DB sẽ phá hỏng bộ nhớ đệm, làm chậm truy vấn và đội chi phí sao lưu.',
      },
      {
        question:
          '2. (p.492) Circuit Breaker Pattern và Chaos Testing phối hợp với nhau như thế nào để tăng độ bền bỉ (Resilience) cho hệ thống?',
        answer:
          'Circuit Breaker ngăn lỗi dây chuyền bằng cách tạm ngắt gọi tới một microservice đang quá tải/lỗi và trả phản hồi fallback ngay lập tức; còn Chaos Testing chủ động gây lỗi giả lập (tắt container, tăng độ trễ mạng) để kiểm chứng xem Circuit Breaker và cơ chế failover có thực sự hoạt động đúng như thiết kế hay không.',
      },
    ],
    crossLink: {
      label: 'Xem Pizza Place v2 Capstone & System Architect',
      targetHash: '#/backend/capstone',
    },
  },
  {
    id: 12,
    partNumber: 3,
    partTitle: 'Phần 3: Triển khai, Hiệu năng, System Design & Sự nghiệp',
    title: 'Bootstrap Your Career Path',
    vietnameseTitle: 'Khởi động Sự nghiệp Backend: Junior → Senior, Kỹ năng Mềm, Phỏng vấn 4 Module & Mentor',
    pages: 'PDF pp. 494–521',
    readingMinutes: 14,
    objectives: [
      'Nhận diện lộ trình thăng tiến từ Junior → Senior thông qua 7 đặc điểm cốt lõi của Senior Backend Engineer.',
      'Rèn luyện cân bằng Hard Skills (Complexity Abstraction) và Soft Skills (Conflict Resolution, giao tiếp theo Kỹ thuật Richard Feynman).',
      'Chinh phục quy trình Phỏng vấn Kỹ thuật 4 Module: Resume/Networking, Coding/DSA Big-O, System Design 1 giờ và Take-home/Non-coding + câu hỏi ngược.',
      'Tăng tốc trưởng thành nghề nghiệp bằng cách tìm Mentor phù hợp và phương pháp học Immersion Learning.',
    ],
    summary:
      'Kỹ thuật xuất sắc mới chỉ là một nửa phương trình thành công. Chương cuối cùng trang bị bản đồ phát triển sự nghiệp thực chiến: từ cách tạo dấu ấn ở vị trí Junior, 7 phẩm chất của Senior, chiến thuật vượt qua 4 vòng phỏng vấn khắt khe tại các tập đoàn công nghệ cho đến tư duy học tập suốt đời.',
    sections: [
      {
        id: '12.1',
        heading: '12.1 Hành trình Junior → Senior & 7 Đặc điểm Cốt lõi của Senior Developer',
        paragraphs: [
          'Sự khác biệt giữa Junior và Senior không nằm ở số năm kinh nghiệm trên hồ sơ hay thuộc lòng bao nhiêu cú pháp, mà nằm ở phạm vi tác động và mức độ tự chủ. Ngay từ ngày đầu làm Junior, hãy xây uy tín bằng những **commit nhỏ gọn, sạch sẽ, có test đầy đủ và dễ review**.',
          'Pedro Marquez-Soto đúc kết **7 đặc điểm cốt lõi định hình một Senior Developer thực thụ**:',
        ],
        bullets: [
          '1. Độc lập (Independence): Tự phân rã bài toán mơ hồ thành kế hoạch kỹ thuật rõ ràng và chỉ hỏi đúng lúc khi thực sự chạm điểm nghẽn.',
          '2. Tinh thần làm chủ (Ownership): Chịu trách nhiệm trọn vẹn từ lúc thiết kế, code, deploy đến giám sát production — không đẩy lỗi cho team khác.',
          '3. Làm việc nhóm xuất sắc (Teamwork): Nâng tầm cả tập thể thông qua code review xây dựng và chia sẻ tài liệu rõ ràng.',
          '4. Vượt mức tối thiểu (Going beyond the bare minimum): Chủ động phát hiện rủi ro bảo mật, hiệu năng hay edge case chưa ghi trong ticket.',
          '5. Am hiểu nghiệp vụ (Domain Expert): Hiểu rõ sản phẩm kiếm tiền ra sao và khách hàng cần gì, không chỉ là người nhận lệnh viết code.',
          '6. Hướng dẫn người khác (Mentoring): Dìu dắt Junior trưởng thành, giúp nhân bản năng lực cho tổ chức.',
          '7. Tự nhận thức (Self-awareness): Biết rõ giới hạn kiến thức của bản thân, sẵn sàng thừa nhận sai sót và cởi mở tiếp thu phản biện.',
        ],
        tradeOffTable: {
          title: 'Chuyển dịch Tư duy: Junior Engineer vs. Senior Engineer',
          leftHeader: 'Tư duy Junior',
          rightHeader: 'Tư duy Senior',
          rows: [
            {
              aspect: 'Cách tiếp cận bài toán',
              left: 'Chờ đặc tả chi tiết từng dòng, tập trung làm cho code chạy được.',
              right: 'Làm rõ bài toán gốc, cân nhắc trade-offs về bảo trì, bảo mật và mở rộng.',
            },
            {
              aspect: 'Phạm vi trách nhiệm',
              left: 'Hoàn thành task cá nhân rồi chuyển sang QA/Ops.',
              right: 'Ownership đầu-cuối: kiến trúc, test, CI/CD, observability và trải nghiệm người dùng.',
            },
            {
              aspect: 'Xử lý bất đồng',
              left: 'Dễ bảo vệ code cá nhân theo cảm tính hoặc im lặng làm theo.',
              right: 'Thảo luận dựa trên dữ liệu, đồng cảm và căn chỉnh theo mục tiêu chung.',
            },
          ],
        },
      },
      {
        id: '12.2',
        heading: '12.2 Hard & Soft Skills: Complexity Abstraction, Conflict Resolution & Kỹ thuật Feynman',
        paragraphs: [
          'Ngành phần mềm quá rộng để một người biết tường tận mọi ngóc ngách. Về **Hard Skills**, hãy áp dụng chiến lược **Complexity Abstraction** (trừu tượng hóa độ phức tạp — mô hình chữ T): nắm bức tranh tổng thể về toàn bộ 7 khối Backend và chắc lý thuyết nền tảng (mạng, hệ điều hành, CSDL, cấu trúc dữ liệu), đồng thời đi thật sâu vào **1–2 lĩnh vực mũi nhọn**.',
          'Về **Soft Skills**, hai năng lực tạo bứt phá lớn nhất cho kỹ sư là:',
        ],
        bullets: [
          'Giải quyết xung đột (Conflict Resolution): Tách con người khỏi vấn đề kỹ thuật, lắng nghe bằng sự đồng cảm (empathy) để hiểu ràng buộc của phía đối diện, sau đó cùng căn chỉnh về mục tiêu chung của sản phẩm và dùng dữ liệu/benchmark để chốt phương án.',
          'Kỹ thuật Richard Feynman trong giao tiếp kỹ thuật: Nếu bạn không thể giải thích một khái niệm phức tạp (như Consistent Hashing hay OAuth2) bằng ngôn ngữ đời thường cho người không chuyên hiểu, nghĩa là chính bạn vẫn còn lỗ hổng trong hiểu biết của mình. Luyện viết tài liệu và thuyết trình đơn giản giúp bạn vừa hiểu sâu vừa gây ảnh hưởng mạnh với Product Manager và lãnh đạo.',
        ],
      },
      {
        id: '12.3',
        heading: '12.3 Chinh phục Phỏng vấn Kỹ thuật 4 Module & Nghệ thuật Đặt Câu hỏi Ngược',
        paragraphs: [
          'Quy trình tuyển dụng Backend ở các công ty công nghệ hàng đầu xoay quanh **4 Module chuẩn hóa**:',
        ],
        bullets: [
          'Module 1 — Resume & Networking: CV gọn trong **1–2 trang**, tập trung vào **tác động đo lường được bằng số liệu** (ví dụ: "giảm p99 API từ 1.2s xuống 240ms nhờ Redis Cache-aside") thay vì liệt kê mô tả công việc chung chung. Chủ động xây dựng Networking, xin **Referrals** nội bộ và đóng góp **Open Source** để vượt qua vòng lọc hồ sơ.',
          'Module 2 — Coding & DSA (Data Structures & Algorithms): Nắm vững phân tích độ phức tạp **Big-O** (thời gian & bộ nhớ), chọn đúng cấu trúc dữ liệu (**Hash Map** `O(1)` tra cứu, **Balanced BST** duy trì thứ tự `O(logN)`, **Heap** cho top-K/priority queue, **Linked List** chèn/xóa đầu cuối), nói to luồng suy nghĩ (think out loud) và luôn kiểm tra **edge cases** (mảng rỗng, null, số âm, tràn số).',
          'Module 3 — System Design (1 giờ): Áp dụng phiên bản cô đọng của khung **6 bước ở Chương 11** (chốt yêu cầu trong 5–10 phút → ước lượng nhanh bậc độ lớn → vẽ HLD → đào sâu LLD điểm nghẽn → chỉ ra SPOF & cách phòng thủ).',
          'Module 4 — Take-home Assignment & Non-coding Behavioral: Với bài làm ở nhà, chú trọng tính mô-đun (modularity), README hướng dẫn chạy rõ ràng, Unit Test sạch sẽ và **TUYỆT ĐỐI không sao chép code không hiểu**. Trong vòng Non-coding, chuẩn bị sẵn **câu hỏi ngược thông minh** cho interviewer (về quy trình on-call/deploy, bài toán kỹ thuật lớn nhất team đối mặt trong 6 tháng tới, tiêu chí thành công sau 90 ngày đầu) để thể hiện tư duy trưởng thành.',
        ],
      },
      {
        id: '12.4',
        heading: '12.4 Mentors & Phương pháp Học Immersion Learning',
        paragraphs: [
          'Một **Mentor** giàu kinh nghiệm có thể giúp bạn rút ngắn nhiều năm thử-và-sai. Để tìm và duy trì mối quan hệ mentoring hiệu quả (trong công ty hoặc cộng đồng), hãy luôn **tôn trọng thời gian của mentor**: chủ động chuẩn bị trước bài toán cụ thể, trình bày những phương án bạn đã tự thử và lắng nghe góp ý với tinh thần cầu thị thay vì mong chờ câu trả lời có sẵn.',
          'Cuối cùng, tác giả khuyến khích áp dụng **Immersion Learning** (học bằng cách đắm mình thực sự): giống như học ngoại ngữ nhanh nhất khi sống ở đất nước đó, kỹ sư Backend tiến bộ nhanh nhất khi đọc mã nguồn các dự án thực tế, tự tay dựng và deploy một ứng dụng đầy đủ (từ API, DB, Test, Docker đến ELK logging) thay vì chỉ xem video thụ động. Công nghệ sẽ đổi mới mỗi năm, nhưng 12 chương nguyên lý nền tảng bạn vừa hoàn thành sẽ đồng hành bền bỉ suốt sự nghiệp kỹ sư.',
        ],
        caseNote:
          'Hành động ngay sau 30 ngày: Hãy chọn một ý tưởng sản phẩm thật (hoặc mở rộng chính Pizza Place v2), áp dụng đủ quy trình 6 bước thiết kế, viết README kiến trúc, đóng gói Docker Compose + Unit Tests và đưa lên GitHub công khai — đó là bằng chứng năng lực thuyết phục nhất trước mọi nhà tuyển dụng.',
      },
    ],
    productionPitfall:
      'Học thuộc lòng hàng trăm bài thuật toán một cách máy móc nhưng thiếu kỹ năng giao tiếp (im lặng suốt buổi phỏng vấn, không hỏi làm rõ yêu cầu) và chưa từng tự tay triển khai, debug hay đo hiệu năng một hệ thống Backend hoàn chỉnh chạy thật.',
    recommendedLabId: 8,
    crossLink: {
      label: 'Mở Career & 4-Module Interview Prep Hub',
      targetHash: '#/backend/capstone',
    },
  },
];
