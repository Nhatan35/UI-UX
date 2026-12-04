import type { RestApiChapter } from '../../types/curriculum';

export const RESTAPI_CHAPTERS_PART1: RestApiChapter[] = [
  {
    id: 1,
    partNumber: 1,
    partTitle: 'Part 1: The Apprentice’s Study — Chiến lược, Sản phẩm, Vòng đời & DDD',
    title: 'The “Why” of API Development',
    vietnameseTitle: 'Bản chất API, Kinh tế API, Chuẩn hóa & 7 Lý do KHÔNG nên làm API',
    pages: 'PDF pp. 26–50',
    readingMinutes: 14,
    rfcBadges: ['SCIM', 'HAL', 'RFC 9457'],
    objectives: [
      'Hiểu sâu bản chất API là hạ tầng tách biệt presentation layer khỏi data layer, tạo đòn bẩy interoperability, scalability và modularization.',
      'Phân tích động lực kinh doanh của API Economy qua các case thực chiến (Twilio/Airbnb, Adidas, PSD2, Electric Mobility, AI Agents).',
      'Áp dụng checklist 5 tiêu chí quyết định Tạo mới vs. Mở rộng API hiện có và phân biệt Singular Standards (SCIM) với Global Standards (HAL, RFC 9457).',
      'Nhận diện 7 lý do KHÔNG nên xây dựng API, hiểu đúng gốc rễ API Sprawl và thiết lập tư duy Affordance-centric & Internal = External.',
    ],
    summary:
      'Chương mở đầu đặt nền móng tư duy chiến lược cho toàn cuốn sách: API không chỉ là đầu nối kỹ thuật mà là giao điểm giữa technical excellence và business value. Trước khi viết một dòng code hay đặc tả OpenAPI, kiến trúc sư phải trả lời thấu đáo câu hỏi "Tại sao?", biết khi nào nên mở rộng hay từ chối làm API, và thiết kế hướng tới mục tiêu người dùng (affordance-centric) cho cả con người lẫn AI Agents.',
    sections: [
      {
        id: '1.1',
        heading: '1.1 Bản chất API & Động lực Kỹ thuật: Interoperability, Scalability & Modularization',
        paragraphs: [
          'Trong kỷ nguyên số, API đóng vai trò "hạ tầng giao thông" của internet: chúng thiết lập ranh giới hợp đồng rạch ròi giúp tách biệt presentation layer (Web, Mobile, IoT, AI Agents) khỏi data layer và business logic phía sau. Nhờ lớp trừu tượng này, đội frontend và backend có thể tiến hóa độc lập mà không kéo sập nhau.',
          'Về mặt kỹ thuật, API tạo ra bốn đòn bẩy cốt lõi: (1) Interoperability & Automation — loại bỏ quy trình thủ công và tích hợp liền mạch giữa các hệ thống dị thể; (2) Scalability — tận dụng Statelessness và Loose Coupling để mở rộng ngang (horizontal scaling) độc lập từng dịch vụ; (3) Tái sử dụng đa kênh — một năng lực nghiệp vụ duy nhất phục vụ đồng thời Web, Mobile App, đối tác B2B và thiết bị IoT; (4) Modularization — bước đệm kiến trúc bắt buộc để bóc tách hệ thống monolith cồng kềnh sang microservices mà không gây đứt gãy vận hành.',
        ],
        bullets: [
          'Statelessness cho phép mọi node server xử lý bất kỳ request nào mà không cần ghim phiên (sticky session), đơn giản hóa load balancing và auto-scaling.',
          'Loose Coupling ngăn chặn hiệu ứng domino khi thay đổi cấu trúc bảng CSDL nội bộ: chỉ cần giữ ổn định hợp đồng API ở biên.',
          'API chuẩn hóa biến tài nguyên dữ liệu bị giam trong các silo thành năng lực self-service có thể tự động hóa hoàn toàn.',
        ],
        caseStudyBox:
          'Health Research Center: Trung tâm nghiên cứu y tế từng rơi vào điểm nghẽn khi các nhà khoa học muốn lấy tập dữ liệu phải gửi ticket IT thủ công và chờ nhiều ngày. Bằng cách chuyển đổi sang nền tảng self-service API có phân quyền rõ ràng, họ rút ngắn thời gian tiếp cận dữ liệu từ nhiều ngày xuống vài giây, đồng thời chuẩn hóa kiểm toán (audit trail) và tự động hóa pipeline phân tích.',
      },
      {
        id: '1.2',
        heading: '1.2 Động lực Kinh doanh, API Economy & Kỷ nguyên AI / LLM Agents',
        paragraphs: [
          'Ở tầng chiến lược, API là động cơ trực tiếp tạo doanh thu mới, mở rộng kênh phân phối và hình thành hệ sinh thái đối tác (API Economy). Một nền kinh tế API khỏe mạnh đứng vững trên 5 trụ cột: Usability (dễ dùng cho developer), Efficiency (hiệu suất & tối ưu chi phí), Security (bảo vệ tài sản số), Scalability (chịu tải tăng trưởng đột biến) và Interoperability (tương thích liên tổ chức).',
          'Từ năm 2025 trở đi, API không còn chỉ phục vụ lập trình viên con người (Human Developers) mà còn phải sẵn sàng cho nhóm tiêu thụ mới: Autonomous AI Agents và LLMs. Các agent tự trị cần những API rõ ngữ nghĩa và có khả năng tự khám phá (như Hypermedia APIs) để hiểu được hành động nào hợp lệ ở từng trạng thái nghiệp vụ mà không cần lập trình viên hardcode từng bước.',
        ],
        bullets: [
          'Twilio & Airbnb: Airbnb tích hợp Communications API của Twilio để tự động hóa hoàn toàn quy trình gửi SMS xác nhận đặt phòng giữa chủ nhà và khách, tập trung nguồn lực vào lõi nghiệp vụ lưu trú.',
          'Adidas: Dùng hệ sinh thái API để kết nối tồn kho trực tiếp lên sàn Amazon/Zalando, cấp dữ liệu cho trải nghiệm AR thử giày trên di động và tối ưu chuỗi cung ứng logistics nội bộ.',
          'PSD2 / Open Banking (Châu Âu): Quy định pháp lý buộc ngân hàng mở API chuẩn hóa cho bên thứ ba (PISP/AISP), khai sinh làn sóng fintech thanh toán và quản lý tài chính mở.',
          'Electric Mobility: Trải nghiệm dẫn đường cho xe điện kết hợp thời gian thực nhiều API độc lập — trạng thái trạm sạc còn trống + dữ liệu địa hình độ dốc + API thời tiết để tính quãng đường chính xác.',
        ],
        caseStudyBox:
          'Từ Web/Mobile đến AI Agents: Một API thiết kế tốt cho nền kinh tế API phải phục vụ song song 2 nhóm consumer — lập trình viên con người đang debug lúc 2 giờ sáng và các AI Agents cần ngữ nghĩa tường minh (semantic clarity) để tự động điều phối quy trình đa bước.',
      },
      {
        id: '1.3',
        heading: '1.3 Tạo mới vs. Mở rộng API & Chuẩn hóa Singular vs. Global Standards',
        paragraphs: [
          'Khi xuất hiện yêu cầu nghiệp vụ mới, câu hỏi kinh điển của kiến trúc sư là: mở rộng API hiện có hay tạo một API hoàn toàn mới? Quyết định sai sẽ dẫn đến hoặc là "God API" phình to khó bảo trì, hoặc là hàng tá API phân mảnh trùng lặp. Hãy đối chiếu qua Checklist 5 tiêu chí trước khi ra quyết định.',
          'Song song đó, tổ chức cần phân biệt rạch ròi hai cấp độ tiêu chuẩn hóa để tránh rơi vào thái cực quá lỏng lẻo hoặc quá cứng nhắc: Singular Standards (chuẩn đơn chuyên biệt cho một miền nghiệp vụ cụ thể như SCIM cho quản trị danh tính người dùng) và Global Standards (chuẩn khung toàn tổ chức định hình cách biểu diễn lỗi, liên kết và bảo mật như HAL và RFC 9457 Problem Details).',
        ],
        bullets: [
          'Checklist 5 tiêu chí (Tạo mới vs. Mở rộng): (1) Khớp style/paradigm (vd đừng nhét luồng streaming sự kiện vào REST CRUD đồng bộ)? (2) Tech stack hiện tại còn nhân lực duy trì? (3) Có thực sự cùng business domain không — lưu ý `Order` ở e-commerce khác hoàn toàn `Order` ở manufacturing hay logistics! (4) Tính năng mới có mở rộng tự nhiên trên resource hiện hữu? (5) Có đảm bảo không phá vỡ backward compatibility?',
          'Singular Standards (vd SCIM — System for Cross-domain Identity Management): Ràng buộc chặt cấu trúc endpoints, schema và luồng dữ liệu — BẮT BUỘC tuân thủ sát từng chi tiết để đạt plug-and-play interoperability giữa các nhà cung cấp.',
          'Global Standards (vd HAL cho hypermedia, RFC 9457 cho error format): Tạo ngôn ngữ nhất quán xuyên suốt hàng trăm API nội bộ nhưng vẫn chừa không gian để từng domain mô hình hóa nghiệp vụ đặc thù.',
        ],
        patternVsAntiPattern: {
          pattern:
            'Áp dụng Global Standards linh hoạt ở tầng quy ước chung (RFC 9457, HAL, OAuth 2.0) kết hợp tuân thủ tuyệt đối Singular Standards (SCIM, Open Banking PSD2) khi cần liên thông liên tổ chức.',
          antiPattern:
            'Biến Global Standard thành khung sắt quá gò bó (triệt tiêu sáng tạo domain), hoặc viết Singular Standard quá mơ hồ khiến các hệ thống tích hợp phải viết adapter vá víu cho từng đối tác.',
        },
      },
      {
        id: '1.4',
        heading: '1.4 7 Lý do KHÔNG làm API, Giải mã API Sprawl & Tư duy Internal = External',
        paragraphs: [
          'Một kiến trúc sư trưởng thành biết khi nào nên nói "KHÔNG" với việc xây thêm API. Việc dựng API vô tội vạ tạo ra chi phí vận hành dài hạn, tăng bề mặt tấn công bảo mật và làm phức tạp hệ thống phân tán với các bài toán phụ thuộc đệ quy và eventual consistency.',
          'Nhiều tổ chức nhầm tưởng "API Sprawl" đơn thuần là do công ty có quá nhiều API. Thực tế, nguyên nhân gốc rễ của API Sprawl là THIẾU API GOVERNANCE: tổ chức không biết mình đang có bao nhiêu API, chúng đang chạy ở đâu, ai sở hữu, không có live monitoring và không biết tại sao một API bị lỗi hay còn ai đang tiêu thụ nó hay không.',
          'Cuối cùng, hãy thiết kế theo triết lý Affordance-centric Design — đặt mục tiêu sử dụng của consumer làm trung tâm thay vì phơi bày nguyên xi bảng cơ sở dữ liệu (ví dụ cân nhắc xuất định dạng `.csv` khi đội tài chính cần báo cáo, chuẩn hóa locale ngày/giờ/số thập phân). Đặc biệt, hãy áp dụng kỷ luật "Internal = External": đối xử với API nội bộ ngang chuẩn API thương mại bên ngoài về tài liệu, bảo mật, observability và quy trình cấp key để tối ưu Time to First Call — khi doanh nghiệp quyết định thương mại hóa (externalize), API đã sẵn sàng ngay lập tức.',
        ],
        bullets: [
          '7 Lý do KHÔNG nên xây dựng API: (1) Trùng lặp chức năng với API sẵn có; (2) Chi phí xây dựng & bảo trì vượt giá trị kinh doanh mang lại; (3) Tăng độ phức tạp hệ thống & phụ thuộc đệ quy (eventual consistency giữa các microservices); (4) Chạy theo Trendiness (dựng GraphQL hay gRPC chỉ vì đang "hot"); (5) Overengineering cho bài toán batch file đơn giản; (6) Rào cản pháp lý/tuân thủ quá lớn (Regulatory Compliance như dữ liệu y tế nhạy cảm); (7) Tham vọng Monetization trên nền dữ liệu nguồn kém chất lượng.',
          'Dấu hiệu của API Sprawl: Zombie APIs (chạy ngầm không người quản lý), Shadow APIs (triển khai vượt mặt gateway), tài liệu lỗi thời và không có danh mục tập trung (API Catalog).',
          'Affordance-centric Design: Endpoint trả về dữ liệu và hành động khớp trực tiếp với tác vụ nghiệp vụ của consumer, loại bỏ gánh nặng tự ghép nối và chuyển đổi định dạng phía client.',
        ],
        patternVsAntiPattern: {
          pattern:
            'Xây dựng Internal API với chuẩn mực ngang hàng External API: có OpenAPI spec, tài liệu tự phục vụ, cơ chế cấp API key/OAuth tự động và dashboard observability đầy đủ.',
          antiPattern:
            'Coi nhẹ Internal API ("đằng nào cũng chỉ team mình dùng"), bỏ qua tài liệu, phơi bày trực tiếp tên cột DB và bỏ ngỏ governance dẫn tới API Sprawl mất kiểm soát.',
        },
      },
    ],
    architectWarning:
      'Đừng bao giờ xây API chỉ vì xu hướng công nghệ (trendiness) hay để che giấu dữ liệu nguồn bẩn. API Sprawl không chết vì số lượng API lớn, mà chết vì thiếu API Governance và không quản trị vòng đời.',
    recommendedLabId: 1,
  },
  {
    id: 2,
    partNumber: 1,
    partTitle: 'Part 1: The Apprentice’s Study — Chiến lược, Sản phẩm, Vòng đời & DDD',
    title: 'API as a Product: Designing APIs with a Product Mindset',
    vietnameseTitle: 'Tư duy API-as-a-Product, 5 Personas, DX, Monetization & API Portal',
    pages: 'PDF pp. 51–84',
    readingMinutes: 16,
    rfcBadges: ['API-as-a-Product', 'DX', 'Monetization'],
    objectives: [
      'Nắm vững 8 chuyển dịch tư duy từ API-as-a-Project sang API-as-a-Product qua bài học từ Adidas và Etsy.',
      'Thiết kế cho đủ 5 Personas, áp dụng 4 khối xây dựng (Customer Centricity, Reusability/Consistency, API Product Owner, Developer Experience) và 6 giai đoạn Developer Journey.',
      'Phân tích toàn diện các mô hình API Monetization (Direct, Indirect, Hybrid), thiết kế API Bundles & Plans (Rate Limit vs. Quota) theo Magic Cloud và Twilio SendGrid.',
      'Đánh giá 3 nguyên tắc của API Portal và quyết định Build vs. Buy phù hợp năng lực tổ chức.',
    ],
    summary:
      'Chương 2 biến kỹ sư backend thành nhà kiến tạo sản phẩm API thực thụ. Một API thành công không đo bằng số dòng code hay độ tinh vi của framework, mà đo bằng Developer Experience (DX), mức độ chấp nhận (adoption), khả năng tái sử dụng như các khối LEGO và giá trị kinh doanh bền vững thông qua chiến lược đóng gói, định giá và cổng thông tin API Portal.',
    sections: [
      {
        id: '2.1',
        heading: '2.1 8 Chuyển dịch Tư duy Sản phẩm (Mindset Shift) & 5 Personas',
        paragraphs: [
          'Phần lớn API thất bại không phải do lỗi kỹ thuật mà do được xây theo tư duy "dự án làm một lần rồi bỏ đó" (project mindset). Chuyển sang tư duy API-as-a-Product đòi hỏi 8 chuyển dịch căn bản: (1) Từ tài sản kỹ thuật thuần túy → business assets tạo giá trị đo lường được; (2) Từ dự án một lần → sản phẩm có vòng đời tiến hóa liên tục; (3) Từ PM dự án → API Product Manager chuyên trách; (4) Từ tài liệu viết bổ sung sau khi code xong → prototype-based docs hình thành ngay từ pha thiết kế; (5) Từ tích hợp điểm-nối-điểm phức tạp → nền tảng self-service; (6) Từ chi phí IT → nguồn tạo unique value; (7) Từ nút thắt kìm hãm → đòn bẩy mở khóa đổi mới (unlocking innovation) và (8) Cho phép mở rộng quy mô đội ngũ (team scaling).',
          'Khối xây dựng đầu tiên của API-as-a-Product là Customer Centricity: thấu hiểu trọn vẹn 5 nhóm Personas tương tác với API ở các góc nhìn khác nhau, chứ không chỉ chăm chăm vào mỗi lập trình viên gọi endpoint.',
        ],
        bullets: [
          '5 Personas bắt buộc phải phục vụ: (1) Developers — cần docs sắc nét, SDK tốt, sandbox thử ngay; (2) Product Managers — cần hiểu năng lực nghiệp vụ, SLA và roadmap; (3) Business Owners — quan tâm ROI, mô hình định giá, tuân thủ pháp lý; (4) DevOps & Security Engineers — kiểm tra OAuth/mTLS, rate limit, observability, status page; (5) Support Engineers — cần mã lỗi chi tiết, trace ID và changelog rõ ràng để gỡ rối cho khách.',
          'Tính tái sử dụng & nhất quán (Reusability & Consistency — ẩn dụ LEGO bricks): Mọi API trong tổ chức phải lắp ghép ăn khớp với nhau theo cùng quy ước đặt tên, cấu trúc phân trang, định dạng lỗi và cơ chế xác thực.',
        ],
        patternVsAntiPattern: {
          pattern:
            'Thiết kế bộ API đồng nhất như các viên gạch LEGO: chung một quy ước casing, có versioning/evolution tường minh và công bố công khai giới hạn rate limit qua HTTP headers.',
          antiPattern:
            '3 Anti-patterns giết chết lòng tin của developer: (1) Trộn lẫn `snake_case` và `camelCase` trong cùng payload; (2) Tự ý đổi cấu trúc payload mà không có versioning hay thông báo; (3) Ẩn hoặc thay đổi đột ngột rate limits khiến ứng dụng khách hàng chết hàng loạt.',
        },
        caseStudyBox:
          'Adidas, Etsy & Stripe: Adidas thoát khỏi mạng nhện tích hợp legacy point-to-point nhờ chuyển sang sản phẩm API dùng chung; Etsy tái kiến trúc mobile API theo tư duy sản phẩm để tăng tốc ra mắt tính năng; còn Stripe nổi tiếng với việc quay video trực tiếp các lập trình viên trong lần đầu tích hợp API để soi từng giây "friction" và mài giũa trải nghiệm mượt mà đến từng dòng tài liệu.',
      },
      {
        id: '2.2',
        heading: '2.2 Vai trò API Product Owner (PO) & 6 Giai đoạn Developer Journey (DX)',
        paragraphs: [
          'Thiếu một API Product Owner (PO) chuyên trách dẫn đến 3 rủi ro chết người: tích tụ nợ kỹ thuật tự phát (ad hoc tech debt), hình thành các API biệt lập cục bộ (siloed APIs), và hoàn toàn mù thông tin về insight của người tiêu thụ API. Một API PO gánh 4 trách nhiệm trụ cột: Advocacy & Sponsorship (vận động nguồn lực cấp lãnh đạo), Customer Insights (lắng nghe phản hồi developer), Roadmap (định hướng tiến hóa) và Lifecycle Management (quản trị từ lúc sinh ra tới khi sunset).',
          'Developer Experience (DX) là "UX dành cho lập trình viên". Sai lầm phổ biến là chỉ tối ưu tài liệu cho người mới mà bỏ quên chuyên gia. Một nền tảng DX xuất sắc phải phục vụ đủ 3 cấp độ năng lực: Novice (tối ưu tuyệt đối Time to First "Hello World"), Intermediate (hướng dẫn tutorials theo kịch bản thực tế) và Expert (tài liệu reference đầy đủ, edge cases, webhooks & khả năng tùy biến sâu — nhóm thường bị bỏ quên nhất).',
        ],
        bullets: [
          '6 Giai đoạn Developer Journey & KPI đo lường (Table 2.1):',
          '1. Awareness (Nhận biết): Blog kỹ thuật, hội thảo, SEO → đo bằng lưu lượng truy cập & nguồn giới thiệu.',
          '2. Evaluation (Đánh giá): Tài liệu mở không cần đăng nhập, pricing minh bạch, API Explorer → đo tỷ lệ chuyển đổi sang đăng ký.',
          '3. Onboarding (Khởi đầu): Tự cấp key tức thì, Quickstart 5 phút → đo **Time to Hello World (TTHW)** và điểm NPS.',
          '4. Adoption (Áp dụng thực tế): Sandbox sống động, Error docs rõ ràng, Changelog chi tiết → đo số API calls thực và tỷ lệ lỗi `4xx`.',
          '5. Retention (Duy trì): Độ ổn định uptime, hỗ trợ kịp thời, cập nhật không breaking → đo **Churn rate** và số incidents.',
          '6. Advocacy (Lan tỏa): Cộng đồng sôi nổi, thư viện mã nguồn mở → đo Case studies và giới thiệu tự nhiên.',
        ],
        caseStudyBox:
          'Case Study Adidas — 5 Bước đào tạo PO nội bộ thành API PO: Thay vì tuyển mới hoàn toàn từ bên ngoài, Adidas xây dựng lộ trình 5 bước nâng cấp đội Product Owner sẵn có — (1) Trang bị nền tảng kỹ thuật API/REST cốt lõi, (2) Chuyển dịch tư duy sang đối tượng khách hàng là developers, (3) Thực hành quản trị vòng đời & hợp đồng OpenAPI, (4) Đo lường KPI nhận diện giá trị API, và (5) Xây dựng cộng đồng thực hành (Community of Practice) chia sẻ chuẩn mực giữa các đội.',
      },
      {
        id: '2.3',
        heading: '2.3 Chiến lược API Monetization, Bundles & Plans (Rate Limit vs. Quota)',
        paragraphs: [
          'Thương mại hóa API không chỉ có một cách duy nhất là "bán theo lượt gọi". Sách phân loại hệ sinh thái Monetization thành 3 nhánh lớn: (1) Direct — Developer pays (Free, Freemium như OpenAI, Pay-as-you-go như Twilio WhatsApp `$0.0042`/tin nhắn, Tiered như Mailgun, Transaction fee như Stripe `1.5% + €0.25` tại khu vực EEA, Points/Token-based như OpenAI tokens — thực tế thường kết hợp thành mô hình Hybrid); (2) Direct — Developer gets paid (Revenue share như Shopify App Store, Affiliate như Amazon Associate, Referral); và (3) Indirect (Content syndication như YouTube API kéo traffic về nền tảng, kết nối đối tác B2B, hoặc gia tăng tốc độ phát triển nội bộ — Internal velocity).',
          'Khi đóng gói sản phẩm thành API Bundles & Plans, kiến trúc sư phải phân biệt rạch ròi hai cơ chế kiểm soát lưu lượng: **Rate Limit** là ngưỡng tốc độ tức thời theo cửa sổ ngắn (requests/giây hoặc requests/phút — bảo vệ hạ tầng khỏi đột biến tải/DDoS), còn **Quota** là tổng hạn mức tiêu thụ trong chu kỳ dài (requests/ngày hoặc requests/tháng — gắn trực tiếp với gói cước thương mại).',
        ],
        bullets: [
          'Cảnh báo thương mại hóa: Luôn giữ bảng giá minh bạch, cung cấp công cụ Pricing Calculator giúp khách hàng dự toán chi phí, và thiết lập lớp phòng vệ chống API usage abuse (vd kẻ xấu tạo hàng loạt tài khoản/API key ảo để lách gói Free).',
          'Ví dụ Magic Cloud: Đóng gói thành 4 API Bundles theo nhóm năng lực nghiệp vụ, phân phối qua 3 Plans rõ ràng — Free (dùng thử sandbox), Standard (`$49`/tháng cho startup) và Enterprise (`$149`/tháng kèm SLA cao & quota lớn).',
          'Case Study Twilio SendGrid Email API: Minh họa kinh điển mô hình Tiered + Quota — Free (`100` email/ngày) → Essentials (`$19.95`/tháng) → Pro (`$89.95`/tháng bổ sung Dedicated IP để bảo vệ uy tín gửi thư) → Premier (tùy chỉnh theo hợp đồng doanh nghiệp).',
        ],
        codeSnippet: {
          language: 'yaml',
          title: 'Minh họa cấu trúc Packaging: Rate Limit vs. Quota (Magic Cloud Plans)',
          code: `plans:
  free:
    price_monthly_usd: 0
    rate_limit: "10 req/second"
    quota: "1,000 req/day"
    bundles: ["catalog-read"]
  pro:
    price_monthly_usd: 49
    rate_limit: "100 req/second"
    quota: "250,000 req/month"
    bundles: ["catalog-read", "orders-write", "webhooks"]
  enterprise:
    price_monthly_usd: 149
    rate_limit: "1,000 req/second"
    quota: "2,000,000 req/month"
    bundles: ["all"]
    dedicated_ip: true
    sla_uptime: "99.95%"`,
        },
      },
      {
        id: '2.4',
        heading: '2.4 API Portal: 3 Nguyên tắc Cốt lõi & Quyết định Build vs. Buy',
        paragraphs: [
          'API Portal là "cửa hàng trưng bày kỹ thuật số" (digital storefront) và trung tâm tự phục vụ của mọi sản phẩm API. Một cổng API Portal chuẩn mực xoay quanh 3 nguyên tắc vàng: (1) Transparency — minh bạch tuyệt đối với Changelog chi tiết, lộ trình deprecation và Status Page thời gian thực; (2) Inclusivity — thiết kế thân thiện cho mọi Persona (từ business stakeholder đọc tổng quan đến developer thử request trực tiếp trong interactive console); và (3) Collaboration — kênh tương tác hai chiều qua diễn đàn, issue tracker, phản hồi tài liệu và cộng đồng.',
          'Quyết định Build vs. Buy cho API Portal phụ thuộc trực tiếp vào vị thế chiến lược của API trong doanh nghiệp. Nếu API chính là sản phẩm lõi trực tiếp đem về doanh thu như Stripe hay Twilio, tự xây dựng (Build) mang lại quyền kiểm soát DX và thương hiệu tuyệt đối. Ngược lại, với phần lớn doanh nghiệp muốn rút ngắn thời gian ra thị trường, tận dụng cổng có sẵn từ nền tảng API Management (Buy) sẽ tiết kiệm lớn chi phí kỹ thuật dù phải chấp nhận mức độ tùy biến giới hạn và rủi ro vendor lock-in.',
        ],
        patternVsAntiPattern: {
          pattern:
            'Coi API Portal là sản phẩm sống: đồng bộ tự động tài liệu từ OpenAPI spec trong CI/CD, công khai Status Page, Changelog và cho phép self-service lấy sandbox key trong dưới 2 phút.',
          antiPattern:
            'Gửi file PDF hoặc Word đặc tả API qua email, che giấu lịch sử sự cố và buộc khách hàng phải gọi điện cho đội sales mới được xem tài liệu kỹ thuật.',
        },
      },
    ],
    architectWarning:
      'Đừng bao giờ nhầm lẫn Rate Limit (bảo vệ hạ tầng theo giây/phút) với Quota (định giá tiêu thụ theo ngày/tháng), và tuyệt đối đừng bỏ quên nhóm Expert Developers khi thiết kế Developer Experience.',
    recommendedLabId: 1,
  },
  {
    id: 3,
    partNumber: 1,
    partTitle: 'Part 1: The Apprentice’s Study — Chiến lược, Sản phẩm, Vòng đời & DDD',
    title: 'Understanding Application and API Lifecycles',
    vietnameseTitle: 'Vòng đời API 7 Bước, 4 Quy tắc Non-breaking & Prototyping Design-First',
    pages: 'PDF pp. 85–107',
    readingMinutes: 13,
    rfcBadges: ['RFC 761', 'OAS 3.1', 'RFC 9457'],
    diagram: 'api-7-lifecycle',
    objectives: [
      'Nắm chắc mô hình Vòng đời API 7 bước (6 bước lặp tuần hoàn + Retirement) và hiểu vai trò của từng cổng kiểm soát chất lượng.',
      'Thuộc lòng và áp dụng chính xác 4 Quy tắc vàng Non-breaking Update (Minimal Surface Principle & Postel’s Law — RFC 761 Section 2.10).',
      'Phản biện sắc bén Design-first vs. Code-first và khai thác sức mạnh Prototyping (1 file OAS → Mock + Docs + SDK).',
      'Áp dụng Blueprint Checklist 8 bước quản trị vòng đời cho bài toán xuyên suốt Magic e-Store.',
    ],
    summary:
      'Chương 3 nối kết vòng đời phát triển phần mềm với vòng đời đặc thù của API. Điểm nhấn cốt lõi là phương pháp Design-first sử dụng OpenAPI Specification (OAS) làm Single Source of Truth (SSOT) ngay từ ngày đầu tiên để tạo vòng phản hồi siêu nhanh (quick feedback loop), đi kèm 4 quy tắc vàng giúp API tiến hóa liên tục mà không làm vỡ ứng dụng khách hàng.',
    sections: [
      {
        id: '3.1',
        heading: '3.1 Mô hình Vòng đời API 7 Bước (6 Bước Lặp + Retirement)',
        paragraphs: [
          'Khác với ứng dụng thông thường chỉ cần triển khai cho người dùng cuối, một API có thể được hàng trăm hệ thống bên ngoài phụ thuộc suốt nhiều năm. Do đó, vòng đời API được tổ chức thành 6 bước lặp liên tục kết hợp pha thứ 7 là khai tử có kiểm soát (Retirement / Sunsetting).',
          'Trong 7 bước này, pha **Consuming & Monitoring** luôn là giai đoạn kéo dài lâu nhất trong toàn bộ vòng đời một API thành công — đây là nơi giá trị kinh doanh thực sự được thu hoạch và dữ liệu telemetry được dùng để định hướng vòng Update kế tiếp.',
        ],
        bullets: [
          '1. Design: Phác thảo miền nghiệp vụ và tạo đặc tả OpenAPI Specification (OAS) làm Single Source of Truth (SSOT) trước khi viết code.',
          '2. Development & Testing: Lập trình backend song song với Contract Testing tự động để bảo đảm code cài đặt khớp 100% với OAS.',
          '3. Deployment: Triển khai qua pipeline CI/CD có các gatekeepers tự động chặn mọi sai lệch contract hoặc breaking change.',
          '4. Publishing: Đưa API lên API Gateway và Portal, áp dụng chính sách AuthN/AuthZ, Rate-limiting và gói Monetization.',
          '5. Consuming & Monitoring (lâu nhất): Theo dõi traffic, độ trễ, tỷ lệ lỗi, bất thường bảo mật và hành vi sử dụng thực tế của consumers.',
          '6. Update: Tiến hóa tính năng mới dựa trên phản hồi thực địa theo quy tắc tương thích ngược (quay lại vòng lặp từ bước 1).',
          '7. Retirement (Sunsetting): Khai tử từ từ, thông báo trước đầy đủ thời gian ân hạn và cung cấp đường dẫn chuyển đổi (migration path) sang phiên bản thay thế.',
        ],
      },
      {
        id: '3.2',
        heading: '3.2 4 Quy tắc vàng Non-breaking Update & Postel’s Law (RFC 761)',
        paragraphs: [
          'Mọi bản cập nhật làm gãy (breaking change) ứng dụng của consumer đều tiêu tốn chi phí khổng lồ và xói mòn lòng tin sản phẩm. Trang 94 của sách đúc kết 4 quy tắc vàng bất di bất dịch để thực hiện Non-breaking Update an toàn trong pha Update:',
          'Nền tảng triết học của quy tắc thứ 4 bắt nguồn trực tiếp từ **Robustness Principle (Postel’s Law)** trong **RFC 761 Section 2.10** (đặc tả TCP kinh điển): *"Be conservative in what you do, be liberal in what you accept from others"* — server nghiêm ngặt với dữ liệu xuất ra, còn client nên bỏ qua nhẹ nhàng các trường mới chưa biết thay vì crash.',
        ],
        bullets: [
          'Quy tắc 1 — MUST NOT take anything away: Không xóa endpoint, không xóa trường trong response, không gỡ giá trị enum đang tồn tại (liên kết chặt với Minimal Surface Principle: ngay từ đầu đừng phơi bày thừa).',
          'Quy tắc 2 — MUST NOT change processing rules: Không âm thầm thay đổi ngữ nghĩa xử lý, định dạng dữ liệu, kiểu dữ liệu hay mã trạng thái HTTP đã cam kết.',
          'Quy tắc 3 — MUST NOT make optional things required: Một trường input hoặc query parameter từng là tùy chọn không được phép biến thành bắt buộc (nếu cần, hãy gán default value phía server).',
          'Quy tắc 4 — Anything added MUST be optional: Mọi trường mới thêm vào request phải là tùy chọn; mọi trường mới thêm vào response không được làm sập parser của client cũ (Postel’s Law — RFC 761).',
        ],
        patternVsAntiPattern: {
          pattern:
            'Thêm trường tùy chọn `loyalty_tier` vào payload phản hồi hoặc gán giá trị mặc định `currency: "USD"` phía server nếu client cũ không gửi trường mới.',
          antiPattern:
            'Đổi tên trường `price` thành `unit_price`, thu hẹp `maxLength` của input từ 200 xuống 50, hoặc đột ngột bắt buộc client phải gửi thêm header mới.',
        },
      },
      {
        id: '3.3',
        heading: '3.3 Design-first vs. Code-first & Sức mạnh OAS Prototyping',
        paragraphs: [
          'Tranh luận "Tại sao nên Design-first thay vì Code-first?" được các tác giả phân tích dứt khoát. Khi lấy mã nguồn làm Single Source of Truth (Code-first), có 3 điểm chết cố hữu: (1) Stakeholder phi kỹ thuật (BA, PO, đối tác) không thể đọc hiểu code để góp ý sớm; (2) Code chỉ phản ánh cấu trúc nội bộ chứ không thể hiện rõ *intended usage* (ý định sử dụng của consumer); và (3) Code thay đổi liên tục qua từng commit làm vỡ đồng bộ giữa versioning, tài liệu và SDK.',
          'Ngược lại, với **Design-first**, chỉ từ **một file OAS duy nhất** ở ngay pha Design, đội ngũ có thể tự động sinh ra bộ ba công cụ Prototyping cực mạnh: **Mock Servers** (cho frontend/mobile code song song ngay lập tức) + **API Docs tương tác** (cho PO và khách hàng nghiệm thu) + **Client SDKs** (kiểm chứng DX thực tế). Vòng phản hồi nhanh (Quick Feedback Loop) này giúp phát hiện sai sót thiết kế khi chi phí sửa chỉ tốn vài dòng YAML thay vì hàng tuần refactor backend.',
        ],
        codeSnippet: {
          language: 'bash',
          title: 'Quick Feedback Loop từ 1 file OAS duy nhất (Design-first Prototyping)',
          code: `# 1. Dựng Mock Server ngay từ bản thiết kế OAS trước khi code backend
npx @stoplight/prism-cli mock openapi/magic-estore.yaml -p 4010

# 2. Sinh tài liệu tương tác cho Product Owner & đối tác review
npx @redocly/cli build-docs openapi/magic-estore.yaml -o docs/index.html

# 3. Sinh thử TypeScript Client SDK để kiểm chứng Developer Experience
npx @openapitools/openapi-generator-cli generate \\
  -i openapi/magic-estore.yaml -g typescript-fetch -o sdk/ts-preview`,
        },
        patternVsAntiPattern: {
          pattern:
            'Chốt hợp đồng OpenAPI trước, dựng Prism Mock Server để frontend và khách hàng thử nghiệm trong 48 giờ, tinh chỉnh spec rồi mới khóa hợp đồng để backend cài đặt song song.',
          antiPattern:
            'Backend tự code xong 3 tuần rồi mới chạy tool quét annotation sinh file Swagger đẩy sang frontend — lúc phát hiện payload sai luồng UX thì đã quá muộn để sửa.',
        },
      },
      {
        id: '3.4',
        heading: '3.4 Case Study Blueprint: Checklist Vòng đời 8 Bước cho Magic e-Store',
        paragraphs: [
          'Để chuyển lý thuyết thành hành động, chương 3 giới thiệu **Magic e-Store** (cửa hàng vật phẩm phép thuật — case study xuyên suốt toàn bộ sách) với bản thiết kế vòng đời 8 bước hoàn chỉnh từ chiến lược kinh doanh đến kế hoạch khai tử:',
        ],
        bullets: [
          'Bước 1 — Mục tiêu đa kênh: Xác định rõ API phục vụ đồng thời Web Storefront, Mobile App và các sàn đối tác (Marketplaces).',
          'Bước 2 — Design-first bằng OAS: Dùng OpenAPI 3.1 làm hợp đồng trung tâm cho mọi đội ngũ trước khi triển khai mã nguồn.',
          'Bước 3 — Chuẩn hóa định dạng: Thống nhất JSON kết hợp **RFC 9457** (`application/problem+json`) cho mọi mã lỗi và **HAL** cho điều hướng hypermedia.',
          'Bước 4 — Bảo mật theo chiều sâu: Áp dụng OAuth 2.0 + OIDC cho xác thực/ủy quyền, bắt buộc HTTPS và quản trị tập trung qua API Gateway.',
          'Bước 5 — Chiến lược mở rộng & YAGNI: Không lạm dụng đánh version lên endpoint cũ; ưu tiên tiến hóa tương thích ngược hoặc tạo endpoint mới khi ngữ nghĩa thay đổi, bám sát nguyên tắc **YAGNI** (chỉ thiết kế thứ thực sự cần hôm nay).',
          'Bước 6 — Kiểm định tự động: Tích hợp Design Validation (linting) và Contract Testing tự động ngay trong pipeline CI/CD.',
          'Bước 7 — Quan sát tập trung: Thiết lập Logging, Metrics và Distributed Monitoring tập trung để nắm trọn sức khỏe pha Consuming.',
          'Bước 8 — Kế hoạch Deprecation/Sunsetting rõ ràng: Quy định sẵn chính sách thông báo trước và khung thời gian ân hạn ngay cả khi API chưa phát hành bản đầu tiên.',
        ],
        caseStudyBox:
          'Magic e-Store Blueprint: Việc thiết lập đủ 8 bước ngay từ phiên bản v1 giúp đội ngũ Magic e-Store tránh được cảnh "chữa cháy" khi lượng đơn hàng tăng vọt hoặc khi cần mở API ra các sàn đối tác bên ngoài.',
      },
    ],
    architectWarning:
      'Nếu bạn chọn Code-first cho public hoặc partner API, mỗi lần refactor class backend đều có nguy cơ biến thành một breaking change âm thầm. Hãy coi file OpenAPI là bản vẽ kiến trúc, không phải bản sao chép ăn theo code.',
    recommendedLabId: 2,
  },
  {
    id: 4,
    partNumber: 1,
    partTitle: 'Part 1: The Apprentice’s Study — Chiến lược, Sản phẩm, Vòng đời & DDD',
    title: 'Applying Domain-Driven Design to APIs',
    vietnameseTitle: 'Áp dụng DDD, 8 Building Blocks, Experience-based APIs & OWASP API Top 10',
    pages: 'PDF pp. 108–134',
    readingMinutes: 16,
    rfcBadges: ['OWASP API Top 10'],
    diagram: 'api-ddd-experience',
    objectives: [
      'Hiểu nền tảng Domain-Driven Design (Eric Evans) và Design Stamina Hypothesis (Martin Fowler) giải thích vì sao đầu tư thiết kế domain giúp duy trì tốc độ bền vững.',
      'Vận dụng thành thạo 8 DDD Building Blocks (Domain, Subdomains, Bounded Context, Ubiquitous Language, Entity, Value Object, Aggregate, Repository) trên Banking Domain.',
      'Chuyển hóa từ CRUD-based API anti-pattern sang Experience-based API (gói 4 bước checkout rời rạc thành 1 transaction `POST /checkout`).',
      'Gia cố bảo mật API theo OWASP API Security Top 10 (BOLA, Broken Auth, Property-Level Auth, Anti-Scalping) bằng chính ranh giới Bounded Context và Aggregate Invariants.',
    ],
    summary:
      'Chương 4 chứng minh rằng RESTful API tốt nhất không bao giờ là tấm gương phản chiếu 1-1 các bảng cơ sở dữ liệu. Bằng cách kết hợp Domain-Driven Design (DDD) của Eric Evans với thiết kế Experience-based API, kiến trúc sư xây dựng được những endpoint nói đúng ngôn ngữ nghiệp vụ, đóng gói trọn vẹn workflow phức tạp và chủ động triệt tiêu các lỗ hổng nghiêm trọng trong OWASP API Security Top 10.',
    sections: [
      {
        id: '4.1',
        heading: '4.1 Nền tảng DDD (Eric Evans) & Design Stamina Hypothesis (Martin Fowler)',
        paragraphs: [
          'Nhiều đội phát triển ngại áp dụng Domain-Driven Design (DDD) vì cảm thấy tốn thời gian phân tích ban đầu so với việc tạo nhanh các endpoint CRUD. **Design Stamina Hypothesis** của Martin Fowler lý giải chính xác sự đánh đổi này: một hệ thống bỏ qua thiết kế domain có thể chạy nhanh trong vài tuần đầu, nhưng sẽ nhanh chóng đâm sầm vào bức tường nợ kỹ thuật (technical debt) khiến mọi tính năng mới về sau chậm như rùa bò.',
          'Ngược lại, đầu tư nghiêm túc vào DDD ngay từ đầu có đường khởi động chậm hơn đôi chút, nhưng vượt qua "điểm hòa vốn thiết kế" (Design Payoff Line), đội ngũ duy trì được sức bền phát triển ổn định suốt nhiều năm vì cấu trúc code và hợp đồng API phản ánh trung thực bản chất miền nghiệp vụ.',
        ],
        bullets: [
          'DDD gắn kết trực tiếp chuyên gia nghiệp vụ (Domain Experts) và kỹ sư phần mềm vào cùng một bản mô hình chung thay vì "dịch tam sao thất bản" qua nhiều tầng tài liệu.',
          'Trong thiết kế API, DDD giúp xác định ranh giới tài nguyên (resources) sạch sẽ, giảm xung đột tên gọi và tự nhiên hình thành ranh giới microservices/API products.',
        ],
      },
      {
        id: '4.2',
        heading: '4.2 8 DDD Building Blocks qua Banking Domain & Repository Pattern',
        paragraphs: [
          'Toàn bộ 8 khối xây dựng cốt lõi của DDD được sách minh họa sống động trên miền Ngân hàng (Banking Domain) — một miền có độ phức tạp cao về nghiệp vụ, giao dịch và tuân thủ:',
        ],
        bullets: [
          '1. Domain: Toàn bộ không gian bài toán (problem space) mà doanh nghiệp vận hành — ở đây là hoạt động ngân hàng số.',
          '2. Subdomains: Phân loại thành **Core Subdomain** (lợi thế cạnh tranh cốt lõi, tự xây — vd chấm điểm tín dụng), **Supporting Subdomain** (hỗ trợ nghiệp vụ riêng — vd quản lý hồ sơ khách hàng), và **Generic Subdomain** (bài toán phổ thông nên mua sẵn — vd Authentication/IAM, Notification).',
          '3. Bounded Contexts: Ranh giới ngữ nghĩa độc lập. Cùng một khái niệm `Customer` nhưng trong *Transaction Context* chỉ cần `accountNumber` & `balance`, còn trong *Loan Context* lại cần `creditScore`, `income` và lịch sử nợ xấu — tuyệt đối không nhồi chung thành một model khổng lồ.',
          '4. Ubiquitous Language: Ngôn ngữ phổ quát dùng chung (có quản lý phiên bản dạng Glossary) xuyên suốt từ buổi họp kinh doanh → mã nguồn → tên endpoint và trường JSON của API.',
          '5. Entities: Đối tượng có định danh duy nhất bất biến (immutable ID) xuyên suốt vòng đời, ngay cả khi thuộc tính thay đổi (vd `Transaction` với `transaction_id`).',
          '6. Value Objects: Đối tượng không có ID, bất biến (immutable), so sánh bằng giá trị các thuộc tính (vd `Money(amount=100, currency="EUR")`).',
          '7. Aggregates & Aggregate Root: Cụm các Entities và Value Objects được nhóm lại dưới một **Aggregate Root** duy nhất đóng vai trò ranh giới đảm bảo tính nhất quán giao dịch (transactional consistency) — mọi thao tác sửa đổi `LoanTerms` bên trong bắt buộc đi qua root `LoanApplication`.',
          '8. Repositories: Lớp trừu tượng che giấu cơ chế lưu trữ vật lý (SQL/NoSQL), cho phép tầng domain làm việc với tập hợp đối tượng nghiệp vụ thuần túy.',
        ],
        codeSnippet: {
          language: 'python',
          title: 'Repository Pattern tách biệt tầng Domain khỏi cơ sở dữ liệu (Banking Domain)',
          code: `from abc import ABC, abstractmethod
from decimal import Decimal
from dataclasses import dataclass

@dataclass(frozen=True)
class Money:  # Value Object: bất biến, so sánh theo giá trị
    amount: Decimal
    currency: str

class Account:  # Aggregate Root
    def __init__(self, account_id: str, balance: Money):
        self.account_id = account_id
        self.balance = balance

    def debit(self, payment: Money) -> None:
        if payment.currency != self.balance.currency:
            raise ValueError("Currency mismatch")
        if payment.amount > self.balance.amount:
            raise ValueError("Insufficient funds")
        self.balance = Money(self.balance.amount - payment.amount, self.balance.currency)

class AccountRepository(ABC):  # Repository trừu tượng tầng lưu trữ
    @abstractmethod
    def get_by_id(self, account_id: str) -> Account:
        ...

    @abstractmethod
    def save(self, account: Account) -> None:
        ...`,
        },
      },
      {
        id: '4.3',
        heading: '4.3 Domain APIs vs. Experience-based APIs (Refactor Checkout 4-Call → 1-Call)',
        paragraphs: [
          'Một hiểu lầm kinh điển về REST là: *"Mỗi tài nguyên (resource) phải tương ứng với một bảng trong database và chỉ hỗ trợ 4 thao tác CRUD"*. Sự thật hoàn toàn ngược lại: REST resources có thể đại diện cho các **quy trình nghiệp vụ (business workflows)** hoặc các giao dịch phức hợp có ý nghĩa trực tiếp với trải nghiệm người dùng.',
          'Sách phân biệt rõ **Domain APIs** (cung cấp năng lực miền nguyên tử, tái sử dụng rộng rãi) và **Experience-based APIs** (tổng hợp và đóng gói trọn vẹn luồng nghiệp vụ cho một trải nghiệm người dùng cụ thể). Khi thiết kế luồng thanh toán thương mại điện tử (E-commerce Checkout), mô hình CRUD ngây thơ sẽ đẩy toàn bộ gánh nặng điều phối trạng thái lên client — tạo ra hàng loạt lỗi partial failure nếu rớt mạng ở giữa chừng.',
        ],
        codeSnippet: {
          language: 'http',
          title: 'Refactor E-commerce Checkout: Từ 4-call CRUD sang 1-call Experience-based API',
          code: `# ❌ ANTI-PATTERN (CRUD rời rạc — client tự điều phối 4 bước, dễ gãy transaction)
POST /cart/add
POST /shipping/cost
POST /discount/apply
POST /payment/process

# ✅ EXPERIENCE-BASED API (1 giao dịch nghiệp vụ nguyên tử duy nhất)
POST /checkout HTTP/1.1
Content-Type: application/json
Idempotency-Key: chk_9f8a7b6c

{
  "cart_id": "cart_42",
  "shipping_address_id": "addr_09",
  "discount_code": "MAGIC2025",
  "payment_method_id": "pm_card_visa"
}`,
        },
        patternVsAntiPattern: {
          pattern:
            'Đóng gói toàn bộ luồng nghiệp vụ có ràng buộc nhất quán chặt (như Checkout) vào một Experience-based resource `POST /checkout` để server kiểm soát transaction và invariants tập trung.',
          antiPattern:
            'Phơi bày các bảng DB thành 4 endpoint CRUD tách rời rồi bắt ứng dụng mobile/web tự gọi tuần tự và tự rollback thủ công khi thanh toán thất bại.',
        },
      },
      {
        id: '4.4',
        heading: '4.4 Bảo mật theo OWASP API Security Top 10 & Ánh xạ Bounded Contexts',
        paragraphs: [
          'Một lợi ích cực lớn nhưng ít người nhận ra của DDD là tăng cường bảo mật kiến trúc một cách tự nhiên, giải quyết tận gốc nhiều lỗ hổng nguy hiểm nhất trong **OWASP API Security Top 10**:',
          'Về mặt cấu trúc công bố API, các Bounded Contexts không chỉ ánh xạ trực tiếp thành nhóm endpoints rõ ràng (`/accounts`, `/transactions`, `/loans`) mà còn định hình cấu trúc **API-as-a-product documentation bundles** (như cách Stripe nhóm tài liệu theo Payments, Billing, Connect). Khi kết hợp thêm **HATEOAS**, các Bounded Context có thể liên kết mượt mà với nhau bằng siêu liên kết để client tự khám phá luồng tiếp theo mà không cần hardcode URL chéo miền.',
        ],
        bullets: [
          'Chống BOLA (Broken Object Level Authorization — API1): Ranh giới Domain và Entity rõ ràng giúp áp dụng kiểm tra quyền sở hữu đối tượng thống nhất tại đúng Aggregate Root trước mọi thao tác đọc/ghi.',
          'Chống Broken Authentication (API2): Cô lập hoàn toàn Authentication/Authorization thành một Generic Subdomain riêng (IAM Context) chuẩn hóa bằng OAuth 2.0 / OIDC & JWT thay vì tự viết rải rác ở từng service.',
          'Chống Broken Object Property Level Authorization (API3): Tính đóng gói (encapsulation) của Aggregates và DTO theo từng Bounded Context ngăn chặn việc rò rỉ thuộc tính nội bộ (Excessive Data Exposure) hoặc mass assignment.',
          'Chống Unrestricted Access to Sensitive Business Flows (API6): Thực thi luật bất biến (invariants) ngay trong Aggregate Root kết hợp giám sát Domain Events để chặn lạm dụng nghiệp vụ tự động.',
        ],
        caseStudyBox:
          'Anti-Scalping với DDD Aggregate (Chống đầu cơ máy chơi game): Khi mở bán máy chơi game giới hạn, bot của giới đầu cơ (scalpers) liên tục gọi API gom sạch hàng trong vài giây. Thay vì chỉ dựa vào rate limit IP thô sơ, đội ngũ mô hình hóa luật giới hạn mua (tối đa 1 máy/tài khoản đã xác minh/địa chỉ giao hàng) thành Aggregate Invariant trong Order Context và phát sự kiện Domain Events theo thời gian thực để hệ thống chống gian lận chặn đứng đơn hàng bất thường ngay từ lõi nghiệp vụ.',
      },
    ],
    architectWarning:
      'Đừng bao giờ gom mọi khái niệm cùng tên (như `Customer` hay `Order`) từ nhiều phòng ban vào một siêu-model duy nhất. Phá vỡ ranh giới Bounded Context là con đường nhanh nhất biến REST API thành một "Distributed Monolith" đầy lỗ hổng BOLA.',
    recommendedLabId: 2,
    crossLink: {
      label: 'Track 5 Ch.6: Security, RBAC & OWASP Top 10',
      targetHash: '#/backend/chapter/6',
    },
  },
];
