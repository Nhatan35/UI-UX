const n=[{id:1,partNumber:1,partTitle:"Part 1: The Apprentice’s Study — Chiến lược, Sản phẩm, Vòng đời & DDD",title:"The “Why” of API Development",vietnameseTitle:"Bản chất API, Kinh tế API, Chuẩn hóa & 7 Lý do KHÔNG nên làm API",pages:"PDF pp. 26–50",readingMinutes:14,rfcBadges:["SCIM","HAL","RFC 9457"],objectives:["Hiểu sâu bản chất API là hạ tầng tách biệt presentation layer khỏi data layer, tạo đòn bẩy interoperability, scalability và modularization.","Phân tích động lực kinh doanh của API Economy qua các case thực chiến (Twilio/Airbnb, Adidas, PSD2, Electric Mobility, AI Agents).","Áp dụng checklist 5 tiêu chí quyết định Tạo mới vs. Mở rộng API hiện có và phân biệt Singular Standards (SCIM) với Global Standards (HAL, RFC 9457).","Nhận diện 7 lý do KHÔNG nên xây dựng API, hiểu đúng gốc rễ API Sprawl và thiết lập tư duy Affordance-centric & Internal = External."],summary:'Chương mở đầu đặt nền móng tư duy chiến lược cho toàn cuốn sách: API không chỉ là đầu nối kỹ thuật mà là giao điểm giữa technical excellence và business value. Trước khi viết một dòng code hay đặc tả OpenAPI, kiến trúc sư phải trả lời thấu đáo câu hỏi "Tại sao?", biết khi nào nên mở rộng hay từ chối làm API, và thiết kế hướng tới mục tiêu người dùng (affordance-centric) cho cả con người lẫn AI Agents.',sections:[{id:"1.1",heading:"1.1 Bản chất API & Động lực Kỹ thuật: Interoperability, Scalability & Modularization",paragraphs:['Trong kỷ nguyên số, API đóng vai trò "hạ tầng giao thông" của internet: chúng thiết lập ranh giới hợp đồng rạch ròi giúp tách biệt presentation layer (Web, Mobile, IoT, AI Agents) khỏi data layer và business logic phía sau. Nhờ lớp trừu tượng này, đội frontend và backend có thể tiến hóa độc lập mà không kéo sập nhau.',"Về mặt kỹ thuật, API tạo ra bốn đòn bẩy cốt lõi: (1) Interoperability & Automation — loại bỏ quy trình thủ công và tích hợp liền mạch giữa các hệ thống dị thể; (2) Scalability — tận dụng Statelessness và Loose Coupling để mở rộng ngang (horizontal scaling) độc lập từng dịch vụ; (3) Tái sử dụng đa kênh — một năng lực nghiệp vụ duy nhất phục vụ đồng thời Web, Mobile App, đối tác B2B và thiết bị IoT; (4) Modularization — bước đệm kiến trúc bắt buộc để bóc tách hệ thống monolith cồng kềnh sang microservices mà không gây đứt gãy vận hành."],bullets:["Statelessness cho phép mọi node server xử lý bất kỳ request nào mà không cần ghim phiên (sticky session), đơn giản hóa load balancing và auto-scaling.","Loose Coupling ngăn chặn hiệu ứng domino khi thay đổi cấu trúc bảng CSDL nội bộ: chỉ cần giữ ổn định hợp đồng API ở biên.","API chuẩn hóa biến tài nguyên dữ liệu bị giam trong các silo thành năng lực self-service có thể tự động hóa hoàn toàn."],caseStudyBox:"Health Research Center: Trung tâm nghiên cứu y tế từng rơi vào điểm nghẽn khi các nhà khoa học muốn lấy tập dữ liệu phải gửi ticket IT thủ công và chờ nhiều ngày. Bằng cách chuyển đổi sang nền tảng self-service API có phân quyền rõ ràng, họ rút ngắn thời gian tiếp cận dữ liệu từ nhiều ngày xuống vài giây, đồng thời chuẩn hóa kiểm toán (audit trail) và tự động hóa pipeline phân tích."},{id:"1.2",heading:"1.2 Động lực Kinh doanh, API Economy & Kỷ nguyên AI / LLM Agents",paragraphs:["Ở tầng chiến lược, API là động cơ trực tiếp tạo doanh thu mới, mở rộng kênh phân phối và hình thành hệ sinh thái đối tác (API Economy). Một nền kinh tế API khỏe mạnh đứng vững trên 5 trụ cột: Usability (dễ dùng cho developer), Efficiency (hiệu suất & tối ưu chi phí), Security (bảo vệ tài sản số), Scalability (chịu tải tăng trưởng đột biến) và Interoperability (tương thích liên tổ chức).","Từ năm 2025 trở đi, API không còn chỉ phục vụ lập trình viên con người (Human Developers) mà còn phải sẵn sàng cho nhóm tiêu thụ mới: Autonomous AI Agents và LLMs. Các agent tự trị cần những API rõ ngữ nghĩa và có khả năng tự khám phá (như Hypermedia APIs) để hiểu được hành động nào hợp lệ ở từng trạng thái nghiệp vụ mà không cần lập trình viên hardcode từng bước."],bullets:["Twilio & Airbnb: Airbnb tích hợp Communications API của Twilio để tự động hóa hoàn toàn quy trình gửi SMS xác nhận đặt phòng giữa chủ nhà và khách, tập trung nguồn lực vào lõi nghiệp vụ lưu trú.","Adidas: Dùng hệ sinh thái API để kết nối tồn kho trực tiếp lên sàn Amazon/Zalando, cấp dữ liệu cho trải nghiệm AR thử giày trên di động và tối ưu chuỗi cung ứng logistics nội bộ.","PSD2 / Open Banking (Châu Âu): Quy định pháp lý buộc ngân hàng mở API chuẩn hóa cho bên thứ ba (PISP/AISP), khai sinh làn sóng fintech thanh toán và quản lý tài chính mở.","Electric Mobility: Trải nghiệm dẫn đường cho xe điện kết hợp thời gian thực nhiều API độc lập — trạng thái trạm sạc còn trống + dữ liệu địa hình độ dốc + API thời tiết để tính quãng đường chính xác."],caseStudyBox:"Từ Web/Mobile đến AI Agents: Một API thiết kế tốt cho nền kinh tế API phải phục vụ song song 2 nhóm consumer — lập trình viên con người đang debug lúc 2 giờ sáng và các AI Agents cần ngữ nghĩa tường minh (semantic clarity) để tự động điều phối quy trình đa bước."},{id:"1.3",heading:"1.3 Tạo mới vs. Mở rộng API & Chuẩn hóa Singular vs. Global Standards",paragraphs:['Khi xuất hiện yêu cầu nghiệp vụ mới, câu hỏi kinh điển của kiến trúc sư là: mở rộng API hiện có hay tạo một API hoàn toàn mới? Quyết định sai sẽ dẫn đến hoặc là "God API" phình to khó bảo trì, hoặc là hàng tá API phân mảnh trùng lặp. Hãy đối chiếu qua Checklist 5 tiêu chí trước khi ra quyết định.',"Song song đó, tổ chức cần phân biệt rạch ròi hai cấp độ tiêu chuẩn hóa để tránh rơi vào thái cực quá lỏng lẻo hoặc quá cứng nhắc: Singular Standards (chuẩn đơn chuyên biệt cho một miền nghiệp vụ cụ thể như SCIM cho quản trị danh tính người dùng) và Global Standards (chuẩn khung toàn tổ chức định hình cách biểu diễn lỗi, liên kết và bảo mật như HAL và RFC 9457 Problem Details)."],bullets:["Checklist 5 tiêu chí (Tạo mới vs. Mở rộng): (1) Khớp style/paradigm (vd đừng nhét luồng streaming sự kiện vào REST CRUD đồng bộ)? (2) Tech stack hiện tại còn nhân lực duy trì? (3) Có thực sự cùng business domain không — lưu ý `Order` ở e-commerce khác hoàn toàn `Order` ở manufacturing hay logistics! (4) Tính năng mới có mở rộng tự nhiên trên resource hiện hữu? (5) Có đảm bảo không phá vỡ backward compatibility?","Singular Standards (vd SCIM — System for Cross-domain Identity Management): Ràng buộc chặt cấu trúc endpoints, schema và luồng dữ liệu — BẮT BUỘC tuân thủ sát từng chi tiết để đạt plug-and-play interoperability giữa các nhà cung cấp.","Global Standards (vd HAL cho hypermedia, RFC 9457 cho error format): Tạo ngôn ngữ nhất quán xuyên suốt hàng trăm API nội bộ nhưng vẫn chừa không gian để từng domain mô hình hóa nghiệp vụ đặc thù."],patternVsAntiPattern:{pattern:"Áp dụng Global Standards linh hoạt ở tầng quy ước chung (RFC 9457, HAL, OAuth 2.0) kết hợp tuân thủ tuyệt đối Singular Standards (SCIM, Open Banking PSD2) khi cần liên thông liên tổ chức.",antiPattern:"Biến Global Standard thành khung sắt quá gò bó (triệt tiêu sáng tạo domain), hoặc viết Singular Standard quá mơ hồ khiến các hệ thống tích hợp phải viết adapter vá víu cho từng đối tác."}},{id:"1.4",heading:"1.4 7 Lý do KHÔNG làm API, Giải mã API Sprawl & Tư duy Internal = External",paragraphs:['Một kiến trúc sư trưởng thành biết khi nào nên nói "KHÔNG" với việc xây thêm API. Việc dựng API vô tội vạ tạo ra chi phí vận hành dài hạn, tăng bề mặt tấn công bảo mật và làm phức tạp hệ thống phân tán với các bài toán phụ thuộc đệ quy và eventual consistency.','Nhiều tổ chức nhầm tưởng "API Sprawl" đơn thuần là do công ty có quá nhiều API. Thực tế, nguyên nhân gốc rễ của API Sprawl là THIẾU API GOVERNANCE: tổ chức không biết mình đang có bao nhiêu API, chúng đang chạy ở đâu, ai sở hữu, không có live monitoring và không biết tại sao một API bị lỗi hay còn ai đang tiêu thụ nó hay không.','Cuối cùng, hãy thiết kế theo triết lý Affordance-centric Design — đặt mục tiêu sử dụng của consumer làm trung tâm thay vì phơi bày nguyên xi bảng cơ sở dữ liệu (ví dụ cân nhắc xuất định dạng `.csv` khi đội tài chính cần báo cáo, chuẩn hóa locale ngày/giờ/số thập phân). Đặc biệt, hãy áp dụng kỷ luật "Internal = External": đối xử với API nội bộ ngang chuẩn API thương mại bên ngoài về tài liệu, bảo mật, observability và quy trình cấp key để tối ưu Time to First Call — khi doanh nghiệp quyết định thương mại hóa (externalize), API đã sẵn sàng ngay lập tức.'],bullets:['7 Lý do KHÔNG nên xây dựng API: (1) Trùng lặp chức năng với API sẵn có; (2) Chi phí xây dựng & bảo trì vượt giá trị kinh doanh mang lại; (3) Tăng độ phức tạp hệ thống & phụ thuộc đệ quy (eventual consistency giữa các microservices); (4) Chạy theo Trendiness (dựng GraphQL hay gRPC chỉ vì đang "hot"); (5) Overengineering cho bài toán batch file đơn giản; (6) Rào cản pháp lý/tuân thủ quá lớn (Regulatory Compliance như dữ liệu y tế nhạy cảm); (7) Tham vọng Monetization trên nền dữ liệu nguồn kém chất lượng.',"Dấu hiệu của API Sprawl: Zombie APIs (chạy ngầm không người quản lý), Shadow APIs (triển khai vượt mặt gateway), tài liệu lỗi thời và không có danh mục tập trung (API Catalog).","Affordance-centric Design: Endpoint trả về dữ liệu và hành động khớp trực tiếp với tác vụ nghiệp vụ của consumer, loại bỏ gánh nặng tự ghép nối và chuyển đổi định dạng phía client."],patternVsAntiPattern:{pattern:"Xây dựng Internal API với chuẩn mực ngang hàng External API: có OpenAPI spec, tài liệu tự phục vụ, cơ chế cấp API key/OAuth tự động và dashboard observability đầy đủ.",antiPattern:'Coi nhẹ Internal API ("đằng nào cũng chỉ team mình dùng"), bỏ qua tài liệu, phơi bày trực tiếp tên cột DB và bỏ ngỏ governance dẫn tới API Sprawl mất kiểm soát.'}}],architectWarning:"Đừng bao giờ xây API chỉ vì xu hướng công nghệ (trendiness) hay để che giấu dữ liệu nguồn bẩn. API Sprawl không chết vì số lượng API lớn, mà chết vì thiếu API Governance và không quản trị vòng đời.",recommendedLabId:1},{id:2,partNumber:1,partTitle:"Part 1: The Apprentice’s Study — Chiến lược, Sản phẩm, Vòng đời & DDD",title:"API as a Product: Designing APIs with a Product Mindset",vietnameseTitle:"Tư duy API-as-a-Product, 5 Personas, DX, Monetization & API Portal",pages:"PDF pp. 51–84",readingMinutes:16,rfcBadges:["API-as-a-Product","DX","Monetization"],objectives:["Nắm vững 8 chuyển dịch tư duy từ API-as-a-Project sang API-as-a-Product qua bài học từ Adidas và Etsy.","Thiết kế cho đủ 5 Personas, áp dụng 4 khối xây dựng (Customer Centricity, Reusability/Consistency, API Product Owner, Developer Experience) và 6 giai đoạn Developer Journey.","Phân tích toàn diện các mô hình API Monetization (Direct, Indirect, Hybrid), thiết kế API Bundles & Plans (Rate Limit vs. Quota) theo Magic Cloud và Twilio SendGrid.","Đánh giá 3 nguyên tắc của API Portal và quyết định Build vs. Buy phù hợp năng lực tổ chức."],summary:"Chương 2 biến kỹ sư backend thành nhà kiến tạo sản phẩm API thực thụ. Một API thành công không đo bằng số dòng code hay độ tinh vi của framework, mà đo bằng Developer Experience (DX), mức độ chấp nhận (adoption), khả năng tái sử dụng như các khối LEGO và giá trị kinh doanh bền vững thông qua chiến lược đóng gói, định giá và cổng thông tin API Portal.",sections:[{id:"2.1",heading:"2.1 8 Chuyển dịch Tư duy Sản phẩm (Mindset Shift) & 5 Personas",paragraphs:['Phần lớn API thất bại không phải do lỗi kỹ thuật mà do được xây theo tư duy "dự án làm một lần rồi bỏ đó" (project mindset). Chuyển sang tư duy API-as-a-Product đòi hỏi 8 chuyển dịch căn bản: (1) Từ tài sản kỹ thuật thuần túy → business assets tạo giá trị đo lường được; (2) Từ dự án một lần → sản phẩm có vòng đời tiến hóa liên tục; (3) Từ PM dự án → API Product Manager chuyên trách; (4) Từ tài liệu viết bổ sung sau khi code xong → prototype-based docs hình thành ngay từ pha thiết kế; (5) Từ tích hợp điểm-nối-điểm phức tạp → nền tảng self-service; (6) Từ chi phí IT → nguồn tạo unique value; (7) Từ nút thắt kìm hãm → đòn bẩy mở khóa đổi mới (unlocking innovation) và (8) Cho phép mở rộng quy mô đội ngũ (team scaling).',"Khối xây dựng đầu tiên của API-as-a-Product là Customer Centricity: thấu hiểu trọn vẹn 5 nhóm Personas tương tác với API ở các góc nhìn khác nhau, chứ không chỉ chăm chăm vào mỗi lập trình viên gọi endpoint."],bullets:["5 Personas bắt buộc phải phục vụ: (1) Developers — cần docs sắc nét, SDK tốt, sandbox thử ngay; (2) Product Managers — cần hiểu năng lực nghiệp vụ, SLA và roadmap; (3) Business Owners — quan tâm ROI, mô hình định giá, tuân thủ pháp lý; (4) DevOps & Security Engineers — kiểm tra OAuth/mTLS, rate limit, observability, status page; (5) Support Engineers — cần mã lỗi chi tiết, trace ID và changelog rõ ràng để gỡ rối cho khách.","Tính tái sử dụng & nhất quán (Reusability & Consistency — ẩn dụ LEGO bricks): Mọi API trong tổ chức phải lắp ghép ăn khớp với nhau theo cùng quy ước đặt tên, cấu trúc phân trang, định dạng lỗi và cơ chế xác thực."],patternVsAntiPattern:{pattern:"Thiết kế bộ API đồng nhất như các viên gạch LEGO: chung một quy ước casing, có versioning/evolution tường minh và công bố công khai giới hạn rate limit qua HTTP headers.",antiPattern:"3 Anti-patterns giết chết lòng tin của developer: (1) Trộn lẫn `snake_case` và `camelCase` trong cùng payload; (2) Tự ý đổi cấu trúc payload mà không có versioning hay thông báo; (3) Ẩn hoặc thay đổi đột ngột rate limits khiến ứng dụng khách hàng chết hàng loạt."},caseStudyBox:'Adidas, Etsy & Stripe: Adidas thoát khỏi mạng nhện tích hợp legacy point-to-point nhờ chuyển sang sản phẩm API dùng chung; Etsy tái kiến trúc mobile API theo tư duy sản phẩm để tăng tốc ra mắt tính năng; còn Stripe nổi tiếng với việc quay video trực tiếp các lập trình viên trong lần đầu tích hợp API để soi từng giây "friction" và mài giũa trải nghiệm mượt mà đến từng dòng tài liệu.'},{id:"2.2",heading:"2.2 Vai trò API Product Owner (PO) & 6 Giai đoạn Developer Journey (DX)",paragraphs:["Thiếu một API Product Owner (PO) chuyên trách dẫn đến 3 rủi ro chết người: tích tụ nợ kỹ thuật tự phát (ad hoc tech debt), hình thành các API biệt lập cục bộ (siloed APIs), và hoàn toàn mù thông tin về insight của người tiêu thụ API. Một API PO gánh 4 trách nhiệm trụ cột: Advocacy & Sponsorship (vận động nguồn lực cấp lãnh đạo), Customer Insights (lắng nghe phản hồi developer), Roadmap (định hướng tiến hóa) và Lifecycle Management (quản trị từ lúc sinh ra tới khi sunset).",'Developer Experience (DX) là "UX dành cho lập trình viên". Sai lầm phổ biến là chỉ tối ưu tài liệu cho người mới mà bỏ quên chuyên gia. Một nền tảng DX xuất sắc phải phục vụ đủ 3 cấp độ năng lực: Novice (tối ưu tuyệt đối Time to First "Hello World"), Intermediate (hướng dẫn tutorials theo kịch bản thực tế) và Expert (tài liệu reference đầy đủ, edge cases, webhooks & khả năng tùy biến sâu — nhóm thường bị bỏ quên nhất).'],bullets:["6 Giai đoạn Developer Journey & KPI đo lường (Table 2.1):","1. Awareness (Nhận biết): Blog kỹ thuật, hội thảo, SEO → đo bằng lưu lượng truy cập & nguồn giới thiệu.","2. Evaluation (Đánh giá): Tài liệu mở không cần đăng nhập, pricing minh bạch, API Explorer → đo tỷ lệ chuyển đổi sang đăng ký.","3. Onboarding (Khởi đầu): Tự cấp key tức thì, Quickstart 5 phút → đo **Time to Hello World (TTHW)** và điểm NPS.","4. Adoption (Áp dụng thực tế): Sandbox sống động, Error docs rõ ràng, Changelog chi tiết → đo số API calls thực và tỷ lệ lỗi `4xx`.","5. Retention (Duy trì): Độ ổn định uptime, hỗ trợ kịp thời, cập nhật không breaking → đo **Churn rate** và số incidents.","6. Advocacy (Lan tỏa): Cộng đồng sôi nổi, thư viện mã nguồn mở → đo Case studies và giới thiệu tự nhiên."],caseStudyBox:"Case Study Adidas — 5 Bước đào tạo PO nội bộ thành API PO: Thay vì tuyển mới hoàn toàn từ bên ngoài, Adidas xây dựng lộ trình 5 bước nâng cấp đội Product Owner sẵn có — (1) Trang bị nền tảng kỹ thuật API/REST cốt lõi, (2) Chuyển dịch tư duy sang đối tượng khách hàng là developers, (3) Thực hành quản trị vòng đời & hợp đồng OpenAPI, (4) Đo lường KPI nhận diện giá trị API, và (5) Xây dựng cộng đồng thực hành (Community of Practice) chia sẻ chuẩn mực giữa các đội."},{id:"2.3",heading:"2.3 Chiến lược API Monetization, Bundles & Plans (Rate Limit vs. Quota)",paragraphs:['Thương mại hóa API không chỉ có một cách duy nhất là "bán theo lượt gọi". Sách phân loại hệ sinh thái Monetization thành 3 nhánh lớn: (1) Direct — Developer pays (Free, Freemium như OpenAI, Pay-as-you-go như Twilio WhatsApp `$0.0042`/tin nhắn, Tiered như Mailgun, Transaction fee như Stripe `1.5% + €0.25` tại khu vực EEA, Points/Token-based như OpenAI tokens — thực tế thường kết hợp thành mô hình Hybrid); (2) Direct — Developer gets paid (Revenue share như Shopify App Store, Affiliate như Amazon Associate, Referral); và (3) Indirect (Content syndication như YouTube API kéo traffic về nền tảng, kết nối đối tác B2B, hoặc gia tăng tốc độ phát triển nội bộ — Internal velocity).',"Khi đóng gói sản phẩm thành API Bundles & Plans, kiến trúc sư phải phân biệt rạch ròi hai cơ chế kiểm soát lưu lượng: **Rate Limit** là ngưỡng tốc độ tức thời theo cửa sổ ngắn (requests/giây hoặc requests/phút — bảo vệ hạ tầng khỏi đột biến tải/DDoS), còn **Quota** là tổng hạn mức tiêu thụ trong chu kỳ dài (requests/ngày hoặc requests/tháng — gắn trực tiếp với gói cước thương mại)."],bullets:["Cảnh báo thương mại hóa: Luôn giữ bảng giá minh bạch, cung cấp công cụ Pricing Calculator giúp khách hàng dự toán chi phí, và thiết lập lớp phòng vệ chống API usage abuse (vd kẻ xấu tạo hàng loạt tài khoản/API key ảo để lách gói Free).","Ví dụ Magic Cloud: Đóng gói thành 4 API Bundles theo nhóm năng lực nghiệp vụ, phân phối qua 3 Plans rõ ràng — Free (dùng thử sandbox), Standard (`$49`/tháng cho startup) và Enterprise (`$149`/tháng kèm SLA cao & quota lớn).","Case Study Twilio SendGrid Email API: Minh họa kinh điển mô hình Tiered + Quota — Free (`100` email/ngày) → Essentials (`$19.95`/tháng) → Pro (`$89.95`/tháng bổ sung Dedicated IP để bảo vệ uy tín gửi thư) → Premier (tùy chỉnh theo hợp đồng doanh nghiệp)."],codeSnippet:{language:"yaml",title:"Minh họa cấu trúc Packaging: Rate Limit vs. Quota (Magic Cloud Plans)",code:`plans:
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
    sla_uptime: "99.95%"`}},{id:"2.4",heading:"2.4 API Portal: 3 Nguyên tắc Cốt lõi & Quyết định Build vs. Buy",paragraphs:['API Portal là "cửa hàng trưng bày kỹ thuật số" (digital storefront) và trung tâm tự phục vụ của mọi sản phẩm API. Một cổng API Portal chuẩn mực xoay quanh 3 nguyên tắc vàng: (1) Transparency — minh bạch tuyệt đối với Changelog chi tiết, lộ trình deprecation và Status Page thời gian thực; (2) Inclusivity — thiết kế thân thiện cho mọi Persona (từ business stakeholder đọc tổng quan đến developer thử request trực tiếp trong interactive console); và (3) Collaboration — kênh tương tác hai chiều qua diễn đàn, issue tracker, phản hồi tài liệu và cộng đồng.',"Quyết định Build vs. Buy cho API Portal phụ thuộc trực tiếp vào vị thế chiến lược của API trong doanh nghiệp. Nếu API chính là sản phẩm lõi trực tiếp đem về doanh thu như Stripe hay Twilio, tự xây dựng (Build) mang lại quyền kiểm soát DX và thương hiệu tuyệt đối. Ngược lại, với phần lớn doanh nghiệp muốn rút ngắn thời gian ra thị trường, tận dụng cổng có sẵn từ nền tảng API Management (Buy) sẽ tiết kiệm lớn chi phí kỹ thuật dù phải chấp nhận mức độ tùy biến giới hạn và rủi ro vendor lock-in."],patternVsAntiPattern:{pattern:"Coi API Portal là sản phẩm sống: đồng bộ tự động tài liệu từ OpenAPI spec trong CI/CD, công khai Status Page, Changelog và cho phép self-service lấy sandbox key trong dưới 2 phút.",antiPattern:"Gửi file PDF hoặc Word đặc tả API qua email, che giấu lịch sử sự cố và buộc khách hàng phải gọi điện cho đội sales mới được xem tài liệu kỹ thuật."}}],architectWarning:"Đừng bao giờ nhầm lẫn Rate Limit (bảo vệ hạ tầng theo giây/phút) với Quota (định giá tiêu thụ theo ngày/tháng), và tuyệt đối đừng bỏ quên nhóm Expert Developers khi thiết kế Developer Experience.",recommendedLabId:1},{id:3,partNumber:1,partTitle:"Part 1: The Apprentice’s Study — Chiến lược, Sản phẩm, Vòng đời & DDD",title:"Understanding Application and API Lifecycles",vietnameseTitle:"Vòng đời API 7 Bước, 4 Quy tắc Non-breaking & Prototyping Design-First",pages:"PDF pp. 85–107",readingMinutes:13,rfcBadges:["RFC 761","OAS 3.1","RFC 9457"],diagram:"api-7-lifecycle",objectives:["Nắm chắc mô hình Vòng đời API 7 bước (6 bước lặp tuần hoàn + Retirement) và hiểu vai trò của từng cổng kiểm soát chất lượng.","Thuộc lòng và áp dụng chính xác 4 Quy tắc vàng Non-breaking Update (Minimal Surface Principle & Postel’s Law — RFC 761 Section 2.10).","Phản biện sắc bén Design-first vs. Code-first và khai thác sức mạnh Prototyping (1 file OAS → Mock + Docs + SDK).","Áp dụng Blueprint Checklist 8 bước quản trị vòng đời cho bài toán xuyên suốt Magic e-Store."],summary:"Chương 3 nối kết vòng đời phát triển phần mềm với vòng đời đặc thù của API. Điểm nhấn cốt lõi là phương pháp Design-first sử dụng OpenAPI Specification (OAS) làm Single Source of Truth (SSOT) ngay từ ngày đầu tiên để tạo vòng phản hồi siêu nhanh (quick feedback loop), đi kèm 4 quy tắc vàng giúp API tiến hóa liên tục mà không làm vỡ ứng dụng khách hàng.",sections:[{id:"3.1",heading:"3.1 Mô hình Vòng đời API 7 Bước (6 Bước Lặp + Retirement)",paragraphs:["Khác với ứng dụng thông thường chỉ cần triển khai cho người dùng cuối, một API có thể được hàng trăm hệ thống bên ngoài phụ thuộc suốt nhiều năm. Do đó, vòng đời API được tổ chức thành 6 bước lặp liên tục kết hợp pha thứ 7 là khai tử có kiểm soát (Retirement / Sunsetting).","Trong 7 bước này, pha **Consuming & Monitoring** luôn là giai đoạn kéo dài lâu nhất trong toàn bộ vòng đời một API thành công — đây là nơi giá trị kinh doanh thực sự được thu hoạch và dữ liệu telemetry được dùng để định hướng vòng Update kế tiếp."],bullets:["1. Design: Phác thảo miền nghiệp vụ và tạo đặc tả OpenAPI Specification (OAS) làm Single Source of Truth (SSOT) trước khi viết code.","2. Development & Testing: Lập trình backend song song với Contract Testing tự động để bảo đảm code cài đặt khớp 100% với OAS.","3. Deployment: Triển khai qua pipeline CI/CD có các gatekeepers tự động chặn mọi sai lệch contract hoặc breaking change.","4. Publishing: Đưa API lên API Gateway và Portal, áp dụng chính sách AuthN/AuthZ, Rate-limiting và gói Monetization.","5. Consuming & Monitoring (lâu nhất): Theo dõi traffic, độ trễ, tỷ lệ lỗi, bất thường bảo mật và hành vi sử dụng thực tế của consumers.","6. Update: Tiến hóa tính năng mới dựa trên phản hồi thực địa theo quy tắc tương thích ngược (quay lại vòng lặp từ bước 1).","7. Retirement (Sunsetting): Khai tử từ từ, thông báo trước đầy đủ thời gian ân hạn và cung cấp đường dẫn chuyển đổi (migration path) sang phiên bản thay thế."]},{id:"3.2",heading:"3.2 4 Quy tắc vàng Non-breaking Update & Postel’s Law (RFC 761)",paragraphs:["Mọi bản cập nhật làm gãy (breaking change) ứng dụng của consumer đều tiêu tốn chi phí khổng lồ và xói mòn lòng tin sản phẩm. Trang 94 của sách đúc kết 4 quy tắc vàng bất di bất dịch để thực hiện Non-breaking Update an toàn trong pha Update:",'Nền tảng triết học của quy tắc thứ 4 bắt nguồn trực tiếp từ **Robustness Principle (Postel’s Law)** trong **RFC 761 Section 2.10** (đặc tả TCP kinh điển): *"Be conservative in what you do, be liberal in what you accept from others"* — server nghiêm ngặt với dữ liệu xuất ra, còn client nên bỏ qua nhẹ nhàng các trường mới chưa biết thay vì crash.'],bullets:["Quy tắc 1 — MUST NOT take anything away: Không xóa endpoint, không xóa trường trong response, không gỡ giá trị enum đang tồn tại (liên kết chặt với Minimal Surface Principle: ngay từ đầu đừng phơi bày thừa).","Quy tắc 2 — MUST NOT change processing rules: Không âm thầm thay đổi ngữ nghĩa xử lý, định dạng dữ liệu, kiểu dữ liệu hay mã trạng thái HTTP đã cam kết.","Quy tắc 3 — MUST NOT make optional things required: Một trường input hoặc query parameter từng là tùy chọn không được phép biến thành bắt buộc (nếu cần, hãy gán default value phía server).","Quy tắc 4 — Anything added MUST be optional: Mọi trường mới thêm vào request phải là tùy chọn; mọi trường mới thêm vào response không được làm sập parser của client cũ (Postel’s Law — RFC 761)."],patternVsAntiPattern:{pattern:'Thêm trường tùy chọn `loyalty_tier` vào payload phản hồi hoặc gán giá trị mặc định `currency: "USD"` phía server nếu client cũ không gửi trường mới.',antiPattern:"Đổi tên trường `price` thành `unit_price`, thu hẹp `maxLength` của input từ 200 xuống 50, hoặc đột ngột bắt buộc client phải gửi thêm header mới."}},{id:"3.3",heading:"3.3 Design-first vs. Code-first & Sức mạnh OAS Prototyping",paragraphs:['Tranh luận "Tại sao nên Design-first thay vì Code-first?" được các tác giả phân tích dứt khoát. Khi lấy mã nguồn làm Single Source of Truth (Code-first), có 3 điểm chết cố hữu: (1) Stakeholder phi kỹ thuật (BA, PO, đối tác) không thể đọc hiểu code để góp ý sớm; (2) Code chỉ phản ánh cấu trúc nội bộ chứ không thể hiện rõ *intended usage* (ý định sử dụng của consumer); và (3) Code thay đổi liên tục qua từng commit làm vỡ đồng bộ giữa versioning, tài liệu và SDK.',"Ngược lại, với **Design-first**, chỉ từ **một file OAS duy nhất** ở ngay pha Design, đội ngũ có thể tự động sinh ra bộ ba công cụ Prototyping cực mạnh: **Mock Servers** (cho frontend/mobile code song song ngay lập tức) + **API Docs tương tác** (cho PO và khách hàng nghiệm thu) + **Client SDKs** (kiểm chứng DX thực tế). Vòng phản hồi nhanh (Quick Feedback Loop) này giúp phát hiện sai sót thiết kế khi chi phí sửa chỉ tốn vài dòng YAML thay vì hàng tuần refactor backend."],codeSnippet:{language:"bash",title:"Quick Feedback Loop từ 1 file OAS duy nhất (Design-first Prototyping)",code:`# 1. Dựng Mock Server ngay từ bản thiết kế OAS trước khi code backend
npx @stoplight/prism-cli mock openapi/magic-estore.yaml -p 4010

# 2. Sinh tài liệu tương tác cho Product Owner & đối tác review
npx @redocly/cli build-docs openapi/magic-estore.yaml -o docs/index.html

# 3. Sinh thử TypeScript Client SDK để kiểm chứng Developer Experience
npx @openapitools/openapi-generator-cli generate \\
  -i openapi/magic-estore.yaml -g typescript-fetch -o sdk/ts-preview`},patternVsAntiPattern:{pattern:"Chốt hợp đồng OpenAPI trước, dựng Prism Mock Server để frontend và khách hàng thử nghiệm trong 48 giờ, tinh chỉnh spec rồi mới khóa hợp đồng để backend cài đặt song song.",antiPattern:"Backend tự code xong 3 tuần rồi mới chạy tool quét annotation sinh file Swagger đẩy sang frontend — lúc phát hiện payload sai luồng UX thì đã quá muộn để sửa."}},{id:"3.4",heading:"3.4 Case Study Blueprint: Checklist Vòng đời 8 Bước cho Magic e-Store",paragraphs:["Để chuyển lý thuyết thành hành động, chương 3 giới thiệu **Magic e-Store** (cửa hàng vật phẩm phép thuật — case study xuyên suốt toàn bộ sách) với bản thiết kế vòng đời 8 bước hoàn chỉnh từ chiến lược kinh doanh đến kế hoạch khai tử:"],bullets:["Bước 1 — Mục tiêu đa kênh: Xác định rõ API phục vụ đồng thời Web Storefront, Mobile App và các sàn đối tác (Marketplaces).","Bước 2 — Design-first bằng OAS: Dùng OpenAPI 3.1 làm hợp đồng trung tâm cho mọi đội ngũ trước khi triển khai mã nguồn.","Bước 3 — Chuẩn hóa định dạng: Thống nhất JSON kết hợp **RFC 9457** (`application/problem+json`) cho mọi mã lỗi và **HAL** cho điều hướng hypermedia.","Bước 4 — Bảo mật theo chiều sâu: Áp dụng OAuth 2.0 + OIDC cho xác thực/ủy quyền, bắt buộc HTTPS và quản trị tập trung qua API Gateway.","Bước 5 — Chiến lược mở rộng & YAGNI: Không lạm dụng đánh version lên endpoint cũ; ưu tiên tiến hóa tương thích ngược hoặc tạo endpoint mới khi ngữ nghĩa thay đổi, bám sát nguyên tắc **YAGNI** (chỉ thiết kế thứ thực sự cần hôm nay).","Bước 6 — Kiểm định tự động: Tích hợp Design Validation (linting) và Contract Testing tự động ngay trong pipeline CI/CD.","Bước 7 — Quan sát tập trung: Thiết lập Logging, Metrics và Distributed Monitoring tập trung để nắm trọn sức khỏe pha Consuming.","Bước 8 — Kế hoạch Deprecation/Sunsetting rõ ràng: Quy định sẵn chính sách thông báo trước và khung thời gian ân hạn ngay cả khi API chưa phát hành bản đầu tiên."],caseStudyBox:'Magic e-Store Blueprint: Việc thiết lập đủ 8 bước ngay từ phiên bản v1 giúp đội ngũ Magic e-Store tránh được cảnh "chữa cháy" khi lượng đơn hàng tăng vọt hoặc khi cần mở API ra các sàn đối tác bên ngoài.'}],architectWarning:"Nếu bạn chọn Code-first cho public hoặc partner API, mỗi lần refactor class backend đều có nguy cơ biến thành một breaking change âm thầm. Hãy coi file OpenAPI là bản vẽ kiến trúc, không phải bản sao chép ăn theo code.",recommendedLabId:2},{id:4,partNumber:1,partTitle:"Part 1: The Apprentice’s Study — Chiến lược, Sản phẩm, Vòng đời & DDD",title:"Applying Domain-Driven Design to APIs",vietnameseTitle:"Áp dụng DDD, 8 Building Blocks, Experience-based APIs & OWASP API Top 10",pages:"PDF pp. 108–134",readingMinutes:16,rfcBadges:["OWASP API Top 10"],diagram:"api-ddd-experience",objectives:["Hiểu nền tảng Domain-Driven Design (Eric Evans) và Design Stamina Hypothesis (Martin Fowler) giải thích vì sao đầu tư thiết kế domain giúp duy trì tốc độ bền vững.","Vận dụng thành thạo 8 DDD Building Blocks (Domain, Subdomains, Bounded Context, Ubiquitous Language, Entity, Value Object, Aggregate, Repository) trên Banking Domain.","Chuyển hóa từ CRUD-based API anti-pattern sang Experience-based API (gói 4 bước checkout rời rạc thành 1 transaction `POST /checkout`).","Gia cố bảo mật API theo OWASP API Security Top 10 (BOLA, Broken Auth, Property-Level Auth, Anti-Scalping) bằng chính ranh giới Bounded Context và Aggregate Invariants."],summary:"Chương 4 chứng minh rằng RESTful API tốt nhất không bao giờ là tấm gương phản chiếu 1-1 các bảng cơ sở dữ liệu. Bằng cách kết hợp Domain-Driven Design (DDD) của Eric Evans với thiết kế Experience-based API, kiến trúc sư xây dựng được những endpoint nói đúng ngôn ngữ nghiệp vụ, đóng gói trọn vẹn workflow phức tạp và chủ động triệt tiêu các lỗ hổng nghiêm trọng trong OWASP API Security Top 10.",sections:[{id:"4.1",heading:"4.1 Nền tảng DDD (Eric Evans) & Design Stamina Hypothesis (Martin Fowler)",paragraphs:["Nhiều đội phát triển ngại áp dụng Domain-Driven Design (DDD) vì cảm thấy tốn thời gian phân tích ban đầu so với việc tạo nhanh các endpoint CRUD. **Design Stamina Hypothesis** của Martin Fowler lý giải chính xác sự đánh đổi này: một hệ thống bỏ qua thiết kế domain có thể chạy nhanh trong vài tuần đầu, nhưng sẽ nhanh chóng đâm sầm vào bức tường nợ kỹ thuật (technical debt) khiến mọi tính năng mới về sau chậm như rùa bò.",'Ngược lại, đầu tư nghiêm túc vào DDD ngay từ đầu có đường khởi động chậm hơn đôi chút, nhưng vượt qua "điểm hòa vốn thiết kế" (Design Payoff Line), đội ngũ duy trì được sức bền phát triển ổn định suốt nhiều năm vì cấu trúc code và hợp đồng API phản ánh trung thực bản chất miền nghiệp vụ.'],bullets:['DDD gắn kết trực tiếp chuyên gia nghiệp vụ (Domain Experts) và kỹ sư phần mềm vào cùng một bản mô hình chung thay vì "dịch tam sao thất bản" qua nhiều tầng tài liệu.',"Trong thiết kế API, DDD giúp xác định ranh giới tài nguyên (resources) sạch sẽ, giảm xung đột tên gọi và tự nhiên hình thành ranh giới microservices/API products."]},{id:"4.2",heading:"4.2 8 DDD Building Blocks qua Banking Domain & Repository Pattern",paragraphs:["Toàn bộ 8 khối xây dựng cốt lõi của DDD được sách minh họa sống động trên miền Ngân hàng (Banking Domain) — một miền có độ phức tạp cao về nghiệp vụ, giao dịch và tuân thủ:"],bullets:["1. Domain: Toàn bộ không gian bài toán (problem space) mà doanh nghiệp vận hành — ở đây là hoạt động ngân hàng số.","2. Subdomains: Phân loại thành **Core Subdomain** (lợi thế cạnh tranh cốt lõi, tự xây — vd chấm điểm tín dụng), **Supporting Subdomain** (hỗ trợ nghiệp vụ riêng — vd quản lý hồ sơ khách hàng), và **Generic Subdomain** (bài toán phổ thông nên mua sẵn — vd Authentication/IAM, Notification).","3. Bounded Contexts: Ranh giới ngữ nghĩa độc lập. Cùng một khái niệm `Customer` nhưng trong *Transaction Context* chỉ cần `accountNumber` & `balance`, còn trong *Loan Context* lại cần `creditScore`, `income` và lịch sử nợ xấu — tuyệt đối không nhồi chung thành một model khổng lồ.","4. Ubiquitous Language: Ngôn ngữ phổ quát dùng chung (có quản lý phiên bản dạng Glossary) xuyên suốt từ buổi họp kinh doanh → mã nguồn → tên endpoint và trường JSON của API.","5. Entities: Đối tượng có định danh duy nhất bất biến (immutable ID) xuyên suốt vòng đời, ngay cả khi thuộc tính thay đổi (vd `Transaction` với `transaction_id`).",'6. Value Objects: Đối tượng không có ID, bất biến (immutable), so sánh bằng giá trị các thuộc tính (vd `Money(amount=100, currency="EUR")`).',"7. Aggregates & Aggregate Root: Cụm các Entities và Value Objects được nhóm lại dưới một **Aggregate Root** duy nhất đóng vai trò ranh giới đảm bảo tính nhất quán giao dịch (transactional consistency) — mọi thao tác sửa đổi `LoanTerms` bên trong bắt buộc đi qua root `LoanApplication`.","8. Repositories: Lớp trừu tượng che giấu cơ chế lưu trữ vật lý (SQL/NoSQL), cho phép tầng domain làm việc với tập hợp đối tượng nghiệp vụ thuần túy."],codeSnippet:{language:"python",title:"Repository Pattern tách biệt tầng Domain khỏi cơ sở dữ liệu (Banking Domain)",code:`from abc import ABC, abstractmethod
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
        ...`}},{id:"4.3",heading:"4.3 Domain APIs vs. Experience-based APIs (Refactor Checkout 4-Call → 1-Call)",paragraphs:['Một hiểu lầm kinh điển về REST là: *"Mỗi tài nguyên (resource) phải tương ứng với một bảng trong database và chỉ hỗ trợ 4 thao tác CRUD"*. Sự thật hoàn toàn ngược lại: REST resources có thể đại diện cho các **quy trình nghiệp vụ (business workflows)** hoặc các giao dịch phức hợp có ý nghĩa trực tiếp với trải nghiệm người dùng.',"Sách phân biệt rõ **Domain APIs** (cung cấp năng lực miền nguyên tử, tái sử dụng rộng rãi) và **Experience-based APIs** (tổng hợp và đóng gói trọn vẹn luồng nghiệp vụ cho một trải nghiệm người dùng cụ thể). Khi thiết kế luồng thanh toán thương mại điện tử (E-commerce Checkout), mô hình CRUD ngây thơ sẽ đẩy toàn bộ gánh nặng điều phối trạng thái lên client — tạo ra hàng loạt lỗi partial failure nếu rớt mạng ở giữa chừng."],codeSnippet:{language:"http",title:"Refactor E-commerce Checkout: Từ 4-call CRUD sang 1-call Experience-based API",code:`# ❌ ANTI-PATTERN (CRUD rời rạc — client tự điều phối 4 bước, dễ gãy transaction)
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
}`},patternVsAntiPattern:{pattern:"Đóng gói toàn bộ luồng nghiệp vụ có ràng buộc nhất quán chặt (như Checkout) vào một Experience-based resource `POST /checkout` để server kiểm soát transaction và invariants tập trung.",antiPattern:"Phơi bày các bảng DB thành 4 endpoint CRUD tách rời rồi bắt ứng dụng mobile/web tự gọi tuần tự và tự rollback thủ công khi thanh toán thất bại."}},{id:"4.4",heading:"4.4 Bảo mật theo OWASP API Security Top 10 & Ánh xạ Bounded Contexts",paragraphs:["Một lợi ích cực lớn nhưng ít người nhận ra của DDD là tăng cường bảo mật kiến trúc một cách tự nhiên, giải quyết tận gốc nhiều lỗ hổng nguy hiểm nhất trong **OWASP API Security Top 10**:","Về mặt cấu trúc công bố API, các Bounded Contexts không chỉ ánh xạ trực tiếp thành nhóm endpoints rõ ràng (`/accounts`, `/transactions`, `/loans`) mà còn định hình cấu trúc **API-as-a-product documentation bundles** (như cách Stripe nhóm tài liệu theo Payments, Billing, Connect). Khi kết hợp thêm **HATEOAS**, các Bounded Context có thể liên kết mượt mà với nhau bằng siêu liên kết để client tự khám phá luồng tiếp theo mà không cần hardcode URL chéo miền."],bullets:["Chống BOLA (Broken Object Level Authorization — API1): Ranh giới Domain và Entity rõ ràng giúp áp dụng kiểm tra quyền sở hữu đối tượng thống nhất tại đúng Aggregate Root trước mọi thao tác đọc/ghi.","Chống Broken Authentication (API2): Cô lập hoàn toàn Authentication/Authorization thành một Generic Subdomain riêng (IAM Context) chuẩn hóa bằng OAuth 2.0 / OIDC & JWT thay vì tự viết rải rác ở từng service.","Chống Broken Object Property Level Authorization (API3): Tính đóng gói (encapsulation) của Aggregates và DTO theo từng Bounded Context ngăn chặn việc rò rỉ thuộc tính nội bộ (Excessive Data Exposure) hoặc mass assignment.","Chống Unrestricted Access to Sensitive Business Flows (API6): Thực thi luật bất biến (invariants) ngay trong Aggregate Root kết hợp giám sát Domain Events để chặn lạm dụng nghiệp vụ tự động."],caseStudyBox:"Anti-Scalping với DDD Aggregate (Chống đầu cơ máy chơi game): Khi mở bán máy chơi game giới hạn, bot của giới đầu cơ (scalpers) liên tục gọi API gom sạch hàng trong vài giây. Thay vì chỉ dựa vào rate limit IP thô sơ, đội ngũ mô hình hóa luật giới hạn mua (tối đa 1 máy/tài khoản đã xác minh/địa chỉ giao hàng) thành Aggregate Invariant trong Order Context và phát sự kiện Domain Events theo thời gian thực để hệ thống chống gian lận chặn đứng đơn hàng bất thường ngay từ lõi nghiệp vụ."}],architectWarning:'Đừng bao giờ gom mọi khái niệm cùng tên (như `Customer` hay `Order`) từ nhiều phòng ban vào một siêu-model duy nhất. Phá vỡ ranh giới Bounded Context là con đường nhanh nhất biến REST API thành một "Distributed Monolith" đầy lỗ hổng BOLA.',recommendedLabId:2,crossLink:{label:"Track 5 Ch.6: Security, RBAC & OWASP Top 10",targetHash:"#/backend/chapter/6"}}],t=[{id:5,partNumber:2,partTitle:"Part 2: The Wizard’s Grimoire — Nền tảng REST, Mô hình miền & Contract",title:"Comparing and Choosing the Right API Style",vietnameseTitle:"4 Họ API Style, AsyncAPI 3.0, Khung Quyết định 8 Chiều & Kiến trúc Lai",pages:"PDF pp. 137–168",readingMinutes:15,rfcBadges:["AsyncAPI 3.0"],objectives:["Phân tích sâu 4 họ API Style (Function-based, Resource-based, Query-based, Event-based) kèm số liệu thị phần thực tế từ Postman State of the API 2023.","Đọc và viết được đặc tả AsyncAPI 3.0.0 chuẩn cho kiến trúc Event-Driven (channels, operations, messages).","Áp dụng Decision Framework 8 chiều (bao gồm Intelligent Agents, Sparse Fieldsets, Content Negotiation và Dead Letter Queues) để chọn đúng style.","Thiết kế kiến trúc lai (Mixing Styles) kết hợp sức mạnh của REST, GraphQL và Webhooks/EDA trong hệ thống thương mại điện tử thực tế."],summary:"Không có một API style duy nhất thống trị mọi bài toán. Chương 5 đặt REST lên bàn cân khách quan cùng RPC/gRPC/SOAP, GraphQL và Event-Driven (AsyncAPI 3.0), cung cấp khung đánh giá 8 chiều có hệ thống và chỉ ra cách các kiến trúc hiện đại pha trộn khéo léo nhiều phong cách trong cùng một sản phẩm.",sections:[{id:"5.1",heading:"5.1 4 Họ API Style Families & Số liệu Postman State of the API 2023",paragraphs:["Hệ sinh thái API hiện đại được phân thành 4 họ phong cách kiến trúc (API Style Families) dựa trên đơn vị trừu tượng trung tâm — từ lời gọi hàm (Function), tài nguyên (Resource), truy vấn đồ thị (Query) cho đến dòng sự kiện bất đồng bộ (Event):"],bullets:["1. Function-based (`RPC`, `SOAP`, `gRPC`): Tập trung vào *actions* (lời gọi thủ tục từ xa). **gRPC** chạy trên HTTP/2 + Protocol Buffers cho hiệu năng cực cao giữa các microservices nội bộ nhưng đánh đổi bằng *tight coupling*, learning curve cao và độ trưởng thành tooling trình duyệt thấp. **SOAP** (XML/WSDL) nặng nề, ngày nay chủ yếu tồn tại để bảo trì hệ thống ngân hàng/bảo hiểm legacy.","2. Resource-based (`REST` — **86% thị phần** theo Postman 2023, `OData`): Tập trung thao tác trên *resources* qua URI và HTTP verbs chuẩn. Nhờ tính **stateless**, tận dụng tối đa **HTTP native caching** (CDN/Proxy) và hỗ trợ **HATEOAS**, REST đạt cấp độ trưởng thành và độ phổ cập cao nhất cho public/partner APIs.","3. Query-based (`GraphQL` — **29% thị phần**): Cho phép client chỉ định chính xác từng trường dữ liệu và các quan hệ lồng nhau trong một request duy nhất, giải quyết triệt để *over-fetching* và *under-fetching* (rất mạnh cho Mobile App, SPA, CMS). Đánh đổi: phá vỡ HTTP native caching theo URL, phức tạp hóa rate limiting & bảo mật độ sâu truy vấn (query depth attack), và không có hypermedia controls.","4. Event-based (`Webhooks`, `WebSockets`, `EDA` với `Kafka`/`RabbitMQ`/`AWS SNS-SQS`): Đẩy thông báo bất đồng bộ hoặc giao tiếp real-time hai chiều mà không cần client polling liên tục. Chuẩn công nghiệp để đặc tả hợp đồng sự kiện là **AsyncAPI 3.0.0**."]},{id:"5.2",heading:"5.2 Chuẩn hóa Event-Driven Architecture với AsyncAPI 3.0.0",paragraphs:["Nếu OpenAPI là chuẩn hợp đồng vàng cho REST thì **AsyncAPI 3.0.0** (nơi đồng tác giả Samir Amzani là thành viên Technical Steering Committee) đóng vai trò tương đương cho hệ thống Event-Driven (Kafka, RabbitMQ, WebSockets, MQTT).","Trong AsyncAPI 3.0.0, cấu trúc tách bạch rõ ràng giữa `channels` (kênh truyền/topic), `operations` (hành động `send` hoặc `receive` gắn với channel) và `messages` (schema payload sự kiện) giúp nhiều dịch vụ tái sử dụng cùng định nghĩa kênh mà không bị trùng lặp."],codeSnippet:{language:"yaml",title:"Đặc tả AsyncAPI 3.0.0 cho Account Service (channels, operations, messages)",code:`asyncapi: 3.0.0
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
            type: string`}},{id:"5.3",heading:"5.3 Decision Framework 8 Chiều: Từ Intelligent Agents đến DLQs",paragraphs:["Để chọn API style dựa trên bằng chứng kỹ thuật thay vì cảm tính hay chạy theo trào lưu, các tác giả đề xuất **Decision Framework 8 chiều**. Điểm đáng chú ý là framework này giải quyết luôn cách tối ưu REST khi dữ liệu phức tạp (không nhất thiết phải bỏ REST sang GraphQL ngay lập tức) và tính đến nhóm consumer mới là **Intelligent Agents (IAs / AI Agents)**."],bullets:["1. Business Requirements: Cần chuẩn hóa mở rộng cho đối tác bên ngoài (REST) hay tối ưu màn hình UI thay đổi nhanh (GraphQL)?","2. Loại Consumers (bao gồm **Intelligent Agents / IAs**): Trình duyệt/đối tác truyền thống và AI Agents tự khám phá hưởng lợi lớn từ REST + Hypermedia; dịch vụ nội bộ băng thông lớn hợp gRPC.","3. Latency: Yêu cầu độ trễ siêu thấp nội bộ ưu tiên gRPC (binary Protobuf); giao tiếp tức thời hai chiều chọn WebSockets.","4. Sync vs. Async: Yêu cầu phản hồi ngay lập tức dùng REST/gRPC/GraphQL; tác vụ dài hạn hoặc luồng thông báo đẩy dùng Event-based/Webhooks.","5. Data Complexity: Khi REST gặp bài toán payload cồng kềnh, hãy áp dụng **Sparse Fieldsets** (`GET /items?fields=id,name,price`) và **Content Negotiation** (cả *proactive* qua header `Accept` lẫn *reactive* qua `300 Multiple Choices` / `406 Not Acceptable`) trước khi nhảy sang GraphQL.","6. Coupling: REST (đặc biệt ở mức Hypermedia) đạt loose coupling cao nhất; gRPC tạo tight coupling theo file `.proto`.","7. Scalability: REST tận dụng tầng HTTP/CDN caching cực tốt cho workload đọc nhiều; EDA phân tán tải đỉnh (load leveling) qua message broker.","8. DX & Xử lý lỗi: REST có mã trạng thái HTTP trực quan; với Event-based, bắt buộc thiết kế cơ chế retry + **Dead Letter Queues (DLQs)** để cô lập và xử lý lại các message lỗi mà không làm tắc toàn bộ queue."],patternVsAntiPattern:{pattern:"Dùng Sparse Fieldsets (`?fields=...`) và Content Negotiation để tinh gọn REST payload khi mobile cần tiết kiệm băng thông, chỉ đưa GraphQL vào khi bài toán đồ thị dữ liệu thực sự phức tạp.",antiPattern:"Áp đặt duy nhất một style (vd ép toàn công ty dùng GraphQL cho cả webhook, upload file lẫn backend-to-backend) hoặc bỏ qua Dead Letter Queue (DLQ) trong hệ thống Event-Driven khiến mất dữ liệu ngầm."}},{id:"5.4",heading:"5.4 Mixing Styles: Kiến trúc Lai trong Hệ thống E-Commerce Hiện đại",paragraphs:["Trong thực chiến production, các nền tảng quy mô lớn hiếm khi cực đoan chỉ chọn một phong cách duy nhất. Chiến lược tối ưu là **Mixing Styles** — đặt mỗi API style vào đúng phân khúc nơi nó phát huy thế mạnh vượt trội nhất trong cùng một hệ sinh thái sản phẩm."],bullets:["REST cho lõi nghiệp vụ & tích hợp đối tác: Quản lý đơn hàng, giỏ hàng, thanh toán Checkout, quản trị tồn kho — nơi cần tính chuẩn hóa cao, bảo mật rõ ràng, idempotency và tận dụng HTTP caching.","GraphQL cho tầng tổng hợp giao diện (BFF / Storefront): Tải trang chi tiết sản phẩm gồm thông tin hàng + đánh giá + gợi ý liên quan + giá khuyến mãi trong một lượt truy vấn cho Mobile App và Web SPA.","Webhooks & Event-Driven (Kafka / RabbitMQ / AsyncAPI): Bắn thông báo trạng thái đơn hàng, xác nhận thanh toán từ cổng Payment Gateway và đồng bộ dữ liệu bất đồng bộ giữa Kho hàng, Vận chuyển và Kế toán."],caseStudyBox:'Kiến trúc Lai E-Commerce: Thay vì tranh cãi "REST hay GraphQL tốt hơn", kiến trúc sư dùng REST cho các Domain APIs bền vững, đặt một lớp GraphQL BFF phục vụ trải nghiệm UI đa thiết bị khi cần thiết, và dùng Webhooks/AsyncAPI cho mọi sự kiện bất đồng bộ.'}],architectWarning:"Đừng triển khai Event-Driven API mà thiếu hợp đồng AsyncAPI và cơ chế Dead Letter Queue (DLQ); cũng đừng bỏ REST sang GraphQL chỉ vì payload hơi lớn trước khi thử Sparse Fieldsets và HTTP Caching.",recommendedLabId:3,crossLink:{label:"Track 5 Ch.3: gRPC, SOAP, REST & GraphQL",targetHash:"#/backend/chapter/3"}},{id:6,partNumber:2,partTitle:"Part 2: The Wizard’s Grimoire — Nền tảng REST, Mô hình miền & Contract",title:"REST Design Constraints and Maturity Models",vietnameseTitle:"HTTP/1.1–3 (QUIC), PATCH RFC 6902/7396, 6 Ràng buộc Fielding & RMM/WADMM",pages:"PDF pp. 169–202",readingMinutes:17,rfcBadges:["HTTP/3 QUIC","RFC 6902","RFC 7396"],diagram:"api-maturity-matrix",objectives:["Nắm vững nền tảng HTTP (6 đặc tính, URI 5 phần, status codes, 7 methods & idempotency) và hiểu vì sao nâng cấp lên HTTP/2 & HTTP/3 (QUIC) không đòi hỏi đổi thiết kế REST API.","Phân biệt chính xác 2 chuẩn cập nhật một phần PATCH: RFC 6902 (JSON Patch) vs. RFC 7396 (JSON Merge Patch) và điều kiện đạt idempotency.","Giải mã trọn vẹn 6 ràng buộc kiến trúc REST của Roy Fielding (2000), đặc biệt vai trò cốt lõi của HATEOAS đối với AI Agents.","Đánh giá API trên cả 2 thước đo Richardson Maturity Model (RMM L0–L3) và Mike Amundsen WADMM (L0–L3), kèm lộ trình 5 bước nâng cấp từng phần."],summary:'Chương 6 đưa bạn về đúng bản chất gốc của REST theo luận án tiến sĩ năm 2000 của Roy Fielding. Từ tầng vận chuyển HTTP/3 QUIC, sự khác biệt sống còn giữa JSON Patch (RFC 6902) và JSON Merge Patch (RFC 7396), đến hai thang đo trưởng thành RMM và WADMM — đây là bộ công cụ chuẩn mực để phân biệt một RESTful API thực thụ với một API "giả REST" (REST-ish).',sections:[{id:"6.1",heading:"6.1 Nền tảng HTTP/1.1–2–3 (QUIC), Cấu trúc URI 5 Phần & 7 HTTP Methods",paragraphs:["REST tận dụng trọn vẹn sức mạnh của giao thức HTTP với 6 đặc tính nền tảng (client-server, stateless, extensible, connectionless/persistent, media-independent, human-readable headers). Một **URI chuẩn gồm 5 thành phần**: `scheme` (`https`), `authority` (`api.magicstore.io:443`), `path` (`/v1/potions/42`), `query` (`?currency=EUR`), và `fragment` (`#ingredients` — xử lý phía client).","Về mã trạng thái HTTP: REST sử dụng 4 nhóm `2xx` (thành công), `3xx` (điều hướng/cache), `4xx` (lỗi phía client) và `5xx` (lỗi phía server) — lưu ý nhóm `1xx` (Informational) **không được dùng trong REST API**. 7 HTTP methods chuẩn chia rõ tính **Idempotency** (gọi 1 lần hay N lần cho cùng trạng thái tài nguyên): `GET`, `HEAD`, `OPTIONS` (Safe & Idempotent); `PUT`, `DELETE` (Idempotent nhưng không Safe); `POST` (không Safe, không Idempotent); và `PATCH` (phụ thuộc cách thiết kế).","Về tiến hóa tầng vận chuyển: **HTTP/2** bổ sung *binary framing*, *multiplexing* (nhiều stream song song trên 1 TCP connection), *HPACK header compression* và *server push*. **HTTP/3** thay TCP bằng giao thức **QUIC chạy trên UDP**, loại bỏ head-of-line blocking cấp TCP, rút ngắn bắt tay kết nối (0-RTT/1-RTT) và chống mất gói (packet loss) vượt trội trên mạng di động. **Điểm quan trọng nhất:** Nâng cấp từ HTTP/1.1 lên HTTP/2 hoặc HTTP/3 **không đòi hỏi bất kỳ thay đổi nào đối với thiết kế REST API** — mọi cải tiến đều do hạ tầng server/CDN/network xử lý trong suốt."],bullets:["Safe vs. Idempotent: Mọi Safe method (`GET`, `HEAD`, `OPTIONS`) đều đương nhiên Idempotent; `DELETE` idempotent về mặt trạng thái tài nguyên (xóa xong thì tài nguyên không còn, dù lần gọi thứ 2 có thể trả `404`).","HTTP/3 (QUIC): Rất lý tưởng cho Mobile API chuyển đổi liên tục giữa Wi-Fi và 4G/5G nhờ Connection Migration, trong khi hợp đồng OpenAPI giữ nguyên 100%."]},{id:"6.2",heading:"6.2 Chuyên sâu `PATCH`: RFC 6902 (JSON Patch) vs. RFC 7396 (JSON Merge Patch)",paragraphs:["Khác với `PUT` đòi hỏi gửi lại toàn bộ biểu diễn tài nguyên (full replacement), `PATCH` cho phép cập nhật từng phần. Tuy nhiên, nếu dùng `PATCH` tùy tiện không theo chuẩn, bạn sẽ gặp hàng loạt lỗi mờ ám về xóa trường `null`, sửa phần tử mảng và mất tính idempotency. Sách phân tích chi tiết 2 chuẩn RFC chính thức cho `PATCH`:"],bullets:["**RFC 6902 — JSON Patch (`Content-Type: application/json-patch+json`):** Gửi một mảng các phép toán nguyên tử gồm `add`, `remove`, `replace`, `move`, `copy`, `test`. Mặc định **không idempotent** (ví dụ lệnh `add` vào cuối mảng `/-` chạy 2 lần sẽ chèn 2 phần tử), nhưng **có thể biến thành idempotent** bằng cách đặt trước phép toán `test` kiểm tra giá trị/phiên bản hiện tại kết hợp chỉ số mảng tường minh.","**RFC 7396 — JSON Merge Patch (`Content-Type: application/merge-patch+json`):** Gửi một object JSON chỉ chứa các trường cần đổi; **tự nhiên idempotent** và cực dễ đọc. Quy ước đặc biệt: gán giá trị `null` nghĩa là **XÓA (delete) trường đó** khỏi tài nguyên. Hạn chế cố hữu: không thể gán giá trị `null` thực sự cho một trường, và không thể sửa từng phần tử trong mảng (buộc phải gửi thay thế toàn bộ mảng)."],codeSnippet:{language:"json",title:"So sánh RFC 6902 (JSON Patch có `test` idempotent) vs. RFC 7396 (JSON Merge Patch)",code:`// 1) RFC 6902 — Content-Type: application/json-patch+json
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
}`},patternVsAntiPattern:{pattern:"Chọn RFC 7396 (Merge Patch) cho cập nhật object phẳng đơn giản, và chọn RFC 6902 (JSON Patch kèm `test`) khi cần thao tác chính xác trên mảng hoặc yêu cầu kiểm tra điều kiện lạc quan (optimistic concurrency).",antiPattern:"Dùng `PATCH` với `application/json` tự chế mà không quy định rõ ý nghĩa của giá trị `null` (xóa trường hay bỏ qua?) hoặc dùng `PUT` chỉ để sửa 1 trường duy nhất."}},{id:"6.3",heading:'6.3 6 Ràng buộc REST của Roy Fielding (2000) & Hộp chuyên đề "HATEOAS and AI"',paragraphs:["Để một kiến trúc được gọi là RESTful theo định nghĩa học thuật chuẩn mực của Roy Fielding, nó phải thỏa mãn 5 ràng buộc bắt buộc và 1 ràng buộc tùy chọn:",'Đặc biệt, sách dành hẳn hộp chuyên đề **"HATEOAS and AI"** để giải đáp câu hỏi nóng nhất năm 2025: Vì sao HATEOAS từng bị nhiều developer bỏ qua suốt 15 năm nay lại trở thành yếu tố sống còn trong kỷ nguyên AI? Câu trả lời nằm ở cách **Autonomous AI Agents** vận hành: con người có thể đọc docs và nhớ quy trình ngầm trong đầu, còn AI Agent cần API tự mô tả các đường dẫn và hành động hợp lệ tiếp theo ngay trong response để tự khám phá (self-discovery) mà không bị ảo giác (hallucinate) gọi sai endpoint.'],bullets:["1. Client-Server: Tách biệt mối quan tâm giữa giao diện người dùng (Client) và lưu trữ/xử lý dữ liệu (Server) để tiến hóa độc lập.","2. Stateless: Mọi request từ client phải chứa đầy đủ ngữ cảnh để server hiểu và xử lý (token, tham số), server không giữ session state của client giữa các request.","3. Cacheable: Response phải khai báo tường minh khả năng lưu đệm qua `Cache-Control`, `ETag` và `Last-Modified` để giảm tải server và tăng tốc độ phản hồi.","4. Uniform Interface: Ràng buộc cốt lõi làm nên bản sắc REST gồm 4 nhánh nhỏ — định danh tài nguyên (URI), thao tác qua biểu diễn (representations), thông điệp tự mô tả (self-descriptive messages), và **HATEOAS** (Hypermedia as the Engine of Application State).","5. Layered System: Client không cần biết đang nói chuyện trực tiếp với origin server hay qua chuỗi Load Balancer, API Gateway, CDN và WAF ở giữa.","6. Code on Demand (Tùy chọn): Server có thể tạm thời mở rộng chức năng client bằng cách gửi mã thực thi (như JavaScript) về chạy tại client."]},{id:"6.4",heading:"6.4 2 Mô hình Trưởng thành (RMM & Amundsen WADMM) & Lộ trình 5 Bước Nâng cấp",paragraphs:["Để định vị chính xác mức độ trưởng thành của một Web API, kiến trúc sư kết hợp hai mô hình bổ trợ nhau: **Richardson Maturity Model (RMM)** đo chiều sâu kỹ thuật giao thức HTTP, còn **Mike Amundsen’s Web API Design Maturity Model (WADMM)** đo chiều sâu tư duy thiết kế miền và trải nghiệm nghiệp vụ."],bullets:['Richardson Maturity Model (RMM): **L0** Swamp of POX (1 endpoint duy nhất gửi mọi lệnh kiểu RPC, vd `POST /api`) → **L1** Resources (tách thành nhiều URI tài nguyên nhưng vẫn dùng mỗi `POST`) → **L2** HTTP Verbs & Status Codes (dùng chuẩn `GET/POST/PUT/DELETE` và mã `200/201/404` — phần lớn API thực tế dừng ở mức "REST-ish" này) → **L3** Hypermedia Controls (HATEOAS — theo Roy Fielding, chỉ L3 mới là REST thực thụ).',"Mike Amundsen’s WADMM: **L0** Database-centric (ánh xạ thô từng bảng DB) → **L1** Object-centric (ánh xạ các class nội bộ) → **L2** Resource-centric (mô hình hóa tài nguyên miền sạch sẽ) → **L3** Affordance-centric (tập trung vào hành động nghiệp vụ và ngữ cảnh mục tiêu của người dùng/AI).","Lộ trình 5 bước nâng cấp Maturity thực dụng: (1) Đánh giá hiện trạng trên cả RMM & WADMM → (2) Xác định mức đích phù hợp bài toán & ROI (không ép mọi API nội bộ lên L3 ngay lập tức) → (3) Lập kế hoạch chuyển đổi từng pha → (4) Triển khai tăng dần (*Pha 1:* bổ sung `_links` nhẹ vào các high-traffic endpoints; *Pha 2:* deprecate dần các endpoint RPC cũ kiểu `/getOrder`) → (5) Giám sát metrics adoption & lặp lại."],caseStudyBox:"Nâng cấp Maturity an toàn: Đừng đập đi xây lại toàn bộ hệ thống từ RMM L1 lên L3 trong một đợt. Hãy ưu tiên bổ sung siêu liên kết `_links` vào các tài nguyên lưu lượng lớn nhất trước (Pha 1), đo phản hồi developer, rồi mới thu hồi dần các endpoint kiểu RPC như `POST /getOrder` (Pha 2)."}],architectWarning:'Gọi một API chỉ dừng ở RMM Level 2 là "RESTful" về mặt học thuật là chưa chính xác — đó mới là "REST-ish". Tuy nhiên, hãy nâng cấp lên Level 3 (HATEOAS) theo lộ trình có tính toán ROI thay vì áp đặt mù quáng.',recommendedLabId:3},{id:7,partNumber:2,partTitle:"Part 2: The Wizard’s Grimoire — Nền tảng REST, Mô hình miền & Contract",title:"Constructing an API Design Domain Model",vietnameseTitle:"API Modeling vs. Design, Minimal Surface (YAGNI) & Quy trình 6 Bước Magic Items Store",pages:"PDF pp. 203–241",readingMinutes:15,rfcBadges:["YAGNI","JSON Schema"],objectives:["Phân biệt rạch ròi API Modeling (tầng khái niệm/nghiệp vụ) với API Design (tầng đặc tả kỹ thuật), cùng vai trò của API Profiles và Logical vs. Physical Models.","Áp dụng kỷ luật Minimal API Surface Principle & YAGNI (lấy cảm hứng từ Adidas API Guidelines) để chống phình payload và lỗ hổng Excessive Data Exposure.","Thực hành thành thạo quy trình 6 bước DDD Domain Modeling xuyên suốt cho Magic Items Store từ thu thập Ubiquitous Language đến biên dịch OpenAPI 3.0."],summary:"Trước khi gõ từng dòng YAML OpenAPI, bạn cần một bản thiết kế mô hình miền (API Design Domain Model) vững chắc. Chương 7 tách bạch tầng Modeling khỏi tầng Design, khắc sâu nguyên lý tối giản bề mặt API (Minimal API Surface / YAGNI) và hướng dẫn từng bước quy trình 6 bước xây dựng mô hình hoàn chỉnh cho cửa hàng Magic Items Store.",sections:[{id:"7.1",heading:"7.1 API Modeling vs. API Design, API Profiles & Logical vs. Physical Models",paragraphs:["Nhiều đội nhảy thẳng từ yêu cầu nghiệp vụ sang viết OpenAPI YAML mà bỏ qua bước **API Modeling** — giống như xây nhà mà bỏ qua bản vẽ kiến trúc tổng thể. **API Modeling** hoạt động ở tầng trừu tượng cao hơn để chốt 4 trụ cột cốt lõi: *Data structures* (cấu trúc dữ liệu), *Endpoints* (ranh giới tài nguyên), *Operations* (các hành động hợp lệ) và *Relationships* (mối liên hệ và luồng chuyển trạng thái giữa tài nguyên). Sau khi mô hình đã đồng thuận, **API Design** mới chuyển hóa nó thành đặc tả kỹ thuật chi tiết (OpenAPI, headers, status codes, schema formats).","Để phục vụ nhiều phân khúc người dùng trên cùng một năng lực cốt lõi, kiến trúc sư sử dụng **API Profiles** — gói cấu hình đóng gói đồng bộ SLA, cơ chế Security và Scope dữ liệu cho từng nhóm consumer (vd Public Partner Profile vs. Internal Admin Profile). Đồng thời, luôn tách bạch **Logical Model** (ổn định theo quy luật nghiệp vụ, độc lập công nghệ) khỏi **Physical Model** (chi tiết tối ưu payload, wire format JSON/Protobuf, cấu trúc phân trang thực tế)."],bullets:["Logical Model: Bền vững qua nhiều năm vì bản chất nghiệp vụ ít đổi (vd `MagicItem`, `Order`, `Customer`).","Physical Model: Có thể tinh chỉnh để tối ưu hiệu năng truyền tải, định dạng trường hoặc chia tách schema JSON mà không làm méo mô hình nghiệp vụ lõi.","JSON Schema nhập môn: Cầu nối chuẩn hóa giúp chuyển cấu trúc thuộc tính từ Logical Model sang định nghĩa kiểu dữ liệu máy đọc được (machine-readable) ngay trước khi lắp vào OpenAPI."]},{id:"7.2",heading:"7.2 Minimal API Surface Principle & YAGNI (Adidas API Guidelines)",paragraphs:["Một trong những nguyên tắc đắt giá nhất chương 7 — lấy cảm hứng trực tiếp từ **Adidas API Guidelines** — là **Minimal API Surface Principle** kết hợp triết lý **YAGNI (You Aren’t Gonna Need It)**. Nguyên tắc này phát biểu: *chỉ phơi bày đúng những endpoints và thuộc tính thực sự cần thiết cho use case hiện tại*.","Lý do sống còn nằm ở tính bất đối xứng của vòng đời API (liên hệ trực tiếp Quy tắc 1 Non-breaking Update ở Chương 3): **thêm một trường mới sau này là non-breaking và gần như miễn phí, nhưng xóa một trường đã lỡ phơi bày là một breaking change cực kỳ đắt đỏ**. Nhồi nhét dư thừa trường dữ liệu không chỉ làm phình băng thông mà còn tạo trực tiếp lỗ hổng **Excessive Data Exposure** (lộ dữ liệu tồn kho nội bộ, thông tin nhà cung cấp)."],codeSnippet:{language:"json",title:"Minimal API Surface (4 trường cốt lõi) vs. Over-engineered Payload (Chống Excessive Data Exposure)",code:`// ✅ MINIMAL API SURFACE (Đúng nhu cầu hiển thị danh sách sản phẩm)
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
}`},patternVsAntiPattern:{pattern:"Khởi đầu với tập thuộc tính tối giản nhất thỏa mãn use case hiện tại (`id`, `name`, `price`, `url`), sẵn sàng mở rộng thêm trường optional khi xuất hiện nhu cầu thực tế được kiểm chứng.",antiPattern:'Tư duy "cứ trả hết các cột trong bảng DB lên cho chắc, nhỡ sau này frontend cần" — gây phình payload, lộ `cost_price`/`supplier` nội bộ và tự khóa tay khi cần thay đổi backend.'}},{id:"7.3",heading:"7.3 Quy trình 6 Bước DDD Domain Modeling cho Magic Items Store → OAS 3.0",paragraphs:["Chương 7 trình diễn trọn vẹn quy trình 6 bước thực chiến chuyển hóa bài toán kinh doanh **Magic Items Store** từ ý tưởng ban đầu thành bản đặc tả **OpenAPI 3.0** sạch sẽ, nhất quán:"],bullets:["Bước 1 — Thu thập Ubiquitous Language từ 5 nguồn: (a) Phỏng vấn stakeholders kinh doanh, (b) Tài liệu nghiệp vụ hiện có, (c) Quan sát quy trình vận hành hiện hữu, (d) Tham vấn Domain Experts, và (e) Phản hồi thực tế từ khách hàng/support.","Bước 2 — Xác định & ưu tiên Use Cases: Tách rạch ròi nhu cầu theo nhóm tác nhân — **Customer** (duyệt vật phẩm, lọc theo độ hiếm/loại phép, đặt hàng, theo dõi trạng thái) và **Admin** (thêm mới vật phẩm, điều chỉnh giá, cập nhật tồn kho, thu hồi vật phẩm bị cấm).","Bước 3 — Ánh xạ REST Verbs + State Machine: Gắn từng use case với HTTP method chuẩn (`GET/POST/PATCH/DELETE`) và vẽ sơ đồ máy trạng thái hợp lệ cho từng thực thể (vd Order: `pending → confirmed → shipped → delivered` hoặc `cancelled`).","Bước 4 — Định nghĩa JSON Schema: Chốt kiểu dữ liệu, định dạng (`uuid`, `date-time`), ràng buộc biên (`minimum`, `enum`) cho các đối tượng lõi (`MagicItem`, `Order`, `Money`).","Bước 5 — Mô hình hóa State Transitions: Chỉ rõ hành động nào được phép kích hoạt ở từng trạng thái để ngăn chuyển trạng thái phi pháp (vd không thể hủy đơn đã `shipped`).","Bước 6 — Biên dịch thành đặc tả OpenAPI 3.0: Lắp ráp toàn bộ paths, schemas, parameters và responses thành file OAS hoàn chỉnh sẵn sàng chạy mock server và review."],caseStudyBox:"Magic Items Store Domain Model: Qua 6 bước kỷ luật này, mọi thuật ngữ trong file OpenAPI (`potion`, `wand`, `rarity`, `enchantment_level`) khớp 100% với ngôn ngữ của chủ cửa hàng và bộ phận kho — không còn hiện tượng dịch lệch kiểu `item_tbl_v2` hay `flg_status`."}],architectWarning:'Mỗi thuộc tính bạn thêm vào API response là một lời hứa dài hạn rất khó rút lại. Khi phân vân có nên thêm một trường "phòng hờ tương lai" hay không, câu trả lời theo YAGNI và Minimal API Surface luôn là KHÔNG.',recommendedLabId:4,crossLink:{label:"Track 4 Ch.10: Database Design & Modeling",targetHash:"#/db/chapter/10"}},{id:8,partNumber:2,partTitle:"Part 2: The Wizard’s Grimoire — Nền tảng REST, Mô hình miền & Contract",title:"Designing and Managing Effective API Contracts",vietnameseTitle:"5 Trụ cột API Contract, SLA4OAI 1.0, Tuân thủ Pháp lý & SSOT CI/CD Repo",pages:"PDF pp. 242–279",readingMinutes:15,rfcBadges:["SLA4OAI 1.0","GDPR/PCI"],diagram:"api-4gate-cicd",objectives:["Nắm vững 5 thành phần cấu thành một API Contract hoàn chỉnh (từ kỹ thuật đến SLA và pháp lý) cùng cách mở rộng bằng `x-` OpenAPI Extensions.","Dùng các số liệu thực chứng từ Postman 2023 và bài học từ Netflix, Stripe, Shopify, Back Market để thuyết phục tổ chức đầu tư vào Contract-First.","Khai báo cam kết dịch vụ chuẩn máy đọc được bằng SLA4OAI 1.0.0 (`base/free/pro`, `429 Too Many Requests`) và tích hợp yêu cầu GDPR/HIPAA/PCI DSS.","Giải quyết tận gốc bài toán API Sprawl bằng mô hình Single Source of API Truth (SSOT) trên Central API Design Repository kết hợp GitHub Actions (Spectral + Prism)."],summary:"Một file OpenAPI chỉ mô tả mỗi URL và JSON là chưa đủ để trở thành bản hợp đồng doanh nghiệp thực thụ. Chương 8 mở rộng khái niệm API Contract ra đủ 5 trụ cột (bao gồm SLA4OAI và tuân thủ pháp lý GDPR/PCI DSS), chứng minh ROI bằng số liệu thực tế và thiết lập quy trình quản trị tập trung SSOT tự động hóa bằng CI/CD để xóa sổ API Sprawl.",sections:[{id:"8.1",heading:"8.1 5 Thành phần của API Contract, `x-` Extensions & Tác động Kinh doanh (Postman 2023)",paragraphs:["API Contract là bản cam kết chính thức giữa nhà cung cấp (Provider) và người tiêu thụ (Consumer). Thay vì chỉ dừng ở đặc tả kỹ thuật, một API Contract cấp doanh nghiệp gồm trọn vẹn **5 trụ cột**: (1) **Endpoints** (đường dẫn, HTTP methods, parameters); (2) **Data Models / Schemas** (cấu trúc payload & ràng buộc kiểm định); (3) **Security** (cơ chế xác thực, scopes, mã hóa); (4) **Business Commitments** (SLA uptime, gói cước Plans, rate limits, quotas); và (5) **Legal / Compliance** (điều khoản sử dụng, bản quyền, tuân thủ quy định bảo vệ dữ liệu).","Khi cần bổ sung siêu dữ liệu đặc thù doanh nghiệp mà đặc tả OpenAPI lõi chưa có (như mã chủ sở hữu team, phân loại độ nhạy dữ liệu PII, hoặc cấu hình SLA/Gateway), OpenAPI hỗ trợ cơ chế mở rộng chính thức thông qua **Specification Extensions bắt đầu bằng tiền tố `x-`** (vd `x-owner-team`, `x-data-classification`, `x-sla`)."],bullets:["Số liệu thực chứng từ báo cáo **Postman State of the API 2023** khi tổ chức áp dụng chuẩn mực API Contract-First:","**+70%** tốc độ đưa sản phẩm ra thị trường (Time-to-Market — TTM) nhờ phát triển song song frontend/backend.","**-65%** sự cố phát sinh trên môi trường production nhờ chặn lệch hợp đồng ngay từ trước khi deploy.","**-55%** sự cố bảo mật nhờ áp dụng kiểm tra security schema và policy-as-code đồng bộ.","**-60%** thời gian onboarding lập trình viên mới nhờ tài liệu luôn chính xác tuyệt đối với runtime."],caseStudyBox:"Thực chứng doanh nghiệp đầu ngành: Netflix, Stripe, Shopify, Twilio, Adidas, Spotify và Back Market đều đặt API Contracts làm xương sống cho quy mô kỹ thuật của mình — giúp hàng trăm nhóm kỹ sư độc lập phát hành thay đổi mỗi ngày mà không phá vỡ trải nghiệm đối tác toàn cầu."},{id:"8.2",heading:"8.2 Cam kết Kinh doanh với SLA4OAI 1.0.0 & Ràng buộc Pháp lý (GDPR, HIPAA, PCI DSS)",paragraphs:["Thay vì viết các cam kết hạn mức gọi API nằm rời rạc trong hợp đồng PDF khiến API Gateway phải cấu hình tay đầy sai sót, chuẩn mở **SLA4OAI 1.0.0** (Service Level Agreement for OpenAPI) cho phép định nghĩa các gói `base`, `free`, `pro` (kèm rate limits, quotas, chi phí và chính sách phản hồi **`429 Too Many Requests`**) dưới dạng YAML máy đọc được, gắn trực tiếp cạnh đặc tả OpenAPI.","Ở trụ cột thứ 5 — **Legal & Compliance** — API Contract phải phản ánh rõ các rào cản pháp lý ngành dọc ngay trong thiết kế: **GDPR** (quyền được lãng quên, tối thiểu hóa dữ liệu cá nhân PII tại châu Âu), **HIPAA** (bảo vệ dữ liệu sức khỏe PHI tại Mỹ), **PCI DSS** (không bao giờ lưu/log số thẻ thanh toán thô trong URL hay response) và liên kết tường minh trường `info.termsOfService` trỏ tới điều khoản pháp lý chính thức."],codeSnippet:{language:"yaml",title:"Khai báo gói dịch vụ chuẩn SLA4OAI 1.0.0 (base / free / pro & 429)",code:`sla: 1.0.0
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
# Khi vượt rate/quota → API Gateway tự động trả HTTP 429 Too Many Requests + Retry-After`}},{id:"8.3",heading:"8.3 Xóa sổ API Sprawl bằng SSOT Central API Design Repo & GitHub Actions CI/CD",paragraphs:["Cách bền vững nhất để trị tận gốc căn bệnh API Sprawl (đã phân tích ở Chương 1) là thiết lập một **Central API Design Repository** đóng vai trò **Single Source of API Truth (SSOT)** cho toàn tổ chức. Mọi thay đổi hợp đồng API bắt buộc đi qua quy trình Pull Request có review chéo (API Guild / Architecture Review) giống hệt quy trình quản lý mã nguồn.","Kết hợp với **GitHub Actions CI/CD**, ngay khi một Pull Request chỉnh sửa file OpenAPI được mở, pipeline tự động thực thi chuỗi kiểm định và phát hành hoàn toàn khép kín: chạy **Spectral** để lint tuân thủ style guide tổ chức, dựng **Stoplight Prism** để cung cấp mock server & kiểm tra contract validation, sau đó tự động sinh tài liệu cập nhật lên API Portal và đồng bộ cấu hình provisioning (routes, rate limits từ SLA4OAI) thẳng lên API Gateway."],codeSnippet:{language:"yaml",title:"GitHub Actions CI/CD cho Central API Design Repository (Spectral + Prism)",code:`name: API Contract Governance Pipeline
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
          curl -f http://localhost:4010/products`},patternVsAntiPattern:{pattern:"Quản lý tập trung mọi file OpenAPI + SLA4OAI trong Central API Design Repository làm SSOT, tự động hóa Spectral linting, Prism mocking, portal publishing và API Gateway provisioning qua GitOps CI/CD.",antiPattern:"Để mỗi đội tự cất file Swagger rời rạc trong từng repo backend hoặc Wiki Confluence, cấu hình rate limit bằng tay trên màn hình Gateway dẫn tới lệch pha giữa docs, code và vận hành."}}],architectWarning:"Một hợp đồng API không được tự động kiểm định trong CI/CD sẽ trở nên lỗi thời chỉ sau vài tuần. Hãy biến API Style Guide và SLA4OAI thành mã kiểm định tự động (Policy-as-Code) tại Central API Design Repo.",recommendedLabId:4}],e=[{id:9,partNumber:3,partTitle:"Part 3: The Archmage’s Circle — OpenAPI 3.1, JSON Schema, Hypermedia & Change Management",title:"Understanding the OpenAPI Specification",vietnameseTitle:"Giải phẫu OpenAPI 3.1, Arazzo 2024, Parameters, Responses, Security & Components",pages:"PDF pp. 282–312",readingMinutes:16,rfcBadges:["OAS 3.1","Arazzo 2024","OAuth 2.0"],objectives:["Phân biệt chính xác OpenAPI (chuẩn đặc tả) với Swagger (bộ công cụ) và nắm bước nhảy lịch sử của OAS 3.1 (tương thích 100% JSON Schema 2020-12).","Làm chủ trọn vẹn 6 Top-level Objects (`openapi`, `info`, `servers`, `paths`, `components`, `security`) cùng chuẩn Arazzo Specification 2024 cho multi-step workflows.","Thiết kế chuẩn xác `parameters` (`deepObject`/`explode`), `requestBody` (5 lợi ích của `examples`), và `responses` (tránh bẫy `Content-Type` trong `headers` và tránh lạm dụng `default`).","Cấu hình đúng logic bảo mật OR/AND trong `security` (ưu tiên `oauth2`) và tái sử dụng DRY qua 9 nhóm `components` với `$ref`."],summary:"Chương 9 giải phẫu tỉ mỉ từng khối cấu trúc của OpenAPI Specification 3.1 (OAS 3.1) — ngôn ngữ chung toàn cầu của thiết kế RESTful API. Bạn sẽ nắm vững mọi chi tiết tinh tế từ cách serialize query object phức tạp, quy tắc bỏ qua `Content-Type` trong response headers, logic xác thực OR/AND, đến 9 nhóm `components` giúp bản đặc tả luôn gọn sạch và dễ mở rộng.",sections:[{id:"9.1",heading:"9.1 Tiến hóa Swagger → OAS 3.1, 6 Top-level Objects & Arazzo Specification (2024)",paragraphs:["Ra đời năm 2011 với tên gọi **Swagger**, đặc tả này được trao tặng cho **OpenAPI Initiative (OAI)** thuộc Linux Foundation năm 2015, tiến hóa qua **OAS 3.0 (2017)** và đạt cột mốc đột phá ở **OAS 3.1 (2021)** khi đạt tương thích 100% với **JSON Schema Draft 2020-12** (loại bỏ hoàn toàn sự lệch pha giữa `nullable` của OAS 3.0 với JSON Schema gốc). Cần phân biệt rạch ròi: **OpenAPI** là bộ chuẩn đặc tả (*specification*), còn **Swagger** là thương hiệu bộ công cụ (*tooling*: SwaggerUI, Swagger Editor, Swagger Codegen).","Mọi tài liệu OAS 3.1 xoay quanh **6 đối tượng cấp cao (Top-level Objects)**: `openapi` (phiên bản spec, vd `3.1.0`), `info` (`title`, `version`, `summary`, `description` hỗ trợ Markdown, `termsOfService`, `contact`, `license`), `servers` (hỗ trợ *server variables* cho `dev`/`staging`/`prod`), `paths`, `components` và `security`.","Khi thiết kế `paths`, hãy bám sát quy ước: dùng danh từ số nhiều (`/magic-items`), không có dấu gạch chéo cuối (*no trailing slash*), gắn `operationId` duy nhất toàn file (để SDK generator sinh tên hàm sạch) và phân nhóm bằng `tags`. Khi nghiệp vụ đòi hỏi xâu chuỗi nhiều API calls nối tiếp nhau (như tạo giỏ hàng → áp mã giảm giá → thanh toán), OAI đã phát hành **Arazzo Specification (2024)** chuyên mô tả các multi-step workflows độc lập ngay bên cạnh OpenAPI."],bullets:["Server Variables: Cho phép khai báo `https://{env}.magicstore.io/api` với `enum: [dev, staging, prod]` tránh lặp lại nhiều URL cứng.","Arazzo Specification (2024): Chuẩn đặc tả workflow đa bước của OAI giúp mô hình hóa trình tự gọi endpoint, truyền output bước trước làm input bước sau và kiểm thử kịch bản nghiệp vụ đầu-cuối."]},{id:"9.2",heading:"9.2 Parameters (`deepObject`/`explode`), `requestBody` (5 Lợi ích `examples`) & `responses`",paragraphs:["OpenAPI định nghĩa 4 vị trí truyền tham số trong `parameters`: `path` (**bắt buộc luôn phải có `required: true`**), `query`, `header` và `cookie`. Với các bộ lọc object/array phức tạp trên query string (vd `?filter[rarity]=legendary&filter[min_price]=100`), hãy dùng cặp cấu hình `style: deepObject` kèm `explode: true` để đặc tả chính xác cách serialize.",'Với `requestBody`, OAS hỗ trợ đồng thời nhiều định dạng (`application/json`, `application/xml`, `multipart/form-data`). Sách nhấn mạnh **5 lợi ích cốt lõi của việc cung cấp `examples` thực tế**: (1) Trực quan hóa sự khác biệt nghiệp vụ (như phân biệt *"Wand of Fireballs"* vs. *"Staff of Fireballs"*), (2) Nuôi trực tiếp Mock Servers trả về dữ liệu sống động thay vì chuỗi `"string"` vô nghĩa, (3) Làm tài liệu tự minh họa giúp giảm câu hỏi support, (4) Giảm mạnh lỗi tích hợp ở phía client, và (5) Làm dữ liệu hạt giống cho kiểm thử tự động.',"Ở mục `responses`, `description` (hỗ trợ Markdown) là trường bắt buộc; `content` áp dụng quy tắc *specific media type thắng wildcard* (`application/problem+json` ưu tiên hơn `*/*`); và `links` dùng khai báo quan hệ hypermedia. **Lưu ý cực quan trọng từ đặc tả OAS:** nếu bạn khai báo header `Content-Type` bên trong `responses.<code >.headers`, trình phân tích OpenAPI **sẽ bỏ qua nó hoàn toàn** vì `Content-Type` luôn được quyết định tự động bởi key bên trong `content`!"],patternVsAntiPattern:{pattern:"Khai báo tường minh từng mã lỗi có thể xảy ra (`400`, `401`, `403`, `404`, `409`, `429`, `500`) kèm schema `Problem` và cung cấp `examples` sát nghiệp vụ thực tế.",antiPattern:"Lạm dụng duy nhất một nhánh `default` response mơ hồ để gom mọi mã lỗi, hoặc khai báo nhầm `Content-Type` vào mục `headers` khiến công cụ sinh code và linter bỏ qua."}},{id:"9.3",heading:"9.3 Bảo mật `security` (OR/AND Scopes, OAuth 2.0) & 9 Nhóm `components` với `$ref`",paragraphs:["Cơ chế `security` trong OAS hoạt động ở cả cấp toàn cục (Global) lẫn ghi đè ở cấp từng thao tác (Operation-level). Một mẹo thiết yếu: để mở công khai một endpoint (như `GET /health` hoặc `POST /auth/login`) trong một API có Global Security, hãy gán `security: []` ngay tại operation đó.","Hiểu đúng đại số Boolean của mảng `security` giúp tránh lỗ hổng phân quyền chết người: **nhiều phần tử trong mảng = logic OR** (chỉ cần thỏa 1 cơ chế xác thực); **nhiều scheme hoặc nhiều scopes trong cùng 1 object = logic AND** (phải thỏa đồng thời tất cả). Trong 4 Security Schemes chính thức (`apiKey`, `http` gồm Basic/Bearer JWT, `oauth2` và `openIdConnect`), các tác giả **khuyên dùng `oauth2` nhất** cho API thương mại vì hỗ trợ phân quyền hạt mịn (fine-grained scopes) và ủy quyền an toàn (delegation).","Để loại bỏ sao chép lặp lại (DRY), mọi định nghĩa dùng chung được tổ chức gọn vào **9 nhóm `components`**: `schemas`, `responses`, `parameters`, `examples`, `requestBodies`, `headers`, `securitySchemes`, `links`, và `callbacks` — liên kết linh hoạt bằng local `$ref` (`#/components/schemas/MagicItem`) hoặc external `$ref` (`./schemas/problem.yaml`)."],codeSnippet:{language:"yaml",title:"OAS 3.1: Logic OR/AND trong `security`, `deepObject` filter & tái sử dụng `$ref`",code:`openapi: 3.1.0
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
          description: Tạo vật phẩm thành công`}}],architectWarning:"Cẩn thận lỗi thụt lề YAML trong mảng `security`: viết 2 scheme trên 2 dòng gạch đầu dòng `-` là logic OR (chỉ cần 1 trong 2), còn viết trong cùng 1 object mới là logic AND. Nhầm lẫn này từng tạo ra lỗ hổng vượt quyền nghiêm trọng trên production.",recommendedLabId:5},{id:10,partNumber:3,partTitle:"Part 3: The Archmage’s Circle — OpenAPI 3.1, JSON Schema, Hypermedia & Change Management",title:"OpenAPI as a Contract: Best Practices and Implementation",vietnameseTitle:"Executable Contract, Shift-Left 4-Gate CI/CD, RFC 9457, Pagination & Async 202/303",pages:"PDF pp. 313–370",readingMinutes:18,rfcBadges:["RFC 9457","HTTP 202/303","OPA Rego"],diagram:"api-async-202-303",objectives:["Biến OpenAPI thành Executable Contract dịch trực tiếp quy tắc nghiệp vụ thành ràng buộc kiểm định (`enum`, `multipleOf`, `409 Conflict`) và làm chủ 6 nhóm OAS Tooling.","Xây dựng pipeline Shift-Left 4-Gate CI/CD (`spectral lint` → `openapi-changes` → `prism validate` → `schemathesis`) cùng chuẩn Naming & Modularization đa file.","Triển khai chuẩn công nghiệp cho Error Handling (`RFC 9457` `application/problem+json`), Pagination (Offset vs. Cursor), và nhận diện Anti-pattern Bulk Operations.","Thiết kế trọn vẹn tác vụ bất đồng bộ dài hạn (`202 Accepted` + `Location` + `Retry-After` → `303 See Other`, idempotency, cancellation, OAS `callbacks` & `webhooks`)."],summary:"Chương 10 — chương kỹ thuật dài và giàu mẫu thiết kế nhất cuốn sách (58 trang) — biến đặc tả OpenAPI tĩnh thành một hợp đồng sống có khả năng thực thi (Executable Contract). Từ pipeline kiểm định tự động 4 cổng, chuẩn hóa lỗi RFC 9457, phân trang tốc độ cao Cursor-based cho đến giao thức tác vụ bất đồng bộ HTTP 202/303 và webhooks, đây là cẩm nang thực chiến không thể thiếu của mọi API Architect.",sections:[{id:"10.1",heading:"10.1 Executable Contract, 6 Nhóm OAS Tooling & Shift-Left 4-Gate CI/CD Pipeline",paragraphs:["Một đặc tả OpenAPI chỉ thực sự phát huy uy lực khi trở thành **Executable Contract**: mọi quy tắc nghiệp vụ được dịch thẳng thành ràng buộc máy kiểm chứng được — ví dụ dùng `enum` khóa trạng thái hợp lệ, dùng `multipleOf: 0.01` để chặn sai số tiền tệ vượt quá 2 chữ số thập phân, và định nghĩa rõ `409 Conflict` cho lỗi nghiệp vụ `OutOfStockError`.","Hệ sinh thái công cụ vận hành quanh OAS chia thành **6 nhóm**: (1) *Docs Generators* (SwaggerUI, Redoc, GitBook); (2) *Mock Servers* (Stoplight Prism, Microcks, WireMock); (3) *Validators & Policy-as-Code* (**Spectral**, **Open Policy Agent — OPA / Rego**); (4) *Code Generators* (Client SDKs & Server Stubs); (5) *API Gateway Config Tools*; và (6) *Contract & Fuzz Testing* (Prism, **Schemathesis** — property-based fuzz testing tự sinh hàng trăm kịch bản edge case để bóc lỗi `5xx`)."],bullets:["Pipeline **Shift-Left 4-Gate CI/CD** trên GitHub Actions (chặn lỗi ngay trước khi merge):","**Gate 1 (`spectral lint`):** Kiểm tra tự động chuẩn thiết kế, quy ước đặt tên và chính sách bảo mật (kết hợp OPA Rego cho policy doanh nghiệp phức tạp).","**Gate 2 (`openapi-changes`):** Quét diff giữa nhánh PR và `main`, lập tức chặn nếu phát hiện bất kỳ breaking change ngoài kế hoạch nào.","**Gate 3 (`prism validate`):** Chạy proxy/mock xác thực 100% request và response của backend khớp đúng schema contract.","**Gate 4 (`schemathesis --checks all`):** Thực hiện fuzz testing tự động phát hiện dữ liệu biên, vi phạm schema và lỗi crash server `5xx`.","Chuẩn Naming Conventions & Modularization đa file: `camelCase` cho `operationId`; `snake_case` cho parameters & JSON properties; `PascalCase` cho component schemas; danh từ số nhiều `kebab-case` cho URL paths (`/magic-items`); gắn `readOnly: true` cho trường server sinh (`id`, `created_at`). Tách spec lớn thành các file modular (`paths/`, `schemas/`, `responses/`) để tránh file YAML hàng nghìn dòng gây merge conflict."],codeSnippet:{language:"bash",title:"Shift-Left 4-Gate CI/CD Commands (Spectral → openapi-changes → Prism → Schemathesis)",code:`# Gate 1: Style guide & Policy linting
spectral lint openapi/root.yaml --ruleset .spectral.yaml

# Gate 2: Breaking change detection
openapi-changes summary origin/main:openapi/root.yaml openapi/root.yaml

# Gate 3: Contract validation proxy
prism proxy openapi/root.yaml http://localhost:8080 --errors

# Gate 4: Property-based fuzz testing tìm edge cases & lỗi 5xx
schemathesis run openapi/root.yaml --base-url http://localhost:8080 --checks all`}},{id:"10.2",heading:"10.2 Chuẩn hóa Lỗi `RFC 9457` (`application/problem+json`), Pagination & Anti-pattern Bulk",paragraphs:["Thay vì mỗi microservice tự sáng tác một cấu trúc JSON lỗi khác nhau (`{error}`, `{msg}`, `{err_code}`), chuẩn công nghiệp **`RFC 9457`** (cập nhật thay thế `RFC 7807`) quy định định dạng **Problem Details for HTTP APIs** với media type **`application/problem+json`**, gồm 5 trường chuẩn (`type` dạng URI định danh loại lỗi, `title`, `status`, `detail`, `instance`) cộng các trường mở rộng (extension members) đặc thù miền như `available_stock` hay `invalid_params`.","Về **Pagination**, sách so sánh sắc bén hai chiến lược: **Offset-based** (`limit` & `offset` — đơn giản, hỗ trợ nhảy trực tiếp tới trang bất kỳ nhưng hiệu năng suy giảm mạnh `O(N)` khi offset lớn và dễ bỏ sót/trùng dòng khi dữ liệu đang thêm/xóa liên tục) vs. **Cursor-based** (con trỏ mã hóa opaque — hiệu năng ổn định `O(1)` nhờ index, không bao giờ lệch bản ghi trên tập dữ liệu lớn/real-time), kết hợp các tham số Filtering & Sorting định nghĩa dùng lại trong `components/parameters`."],codeSnippet:{language:"json",title:"HTTP 409 Conflict chuẩn RFC 9457 (Content-Type: application/problem+json)",code:`{
  "type": "https://api.magicstore.io/problems/out-of-stock",
  "title": "Magic item out of stock",
  "status": 409,
  "detail": "Requested 5 units of 'Wand of Fireballs', but only 2 remain in vault.",
  "instance": "/orders/ord_88912",
  "item_id": "wand-001",
  "requested_quantity": 5,
  "available_quantity": 2
}`},patternVsAntiPattern:{pattern:"Dùng `RFC 9457` đồng nhất cho mọi lỗi `4xx`/`5xx`, chọn Cursor-based pagination cho danh sách biến động lớn, và xử lý từng resource độc lập hoặc qua Async Job có theo dõi trạng thái rõ ràng.",antiPattern:"**Bulk Operations tùy tiện (`POST /items/bulk-update`):** Phá vỡ HTTP semantics (trả `200` hay `207` khi 3 phần tử thành công, 2 phần tử lỗi?), làm phức tạp hóa partial failure, rollback, idempotency và vượt mặt cơ chế rate limiting/quota."}},{id:"10.3",heading:"10.3 Long-running Asynchronous Operations (`202` + `303`), `callbacks` & `webhooks`",paragraphs:["Với các tác vụ nặng tốn nhiều giây hoặc phút (như tổng hợp báo cáo kho phép thuật, xuất hóa đơn hàng loạt, gọi mô hình AI phân tích), tuyệt đối không giữ kết nối HTTP mở chờ đồng bộ gây timeout và nghẽn thread pool. Mẫu chuẩn RESTful cho Long-running Async Operation vận hành theo chuỗi trạng thái cực kỳ rạch ròi:","Để loại bỏ hoàn toàn gánh nặng polling liên tục từ phía client, OpenAPI 3.1 hỗ trợ hai cơ chế đẩy thông báo chủ động: **`callbacks`** (gắn với một operation cụ thể — client gửi URL nhận thông báo trong request, OAS trích xuất bằng runtime expression như `{$request.body#/callbackUrl}`) và **`webhooks`** (đối tượng top-level mới từ OAS 3.1 dùng cho các sự kiện đăng ký sẵn ở cấp hệ thống như `order.fulfilled`)."],bullets:["Bước 1 — Khởi tạo: Client gửi `POST /exports` (kèm `Idempotency-Key` chống chạy trùng) → Server lập tức trả **`202 Accepted`** kèm header **`Location: /export-jobs/job_77`** và **`Retry-After: 5`** (gợi ý chu kỳ poll).","Bước 2 — Theo dõi & Hủy: Client gọi `GET /export-jobs/job_77` nhận trạng thái `pending`/`processing` (kèm `progress` %); nếu muốn hủy có thể gửi `DELETE /export-jobs/job_77` (cancellation support).","Bước 3 — Hoàn tất chuyển hướng: Khi job xong, `GET /export-jobs/job_77` trả **`303 See Other`** kèm header `Location: /exports/exp_991` dẫn thẳng client sang tài nguyên kết quả cuối cùng."],codeSnippet:{language:"yaml",title:"Khai báo Async 202 Accepted kèm OAS `callbacks` (runtime expression) & `webhooks`",code:`paths:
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
                  description: Client xác nhận đã nhận callback`}}],architectWarning:"Đừng bao giờ thiết kế endpoint Bulk Operations ad hoc trả `200 OK` bọc danh sách lỗi ẩn bên trong, và đừng quên gắn `Retry-After` cùng `Idempotency-Key` cho mọi Async `202 Accepted` để tránh bão retry làm sập server.",recommendedLabId:6},{id:11,partNumber:3,partTitle:"Part 3: The Archmage’s Circle — OpenAPI 3.1, JSON Schema, Hypermedia & Change Management",title:"Using JSON Schema to Define Your Object Models",vietnameseTitle:"JSON Schema 2020-12, Composition, Conditional, AJV CLI & Chống Recursive DoS",pages:"PDF pp. 371–408",readingMinutes:15,rfcBadges:["JSON Schema 2020-12","AJV CLI"],objectives:["Hiểu bản chất Open-world của JSON Schema (khác biệt cốt lõi với XML Schema) và sự hợp nhất 100% cùng OpenAPI từ phiên bản OAS 3.1.0.","Vận dụng thành thạo 7 kiểu dữ liệu, Schema Composition (`allOf`/`anyOf`/`oneOf`/`not`), ràng buộc động `if/then/else`, `$ref` và JSON Hyper-Schema.","Thiết kế tiến hóa schema tương thích ngược và tự động hóa kiểm định trong CI/CD bằng AJV CLI (`--spec=draft2020`).","Tối ưu hiệu năng validation và phòng thủ bảo mật toàn diện (chống SQLi/XSS, kiểm soát `additionalProperties: false`, đặc biệt chặn Recursive Schema DoS)."],summary:"Chương 11 đi sâu vào động cơ xác thực dữ liệu đứng sau OpenAPI 3.1: JSON Schema Draft 2020-12. Ngoài kỹ thuật mô hình hóa đối tượng phức tạp với Composition và Conditional validation, chương sách nhấn mạnh hai khía cạnh thực chiến sống còn trong hệ thống chịu tải cao: hiệu năng thực thi validator và bảo vệ API khỏi các đòn tấn công ReDoS / Recursive Schema DoS.",sections:[{id:"11.1",heading:"11.1 Bản chất Open-world, Tương thích OAS 3.1.0 & 7 Kiểu Dữ liệu Cốt lõi",paragraphs:["Khác với XML Schema (XSD) vốn mang triết lý *closed-world* (mọi thẻ không khai báo trước đều bị từ chối mặc định), **JSON Schema** được xây dựng theo triết lý **open-world**: một object hợp lệ vẫn được phép chứa thêm các thuộc tính mở rộng trừ khi bạn chủ động khóa bằng `additionalProperties: false`. Triết lý mở này khớp hoàn hảo với Postel’s Law giúp API dễ tiến hóa tương thích ngược.",'Kể từ **OpenAPI 3.1.0**, OAS không còn duy trì một "biến thể rút gọn" riêng mà đạt **tương thích 100% với JSON Schema Draft 2020-12**. Điều này mở khóa toàn bộ sức mạnh gốc như khai báo trường có thể null bằng mảng kiểu `"type": ["string", "null"]` thay vì từ khóa chắp vá `nullable: true` của OAS 3.0.'],bullets:["7 kiểu dữ liệu chuẩn & keywords thiết yếu: `string` (`minLength`, `maxLength`, `format` như `uuid`/`email`/`date-time`, `pattern` regex); `number` & `integer` (`minimum`, `maximum`, `exclusiveMinimum`, `multipleOf`); `boolean`; `array` (`items`, `minItems`, `maxItems`, `uniqueItems: true`); `object` (`properties`, `required`, `additionalProperties`); và `null`.",'Khai báo Nullable chuẩn 2020-12: `"type": ["string", "null"]` chuẩn hóa hoàn toàn giữa OpenAPI validator, code generator và thư viện phía runtime.']},{id:"11.2",heading:"11.2 Schema Composition (`allOf`/`anyOf`/`oneOf`/`not`), `if/then/else` & JSON Hyper-Schema",paragraphs:["Để mô hình hóa các quy tắc miền tinh vi mà không sao chép schema, JSON Schema cung cấp bộ tứ toán tử **Composition** kết hợp ràng buộc điều kiện động **`if` / `then` / `else`** và tái sử dụng qua **`$ref`**:","Ngoài xác thực dữ liệu thuần túy, **JSON Hyper-Schema** mở rộng JSON Schema với từ khóa `links` (các *Link Description Objects — LDOs*) và *dynamic URI templates* (vd `/orders/{order_id}`), cho phép mô tả luôn cả khả năng điều hướng hypermedia ngay bên trong định nghĩa mô hình dữ liệu."],bullets:["`allOf` (AND): Dữ liệu phải thỏa mãn TẤT CẢ schema con — thường dùng cho kế thừa/gộp schema cơ sở (`BaseEntity` + `MagicItem`).","`anyOf` (OR): Dữ liệu phải khớp ÍT NHẤT 1 schema trong danh sách.","`oneOf` (XOR): Dữ liệu phải khớp DUY NHẤT 1 schema — lý tưởng cho polymorphic payment methods (Thẻ tín dụng HOẶC Chuyển khoản HOẶC Ví phép thuật).","`not` (NOT): Phủ định — dữ liệu không được phép khớp schema chỉ định.",'`if` / `then` / `else`: Xác thực có điều kiện tại runtime — vd nếu `item_type` là `"potion"` thì bắt buộc có trường `expiration_date` và `dosage_ml`.'],codeSnippet:{language:"json",title:"JSON Schema 2020-12: Conditional `if/then/else` & Nullable chuẩn OAS 3.1",code:`{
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
}`}},{id:"11.3",heading:"11.3 Tiến hóa Tương thích ngược, CI/CD AJV CLI & Hiệu năng / Bảo mật (Chống Recursive DoS)",paragraphs:["Để bảo vệ hợp đồng dữ liệu xuyên suốt vòng đời, hãy phân biệt rõ thay đổi tương thích ngược (thêm trường optional mới, nới lỏng `maxLength`, thêm giá trị mới vào response enum một cách thận trọng) với breaking changes (đổi `type`, thêm trường vào `required` của request, thu hẹp khoảng biên). Tích hợp **AJV CLI** trực tiếp vào CI/CD để biên dịch và kiểm định hàng loạt fixture mẫu với cờ `--spec=draft2020`.","Về **Hiệu năng**, tránh biên dịch lại schema trên mỗi HTTP request — hãy *compile & cache schema một lần duy nhất khi khởi động ứng dụng*, sử dụng streaming validation cho payload khổng lồ, giữ biểu thức regex đơn giản để tránh **ReDoS** (Regular Expression Denial of Service), cân bằng giữa strict validation (giao dịch tài chính) và relaxed validation (metadata phụ), và thận trọng với chi phí kiểm tra đa nhánh của `anyOf`/`oneOf` lồng sâu.",'Về **Bảo mật**, JSON Schema là tuyến phòng thủ đầu tiên chặn SQL Injection và XSS thông qua whitelist `pattern` + `minLength`/`maxLength` + `format` cùng giới hạn biên số học chặt chẽ. Khi cân nhắc `additionalProperties: false`, hãy nhớ sự đánh đổi: nó chặn mass assignment tốt cho request input, nhưng trên response hoặc phía client có thể phá vỡ khả năng tiến hóa open-world. **Cảnh báo bảo mật cực quan trọng:** tuyệt đối tránh thiết kế **recursive schemas không giới hạn chiều sâu** (vd danh mục lồng danh mục con tự tham chiếu `$ref: "#"` vô hạn) vì kẻ tấn công chỉ cần gửi payload JSON lồng 10.000 cấp để gây **Recursive Schema DoS** (tràn stack / treo CPU) — luôn áp đặt giới hạn *max nesting depth* rõ ràng!'],codeSnippet:{language:"bash",title:"Tích hợp AJV CLI kiểm định JSON Schema Draft 2020-12 trong CI/CD",code:`# 1. Kiểm tra cú pháp & biên dịch schema theo chuẩn Draft 2020-12
npx ajv compile --spec=draft2020 -s schemas/magic-item.schema.json -c ajv-formats

# 2. Xác thực bộ payload mẫu (fixtures) chống regression khi tiến hóa schema
npx ajv validate --spec=draft2020 -c ajv-formats \\
  -s schemas/magic-item.schema.json \\
  -d "tests/fixtures/valid-*.json"`},patternVsAntiPattern:{pattern:"Compile & cache JSON Schema một lần lúc boot, dùng regex đơn giản tuyến tính, khóa `additionalProperties: false` có chọn lọc cho request nhạy cảm và giới hạn chặt độ sâu đệ quy (max nesting depth).",antiPattern:"Cho phép `$ref` tự đệ quy không giới hạn độ sâu hoặc dùng regex backtracking phức tạp (`(a+)+$`) khiến một request vài KB đủ làm treo toàn bộ server vì Recursive DoS / ReDoS."}}],architectWarning:"Một schema có `$ref` đệ quy vô hạn hoặc regex chứa catastrophic backtracking là quả bom nổ chậm DoS ngay trước tầng ứng dụng. Luôn giới hạn max nesting depth và kiểm thử schema bằng AJV CLI trong CI/CD.",recommendedLabId:7},{id:12,partNumber:3,partTitle:"Part 3: The Archmage’s Circle — OpenAPI 3.1, JSON Schema, Hypermedia & Change Management",title:"Don’t Hate Your Hypermedia: Creating APIs for Humans and AIs",vietnameseTitle:"True Hypermedia (RMM L3), HAL/JSON-LD/Siren/JSON:API & AI-Navigable APIs cho LLMs",pages:"PDF pp. 409–443",readingMinutes:17,rfcBadges:["HAL","JSON-LD","Siren","JSON:API","HAL-FORMS"],diagram:"api-ai-hypermedia",objectives:['Phân biệt True Hypermedia (RMM L3) với API "REST-ish" (RMM L2) qua 3 câu hỏi kiểm tra, quy trình 4 bước và chuẩn IANA Link Relations.',"Mô hình hóa State Transitions (`brewing → ready`) và Context-Sensitive Actions theo quyền & tồn kho, so sánh 4 định dạng HAL, JSON-LD, Siren và JSON:API.",'Triển khai từng bước không phá vỡ bằng chiến lược "Hypermedia-lite" và Vendor Media Type Content Negotiation.',"Làm chủ thiết kế AI-Navigable APIs năm 2025 cho LLMs & AI Agents (root `/`, `/schema`, progressive disclosure, `_actions`, HAL-FORMS `_templates`, và so sánh Arazzo vs. Hypermedia)."],summary:"Chương điểm nhấn đột phá nhất của ấn bản tháng 9/2025: giải oan cho HATEOAS và chứng minh vì sao Hypermedia đang hồi sinh mạnh mẽ trở thành chuẩn giao tiếp tự nhiên nhất cho kỷ nguyên Autonomous AI Agents và LLMs. Bạn sẽ biết cách áp dụng Hypermedia thực dụng theo từng bước mà không cần viết lại cả hệ thống.",sections:[{id:"12.1",heading:'12.1 True Hypermedia (RMM L3) vs. "REST-ish" (L2), IANA Link Relations & State Transitions',paragraphs:['Hầu hết các API được gọi là REST hiện nay thực chất chỉ là **"REST-ish" (RMM L2)**: client phải đọc tài liệu tĩnh rồi tự ghép nối (hardcode) từng URL theo kiểu `/orders/${id}/cancel`. Với **True Hypermedia (RMM L3)**, server đóng vai trò người dẫn đường chủ động — trả về dữ liệu kèm các liên kết và biểu mẫu hành động hợp lệ ngay tại trạng thái hiện tại.',"Để kiểm tra mức độ trưởng thành hypermedia, sách đặt ra **3 câu hỏi kiểm tra**: (1) Client có thể khám phá toàn bộ năng lực chỉ bắt đầu từ một URL gốc duy nhất không? (2) Server có thể đổi cấu trúc URL nội bộ mà không làm gãy client không? (3) Client có biết hành động nào đang hợp lệ mà không phải lặp lại business logic của server không? Quy trình 4 bước triển khai gồm: lập bản đồ state machine → gắn tên quan hệ chuẩn theo **IANA Link Relations** (`self`, `next`, `prev`, `edit`, `cancel`) → nhúng liên kết theo ngữ cảnh → để client điều hướng theo `rel` thay vì URL cứng.",'Trong **State Transitions & Context-Sensitive Actions**, response phản ánh trực tiếp trạng thái thực của tài nguyên (ví dụ đơn pha chế thuốc đi từ `brewing → ready`). Tùy theo **role** của người gọi và **tình trạng tồn kho**, server có thể chọn ẩn hoàn toàn link không hợp lệ hoặc trình bày tường minh lý do bị khóa (`available: false, reason: "Out of stock"`) để giao diện UI lẫn AI Agent hiểu rõ nguyên nhân thay vì đoán mò.']},{id:"12.2",heading:"12.2 So sánh 4 Định dạng Hypermedia (HAL, JSON-LD, Siren, JSON:API) & Incremental Adoption",paragraphs:["Không cần tự sáng chế cấu trúc liên kết mới — cộng đồng REST đã chuẩn hóa 4 định dạng Hypermedia phổ biến với các điểm mạnh riêng cho từng bài toán:",'Đặc biệt, bạn **không cần đập đi xây lại** API hiện có để lên RMM L3. Chiến lược **Incremental Adoption ("Hypermedia-lite")** cho phép bắt đầu đơn giản bằng cách bổ sung nhẹ khối `_links` vào response JSON hiện hữu (hoàn toàn non-breaking), hoặc dùng **Vendor Media Type Content Negotiation** (`Accept: application/vnd.magicitems.hypermedia+json`) để client mới nhận đầy đủ Hypermedia trong khi client cũ vẫn nhận JSON phẳng 100% tương thích ngược.'],bullets:["**HAL (`application/hal+json`):** Nhẹ, tối giản và phổ biến nhất; chỉ thêm 2 thuộc tính chuẩn là `_links` (liên kết điều hướng) và `_embedded` (nhúng tài nguyên con tránh N+1 requests).","**JSON-LD (`application/ld+json`):** Gắn ngữ cảnh ngữ nghĩa Linked Data (`@context`, `@type` theo Schema.org) — cực kỳ mạnh cho Semantic Web, Knowledge Graphs và suy luận của AI.","**Siren (`application/vnd.siren+json`):** Không chỉ có `links` mà còn định nghĩa tường minh mảng `actions` chứa sẵn HTTP `method`, `href` và danh sách `fields` đầu vào như một HTML form dành cho máy.","**JSON:API (`application/vnd.api+json`):** Chuẩn hóa toàn diện nhất từ cấu trúc `data`, `relationships`, `included`, sparse fieldsets, pagination đến khả năng tương thích tốt với `problem+json`.","Các mẫu Hypermedia thông dụng: Collection pagination (`first/prev/next/last`), Templated filter/sort (`templated: true` theo RFC 6570), `_embedded` resources và conditional actions."]},{id:"12.3",heading:"12.3 Thiết kế AI-Navigable APIs cho LLMs & AI Agents (HAL-FORMS & Arazzo vs. Hypermedia)",paragraphs:["Phần tâm điểm năm 2025 của chương 12 chỉ rõ khác biệt căn bản giữa **Human Developers** và **Autonomous AI Agents / LLMs**. Con người có thể đọc một trang tài liệu dài, suy đoán ngữ cảnh ngầm và ghi nhớ quy ước ngoài băng; ngược lại, AI Agents cần **semantic clarity** (ngữ nghĩa tường minh ngay trên payload), link relations nhất quán, metadata đầy đủ (HTTP method, mô tả mục đích, input template) và phải tối ưu chặt chẽ chi phí token/context window cùng độ trễ (tận dụng sparse fieldsets & caching).","Các mẫu kiến trúc cốt lõi cho **AI-Navigable APIs** bao gồm: cung cấp **Root Entry Point `/`** và **`/schema`** tự mô tả; áp dụng **Progressive Disclosure** (tiết lộ thông tin theo từng tầng vừa đủ để tránh nhồi quá tải context window của LLM); và mô hình hóa workflow thành **State Machines + Decision Trees** qua mảng `_actions` hoặc chuẩn **HAL-FORMS (`_templates`)** giúp AI tự chọn bước đi hợp lệ tiếp theo mà không hallucinate tham số."],codeSnippet:{language:"json",title:"AI-Navigable Response dùng HAL-FORMS (`_links` + `_templates`) cho trạng thái `brewing → ready`",code:`{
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
}`},caseStudyBox:"Hộp chuyên đề — Arazzo Spec vs. Hypermedia: Đừng xem chúng là đối thủ mà hãy hiểu đúng vai trò bổ trợ! **Arazzo Specification (2024)** mô tả các workflow tĩnh ngoài băng (*out-of-band*), rất xuất sắc cho orchestration định trước, tạo integration test và tài liệu hóa quy trình cố định. Trong khi đó, **Hypermedia (HAL-FORMS / Siren / JSON-LD)** cung cấp khả năng điều hướng động tại runtime (*in-band*) dựa trên trạng thái thật tại từng mili-giây — đây là năng lực bắt buộc để Autonomous AI Agents tự thích nghi khi điều kiện nghiệp vụ thay đổi."}],architectWarning:"Đừng đẩy toàn bộ hàng trăm endpoint và schema khổng lồ vào một prompt duy nhất cho AI Agent — hãy dùng Progressive Disclosure từ Root Entry Point `/` kết hợp HAL-FORMS `_templates` để giữ context window gọn nhẹ và triệt tiêu ảo giác gọi sai API.",recommendedLabId:8},{id:13,partNumber:3,partTitle:"Part 3: The Archmage’s Circle — OpenAPI 3.1, JSON Schema, Hypermedia & Change Management",title:"API Change Management: Strategies for Versioning and Evolution",vietnameseTitle:"Change Management, 4 Chiến lược Versioning, Dual-Channel Sunset (RFC 8594) & Capstone",pages:"PDF pp. 444–491",readingMinutes:18,rfcBadges:["RFC 8594","HMAC-SHA1","HTTP 410"],objectives:["Hiểu 3 động lực tất yếu buộc API phải thay đổi (Modernization 60–80% IT budget, New Capabilities, Security Updates với Stripe idempotency & Twilio HMAC-SHA1 webhooks).","So sánh sắc bén 4 chiến lược Versioning & Evolution (Global — cấm hardcode `/v1/`, Resource-based, Evolution-only theo Postel’s Law, và Hybrid Model kiểu Stripe Acacia).","Thiết kế quy trình Deprecation & Sunsetting chuyên nghiệp bằng Dual-Channel Signaling (`RFC 8594 Sunset`, `Deprecation: true`, `Link`), nguyên tắc Narrowest Viable Unit và bài học Apideck (2025).","Hoàn thiện Capstone cuối sách cho Magic Items Store: lộ trình di cư `/catalog` → `/products` ân hạn 6 tháng và kết thúc sạch bằng `410 Gone`."],summary:"Chương kết khép lại toàn bộ hành trình với bài toán khó nhất của mọi API sống lâu năm: quản trị sự thay đổi mà không đánh mất niềm tin cộng đồng lập trình viên. Từ bài học đau thương của Facebook/X, mô hình phát hành chuẩn mực của Stripe và Apideck (2025), đến chuẩn Dual-Channel Signaling RFC 8594 và bản Capstone cuối cùng cho Magic Items Store — bạn sẽ sở hữu đầy đủ bản lĩnh để dẫn dắt API tiến hóa bền vững qua nhiều thập kỷ.",sections:[{id:"13.1",heading:"13.1 3 Động lực Tất yếu của Change Management & Bài học Bảo mật (Stripe, Twilio)",paragraphs:["Sự thay đổi trong API không phải ngoại lệ mà là quy luật sinh tồn. Có **3 động lực tất yếu** buộc tổ chức phải thiết lập năng lực API Change Management bài bản:"],bullets:["1. Modernization: Theo thống kê ngành, bảo trì hệ thống legacy tiêu tốn tới **60–80% ngân sách IT** doanh nghiệp. Chiến lược đúng đắn là tái cấu trúc lặp từng bước (*iterative modernization*) thay vì canh bạc *big-bang rewrite* dễ vỡ trận.","2. New Capabilities: Đáp ứng nhu cầu thị trường và mô hình kinh doanh mới. Hãy đối chiếu thành công mẫu mực của **Stripe & Slack** (nâng cấp minh bạch, tôn trọng developer) với phản mẫu của **Facebook & X/Twitter** (cắt endpoint và thay đổi chính sách đột ngột gây phẫn nộ diện rộng và phá hủy hệ sinh thái đối tác).","3. Security Updates: Bịt lỗ hổng và nâng chuẩn bảo mật bắt buộc. Ví dụ kinh điển: **Stripe** nâng cấp cơ chế idempotency từ v1 lên v2 để chống giao dịch trùng lặp tinh vi hơn; **Twilio** chuẩn hóa bắt buộc HTTPS/TLS hiện đại, áp dụng HTTP Basic Auth bảo vệ tài nguyên media, và buộc xác thực mọi webhook đến bằng chữ ký mã hóa **`HMAC-SHA1`** để chống giả mạo payload."]},{id:"13.2",heading:"13.2 4 Building Blocks & 4 Chiến lược Versioning (Cấm hardcode `/v1/` & Stripe Hybrid)",paragraphs:["Một chương trình API Change Management trưởng thành dựa trên 4 khối trụ cột: (1) **Strategic Prioritization & Planning** (phân loại thay đổi theo Security/Performance/Business, đánh giá rủi ro và cân bằng nợ kỹ thuật); (2) **Clear Communication & Developer Engagement** (báo sớm, minh bạch kèm sandbox — tiêu biểu như **GitHub** khi công bố điều chỉnh rate limits); (3) **Change Process — Chiến lược Versioning & Evolution**; và (4) **Deprecation & Sunsetting**.","Ở khối thứ 3, sách phân tích sâu **4 chiến lược Versioning & Evolution** để kiến trúc sư chọn đúng công cụ theo quy mô sản phẩm:"],bullets:["1. Global Versioning (URI `/v1/`, Query `?version=1`, hoặc Custom Header): Dễ nhận diện trên URL nhưng gây phân mảnh toàn hệ thống. **Anti-pattern phổ biến nhất:** *hardcode `/v1/` ngay trong base URL từ ngày đầu tiên* khiến tổ chức gánh nợ kỹ thuật khổng lồ phải nhân bản toàn bộ API lên `/v2/` ngay cả khi chỉ duy nhất 1 endpoint thay đổi!","2. Resource-based Versioning: Đánh phiên bản riêng lẻ từng tài nguyên qua URI hoặc Content Negotiation (`Accept: application/vnd.magicitems.v2+json`) — linh hoạt cao nhưng tăng độ phức tạp quản trị tài liệu và routing.",'3. Evolution-only Approach (Continuous Evolution): Không dùng số phiên bản mà tiến hóa tương thích ngược vô hạn dựa trên **Postel’s Law** (*"Be conservative in what you send, be liberal in what you accept"*); khi buộc phải phá vỡ ngữ nghĩa hoàn toàn thì tạo một **new resource variant** song song (vd `/products` thay thế `/catalog`).',"4. Hybrid Model (Case Study **Stripe**): Kết hợp tinh hoa cả hai thế giới — liên tục phát hành các cập nhật non-breaking hàng tháng, song song gom các thay đổi breaking lớn vào các **major release định kỳ 6 tháng có tên riêng dễ nhớ** (vd **Acacia release**) đi kèm bộ SDK đồng bộ chặt theo đúng ngày phiên bản."],patternVsAntiPattern:{pattern:"Ưu tiên Evolution-only (non-breaking) làm mặc định; khi cần thay đổi lớn ở quy mô nền tảng thì gom theo chu kỳ định kỳ rõ ràng kiểu Stripe Hybrid kèm SDK pin version.",antiPattern:"Hardcode `/v1/` vào mọi URL ngay từ v1 rồi mỗi năm tung `/v2/`, `/v3/` toàn cục khiến khách hàng kiệt sức vì phải viết lại tích hợp liên tục."}},{id:"13.3",heading:"13.3 Dual-Channel Deprecation (`RFC 8594`), 5 Chiến lược Migration & Case Study Apideck (2025)",paragraphs:["Để một lộ trình khai tử không bao giờ làm khách hàng bị bất ngờ, kiến trúc sư triển khai mô hình **Dual-Channel Signaling (Tín hiệu kênh kép)** kết hợp nguyên tắc **Deprecate Narrowest Viable Unit** — chỉ đánh dấu lỗi thời đúng một trường JSON hoặc một query parameter cụ thể thay vì khai tử cả endpoint nếu không thực sự cần thiết.",'Khi soạn tài liệu chuyển đổi, sách đúc kết **5 chiến lược hướng dẫn migration vàng**: (1) Thông báo đa kênh chủ động và sớm; (2) Viết hướng dẫn từng bước rõ ràng, có ví dụ before/after dành cho ***"một lập trình viên mệt mỏi vào lúc 5 giờ chiều thứ Sáu"***; (3) Liên hệ cá nhân hóa trực tiếp với các khách hàng trọng yếu vẫn còn traffic cũ; (4) Mở kênh hỗ trợ phản hồi nhanh; và (5) Giữ giọng điệu đồng cảm, tôn trọng thời gian của developer.'],bullets:['Kênh 1 — Runtime HTTP Headers (phát hiện tự động tại tầng mạng/monitoring): **`Deprecation: true`**, **`Sunset`** theo chuẩn **`RFC 8594`** (ngày giờ chính xác ngừng phục vụ), và **`Link`** (`rel="sunset"` hoặc `rel="successor-version"` trỏ thẳng tới migration guide).',"Kênh 2 — Static / DX Channels (phát hiện sớm lúc lập trình): Gắn `deprecated: true` trong OpenAPI spec, chú thích `@deprecated` trong SDK để IDE gạch ngang cảnh báo tức thì, cộng Changelog, email thông báo và banner trên Developer Dashboard."],caseStudyBox:'Case Study thực tế — Apideck (2025) chuyển đổi Speakeasy SDK (6 bước): (1) Phân tích usage telemetry để biết chính xác khách nào đang dùng phiên bản cũ; (2) Thông báo sớm nhiều tháng; (3) Cung cấp migration guide chi tiết từng dòng code cho "dev 5 P.M. Friday"; (4) Hỗ trợ kỹ thuật 1-1 cho đối tác lớn; (5) Theo dõi biểu đồ giảm traffic cũ theo thời gian thực; và (6) Chỉ kích hoạt sunset an toàn khi lưu lượng cũ về ngưỡng gần 0.'},{id:"13.4",heading:"13.4 Capstone Cuối Sách: Magic Items Store Migration (`/catalog` → `/products` → `410 Gone`)",paragraphs:["Bản Capstone khép lại toàn bộ hành trình 13 chương đưa **Magic Items Store** vượt qua **3 khoản nợ kỹ thuật đời đầu** điển hình của mọi startup tăng trưởng nóng: (1) Đặt tên endpoint `/catalog` lẫn lộn cả sản phẩm lẫn banner quảng cáo & promotion; (2) Trộn lẫn `camelCase` và `snake_case` trong payload; và (3) Thói quen cập nhật ad hoc không quy trình.","Đội kiến trúc ban hành chính sách quản trị gồm **3 nguyên tắc bất biến** (*Backward compatibility first*, *Consistent extension rules*, *Transparent deprecation*), tạo resource mới tinh gọn `/products` chạy song song `/catalog`, mở chu kỳ ân hạn **6 tháng** với đầy đủ Dual-Channel headers (`Deprecation`, `Sunset`, `Link`), và vào đúng ngày khai tử chính thức chuyển `/catalog` sang trả mã **`410 Gone`** (kèm `RFC 9457` chỉ đường sang `/products`) thay vì `404 Not Found` mơ hồ."],codeSnippet:{language:"http",title:"Capstone Magic Items Store: Giai đoạn Ân hạn 6 tháng (RFC 8594) → Khai tử chính thức `410 Gone`",code:`# 1) TRONG 6 THÁNG ÂN HẠN — GET /catalog vẫn trả 200 OK kèm Dual-Channel Headers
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
}`}}],architectWarning:"Đừng bao giờ tắt đột ngột một endpoint bằng `404 Not Found` không lời giải thích — đó là cách phá hủy uy tín sản phẩm nhanh nhất. Luôn báo trước qua Dual-Channel Signaling (`Deprecation` + `RFC 8594 Sunset` + `Link`) và kết thúc vòng đời bằng `410 Gone` kèm đường dẫn di cư rõ ràng.",recommendedLabId:8}],i=[{id:"magic-store-openapi-3.1",filename:"magic-store-openapi-3.1.yaml",standard:"OpenAPI 3.1.0 + JSON Schema 2020-12",chapterRef:"Ch. 9 & Ch. 10",title:"Magic Items Store — Hợp Đồng OpenAPI 3.1.0 Chuẩn Production",summary:"Đặc tả OpenAPI 3.1.0 đầy đủ làm Single Source of Truth (SSOT) cho Magic Items Store: hỗ trợ server variables, query deepObject, đa examples phân biệt sản phẩm, OAuth2 fine-grained scopes, Async 202/303 + callbacks, components/$ref và lỗi chuẩn RFC 9457 Problem Details.",highlights:['Tương thích 100% JSON Schema Draft 2020-12 (`type: ["string", "null"]`, `multipleOf: 0.01`, `readOnly: true`).',"Khai báo `filter` theo chuẩn `style: deepObject` + `explode: true` kết hợp Cursor Pagination ổn định O(1).","Phân biệt logic `security` OAuth2 scopes (mảng = OR, nhiều scope cùng object = AND) và `security: []` cho endpoint công khai.","Chuẩn hóa DDD Experience Endpoint `POST /checkout` + Long-running Async `202 Accepted` / `303 See Other` + OAS `callbacks`.","Mọi mã lỗi `400/401/403/404/409/429` đều dùng `application/problem+json` theo RFC 9457 (không lạm dụng `default` mơ hồ)."],language:"yaml",content:`openapi: 3.1.0
jsonSchemaDialect: https://json-schema.org/draft/2020-12/schema
info:
  title: Magic Items Store API
  version: 2.1.0
  summary: Contract-first RESTful API for the Magic Items Store e-commerce platform
  description: |
    Single Source of Truth (SSOT) OpenAPI 3.1.0 contract serving Web, Mobile,
    Marketplace partners, and autonomous AI Agents.
    Follows Minimal API Surface (YAGNI), DDD Experience APIs, and RFC 9457 error handling.
  termsOfService: https://api.magicitems.store/legal/terms
  contact:
    name: Magic Store API Platform Team
    email: api-platform@magicitems.store
    url: https://developers.magicitems.store
  license:
    name: Apache 2.0
    identifier: Apache-2.0

servers:
  - url: https://{environment}.magicitems.store/api
    description: Environment-parameterized API Gateway endpoint
    variables:
      environment:
        default: api
        enum:
          - api
          - staging-api
          - sandbox-api

tags:
  - name: Products
    description: Catalog discovery with Minimal API Surface and cursor pagination
  - name: Checkout
    description: DDD Experience-based transactional checkout workflow
  - name: Brewing
    description: Long-running asynchronous potion brewing and status tracking

security:
  - magicOAuth2:
      - products:read

paths:
  /products:
    get:
      operationId: listProducts
      summary: List magical products using cursor pagination and deepObject filters
      tags:
        - Products
      security: []
      parameters:
        - $ref: '#/components/parameters/CursorParam'
        - $ref: '#/components/parameters/LimitParam'
        - name: filter
          in: query
          description: Structured filter serialized as filter[category]=wands&filter[rarity]=epic
          required: false
          style: deepObject
          explode: true
          schema:
            type: object
            additionalProperties: false
            properties:
              category:
                type: string
                enum: [wands, staves, potions, scrolls, artifacts]
              rarity:
                type: string
                enum: [common, rare, epic, legendary]
              max_price:
                type: number
                minimum: 0.01
                multipleOf: 0.01
      responses:
        '200':
          description: Paginated list of magical products using Minimal API Surface
          headers:
            X-RateLimit-Limit:
              description: Requests allowed per minute for the active SLA plan
              schema:
                type: integer
            X-RateLimit-Remaining:
              description: Remaining requests in the current rate-limit window
              schema:
                type: integer
          content:
            application/json:
              schema:
                type: object
                required: [items, pagination]
                properties:
                  items:
                    type: array
                    items:
                      $ref: '#/components/schemas/ProductSummary'
                  pagination:
                    $ref: '#/components/schemas/CursorPagination'
              examples:
                wandAndStaffCatalog:
                  summary: Distinct items — Wand vs. Staff of Fireballs
                  value:
                    items:
                      - id: prod_wand_001
                        sku: WND-FIRE-01
                        name: Wand of Fireballs
                        category: wands
                        price: 49.99
                        currency: USD
                        url: https://api.magicitems.store/api/products/prod_wand_001
                      - id: prod_staff_002
                        sku: STF-FIRE-09
                        name: Staff of Fireballs
                        category: staves
                        price: 189.50
                        currency: USD
                        url: https://api.magicitems.store/api/products/prod_staff_002
                    pagination:
                      next_cursor: eyJpZCI6InByb2Rfc3RhZmZfMDAyIn0=
                      has_more: true
        '400':
          $ref: '#/components/responses/BadRequestProblem'
        '429':
          $ref: '#/components/responses/RateLimitProblem'

    post:
      operationId: createProduct
      summary: Register a new magical item in the store catalog
      tags:
        - Products
      security:
        - magicOAuth2:
            - products:write
            - catalog:admin
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/ProductCreateInput'
            examples:
              wandOfFireballs:
                summary: One-handed Wand of Fireballs (compact, 7 charges)
                value:
                  sku: WND-FIRE-01
                  name: Wand of Fireballs
                  category: wands
                  rarity: rare
                  price: 49.99
                  currency: USD
                  enchantment_note: Lightweight elm core; max 7 charges/day
              staffOfFireballs:
                summary: Two-handed Staff of Fireballs (heavy, 20 charges)
                value:
                  sku: STF-FIRE-09
                  name: Staff of Fireballs
                  category: staves
                  rarity: epic
                  price: 189.50
                  currency: USD
                  enchantment_note: Obsidian-tipped oak staff; requires Archmage tier
      responses:
        '201':
          description: Product created successfully
          headers:
            Location:
              description: Canonical URI of the created product
              schema:
                type: string
                format: uri
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ProductSummary'
        '400':
          $ref: '#/components/responses/BadRequestProblem'
        '401':
          $ref: '#/components/responses/UnauthorizedProblem'
        '403':
          $ref: '#/components/responses/ForbiddenProblem'

  /checkout:
    post:
      operationId: executeCheckout
      summary: Execute atomic DDD Experience-based checkout in a single call
      description: |
        Replaces fragile multi-step CRUD round-trips (/cart/add -> /shipping/cost ->
        /discount/apply -> /payment/process) with one transactional business workflow.
      tags:
        - Checkout
      security:
        - magicOAuth2:
            - checkout:execute
            - orders:write
      parameters:
        - name: Idempotency-Key
          in: header
          required: true
          description: Client-generated UUID preventing duplicate payment charges on retries
          schema:
            type: string
            format: uuid
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/CheckoutRequest'
      responses:
        '201':
          description: Order created and payment authorized atomically
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/OrderReceipt'
        '400':
          $ref: '#/components/responses/BadRequestProblem'
        '409':
          $ref: '#/components/responses/OutOfStockProblem'
        '429':
          $ref: '#/components/responses/RateLimitProblem'

  /orders/{order_id}/brew:
    post:
      operationId: startPotionBrewing
      summary: Start asynchronous custom potion brewing job
      tags:
        - Brewing
      security:
        - magicOAuth2:
            - orders:write
      parameters:
        - $ref: '#/components/parameters/OrderIdParam'
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              required: [formula_code]
              properties:
                formula_code:
                  type: string
                  pattern: '^[A-Z]{3}-[0-9]{4}$'
                callback_url:
                  type: string
                  format: uri
                  description: Optional HTTPS webhook notified when brewing completes
      callbacks:
        brewingCompleted:
          '{$request.body#/callback_url}':
            post:
              summary: Push notification delivered when potion reaches ready state
              requestBody:
                required: true
                content:
                  application/json:
                    schema:
                      type: object
                      required: [event_id, order_id, status, completed_at]
                      properties:
                        event_id:
                          type: string
                        order_id:
                          type: string
                        status:
                          type: string
                          enum: [ready, failed]
                        completed_at:
                          type: string
                          format: date-time
              responses:
                '200':
                  description: Callback acknowledged by consumer
      responses:
        '202':
          description: Brewing job accepted for asynchronous execution
          headers:
            Location:
              description: Status polling URI
              schema:
                type: string
                format: uri
            Retry-After:
              description: Suggested seconds before next status poll
              schema:
                type: integer
                example: 15
          content:
            application/json:
              schema:
                type: object
                required: [job_id, status, status_url]
                properties:
                  job_id:
                    type: string
                  status:
                    type: string
                    enum: [brewing]
                  status_url:
                    type: string
                    format: uri
        '400':
          $ref: '#/components/responses/BadRequestProblem'

  /orders/{order_id}/status:
    get:
      operationId: getBrewingStatus
      summary: Poll asynchronous brewing status (202 while running, 303 when ready)
      tags:
        - Brewing
      parameters:
        - $ref: '#/components/parameters/OrderIdParam'
      responses:
        '202':
          description: Potion is still brewing
          headers:
            Retry-After:
              schema:
                type: integer
                example: 10
          content:
            application/json:
              schema:
                type: object
                properties:
                  status:
                    type: string
                    const: brewing
                  progress_percent:
                    type: integer
                    minimum: 0
                    maximum: 99
        '303':
          description: Brewing complete; follow Location header to the final order resource
          headers:
            Location:
              description: Canonical URI of the completed potion order
              schema:
                type: string
                format: uri

components:
  securitySchemes:
    magicOAuth2:
      type: oauth2
      description: OAuth 2.0 Authorization Code & Client Credentials with fine-grained scopes
      flows:
        authorizationCode:
          authorizationUrl: https://auth.magicitems.store/oauth2/authorize
          tokenUrl: https://auth.magicitems.store/oauth2/token
          scopes:
            products:read: Read public and partner product catalog
            products:write: Create or update magical catalog items
            catalog:admin: Manage pricing and deprecation metadata
            checkout:execute: Execute customer checkout transactions
            orders:write: Manage customer orders and async brewing jobs

  parameters:
    CursorParam:
      name: cursor
      in: query
      required: false
      description: Opaque base64 cursor returned by the previous page
      schema:
        type: string
        maxLength: 256
    LimitParam:
      name: limit
      in: query
      required: false
      description: Maximum items per page
      schema:
        type: integer
        minimum: 1
        maximum: 100
        default: 20
    OrderIdParam:
      name: order_id
      in: path
      required: true
      schema:
        type: string
        pattern: '^ord_[a-zA-Z0-9]{6,24}$'

  schemas:
    ProductSummary:
      type: object
      description: Minimal API Surface representation (YAGNI — no internal stock/supplier leaks)
      required: [id, sku, name, category, price, currency, url]
      additionalProperties: false
      properties:
        id:
          type: string
          readOnly: true
        sku:
          type: string
          pattern: '^[A-Z]{3}-[A-Z0-9]{2,8}-[0-9]{2}$'
        name:
          type: string
          minLength: 3
          maxLength: 120
        category:
          type: string
          enum: [wands, staves, potions, scrolls, artifacts]
        price:
          type: number
          minimum: 0.01
          multipleOf: 0.01
        currency:
          type: string
          enum: [USD, EUR, GBP]
        url:
          type: string
          format: uri
          readOnly: true

    ProductCreateInput:
      type: object
      required: [sku, name, category, rarity, price, currency]
      additionalProperties: false
      properties:
        sku:
          type: string
          pattern: '^[A-Z]{3}-[A-Z0-9]{2,8}-[0-9]{2}$'
        name:
          type: string
          minLength: 3
          maxLength: 120
        category:
          type: string
          enum: [wands, staves, potions, scrolls, artifacts]
        rarity:
          type: string
          enum: [common, rare, epic, legendary]
        price:
          type: number
          minimum: 0.01
          multipleOf: 0.01
        currency:
          type: string
          enum: [USD, EUR, GBP]
        enchantment_note:
          type:
            - string
            - 'null'
          maxLength: 300

    CheckoutRequest:
      type: object
      required: [items, shipping_address, payment_method_token]
      additionalProperties: false
      properties:
        items:
          type: array
          minItems: 1
          maxItems: 25
          items:
            type: object
            required: [product_id, quantity]
            properties:
              product_id:
                type: string
              quantity:
                type: integer
                minimum: 1
                maximum: 10
        coupon_code:
          type:
            - string
            - 'null'
          maxLength: 32
        shipping_address:
          type: object
          required: [line1, city, country_code, postal_code]
          properties:
            line1:
              type: string
            city:
              type: string
            country_code:
              type: string
              pattern: '^[A-Z]{2}$'
            postal_code:
              type: string
        payment_method_token:
          type: string
          minLength: 10

    OrderReceipt:
      type: object
      required: [order_id, status, total_amount, currency, created_at]
      properties:
        order_id:
          type: string
          readOnly: true
        status:
          type: string
          enum: [confirmed, brewing, ready, shipped]
        total_amount:
          type: number
          multipleOf: 0.01
        currency:
          type: string
        created_at:
          type: string
          format: date-time
          readOnly: true

    CursorPagination:
      type: object
      required: [next_cursor, has_more]
      properties:
        next_cursor:
          type:
            - string
            - 'null'
        has_more:
          type: boolean

    Problem:
      type: object
      description: RFC 9457 Problem Details for HTTP APIs
      required: [type, title, status]
      properties:
        type:
          type: string
          format: uri
        title:
          type: string
        status:
          type: integer
          minimum: 400
          maximum: 599
        detail:
          type: string
        instance:
          type: string
          format: uri

  responses:
    BadRequestProblem:
      description: Request validation error (RFC 9457)
      content:
        application/problem+json:
          schema:
            $ref: '#/components/schemas/Problem'
    UnauthorizedProblem:
      description: Missing or invalid OAuth2 access token (RFC 9457)
      content:
        application/problem+json:
          schema:
            $ref: '#/components/schemas/Problem'
    ForbiddenProblem:
      description: Insufficient OAuth2 scopes or ownership check failed (RFC 9457)
      content:
        application/problem+json:
          schema:
            $ref: '#/components/schemas/Problem'
    OutOfStockProblem:
      description: Business rule conflict — requested item quantity exceeds available stock (RFC 9457)
      content:
        application/problem+json:
          schema:
            allOf:
              - $ref: '#/components/schemas/Problem'
              - type: object
                properties:
                  product_id:
                    type: string
                  available_quantity:
                    type: integer
    RateLimitProblem:
      description: SLA rate limit or quota exceeded (RFC 9457)
      headers:
        Retry-After:
          schema:
            type: integer
      content:
        application/problem+json:
          schema:
            $ref: '#/components/schemas/Problem'`},{id:"account-service-asyncapi-3.0",filename:"account-service-asyncapi-3.0.yaml",standard:"AsyncAPI 3.0.0",chapterRef:"Ch. 5",title:"Account Service — Hợp Đồng Sự Kiện AsyncAPI 3.0.0",summary:"Đặc tả AsyncAPI 3.0.0 cho kiến trúc Event-Driven (EDA) minh họa trong Chương 5: tách bạch rõ `channels` (kênh truyền tin) khỏi `operations` (`send`/`receive`), định nghĩa `messages`, `correlationId` và cấu hình Dead Letter Queue (DLQ) chống mất sự kiện.",highlights:["Chuẩn AsyncAPI 3.0.0 mới nhất (Samir Amzani — đồng tác giả sách là thành viên TSC AsyncAPI).","Tách biệt `channels` (địa chỉ Kafka/AMQP topic) với `operations` (`action: send | receive`) để tái sử dụng kênh sạch sẽ.","Định nghĩa `headers` có `correlationId` cho distributed tracing và `x-dlq-channel` xử lý poison messages.","Phối hợp hoàn hảo trong kiến trúc lai (Mixing Styles): REST xử lý checkout, AsyncAPI/EDA phát sự kiện đăng ký & cập nhật trạng thái đơn."],language:"yaml",content:`asyncapi: 3.0.0
info:
  title: Account Service — Event-Driven API
  version: 1.2.0
  description: |
    Event-driven contract for the Magic Items Store Account Service (Chapter 5).
    Publishes customer onboarding events and consumes order status notifications
    asynchronously without blocking client-facing REST APIs.
  contact:
    name: Event Architecture Guild
    email: events@magicitems.store
  license:
    name: Apache 2.0
    url: https://www.apache.org/licenses/LICENSE-2.0

defaultContentType: application/json

servers:
  productionKafka:
    host: broker.magicitems.store:9093
    protocol: kafka-secure
    description: Production Apache Kafka cluster with mTLS authentication
  stagingBroker:
    host: staging-broker.magicitems.store:9092
    protocol: kafka
    description: Staging Kafka broker for contract & DLQ integration tests

channels:
  userSignedup:
    address: account.user.signedup.v1
    title: User Signed Up Channel
    description: Emitted whenever a new wizard or merchant registers an account.
    messages:
      userSignedupMessage:
        $ref: '#/components/messages/UserSignedup'

  accountVerified:
    address: account.user.verified.v1
    title: Account Verified Channel
    description: Emitted after email/OIDC identity verification succeeds.
    messages:
      accountVerifiedMessage:
        $ref: '#/components/messages/AccountVerified'

  accountEventsDlq:
    address: account.events.dlq.v1
    title: Account Events Dead Letter Queue
    description: Captures unprocessable messages after 3 exponential-backoff retries.
    messages:
      deadLetterEvent:
        $ref: '#/components/messages/DeadLetterEnvelope'

operations:
  sendUserSignedup:
    action: send
    channel:
      $ref: '#/components/channels/userSignedup'
    summary: Publish userSignedup event after account persistence commits
    tags:
      - name: onboarding
    messages:
      - $ref: '#/components/channels/userSignedup/messages/userSignedupMessage'

  receiveUserSignedup:
    action: receive
    channel:
      $ref: '#/components/channels/userSignedup'
    summary: Consume userSignedup event to trigger welcome email and loyalty wallet setup
    reply:
      channel:
        $ref: '#/components/channels/accountVerified'
      messages:
        - $ref: '#/components/channels/accountVerified/messages/accountVerifiedMessage'

  sendToDeadLetterQueue:
    action: send
    channel:
      $ref: '#/components/channels/accountEventsDlq'
    summary: Route failed consumer payloads to DLQ with error diagnostics
    messages:
      - $ref: '#/components/channels/accountEventsDlq/messages/deadLetterEvent'

components:
  channels:
    userSignedup:
      $ref: '#/channels/userSignedup'
    accountVerified:
      $ref: '#/channels/accountVerified'
    accountEventsDlq:
      $ref: '#/channels/accountEventsDlq'

  messages:
    UserSignedup:
      name: UserSignedup
      title: User Signed Up Event
      summary: Payload notifying downstream services that a new user registered
      contentType: application/json
      correlationId:
        description: Distributed tracing ID propagated from API Gateway
        location: '$message.header#/correlation_id'
      headers:
        $ref: '#/components/schemas/EventHeaders'
      payload:
        $ref: '#/components/schemas/UserSignedupPayload'

    AccountVerified:
      name: AccountVerified
      title: Account Verified Event
      contentType: application/json
      correlationId:
        location: '$message.header#/correlation_id'
      headers:
        $ref: '#/components/schemas/EventHeaders'
      payload:
        type: object
        required: [account_id, verified_at, tier]
        additionalProperties: false
        properties:
          account_id:
            type: string
            format: uuid
          verified_at:
            type: string
            format: date-time
          tier:
            type: string
            enum: [apprentice, wizard, archmage]

    DeadLetterEnvelope:
      name: DeadLetterEnvelope
      title: Dead Letter Queue Envelope
      contentType: application/json
      payload:
        type: object
        required: [original_topic, failure_reason, retry_count, failed_at, raw_payload]
        properties:
          original_topic:
            type: string
          failure_reason:
            type: string
          retry_count:
            type: integer
            minimum: 1
          failed_at:
            type: string
            format: date-time
          raw_payload:
            type: string

  schemas:
    EventHeaders:
      type: object
      required: [correlation_id, event_version, produced_at]
      properties:
        correlation_id:
          type: string
          format: uuid
        event_version:
          type: string
          example: '1.0'
        produced_at:
          type: string
          format: date-time
        source_service:
          type: string
          default: account-service

    UserSignedupPayload:
      type: object
      required: [account_id, display_name, email, registered_at]
      additionalProperties: false
      properties:
        account_id:
          type: string
          format: uuid
          description: Immutable Entity ID within the Account Bounded Context
        display_name:
          type: string
          minLength: 2
          maxLength: 80
        email:
          type: string
          format: email
        marketing_opt_in:
          type: boolean
          default: false
        registered_at:
          type: string
          format: date-time`},{id:"magic-store-sla4oai-1.0",filename:"magic-store-sla4oai-1.0.yaml",standard:"SLA4OAI 1.0.0",chapterRef:"Ch. 8",title:"Magic Items Store — Cam Kết Kinh Doanh & Gói Cước SLA4OAI 1.0.0",summary:"Đặc tả SLA4OAI 1.0.0 gắn liền với OpenAPI Contract để mã hóa cam kết kinh doanh (Business Commitments): phân tách rõ gói `base`, `free` và `pro`, rạch ròi giữa Rate Limit (req/phút) và Quota (req/ngày), độ sẵn sàng Uptime và hành vi trả về `429 Too Many Requests`.",highlights:["Phân biệt sắc nét Rate Limit (bảo vệ tải tức thời theo giây/phút) với Quota (hạn mức tiêu thụ theo ngày/tháng).","Khai báo tường minh 3 gói `base`, `free` ($0) và `pro` ($49/tháng) gắn trực tiếp với từng path trong OpenAPI.","Cam kết định lượng SLO (`availability >= 99.9%`, `latency_p95 <= 300ms`) và cơ chế trả `429` kèm `Retry-After`.","Sẵn sàng tự động đồng bộ cấu hình Rate Limiting & Billing lên API Gateway từ Central API Design Repo."],language:"yaml",content:`sla: 1.0.0
context:
  id: magic-items-store-sla-2025
  type: plans
  api: ./magic-store-openapi-3.1.yaml
  provider: Magic Items Store Platform Ltd.
  validity:
    effectiveDate: '2025-09-01T00:00:00Z'
    expirationDate: '2026-09-01T00:00:00Z'

metrics:
  requests:
    type: integer
    format: int64
    description: Total HTTP API requests counted at the API Gateway
  latency_p95_ms:
    type: number
    description: 95th percentile gateway-to-origin response latency in milliseconds
  uptime_percent:
    type: number
    description: Monthly successful non-5xx availability percentage

plans:
  base:
    description: Baseline shared operational defaults inherited by commercial tiers
    availability: 'R/00:00:00Z/23:59:59Z'
    configuration:
      errorResponseStatus: 429
      errorContentType: application/problem+json
      retryAfterHeader: true
    rates:
      /products:
        get:
          requests:
            - max: 10
              period: minute
      /checkout:
        post:
          requests:
            - max: 5
              period: minute

  free:
    description: Apprentice Sandbox & Evaluation Tier (optimized for Time to Hello World)
    pricing:
      cost: 0
      currency: USD
      billing: monthly
    rates:
      /products:
        get:
          requests:
            - max: 15
              period: minute
      /checkout:
        post:
          requests:
            - max: 5
              period: minute
    quotas:
      /products:
        get:
          requests:
            - max: 1000
              period: day
      /checkout:
        post:
          requests:
            - max: 100
              period: day
    guarantees:
      - scope: global
        of:
          - objective: uptime_percent >= 99.0
            window: monthly
          - objective: latency_p95_ms <= 800
            window: daily

  pro:
    description: Wizard Production Tier for commercial storefronts and AI shopping agents
    pricing:
      cost: 49
      currency: USD
      billing: monthly
    rates:
      /products:
        get:
          requests:
            - max: 300
              period: minute
      /checkout:
        post:
          requests:
            - max: 120
              period: minute
      /orders/{order_id}/brew:
        post:
          requests:
            - max: 60
              period: minute
    quotas:
      /products:
        get:
          requests:
            - max: 100000
              period: day
      /checkout:
        post:
          requests:
            - max: 25000
              period: day
    guarantees:
      - scope: global
        of:
          - objective: uptime_percent >= 99.9
            window: monthly
          - objective: latency_p95_ms <= 300
            window: daily
        penalties:
          - over:
              uptime_percent:
                min: 99.0
                max: 99.89
            compensation: '10% monthly invoice credit'`},{id:"rfc9457-problem-catalog",filename:"rfc9457-problem-catalog.json",standard:"RFC 9457 (Problem Details)",chapterRef:"Ch. 10 & Ch. 13",title:"Bộ Mã Lỗi Chuẩn RFC 9457 (application/problem+json)",summary:"Danh mục 5 mẫu phản hồi lỗi thực chiến theo chuẩn RFC 9457 (kế nhiệm RFC 7807) giúp cả lập trình viên lúc 2 giờ sáng lẫn AI Agent đọc hiểu ngay nguyên nhân gốc và cách tự phục hồi: 400 Validation, 403 Scope/BOLA, 409 OutOfStock, 429 Rate Limit và 410 Gone sau Sunset.",highlights:["Luôn trả về Content-Type `application/problem+json` với 5 trường lõi: `type`, `title`, `status`, `detail`, `instance`.","Mở rộng linh hoạt bằng Domain Extension Members (`errors[]`, `available_quantity`, `retry_after_seconds`, `replacement_url`).","Không rò rỉ stack trace nội bộ nhưng đủ ngữ cảnh hành động cho client và tuân thủ OWASP API Security.","Kết nối trực tiếp với Ch.13: mã `410 Gone` sau thời gian ân hạn 6 tháng khi khai tử `/catalog` sang `/products`."],language:"json",content:`{
  "media_type": "application/problem+json",
  "specification": "RFC 9457 — Problem Details for HTTP APIs",
  "catalog": [
    {
      "code": "400_VALIDATION_ERROR",
      "http_headers": {
        "Content-Type": "application/problem+json"
      },
      "body": {
        "type": "https://api.magicitems.store/problems/validation-error",
        "title": "Your checkout request parameters didn't validate.",
        "status": 400,
        "detail": "Two fields failed JSON Schema 2020-12 validation rules.",
        "instance": "/checkout/req_01J8X9K2M4",
        "errors": [
          {
            "pointer": "/items/0/quantity",
            "reason": "must be <= 10 (anti-scalper aggregate invariant)"
          },
          {
            "pointer": "/shipping_address/country_code",
            "reason": "must match ISO 3166-1 alpha-2 pattern ^[A-Z]{2}$"
          }
        ]
      }
    },
    {
      "code": "403_INSUFFICIENT_SCOPE",
      "http_headers": {
        "Content-Type": "application/problem+json"
      },
      "body": {
        "type": "https://api.magicitems.store/problems/insufficient-scope",
        "title": "Insufficient OAuth2 scopes for this operation.",
        "status": 403,
        "detail": "Creating catalog products requires both 'products:write' and 'catalog:admin' scopes.",
        "instance": "/products",
        "required_scopes": [
          "products:write",
          "catalog:admin"
        ],
        "granted_scopes": [
          "products:read"
        ]
      }
    },
    {
      "code": "409_OUT_OF_STOCK",
      "http_headers": {
        "Content-Type": "application/problem+json"
      },
      "body": {
        "type": "https://api.magicitems.store/problems/out-of-stock",
        "title": "Requested magical item is out of stock.",
        "status": 409,
        "detail": "You requested 5 units of 'Wand of Fireballs', but only 2 remain in inventory.",
        "instance": "/checkout/req_01J8X9P7Q1",
        "product_id": "prod_wand_001",
        "requested_quantity": 5,
        "available_quantity": 2,
        "restock_eta": "2025-10-03T08:00:00Z"
      }
    },
    {
      "code": "429_RATE_LIMIT_EXCEEDED",
      "http_headers": {
        "Content-Type": "application/problem+json",
        "Retry-After": "42",
        "X-RateLimit-Limit": "15",
        "X-RateLimit-Remaining": "0"
      },
      "body": {
        "type": "https://api.magicitems.store/problems/rate-limit-exceeded",
        "title": "Rate limit exceeded for your SLA plan.",
        "status": 429,
        "detail": "The 'free' plan allows 15 requests/minute on GET /products. Retry after 42 seconds or upgrade to 'pro'.",
        "instance": "/products?filter[category]=wands",
        "plan": "free",
        "limit": 15,
        "window": "1m",
        "retry_after_seconds": 42,
        "upgrade_url": "https://developers.magicitems.store/plans"
      }
    },
    {
      "code": "410_ENDPOINT_SUNSET_GONE",
      "http_headers": {
        "Content-Type": "application/problem+json",
        "Deprecation": "true",
        "Sunset": "Wed, 01 Oct 2025 00:00:00 GMT",
        "Link": "<https://api.magicitems.store/api/products>; rel=\\"successor-version\\", <https://developers.magicitems.store/migrations/catalog-to-products>; rel=\\"sunset\\""
      },
      "body": {
        "type": "https://api.magicitems.store/problems/endpoint-retired",
        "title": "The legacy /catalog endpoint has been permanently retired.",
        "status": 410,
        "detail": "Following the 6-month deprecation notice, /catalog was sunset on 2025-10-01. Migrate all requests to /products.",
        "instance": "/catalog",
        "sunset_date": "2025-10-01T00:00:00Z",
        "replacement_url": "https://api.magicitems.store/api/products",
        "migration_guide": "https://developers.magicitems.store/migrations/catalog-to-products"
      }
    }
  ]
}`},{id:"ai-navigable-hal-forms",filename:"ai-navigable-hal-forms.json",standard:"HAL-FORMS + AI-Navigable Hypermedia",chapterRef:"Ch. 12",title:"AI-Navigable HAL-FORMS Response (Trạng Thái brewing → ready)",summary:"Phản hồi Hypermedia cấp độ RMM Level 3 thiết kế đồng thời cho Human Developers và Autonomous AI Agents (LLMs): kết hợp IANA Link Relations (`_links`), hành động nhạy ngữ cảnh (`_actions` có `available`/`reason`), biểu mẫu tự mô tả (`_templates` HAL-FORMS) và Progressive Disclosure tránh phình context window.",highlights:["Phản ánh trực tiếp State Machine nghiệp vụ: trạng thái `brewing` chỉ mở các chuyển trạng thái hợp lệ sang `ready` hoặc `cancelled`.","Khối `_actions` giải thích rõ vì sao `ship-order` đang bị khóa (`available: false`, `reason`), giúp AI Agent không gọi nhầm.","Khối `_templates` (HAL-FORMS) khai báo tường minh HTTP `method`, `contentType`, `target` và schema từng `property` để LLM tự điền payload hợp lệ.","Áp dụng Progressive Disclosure: chỉ nhúng tóm tắt tối thiểu trong `_embedded` và dẫn link `/schema` + `/items/{id}` khi agent cần đào sâu."],language:"json",content:`{
  "order_id": "ord_98765",
  "state": "brewing",
  "allowed_transitions": [
    "ready",
    "cancelled"
  ],
  "estimated_ready_at": "2025-09-20T14:35:00Z",
  "progress_percent": 78,
  "ai_navigation_hint": "Order is currently in 'brewing'. Use _templates['mark-ready'] only after quality_seal is verified, or poll _links['self'] after 15 seconds.",
  "_links": {
    "self": {
      "href": "/api/orders/ord_98765",
      "title": "Current potion brewing order state"
    },
    "describedby": {
      "href": "/api/schema/orders/brewing-state.json",
      "type": "application/schema+json",
      "title": "JSON Schema 2020-12 definition for progressive disclosure"
    },
    "collection": {
      "href": "/api/orders?state=brewing&limit=20",
      "title": "All active brewing orders"
    },
    "root": {
      "href": "/api/",
      "title": "API Entry Point"
    }
  },
  "_actions": [
    {
      "name": "mark-ready",
      "available": true,
      "method": "POST",
      "href": "/api/orders/ord_98765/transitions/ready",
      "description": "Transition order state from 'brewing' to 'ready' once cauldron temperature stabilizes."
    },
    {
      "name": "cancel-order",
      "available": true,
      "method": "POST",
      "href": "/api/orders/ord_98765/transitions/cancel",
      "description": "Abort brewing and issue an automatic refund before bottling begins."
    },
    {
      "name": "ship-order",
      "available": false,
      "reason": "Cannot ship while state is 'brewing'. Transition to 'ready' first.",
      "method": "POST",
      "href": "/api/orders/ord_98765/shipments"
    }
  ],
  "_templates": {
    "default": {
      "title": "Advance Brewing Order to Ready",
      "method": "POST",
      "contentType": "application/json",
      "target": "/api/orders/ord_98765/transitions/ready",
      "properties": [
        {
          "name": "brewer_id",
          "prompt": "Licensed Alchemist ID approving the batch",
          "required": true,
          "type": "text",
          "regex": "^alc_[0-9]{4}$"
        },
        {
          "name": "quality_seal",
          "prompt": "Quality inspection grade",
          "required": true,
          "options": {
            "inline": [
              "grade-a-pure",
              "grade-b-standard"
            ]
          }
        },
        {
          "name": "notify_customer",
          "prompt": "Send real-time webhook/email notification",
          "required": false,
          "value": "true"
        }
      ]
    },
    "cancel-order": {
      "title": "Cancel Potion Brewing Order",
      "method": "POST",
      "contentType": "application/json",
      "target": "/api/orders/ord_98765/transitions/cancel",
      "properties": [
        {
          "name": "reason_code",
          "prompt": "Cancellation reason",
          "required": true,
          "options": {
            "inline": [
              "customer_request",
              "ingredient_shortage",
              "cauldron_anomaly"
            ]
          }
        }
      ]
    }
  },
  "_embedded": {
    "item": {
      "id": "prod_potion_77",
      "name": "Elixir of Clarity",
      "quantity": 2,
      "_links": {
        "self": {
          "href": "/api/products/prod_potion_77"
        }
      }
    }
  }
}`},{id:"shift-left-4gate-ci",filename:"shift-left-4gate-ci.yaml",standard:"GitHub Actions Shift-Left CI/CD",chapterRef:"Ch. 10 & Ch. 11",title:"Pipeline Shift-Left 4 Cổng Kiểm Soát Hợp Đồng API (CI/CD)",summary:"Workflow GitHub Actions thực thi tự động hóa chất lượng API ngay trên mỗi Pull Request từ Central API Design Repo: Gate 1 (`spectral` + `OPA Rego`), Gate 2 (`openapi-changes` chặn breaking changes), Gate 3 (`ajv --spec=draft2020` + `prism` contract validation) và Gate 4 (`schemathesis` fuzz testing).",highlights:["Gate 1 (Style & Policy-as-Code): chạy `spectral lint` kiểm tra naming/RFC 9457 và `opa eval` ép tuân thủ OAuth2 security policy.","Gate 2 (Breaking Change Guard): chạy `openapi-changes` so sánh nhánh PR với `origin/main` để chặn xóa trường hoặc đổi rule ngầm.","Gate 3 (Schema & Contract Validation): biên dịch & xác thực JSON Schema 2020-12 bằng `ajv --spec=draft2020` và kiểm chứng response với `prism`.","Gate 4 (Property-Based Fuzzing): chạy `schemathesis run --checks all` sinh hàng trăm biên đầu vào phát hiện lỗi `5xx` trước khi deploy."],language:"yaml",content:`name: API Contract Shift-Left 4-Gate Pipeline

on:
  pull_request:
    branches: [main]
    paths:
      - 'specs/**/*.yaml'
      - 'schemas/**/*.json'
      - 'policies/**/*.rego'

permissions:
  contents: read
  pull-requests: write

jobs:
  gate-1-lint-and-policy:
    name: 'Gate 1: Spectral Lint + OPA Policy-as-Code'
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Run Spectral Style Guide Linting
        run: |
          npm install -g @stoplight/spectral-cli
          spectral lint specs/magic-store-openapi-3.1.yaml --ruleset .spectral.yaml --fail-severity=error

      - name: Evaluate OPA Rego Security & Governance Policies
        run: |
          curl -sSL -o opa https://openpolicyagent.org/downloads/latest/opa_linux_amd64_static
          chmod +x opa
          npx js-yaml specs/magic-store-openapi-3.1.yaml > /tmp/openapi.json
          ./opa eval --fail-defined             --data policies/api_governance.rego             --input /tmp/openapi.json             "data.api.governance.deny"

  gate-2-breaking-changes:
    name: 'Gate 2: Breaking Change Detection (openapi-changes)'
    runs-on: ubuntu-latest
    needs: gate-1-lint-and-policy
    steps:
      - name: Checkout full git history
        uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Detect Breaking Changes against main
        run: |
          npm install -g @pb33f/openapi-changes
          git show origin/main:specs/magic-store-openapi-3.1.yaml > /tmp/base-openapi.yaml
          openapi-changes summary /tmp/base-openapi.yaml specs/magic-store-openapi-3.1.yaml             --no-logo --error-on-breaking

  gate-3-schema-and-prism:
    name: 'Gate 3: AJV Draft 2020-12 + Stoplight Prism Validation'
    runs-on: ubuntu-latest
    needs: gate-2-breaking-changes
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Compile & Validate JSON Schema 2020-12 via AJV CLI
        run: |
          npm install -g ajv-cli ajv-formats
          ajv compile --spec=draft2020 -c ajv-formats -s schemas/product-create.schema.json
          ajv validate --spec=draft2020 -c ajv-formats             -s schemas/product-create.schema.json             -d schemas/fixtures/wand-of-fireballs.json

      - name: Start Prism Mock Server & Verify Contract Examples
        run: |
          npm install -g @stoplight/prism-cli
          prism mock specs/magic-store-openapi-3.1.yaml --port 4010 --errors &
          PRISM_PID=$!
          sleep 3
          curl --fail -sS "http://127.0.0.1:4010/products?limit=10" | grep -q "items"
          kill $PRISM_PID

  gate-4-schemathesis-fuzzing:
    name: 'Gate 4: Schemathesis Property-Based Fuzz Testing'
    runs-on: ubuntu-latest
    needs: gate-3-schema-and-prism
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Setup Python & Schemathesis
        uses: actions/setup-python@v5
        with:
          python-version: '3.12'

      - name: Run Schemathesis Fuzzing Suite (--checks all)
        env:
          STAGING_API_URL: \${{ secrets.STAGING_API_URL }}
          API_TEST_TOKEN: \${{ secrets.API_TEST_TOKEN }}
        run: |
          pip install schemathesis
          schemathesis run specs/magic-store-openapi-3.1.yaml             --base-url "$STAGING_API_URL"             --header "Authorization: Bearer $API_TEST_TOKEN"             --checks all             --max-examples 50             --stateful=links`},{id:"arazzo-2024-checkout-workflow",filename:"arazzo-2024-checkout-workflow.yaml",standard:"Arazzo Specification 1.0.0 (2024)",chapterRef:"Ch. 9 & Ch. 12",title:"Arazzo 1.0.0 Workflow — Chuỗi Browse → Reserve → Checkout",summary:"Đặc tả Arazzo 1.0.0 (chuẩn mới 2024 của OpenAPI Initiative) mô tả chuỗi nghiệp vụ nhiều bước gọi nối tiếp trên Magic Items Store (`browse → reserve → checkout → poll`), kèm phân tích đối chiếu trực diện với điều hướng Hypermedia động (Ch. 12).",highlights:["Liên kết trực tiếp tới OpenAPI Contract qua `sourceDescriptions` và tham chiếu chuẩn bằng `operationId`.","Truyền dữ liệu giữa các bước bằng runtime expressions (`$steps.browseCatalog.outputs.firstProductId`).","Khai báo tường minh `successCriteria` và `onFailure` (ví dụ xử lý `409 OutOfStock` trước khi thanh toán).","Đối chiếu Ch.12: Arazzo xuất sắc cho orchestration tĩnh định trước (out-of-band), còn Hypermedia (HAL-FORMS) thiết yếu cho AI Agent thích nghi runtime theo trạng thái thật."],language:"yaml",content:`arazzo: 1.0.0
info:
  title: Magic Items Store — Deterministic Checkout Workflow
  version: 1.0.0
  summary: Multi-step out-of-band orchestration (Browse -> Reserve -> Checkout -> Poll)
  description: |
    Demonstrates the OpenAPI Initiative Arazzo Specification (2024) from Chapters 9 & 12.
    Compare with ai-navigable-hal-forms.json:
      - Arazzo defines a STATIC, deterministic workflow known at design time (great for SDKs,
        E2E tests, and fixed B2B integrations).
      - Hypermedia (HAL-FORMS) exposes DYNAMIC, context-sensitive state transitions at runtime
        (essential for autonomous AI Agents adapting to inventory, roles, and state changes).

sourceDescriptions:
  - name: magicStoreApi
    url: ./magic-store-openapi-3.1.yaml
    type: openapi

workflows:
  - workflowId: browse-reserve-checkout
    summary: Browse wands, reserve stock, execute atomic DDD checkout, and confirm status
    inputs:
      type: object
      required: [category, quantity, paymentToken, idempotencyKey]
      properties:
        category:
          type: string
          default: wands
        quantity:
          type: integer
          minimum: 1
          maximum: 10
        paymentToken:
          type: string
        idempotencyKey:
          type: string
          format: uuid

    steps:
      - stepId: browseCatalog
        description: Discover available magical items filtered by category
        operationId: magicStoreApi.listProducts
        parameters:
          - name: filter[category]
            in: query
            value: $inputs.category
          - name: limit
            in: query
            value: 10
        successCriteria:
          - condition: $statusCode == 200
          - condition: $response.body#/items/0/id != null
        outputs:
          selectedProductId: $response.body#/items/0/id
          selectedPrice: $response.body#/items/0/price

      - stepId: reserveInventory
        description: Temporarily lock inventory before authorizing payment
        operationPath: magicStoreApi#/paths/~1reservations/post
        requestBody:
          contentType: application/json
          payload:
            product_id: $steps.browseCatalog.outputs.selectedProductId
            quantity: $inputs.quantity
            ttl_seconds: 300
        successCriteria:
          - condition: $statusCode == 201
        onFailure:
          - name: abortOnOutOfStock
            type: end
            criteria:
              - condition: $statusCode == 409
        outputs:
          reservationId: $response.body#/reservation_id

      - stepId: executeCheckout
        description: Invoke DDD Experience API POST /checkout with Idempotency-Key
        operationId: magicStoreApi.executeCheckout
        parameters:
          - name: Idempotency-Key
            in: header
            value: $inputs.idempotencyKey
        requestBody:
          contentType: application/json
          payload:
            items:
              - product_id: $steps.browseCatalog.outputs.selectedProductId
                quantity: $inputs.quantity
            reservation_id: $steps.reserveInventory.outputs.reservationId
            shipping_address:
              line1: '742 Arcane Boulevard'
              city: 'London'
              country_code: 'GB'
              postal_code: 'EC1A 1BB'
            payment_method_token: $inputs.paymentToken
        successCriteria:
          - condition: $statusCode == 201
        outputs:
          orderId: $response.body#/order_id
          orderStatus: $response.body#/status

      - stepId: startAsyncBrewingIfNeeded
        description: Trigger asynchronous brewing job and verify 202 Accepted response
        operationId: magicStoreApi.startPotionBrewing
        parameters:
          - name: order_id
            in: path
            value: $steps.executeCheckout.outputs.orderId
        requestBody:
          contentType: application/json
          payload:
            formula_code: 'ELX-2025'
        successCriteria:
          - condition: $statusCode == 202
        outputs:
          statusUrl: $response.header.Location
          retryAfter: $response.header.Retry-After

    outputs:
      orderId: $steps.executeCheckout.outputs.orderId
      finalStatusUrl: $steps.startAsyncBrewingIfNeeded.outputs.statusUrl`}],h=[{id:"api-q1",conceptTag:"Ch.1 • Singular vs. Global Standards",question:"Sự khác biệt cốt lõi giữa Singular Standards (như SCIM) và Global Standards (như HAL hay RFC 9457) trong kiến trúc API là gì?",options:[{id:"A",text:"Singular Standards chỉ dùng cho API nội bộ, còn Global Standards chỉ dùng cho API công khai.",explanation:"Sai. Cả hai loại chuẩn đều có thể dùng nội bộ hoặc công khai tùy mục tiêu tích hợp."},{id:"B",text:"Singular Standards ràng buộc chặt endpoints/schema cho một bài toán cụ thể để đảm bảo tương tác liên thông; Global Standards cung cấp khung định hướng chung toàn tổ chức.",explanation:"Chính xác (Ch.1)! SCIM phải bám sát từng endpoint/schema để interoperable, còn HAL/RFC 9457 định hình chuẩn chung mà không triệt tiêu tính sáng tạo."},{id:"C",text:"Global Standards bắt buộc mọi API trong doanh nghiệp phải có cùng cấu trúc payload và URL.",explanation:"Sai. Sách chỉ ra đây chính là anti-pattern: Global Standard quá gò bó sẽ triệt tiêu sáng tạo và không khớp nghiệp vụ."},{id:"D",text:"Singular Standards luôn thay thế hoàn toàn OpenAPI Specification.",explanation:"Sai. Singular Standards vẫn được mô tả và kiểm chứng bằng OpenAPI."}],correctId:"B"},{id:"api-q2",conceptTag:"Ch.1 • 7 Reasons NOT to Build an API",question:'Tình huống nào dưới đây nằm trong "7 lý do KHÔNG nên xây dựng API" theo Jarzyna & Amzani?',options:[{id:"A",text:'Xây dựng API GraphQL mới chỉ vì công nghệ này đang "hot" (Trendiness) dù REST hiện có đã đáp ứng tốt, hoặc cố monetize nguồn dữ liệu kém chất lượng.',explanation:"Chính xác (Ch.1)! 7 lý do gồm: trùng lặp chức năng, chi phí vượt giá trị, tăng phức tạp/phụ thuộc đệ quy, chạy theo trendiness, overengineering, rào cản pháp lý và dữ liệu kém chất lượng."},{id:"B",text:"Muốn tách presentation layer khỏi data layer để tái sử dụng cho Web, Mobile và IoT.",explanation:"Sai. Đây là động lực kỹ thuật chính đáng để xây dựng API."},{id:"C",text:"Chuyển quy trình gửi ticket IT thủ công sang nền tảng self-service tự động hóa.",explanation:"Sai. Case Health Research Center trong Ch.1 chứng minh đây là lý do tuyệt vời để làm API."},{id:"D",text:"Cần mô-đun hóa bước đệm khi tách hệ thống monolith sang microservices.",explanation:"Sai. Modularization là lợi ích cốt lõi được khuyến khích trong Ch.1."}],correctId:"A"},{id:"api-q3",conceptTag:"Ch.1 • API Sprawl & Internal = External",question:'Nguyên nhân gốc rễ của hiện tượng "API Sprawl" trong tổ chức là gì, và best practice nào giúp phòng ngừa hiệu quả nhất?',options:[{id:"A",text:"Do doanh nghiệp tạo quá 50 endpoints trên một API Gateway.",explanation:"Sai. Số lượng API nhiều không tự động tạo ra API Sprawl nếu được quản trị tốt."},{id:"B",text:"Do dùng kiến trúc REST thay vì gRPC cho các dịch vụ nội bộ.",explanation:"Sai. Giao thức không phải nguyên nhân gây API Sprawl."},{id:"C",text:"Do thiếu API Governance (không biết có bao nhiêu API, ở đâu, thiếu monitoring); nên đối xử với Internal API ngang chuẩn External API ngay từ đầu.",explanation:"Chính xác (Ch.1 & Ch.8)! Quản trị tập trung (SSOT) và áp chuẩn docs/policy/observability cho Internal API như External API chặn đứng API Sprawl."},{id:"D",text:"Do mở rộng một API hiện có thay vì lúc nào cũng xây mới từ đầu.",explanation:"Sai. Xây mới tràn lan không kiểm soát mới làm tăng nguy cơ trùng lặp."}],correctId:"C"},{id:"api-q4",conceptTag:"Ch.2 • DX & Developer Journey",question:"Trong 6 giai đoạn Developer Journey của tư duy API-as-a-Product, nhóm lập trình viên nào thường bị bỏ quên nhất và cần được phục vụ bằng yếu tố gì?",options:[{id:"A",text:"Nhóm Novice — thường bị bỏ quên vì không có trang chủ giới thiệu sản phẩm.",explanation:"Sai. Phần lớn tổ chức lại tập trung nhiều vào Novice (Quickstart / Time to Hello World)."},{id:"B",text:"Nhóm Intermediate — vì họ chỉ đọc mã nguồn mở mà không cần tài liệu.",explanation:"Sai. Nhóm Intermediate thường được phục vụ qua tutorials thực tế."},{id:"C",text:"Nhóm Support Engineers — vì họ không bao giờ đọc changelog.",explanation:"Sai. Support Engineers là 1 trong 5 personas, không phải phân bậc trình độ developer trong DX."},{id:"D",text:"Nhóm Expert — thường bị bỏ quên; họ cần tài liệu API Reference đầy đủ chi tiết và khả năng tùy biến sâu thay vì chỉ các hướng dẫn cơ bản.",explanation:"Chính xác (Ch.2)! DX xuất sắc phải phục vụ trọn vẹn Novice (Time to Hello World), Intermediate (tutorials) và Expert (reference đầy đủ & customization)."}],correctId:"D"},{id:"api-q5",conceptTag:"Ch.2 • Rate Limit vs. Quota",question:"Khi thiết kế API Packaging & Plans (như Twilio SendGrid hoặc Magic Cloud), sự khác biệt chính xác giữa Rate Limit và Quota là gì?",options:[{id:"A",text:"Rate Limit giới hạn số request trong cửa sổ thời gian ngắn (giây/phút) để bảo vệ hạ tầng; Quota giới hạn tổng số request trong chu kỳ dài (ngày/tháng) gắn với gói cước.",explanation:"Chính xác (Ch.2 & Ch.8)! Ví dụ gói Free có thể giới hạn Rate Limit 15 req/phút và Quota 1.000 req/ngày."},{id:"B",text:"Rate Limit chỉ áp dụng cho gói trả phí Pro, còn Quota chỉ áp dụng cho gói Free.",explanation:"Sai. Cả gói Free lẫn Pro đều cần cả Rate Limit và Quota ở các ngưỡng khác nhau."},{id:"C",text:"Rate Limit tính theo dung lượng băng thông (GB), còn Quota tính theo số lượng API key.",explanation:"Sai. Cả hai chủ yếu đo theo số request (hoặc tài nguyên tiêu thụ) nhưng khác nhau ở khung thời gian và mục đích."},{id:"D",text:"Vượt Rate Limit trả về `500 Internal Server Error`, còn vượt Quota trả về `404 Not Found`.",explanation:"Sai. Cả hai đều chuẩn hóa trả về `429 Too Many Requests` kèm thông tin `Retry-After` / hướng dẫn nâng cấp."}],correctId:"A"},{id:"api-q6",conceptTag:"Ch.2 • API PO & Design Consistency",question:"Ba phản mẫu (anti-patterns) thiết kế nào phá hỏng tính nhất quán (Consistency) của API như các mảnh ghép LEGO theo Chương 2?",options:[{id:"A",text:"Dùng JSON thay XML, đặt URI số nhiều và cung cấp Sandbox thử nghiệm.",explanation:"Sai. Đây đều là các thực hành tốt."},{id:"B",text:"Trộn lẫn `snake_case` và `camelCase`, đổi cấu trúc payload không có versioning, và ẩn hoặc thay đổi đột ngột rate limits.",explanation:"Chính xác (Ch.2)! Ba lỗi này làm giảm mạnh niềm tin của developer và tăng chi phí tích hợp."},{id:"C",text:"Bổ nhiệm API Product Owner, xuất bản Changelog và công khai Status Page.",explanation:"Sai. Đây là trụ cột của API-as-a-Product và nguyên tắc Transparency của API Portal."},{id:"D",text:"Dùng định giá Hybrid và cung cấp Pricing Calculator minh bạch.",explanation:"Sai. Đây là khuyến nghị tốt cho chiến lược API Monetization."}],correctId:"B"},{id:"api-q7",conceptTag:"Ch.3 • 7-Step API Lifecycle",question:"Trong mô hình Vòng đời API 7 bước (Design → Dev/Test → Deploy → Publish → Consume/Monitor → Update → Retire), giai đoạn nào thường kéo dài lâu nhất và điều gì cần lưu ý về Retirement?",options:[{id:"A",text:"Giai đoạn Design kéo dài lâu nhất; Retirement chỉ cần bàn tới khi sắp tắt server.",explanation:"Sai. Design cần nhanh và lặp sớm; Retirement phải được hoạch định từ đầu vòng đời."},{id:"B",text:"Giai đoạn Deployment kéo dài lâu nhất; Retirement có thể thực hiện ngay lập tức qua 1 email.",explanation:"Sai. Tắt đột ngột là phản mẫu phá vỡ hợp đồng với consumer."},{id:"C",text:"Giai đoạn Consuming & Monitoring kéo dài lâu nhất; Retirement (Sunsetting) phải diễn ra từ từ, báo trước sớm và có phương án thay thế rõ ràng.",explanation:"Chính xác (Ch.3 & Ch.13)! Phần lớn vòng đời API nằm ở vận hành/giám sát traffic, lỗi, bảo mật và cuối cùng phải sunset minh bạch."},{id:"D",text:"Giai đoạn Development kéo dài lâu nhất; Retirement không áp dụng cho Internal API.",explanation:"Sai. Internal API cũng cần kế hoạch sunset để không làm sập các đội nhóm nội bộ."}],correctId:"C"},{id:"api-q8",conceptTag:"Ch.3 • 4 Golden Rules of Non-Breaking Updates",question:'Thay đổi nào sau đây VI PHẠM một trong "4 Quy tắc vàng Non-breaking Update" ở Chương 3?',options:[{id:"A",text:"Thêm một thuộc tính `loyalty_points` mới ở dạng tùy chọn (optional) vào response JSON.",explanation:"Sai. Thêm trường optional tuân thủ quy tắc số 4 (Anything added MUST be optional)."},{id:"B",text:"Chuyển trường `phone_number` trong request body từ tùy chọn (optional) sang bắt buộc (`required`).",explanation:'Chính xác (Ch.3, p. 94)! Vi phạm trực tiếp quy tắc số 3: "MUST NOT make optional things required" — sẽ làm hỏng lập tức mọi client cũ không gửi trường này.'},{id:"C",text:"Bổ sung một query parameter lọc mới không bắt buộc với giá trị mặc định giữ nguyên hành vi cũ.",explanation:"Sai. Đây là mở rộng tương thích ngược an toàn."},{id:"D",text:"Tạo một endpoint tài nguyên mới song song mà không động vào endpoint hiện tại.",explanation:"Sai. Tạo tài nguyên mới giữ nguyên hợp đồng cũ là cách tiến hóa an toàn."}],correctId:"B"},{id:"api-q9",conceptTag:"Ch.3 • Design-First vs. Code-First",question:"Tại sao sách khẳng định nên chọn Design-first (OpenAPI làm SSOT) thay vì lấy mã nguồn backend (Code-first) làm Single Source of Truth?",options:[{id:"A",text:"Vì Code-first không thể sinh ra được file JSON nào cả.",explanation:"Sai. Code-first vẫn có công cụ annotation sinh OAS, nhưng nó sinh ra sau khi đã lỡ viết code."},{id:"B",text:"Vì Design-first giúp bỏ hoàn toàn bước viết unit test và integration test.",explanation:"Sai. Design-first thúc đẩy contract testing chứ không bỏ qua kiểm thử."},{id:"C",text:"Vì Code khó đọc với stakeholder phi kỹ thuật, không biểu đạt intended usage và thay đổi liên tục; còn OAS ở pha Design sinh ngay Mock Servers, Docs và Client SDK để nhận feedback sớm.",explanation:"Chính xác (Ch.3)! Vòng phản hồi nhanh (Quick Feedback Loop) từ Mock Server giúp phát hiện sai sót thiết kế trước khi tốn chi phí code backend."},{id:"D",text:"Vì OpenAPI chỉ hoạt động khi không có bất kỳ mã nguồn backend nào.",explanation:"Sai. Backend vẫn triển khai và được kiểm chứng khớp với OAS contract."}],correctId:"C"},{id:"api-q10",conceptTag:"Ch.4 • DDD Building Blocks",question:"Trong áp dụng DDD cho thiết kế API ngân hàng (Banking Domain), phát biểu nào mô tả đúng nhất sự khác biệt giữa Bounded Context, Entity và Value Object?",options:[{id:"A",text:"Bounded Context cho phép một thuật ngữ như `Customer` mang ngữ nghĩa riêng ở từng ngữ cảnh; Entity được định danh bằng immutable ID (vd `Transaction`); Value Object không có ID và so sánh theo giá trị (vd `Money`).",explanation:"Chính xác (Ch.4)! Ngoài ra Aggregate Root (vd `LoanApplication`) kiểm soát ranh giới nhất quán giao dịch cho các đối tượng bên trong."},{id:"B",text:"Entity và Value Object đều bắt buộc phải có khóa chính tự tăng riêng biệt trong API.",explanation:"Sai. Value Object (như `Money` gồm amount + currency) không có identity ID riêng và bất biến (immutable)."},{id:"C",text:"Bounded Context yêu cầu toàn bộ công ty phải dùng duy nhất một schema `Customer` giống hệt nhau mọi nơi.",explanation:"Sai. Bounded Context sinh ra chính để tách ranh giới ngữ nghĩa thay vì ép 1 mô hình khổng lồ duy nhất."},{id:"D",text:"Generic Subdomain (như Auth/Notification) luôn phải tự code từ đầu thay vì mua sẵn.",explanation:"Sai. Core Subdomain mới là nơi tự xây để tạo lợi thế cạnh tranh; Generic Subdomain nên mua sẵn hoặc dùng dịch vụ chuẩn."}],correctId:"A"},{id:"api-q11",conceptTag:"Ch.4 • DDD Experience API vs. CRUD Anti-Pattern",question:"Khi thiết kế luồng thanh toán thương mại điện tử theo DDD, vì sao `POST /checkout` (Experience-based API) vượt trội hơn chuỗi 4 lời gọi CRUD rời rạc (`/cart/add`, `/shipping/cost`, `/discount/apply`, `/payment/process`)?",options:[{id:"A",text:"Vì chuẩn REST cấm dùng quá 3 endpoints trong cùng một ứng dụng.",explanation:"Sai. REST không giới hạn số endpoints; vấn đề nằm ở ranh giới nghiệp vụ và giao dịch."},{id:"B",text:"Vì REST resources có thể đại diện cho business workflows chứ không chỉ bảng DB; gói trọn checkout vào 1 transaction giảm độ trễ mạng, tránh rò rỉ logic nghiệp vụ sang client và giữ toàn vẹn trạng thái.",explanation:"Chính xác (Ch.4)! Anti-pattern CRUD ép client tự quản lý trạng thái nửa chừng giữa 4 lời gọi rời rạc."},{id:"C",text:"Vì `POST /checkout` tự động được trình duyệt cache giống như `GET`.",explanation:"Sai. `POST` mặc định không được cache như `GET`."},{id:"D",text:"Vì Experience-based API không cần kiểm tra xác thực hay tồn kho.",explanation:"Sai. Trái lại, nó kiểm soát toàn vẹn tồn kho và quy tắc nghiệp vụ tập trung ngay trong Aggregate."}],correctId:"B"},{id:"api-q12",conceptTag:"Ch.4 • OWASP API Security Top 10 & DDD",question:"Thiết kế theo DDD giúp giảm thiểu trực tiếp các lỗ hổng OWASP API Security Top 10 nào sau đây?",options:[{id:"A",text:"Chỉ giúp chống tấn công DDoS tầng mạng L3/L4.",explanation:"Sai. DDoS tầng mạng do hạ tầng/CDN/WAF xử lý, không phải trọng tâm của DDD."},{id:"B",text:"Loại bỏ hoàn toàn nhu cầu sử dụng HTTPS/TLS và OAuth 2.0.",explanation:"Sai. DDD bổ trợ và tách rõ IAM domain dùng OAuth/JWT, không thay thế mã hóa đường truyền."},{id:"C",text:"BOLA (phân quyền theo từng domain/entity), Broken Object Property-Level Authorization (encapsulation qua Aggregates) và Unrestricted Access to Sensitive Business Flows (chống scalper bằng Aggregate invariants & domain events).",explanation:"Chính xác (Ch.4)! Sách minh họa rõ case chống bot scalper mua máy chơi game nhờ kiểm soát chặt business invariants ngay ở tầng Domain."},{id:"D",text:"Chỉ ngăn chặn lỗi biên dịch TypeScript trên trình duyệt.",explanation:"Sai."}],correctId:"C"},{id:"api-q13",conceptTag:"Ch.5 • 4 API Styles & GraphQL Trade-offs",question:"So sánh GraphQL (Query-based) với REST (Resource-based) ở Chương 5, đánh đổi (trade-off) lớn nhất cần cân nhắc khi chọn GraphQL là gì?",options:[{id:"A",text:"GraphQL không thể giải quyết vấn đề over-fetching và under-fetching.",explanation:"Sai. Giải quyết over-fetching và under-fetching chính là thế mạnh số 1 của GraphQL."},{id:"B",text:"GraphQL bắt buộc phải truyền dữ liệu bằng định dạng XML giống SOAP.",explanation:"Sai. GraphQL trao đổi dữ liệu dạng JSON."},{id:"C",text:"GraphQL chỉ chạy được trên giao thức UDP nên không hỗ trợ trình duyệt web.",explanation:"Sai. GraphQL chạy phổ biến trên HTTP."},{id:"D",text:"Khó tận dụng HTTP native caching (thường dùng `POST /graphql`), phức tạp hóa rate limiting/bảo mật độ sâu truy vấn (query depth) và không hỗ trợ hypermedia controls.",explanation:"Chính xác (Ch.5)! Trong khi đó REST (86% thị phần) tận dụng tối đa HTTP caching và HATEOAS."}],correctId:"D"},{id:"api-q14",conceptTag:"Ch.5 • AsyncAPI 3.0 & Dead Letter Queues",question:"Trong đặc tả AsyncAPI 3.0.0 cho kiến trúc Event-Driven (ví dụ `Account Service` ở Chương 5), đâu là cấu trúc lõi và cơ chế xử lý lỗi quan trọng cần có?",options:[{id:"A",text:"Khai báo `channels`, `operations` (`send`/`receive`), `messages` tách bạch nhau; và trang bị Dead Letter Queues (DLQs) để cách ly sự kiện xử lý lỗi không làm tắc pipeline.",explanation:"Chính xác (Ch.5)! AsyncAPI 3.0 tách `channels` khỏi `operations` để tái sử dụng sạch sẽ, còn DLQ là thành phần sống còn cho độ tin cậy EDA."},{id:"B",text:"Dùng `paths` và HTTP status codes `200/404` giống hệt OpenAPI 3.1.",explanation:"Sai. AsyncAPI mô tả messaging bất đồng bộ qua `channels`/`operations`/`messages`, không dùng REST `paths`."},{id:"C",text:"Cấm dùng Kafka hoặc RabbitMQ vì AsyncAPI chỉ dành cho WebSockets trình duyệt.",explanation:"Sai. AsyncAPI hỗ trợ đa giao thức gồm Kafka, RabbitMQ (AMQP), MQTT, WebSockets, AWS SNS/SQS."},{id:"D",text:"Xóa bỏ ngay mọi sự kiện thất bại mà không lưu vết để tiết kiệm bộ nhớ broker.",explanation:"Sai. Bỏ qua sự kiện lỗi gây mất dữ liệu nghiêm trọng — cần DLQ để điều tra và phát lại."}],correctId:"A"},{id:"api-q15",conceptTag:"Ch.5 • Mixing Styles & REST Data Complexity",question:'Một hệ thống thương mại điện tử hiện đại áp dụng "Mixing Styles" như thế nào cho hiệu quả, và REST có công cụ gì để xử lý bài toán dữ liệu phức tạp mà không phải bỏ REST?',options:[{id:"A",text:"Bắt buộc chọn duy nhất 1 style cho toàn công ty để tránh phải học nhiều công cụ.",explanation:"Sai. Chương 5 khẳng định hệ thống thực tế hiếm khi chỉ dùng 1 style mà nên phối hợp theo điểm mạnh từng bài toán."},{id:"B",text:"Kết hợp REST (Orders/Checkout chuẩn hóa, cache tốt) + GraphQL (tổng hợp dữ liệu trang sản phẩm phức tạp cho mobile/web) + Webhooks/EDA (thông báo trạng thái real-time); REST xử lý data complexity bằng Sparse Fieldsets và Content Negotiation.",explanation:"Chính xác (Ch.5)! Decision Framework 8 chiều cũng lưu ý đến nhóm consumer mới là Intelligent Agents (IAs)."},{id:"C",text:"Dùng SOAP cho ứng dụng mobile, gRPC cho trình duyệt công khai và REST cho mọi message queue.",explanation:"Sai. Cách ghép này đi ngược hoàn toàn ưu thế từng style."},{id:"D",text:"Dùng polling `GET` mỗi 100ms thay cho Webhooks/EDA để đơn giản hóa kiến trúc.",explanation:"Sai. Polling dày đặc gây lãng phí băng thông và quá tải máy chủ."}],correctId:"B"},{id:"api-q16",conceptTag:"Ch.6 • HTTP/2 & HTTP/3 (QUIC)",question:"Khi nâng cấp hạ tầng từ HTTP/1.1 lên HTTP/2 và HTTP/3 (chạy trên QUIC/UDP), đội ngũ thiết kế REST API cần thay đổi cấu trúc endpoints và hợp đồng OpenAPI như thế nào?",options:[{id:"A",text:"Phải viết lại toàn bộ URI sang định dạng nhị phân và đổi toàn bộ `GET` thành `POST`.",explanation:"Sai. Ngữ nghĩa HTTP (methods, URIs, status codes) được giữ nguyên vẹn."},{id:"B",text:"Phải bỏ toàn bộ JSON và chuyển sang Protocol Buffers vì HTTP/3 dùng UDP.",explanation:"Sai. HTTP/3 vận chuyển hoàn toàn bình thường JSON, HAL hay bất kỳ media type nào."},{id:"C",text:"KHÔNG cần thay đổi thiết kế REST API — HTTP/2 (multiplexing, header compression) và HTTP/3 (QUIC giảm độ trễ & chống packet loss tốt trên mobile) được xử lý minh bạch ở tầng hạ tầng server/network.",explanation:"Chính xác (Ch.6)! Đây là điểm nhấn quan trọng: đầu tư vào chuẩn REST bền vững không bị lỗi thời khi giao thức vận chuyển nâng cấp."},{id:"D",text:"Phải tắt toàn bộ cơ chế caching (`ETag`, `Cache-Control`) vì QUIC không hỗ trợ cache.",explanation:"Sai. Caching HTTP vẫn hoạt động hoàn toàn tương thích."}],correctId:"C"},{id:"api-q17",conceptTag:"Ch.6 • PATCH: RFC 6902 vs. RFC 7396",question:"So sánh hai chuẩn cập nhật một phần cho `PATCH` là RFC 6902 (JSON Patch) và RFC 7396 (JSON Merge Patch), nhận định nào sau đây CHÍNH XÁC?",options:[{id:"A",text:"RFC 7396 (`application/merge-patch+json`) tự nhiên idempotent và dùng giá trị `null` để xóa trường (nhưng thay toàn bộ mảng); RFC 6902 (`application/json-patch+json`) gửi danh sách lệnh `add/remove/replace/move/test` và có thể đạt idempotency khi kết hợp lệnh `test` cùng chỉ số tường minh.",explanation:"Chính xác (Ch.6)! Hiểu rõ hai RFC này giúp tránh bug mất phần tử mảng hoặc xóa nhầm trường `null` trên production."},{id:"B",text:"RFC 6902 luôn tự nhiên idempotent trong mọi trường hợp kể cả khi thêm phần tử vào cuối mảng `/-`.",explanation:"Sai. Thêm `/-` lặp lại sẽ chèn nhiều phần tử trùng; mặc định RFC 6902 không idempotent trừ khi có guard như lệnh `test`."},{id:"C",text:"RFC 7396 cho phép gán giá trị `null` thực sự cho một thuộc tính mà không xóa thuộc tính đó.",explanation:'Sai. Hạn chế đặc trưng của RFC 7396 là `null` mang nghĩa "xóa khóa này khỏi object đích".'},{id:"D",text:"Cả hai chuẩn đều dùng chung Content-Type là `application/json` để server tự đoán.",explanation:"Sai. Phải dùng đúng media type tường minh `application/json-patch+json` hoặc `application/merge-patch+json`."}],correctId:"A"},{id:"api-q18",conceptTag:"Ch.6 • 6 Roy Fielding REST Constraints",question:'Trong 6 ràng buộc kiến trúc REST của Roy Fielding (2000), ràng buộc nào là TÙY CHỌN (optional) và yếu tố nào nằm trong ràng buộc "Uniform Interface" giúp AI tự khám phá API?',options:[{id:"A",text:"Stateless là tùy chọn; JSON Schema nằm trong Uniform Interface.",explanation:"Sai. Stateless là ràng buộc bắt buộc cốt lõi của REST."},{id:"B",text:"Cacheable là tùy chọn; GraphQL nằm trong Uniform Interface.",explanation:"Sai. Cacheable là 1 trong 5 ràng buộc bắt buộc; GraphQL là một API style khác."},{id:"C",text:"Layered System là tùy chọn; OAuth 2.0 nằm trong Uniform Interface.",explanation:"Sai. Layered System là ràng buộc bắt buộc cho phép chèn Gateway/Proxy/CDN minh bạch."},{id:"D",text:"Code on Demand là ràng buộc tùy chọn duy nhất; HATEOAS (Hypermedia as the Engine of Application State) nằm trong Uniform Interface giúp cả human và AI tự khám phá hành động hợp lệ.",explanation:"Chính xác (Ch.6)! 6 ràng buộc gồm: Client-server, Stateless, Cacheable, Uniform interface (có HATEOAS), Layered system và Code on demand (optional)."}],correctId:"D"},{id:"api-q19",conceptTag:"Ch.6 • RMM vs. WADMM Maturity Models",question:"Sự khác biệt về góc nhìn giữa Richardson Maturity Model (RMM L0–L3) và Mike Amundsen’s Web API Design Maturity Model (WADMM L0–L3) là gì?",options:[{id:"A",text:"RMM đánh giá mức độ tận dụng kỹ thuật giao thức HTTP/Web (L0 POX → L1 Resources → L2 HTTP Verbs → L3 Hypermedia); WADMM đánh giá tư duy thiết kế theo hướng nghiệp vụ/người dùng (L0 Database-centric → L1 Object-centric → L2 Resource-centric → L3 Affordance-centric).",explanation:"Chính xác (Ch.6)! RMM L3 là REST thực thụ về mặt kỹ thuật, còn WADMM L3 (Affordance-centric) bảo đảm API phản ánh đúng hành động nghiệp vụ người dùng cần."},{id:"B",text:"RMM có 10 cấp độ, còn WADMM chỉ áp dụng cho GraphQL.",explanation:"Sai. Cả hai đều gồm 4 cấp độ từ Level 0 đến Level 3."},{id:"C",text:"Theo RMM, chỉ cần đạt Level 2 (HTTP Verbs & Status Codes) là đã là REST thực thụ đầy đủ.",explanation:'Sai. Chương 6 & 12 nhấn mạnh Level 2 mới chỉ là "REST-ish"; chỉ Level 3 (Hypermedia) mới là REST thực thụ.'},{id:"D",text:"WADMM khuyến khích thiết kế L0 Database-centric vì phản ánh trung thực nhất cấu trúc bảng SQL.",explanation:"Sai. Database-centric là mức trưởng thành thấp nhất (L0) cần vượt qua."}],correctId:"A"},{id:"api-q20",conceptTag:"Ch.7 • Minimal API Surface Principle (YAGNI)",question:"Nguyên lý Minimal API Surface & YAGNI (lấy cảm hứng từ Adidas API Guidelines ở Chương 7) khuyến nghị điều gì khi thiết kế payload `Product`?",options:[{id:"A",text:"Trả về toàn bộ các cột trong bảng DB (`stock_quantity`, `supplier_cost`, `relatedProducts`...) phòng khi sau này client cần.",explanation:"Sai. Đây chính là phản mẫu Over-engineered gây phình payload, khó bỏ về sau và dẫn tới lỗ hổng Excessive Data Exposure."},{id:"B",text:"Chỉ phơi bày tối thiểu các thuộc tính thực sự cần cho nhu cầu hiện tại (ví dụ `id`, `name`, `price`, `url`), rồi mở rộng dần có kiểm soát vì trường đã công bố rất khó thu hồi.",explanation:'Chính xác (Ch.7)! Kết hợp quy tắc Non-breaking #1 ("MUST NOT take anything away"), Minimal Surface bảo vệ API gọn nhẹ và an toàn dài hạn.'},{id:"C",text:"Mã hóa toàn bộ thuộc tính JSON thành chuỗi base64 duy nhất để giảm số lượng key.",explanation:"Sai. Làm mất tính tự mô tả, khó debug và phá vỡ contract schema."},{id:"D",text:"Bỏ hẳn trường `id` và `url` để tiết kiệm tối đa dung lượng JSON.",explanation:"Sai. Vẫn cần đủ thuộc tính định danh và liên kết đáp ứng use case thực tế."}],correctId:"B"},{id:"api-q21",conceptTag:"Ch.7 • Logical vs. Physical Model & 6-Step Modeling",question:"Trong quy trình xây dựng API Design Domain Model (Chương 7), tại sao cần tách Logical Model khỏi Physical Model và đi đủ 6 bước DDD Modeling trước khi viết OAS?",options:[{id:"A",text:"Logical Model giữ ổn định các thực thể, quan hệ và trạng thái theo Ubiquitous Language của nghiệp vụ; Physical Model mới tối ưu chi tiết kỹ thuật payload/wire format và biên dịch ra OAS ở bước cuối.",explanation:"Chính xác (Ch.7)! 6 bước cho Magic Items Store: Ubiquitous Language → Use Cases → Verbs/State Machine → JSON Schema → State Transitions → Biên dịch OAS."},{id:"B",text:"Logical Model là file YAML OpenAPI, còn Physical Model là phần cứng máy chủ triển khai.",explanation:"Sai. Physical Model trong API Modeling đề cập đến cấu trúc biểu diễn dữ liệu/payload cụ thể trên dây mạng."},{id:"C",text:"API Profiles thay thế hoàn toàn nhu cầu xác định Use Cases và State Machine.",explanation:"Sai. API Profiles đóng gói SLA, Security, Scope theo nhóm consumer chứ không thay thế mô hình nghiệp vụ."},{id:"D",text:"Nên viết file OpenAPI trước tiên rồi mới phỏng vấn chuyên gia nghiệp vụ tìm thuật ngữ.",explanation:"Sai. Bước 1 luôn là thu thập Ubiquitous Language từ 5 nguồn (stakeholders, docs, quy trình hiện hữu, domain experts, feedback)."}],correctId:"A"},{id:"api-q22",conceptTag:"Ch.8 • SLA4OAI 1.0.0 & x- Extensions",question:"Vai trò của chuẩn `SLA4OAI 1.0.0` và các `x-` OpenAPI Extensions trong Chương 8 là gì?",options:[{id:"A",text:"Thay thế hoàn toàn ngôn ngữ lập trình backend bằng cấu hình YAML.",explanation:"Sai. SLA4OAI mô tả hợp đồng SLA/gói cước, không thay thế logic backend."},{id:"B",text:"Chỉ dùng để đổi màu giao diện tài liệu SwaggerUI.",explanation:"Sai. Chúng phục vụ mục đích quản trị hợp đồng, SLA và tích hợp công cụ/gateway."},{id:"C",text:"Mã hóa tường minh các cam kết kinh doanh (gói `base`/`free`/`pro`, rate limits, quotas, hành vi `429`) và siêu dữ liệu tùy biến gắn liền với OpenAPI Contract để tự động đồng bộ API Gateway.",explanation:"Chính xác (Ch.8)! Một API Contract đầy đủ gồm 5 trụ cột: Endpoints, Data Models, Security, Business Commitments (SLA4OAI) và Legal/Compliance."},{id:"D",text:"Các `x-` extensions bị cấm hoàn toàn trong OpenAPI 3.1.0.",explanation:"Sai. OpenAPI 3.1 vẫn hỗ trợ chính thức Specification Extensions bắt đầu bằng tiền tố `x-`."}],correctId:"C"},{id:"api-q23",conceptTag:"Ch.8 • Contract ROI & Central API Repo SSOT",question:"Theo số liệu thực chứng Postman State of the API 2023 được trích dẫn ở Chương 8, việc quản trị API Contract tập trung (Central API Design Repo SSOT + CI/CD) mang lại tác động nào?",options:[{id:"A",text:"Chậm tốc độ ra mắt thị trường 50% vì phải viết đặc tả trước khi code.",explanation:"Sai. Thực tế ngược lại: thời gian ra mắt thị trường (TTM) nhanh hơn rõ rệt nhờ làm việc song song trên contract."},{id:"B",text:"Không ảnh hưởng tới bảo mật hay tuân thủ pháp lý (GDPR/HIPAA/PCI DSS).",explanation:"Sai. Contract tập trung giúp giảm mạnh sự cố bảo mật và gắn kết sớm ràng buộc pháp lý/termsOfService."},{id:"C",text:"Chỉ hữu ích với các tập đoàn lớn trên 10.000 kỹ sư, không hợp với nhóm vừa và nhỏ.",explanation:"Sai. Nhóm nhỏ càng hưởng lợi lớn từ SSOT + Spectral + Prism tự động hóa."},{id:"D",text:"Tăng `+70%` tốc độ ra mắt thị trường (TTM), giảm `-65%` sự cố production, giảm `-55%` sự cố bảo mật và giảm `-60%` thời gian onboarding.",explanation:"Chính xác (Ch.8)! Minh họa thực tế qua Netflix, Stripe, Shopify, Twilio, Adidas, Spotify và Back Market."}],correctId:"D"},{id:"api-q24",conceptTag:"Ch.9 • OAS 3.1 Response Headers & Default Response",question:"Theo đặc tả OpenAPI 3.1 ở Chương 9, điều gì xảy ra nếu bạn khai báo header `Content-Type` bên trong đối tượng `responses.<code >.headers`, và vì sao nên tránh lạm dụng `default` response?",options:[{id:"A",text:"OAS 3.1 tự động bỏ qua `Content-Type` trong `headers` vì media type được quyết định bởi đối tượng `content`; lạm dụng `default` response làm hợp đồng mơ hồ thay vì khai báo tường minh từng mã lỗi `400/401/403/404/409/429`.",explanation:"Chính xác (Ch.9)! Trong `responses.content`, media type cụ thể (như `application/problem+json`) luôn thắng wildcard (`*/*`)."},{id:"B",text:"OAS 3.1 bắt buộc phải khai báo lặp lại `Content-Type` trong cả `headers` lẫn `content`.",explanation:"Sai. Đặc tả OAS quy định rõ `Content-Type` trong `headers` sẽ bị bỏ qua."},{id:"C",text:"Nên thay thế toàn bộ mã `4xx`/`5xx` bằng duy nhất một mục `default` để file YAML ngắn gọn nhất.",explanation:"Sai. Sách cảnh báo đây là anti-pattern khiến client, mock server và SDK không biết các tình huống lỗi cụ thể."},{id:"D",text:"Trường `description` bên trong mỗi response là tùy chọn không bắt buộc trong OAS 3.1.",explanation:"Sai. `description` (hỗ trợ Markdown) là trường bắt buộc trong mọi Response Object."}],correctId:"A"},{id:"api-q25",conceptTag:"Ch.9 • OAS 3.1 Security Logic (OR vs. AND)",question:"Trong OpenAPI 3.1, cách diễn giải logic của khối `security` nào dưới đây là ĐÚNG?",options:[{id:"A",text:"Nhiều phần tử trong mảng `security` mang nghĩa AND (phải thỏa mãn tất cả); nhiều scope trong cùng một scheme mang nghĩa OR.",explanation:"Sai — bị đảo ngược hoàn toàn!"},{id:"B",text:"Nhiều phần tử object trong mảng `security` mang nghĩa OR (chỉ cần thỏa 1 phương án); nhiều scheme/scopes trong cùng 1 object mang nghĩa AND; `security: []` ở cấp operation mở công khai (public override).",explanation:"Chính xác (Ch.9)! Sách cũng khuyến nghị `oauth2` là scheme tốt nhất nhờ hỗ trợ fine-grained scopes & delegation."},{id:"C",text:"Gắn `security: []` ở cấp operation nghĩa là khóa hoàn toàn endpoint, cấm mọi người gọi.",explanation:"Sai. `security: []` xóa bỏ yêu cầu bảo mật kế thừa từ cấp global để đánh dấu endpoint công khai."},{id:"D",text:"OpenAPI 3.1 không cho phép ghi đè (override) global `security` ở từng operation riêng lẻ.",explanation:"Sai. Operation-level `security` hoàn toàn ghi đè global `security`."}],correctId:"B"},{id:"api-q26",conceptTag:"Ch.9 • deepObject, components/$ref & Arazzo 2024",question:"Khi thiết kế tham số lọc phức tạp, tái sử dụng thành phần và mô tả chuỗi gọi nhiều bước trong hệ sinh thái OpenAPI 2024–2025, tổ hợp nào sau đây là chuẩn xác?",options:[{id:"A",text:"Tham số `in: path` có thể đặt `required: false`; dùng Swagger 2.0 thay cho Arazzo.",explanation:"Sai. Tham số `path` luôn BẮT BUỘC `required: true`."},{id:"B",text:"Copy-paste toàn bộ schema lỗi lặp lại vào mọi path vì `$ref` không hỗ trợ file ngoài.",explanation:"Sai. `$ref` hỗ trợ cả local lẫn external references cho 9 nhóm `components`."},{id:"C",text:"Dùng `style: deepObject` + `explode: true` cho query object (`filter[category]=wands`), tái sử dụng 9 nhóm `components` qua `$ref`, và dùng chuẩn Arazzo Specification (2024) để mô tả chuỗi workflow nhiều bước gọi nối tiếp.",explanation:"Chính xác (Ch.9)! Đồng thời phân biệt rõ: OpenAPI là chuẩn đặc tả, còn Swagger là bộ công cụ (SwaggerUI/Editor/Codegen)."},{id:"D",text:"Arazzo Specification (2024) là thư viện thay thế HTTP/3 trên trình duyệt.",explanation:"Sai. Arazzo là đặc tả chính thức của OpenAPI Initiative để mô tả multi-step API workflows."}],correctId:"C"},{id:"api-q27",conceptTag:"Ch.10 • Shift-Left 4-Gate CI/CD Pipeline",question:"Thứ tự và nhiệm vụ chuẩn của 4 cổng kiểm soát trong Shift-Left CI/CD Pipeline cho OpenAPI Contract ở Chương 10 là gì?",options:[{id:"A",text:"Gate 1 `spectral lint` (+ OPA Rego policy) → Gate 2 `openapi-changes` (chặn breaking changes) → Gate 3 `prism` (kiểm chứng request/response khớp contract) → Gate 4 `schemathesis --checks all` (property-based fuzz testing tìm edge cases & lỗi `5xx`).",explanation:"Chính xác (Ch.10)! Phát hiện lỗi ngay từ PR trên Central API Design Repo giúp giảm tối đa chi phí sửa lỗi trên production."},{id:"B",text:"Chạy fuzz testing `schemathesis` trên production trước, rồi mới chạy `spectral lint` sau khi deploy.",explanation:"Sai. Đi ngược nguyên tắc Shift-Left và gây rủi ro lớn khi fuzz trực tiếp lên production."},{id:"C",text:"Chỉ cần dùng `SwaggerUI` là đủ thay thế cả 4 cổng kiểm tra tự động.",explanation:"Sai. SwaggerUI là công cụ hiển thị tài liệu (Docs Generator), không thực hiện linting, breaking-change diff hay fuzzing."},{id:"D",text:"`openapi-changes` dùng để sinh mock server, còn `prism` dùng để đo độ phủ code unit test.",explanation:"Sai vai trò công cụ: `openapi-changes` phát hiện breaking changes; `prism` là mock/contract validator."}],correctId:"A"},{id:"api-q28",conceptTag:"Ch.10 • RFC 9457 Problem Details",question:"Khi trả về lỗi nghiệp vụ như hết hàng `409 Conflict` theo chuẩn `RFC 9457` (kế nhiệm `RFC 7807`), cấu trúc phản hồi nào sau đây đạt chuẩn công nghiệp?",options:[{id:"A",text:'Trả HTTP `200 OK` kèm body `{ "success": false, "msg": "Out of stock" }`.',explanation:"Sai. Trả `200 OK` cho lỗi là anti-pattern kinh điển phá vỡ HTTP semantics và caching/monitoring."},{id:"B",text:"Trả `text/plain` kèm toàn bộ stack trace của máy chủ để developer dễ sửa.",explanation:"Sai. Rò rỉ stack trace là lỗ hổng bảo mật nghiêm trọng và không thể parse tự động."},{id:"C",text:"Trả `Content-Type: application/problem+json` với các trường chuẩn `type` (URI), `title`, `status`, `detail`, `instance` cùng các extension fields đặc thù miền (như `product_id`, `available_quantity`).",explanation:"Chính xác (Ch.10)! Chuẩn hóa lỗi bằng `application/problem+json` giúp cả developer lúc 2h sáng lẫn AI Agent xử lý lỗi nhất quán."},{id:"D",text:'Chỉ trả về đúng 1 mã số lỗi nội bộ `{ "err": 9042 }` không kèm URI giải thích.',explanation:"Sai. Mã số nội bộ không tự mô tả và ép client phải tra bảng thủ công."}],correctId:"C"},{id:"api-q29",conceptTag:"Ch.10 • Cursor vs. Offset Pagination",question:"Vì sao Cursor-based Pagination được ưu tiên hơn Offset-based Pagination (`limit`/`offset`) cho các tập dữ liệu lớn hoặc thay đổi liên tục theo thời gian thực?",options:[{id:"A",text:"Vì Cursor-based Pagination cho phép người dùng nhảy trực tiếp đến trang bất kỳ như trang số 47.",explanation:"Sai. Nhảy trang tùy ý là ưu điểm của Offset-based; Cursor tối ưu duyệt tuần tự."},{id:"B",text:"Vì Offset-based bị chậm dần ở trang sâu (quét/bỏ qua hàng triệu dòng) và bị lệch/trùng bản ghi khi có item mới chèn vào; Cursor-based đạt hiệu năng ổn định O(1) và nhất quán trên dữ liệu động.",explanation:"Chính xác (Ch.10)! Đặc biệt quan trọng cho lịch sử giao dịch, feed đơn hàng và AI Agents duyệt catalog."},{id:"C",text:"Vì OpenAPI 3.1 không hỗ trợ khai báo tham số số nguyên `offset`.",explanation:"Sai. OpenAPI 3.1 hỗ trợ cả hai kiểu, nhưng Cursor vượt trội về hiệu năng và tính nhất quán."},{id:"D",text:"Vì Cursor-based tự động loại bỏ nhu cầu đánh Index trong cơ sở dữ liệu.",explanation:"Sai. Cursor vẫn dựa vào cột có index (như timestamp/ID) để truy xuất O(1)/seek nhanh."}],correctId:"B"},{id:"api-q30",conceptTag:"Ch.10 • No Bulk Operations Anti-Pattern",question:'Tại sao Chương 10 cảnh báo tránh thiết kế các endpoint "Bulk Operations" tùy tiện (như nhồi 500 thao tác hỗn hợp vào một `POST /bulk`) trong REST API?',options:[{id:"A",text:"Vì giao thức HTTP không cho phép gửi mảng JSON trong request body.",explanation:"Sai. HTTP vẫn gửi được mảng JSON bình thường."},{id:"B",text:"Vì Bulk Operations luôn chạy nhanh hơn HTTP/2 multiplexing 100 lần.",explanation:"Sai. HTTP/2 & HTTP/3 multiplexing đã giải quyết rất tốt chi phí nhiều request nhỏ mà vẫn giữ ngữ nghĩa sạch."},{id:"C",text:"Vì Bulk tùy tiện làm giảm số lượng mã lỗi HTTP cần viết trong tài liệu.",explanation:"Sai. Trái lại nó làm xử lý lỗi phức tạp hơn rất nhiều."},{id:"D",text:"Vì nó phá vỡ ngữ nghĩa HTTP (khó trả 1 status code duy nhất khi partial failure), làm phức tạp hóa idempotency, caching, phân quyền từng item và rate limiting.",explanation:"Chính xác (Ch.10)! Khi thực sự cần xử lý lô lớn, hãy cân nhắc mô hình Job bất đồng bộ (`202 Accepted`) có theo dõi trạng thái rõ ràng."}],correctId:"D"},{id:"api-q31",conceptTag:"Ch.10 • Long-Running Async (202/303/Callbacks)",question:"Mẫu thiết kế chuẩn công nghiệp cho một tác vụ chạy lâu (Long-running Asynchronous Operation) như pha chế thuốc hay xuất báo cáo lớn trong OpenAPI 3.1 là gì?",options:[{id:"A",text:"Giữ kết nối HTTP mở 5 phút cho tới khi chạy xong rồi trả về `200 OK`.",explanation:"Sai. Dễ gây timeout ở proxy/gateway/client và cạn kiệt worker threads."},{id:"B",text:"Trả ngay `202 Accepted` kèm header `Location` (URL kiểm tra tiến độ) và `Retry-After`; khi hoàn tất endpoint status trả `303 See Other` trỏ tới resource kết quả, đồng thời có thể hỗ trợ OAS `callbacks` (`{$request.body#/callbackUrl}`) hoặc `webhooks` để đẩy thông báo không cần polling.",explanation:"Chính xác (Ch.10)! Kết hợp thêm `Idempotency-Key` và cơ chế cancellation để đảm bảo an toàn khi retry."},{id:"C",text:"Trả ngay `201 Created` giả lập dù tác vụ chưa chạy và để client tự đoán khi nào dữ liệu xuất hiện.",explanation:"Sai. `201 Created` khẳng định resource đích đã được tạo xong, gây sai lệch trạng thái cho client."},{id:"D",text:"Trả `301 Moved Permanently` trong suốt thời gian tác vụ đang xử lý.",explanation:"Sai. `301` bị trình duyệt/proxy cache vĩnh viễn và mang ngữ nghĩa chuyển hướng URL cố định."}],correctId:"B"},{id:"api-q32",conceptTag:"Ch.11 • Open-World JSON Schema 2020-12 & OAS 3.1",question:"Điểm khác biệt căn bản về triết lý mô hình hóa của JSON Schema (tương thích 100% Draft 2020-12 từ OAS 3.1.0) so với XML Schema truyền thống là gì?",options:[{id:"A",text:'JSON Schema mang bản chất Open-World (mặc định cho phép thuộc tính mở rộng trừ khi khóa bằng `additionalProperties: false`) và hỗ trợ nullable tự nhiên bằng `"type": ["string", "null"]`.',explanation:"Chính xác (Ch.11)! Bản chất open-world hỗ trợ tiến hóa tương thích ngược thuận lợi, nhưng cần cân nhắc kỹ trade-off khi bật `additionalProperties: false` cho input bảo mật cao."},{id:"B",text:"JSON Schema đóng chặt hoàn toàn (Closed-World), mặc định từ chối mọi thuộc tính không khai báo.",explanation:"Sai. Mặc định của JSON Schema là open-world (`additionalProperties` mặc định cho phép)."},{id:"C",text:'Từ OAS 3.1.0 phải dùng từ khóa `nullable: true` cũ thay vì mảng kiểu `["string", "null"]`.',explanation:'Sai. OAS 3.0 mới dùng `nullable: true`; OAS 3.1 tương thích 100% JSON Schema 2020-12 nên dùng `"type": ["string", "null"]`.'},{id:"D",text:"JSON Schema chỉ có 3 kiểu dữ liệu: string, number và object.",explanation:"Sai. JSON Schema có 7 kiểu dữ liệu: `string`, `number`, `integer`, `boolean`, `array`, `object`, `null`."}],correctId:"A"},{id:"api-q33",conceptTag:"Ch.11 • Composition & Conditional Validation",question:"Trong JSON Schema 2020-12, sự khác biệt chính xác giữa `allOf`, `anyOf`, `oneOf` và cơ chế `if / then / else` là gì?",options:[{id:"A",text:"`anyOf` bắt buộc khớp duy nhất 1 schema (XOR), còn `oneOf` chỉ cần khớp ít nhất 1 schema (OR).",explanation:"Sai — bị đảo ngược giữa `anyOf` và `oneOf`!"},{id:"B",text:"`allOf` tương đương AND (phải khớp mọi subschema — hay dùng để gộp/kế thừa), `anyOf` là OR (khớp ít nhất 1), `oneOf` là XOR (khớp DUY NHẤT 1), còn `if/then/else` áp dụng ràng buộc động phụ thuộc giá trị thực tế của dữ liệu.",explanation:'Chính xác (Ch.11)! Ví dụ dùng `if/then/else` để bắt buộc `tax_id` chỉ khi `country == "EU"`.'},{id:"C",text:"`if/then/else` không được hỗ trợ trong JSON Schema Draft 2020-12 mà chỉ có ở Python.",explanation:"Sai. `if/then/else` là từ khóa chuẩn cực mạnh của JSON Schema 2020-12."},{id:"D",text:"Dùng `oneOf` lồng 20 nhánh có hiệu năng nhanh nhất nên được khuyến khích cho mọi endpoint tải cao.",explanation:"Sai. Chương 11 cảnh báo phải thận trọng chi phí tính toán của `anyOf`/`oneOf` phức tạp vì validator phải thử nhiều nhánh."}],correctId:"B"},{id:"api-q34",conceptTag:"Ch.11 • Schema Security (Recursive DoS / ReDoS) & AJV",question:"Cảnh báo bảo mật và hiệu năng nào ở Chương 11 đặc biệt quan trọng khi đưa JSON Schema vào kiểm định production & CI/CD (AJV CLI)?",options:[{id:"A",text:"Biên dịch lại (compile) JSON Schema trên từng HTTP request đến để đảm bảo dữ liệu luôn mới nhất.",explanation:"Sai. Phải compile & cache schema MỘT LẦN khi khởi động ứng dụng để tối ưu hiệu năng."},{id:"B",text:"Cho phép Recursive Schemas đệ quy không giới hạn chiều sâu để mô tả cây danh mục linh hoạt tối đa.",explanation:"Sai. Đây chính là lỗ hổng Recursive Schema DoS bị cảnh báo nghiêm trọng ở Chương 11."},{id:"C",text:"Phải thiết lập giới hạn chiều sâu lồng nhau tối đa (chống Recursive Schema DoS), tránh regex phức tạp gây ReDoS, compile & cache schema một lần khi khởi động và tự động kiểm chứng bằng AJV CLI trong CI/CD.",explanation:"Chính xác (Ch.11)! Kết hợp whitelist `pattern`, `minLength`/`maxLength`, `format` và giới hạn biên số học giúp chặn SQLi/XSS và DoS hiệu quả."},{id:"D",text:"Không nên kiểm định đầu vào bằng JSON Schema trên các API tài chính vì tốn CPU.",explanation:"Sai. Sách khuyên cân bằng strict validation cho dữ liệu trọng yếu (tài chính) và relaxed validation cho dữ liệu phụ."}],correctId:"C"},{id:"api-q35",conceptTag:"Ch.12 • Hypermedia Formats & Incremental Adoption",question:'Đâu là đặc trưng chính xác của 4 định dạng Hypermedia (HAL, JSON-LD, Siren, JSON:API) và cách tiếp cận "Hypermedia-lite" không phá vỡ client cũ?',options:[{id:"A",text:"HAL gọn nhẹ (`_links`/`_embedded`); JSON-LD giàu ngữ nghĩa Linked Data/Schema.org mạnh cho AI; Siren hỗ trợ tường minh `actions` (method & fields); JSON:API chuẩn hóa toàn diện relationships/sparse fieldsets; nâng cấp dần bằng Content Negotiation (`Accept: application/vnd...`).",explanation:"Chính xác (Ch.12)! Hypermedia-lite kết hợp vendor media type cho phép tiến hóa lên RMM Level 3 hoàn toàn tương thích ngược."},{id:"B",text:"HAL là định dạng duy nhất hỗ trợ `actions` kèm biểu mẫu HTML, còn Siren không có `actions`.",explanation:"Sai. HAL cơ bản chỉ có `_links` và `_embedded` (cần HAL-FORMS mới có `_templates`), trong khi Siren nổi bật với `actions` tường minh."},{id:"C",text:"Muốn áp dụng Hypermedia bắt buộc phải đập đi xây lại toàn bộ API sang version v2 mới.",explanation:'Sai. Incremental Adoption ("Hypermedia-lite") bổ sung `_links` dần hoặc dùng header `Accept` để tránh big-bang rewrite.'},{id:"D",text:"JSON:API không tương thích với chuẩn báo lỗi `problem+json` và không hỗ trợ phân trang.",explanation:"Sai. JSON:API chuẩn hóa rất chặt cả pagination, sparse fieldsets và tương thích tốt với error patterns."}],correctId:"A"},{id:"api-q36",conceptTag:"Ch.12 • AI-Navigable APIs & Arazzo vs. Hypermedia",question:"Khi thiết kế API cho Autonomous AI Agents / LLMs ở Chương 12, vì sao cần Progressive Disclosure, `_actions` / HAL-FORMS `_templates`, và chúng khác gì với Arazzo Specification (2024)?",options:[{id:"A",text:"AI Agents cần nhồi toàn bộ cơ sở dữ liệu vào 1 response duy nhất để tiết kiệm số lượt gọi API.",explanation:"Sai. Nhồi quá tải làm tràn context window, tăng chi phí token và gây ảo giác — cần Progressive Disclosure."},{id:"B",text:"Arazzo (2024) thay thế hoàn toàn Hypermedia vì AI Agents không bao giờ gặp tình huống thay đổi trạng thái tại runtime.",explanation:"Sai. Ngược lại, AI Agents cần thích nghi linh hoạt khi tồn kho, quyền hạn hoặc trạng thái thay đổi lúc chạy."},{id:"C",text:"AI Agents suy đoán quy trình tốt hơn con người nên không cần metadata HTTP method hay mô tả trường nhập.",explanation:"Sai. Con người có thể suy đoán từ ngữ cảnh ngầm, còn AI cần semantic clarity và input template tường minh."},{id:"D",text:"Progressive Disclosure (từ root `/` + `/schema`) tránh quá tải context window; `_actions` & `_templates` (HAL-FORMS) cung cấp điều hướng ĐỘNG theo trạng thái runtime, bổ trợ cho Arazzo vốn mô tả chuỗi workflow TĨNH ngoài băng (out-of-band).",explanation:"Chính xác (Ch.12)! Đây là điểm nhấn hiện đại nhất của ấn bản 2025: kết hợp Arazzo cho orchestration cố định và Hypermedia động cho autonomous AI."}],correctId:"D"},{id:"api-q37",conceptTag:"Ch.13 • Global /v1/ Anti-Pattern & Postel’s Law",question:"Vì sao hardcode Global Versioning `/v1/` ngay trong base URL toàn hệ thống thường bị coi là anti-pattern, và cách tiếp cận Evolution-only dựa trên nguyên lý nào?",options:[{id:"A",text:'Global `/v1/` buộc phải nhân bản toàn bộ API và phình to nợ kỹ thuật khi chỉ 1 endpoint thay đổi; Evolution-only dựa trên Postel’s Law ("Be conservative in what you send, be liberal in what you accept") và tạo resource variant mới khi buộc phải phá vỡ.',explanation:"Chính xác (Ch.13)! Minh họa trực tiếp ở Capstone Magic Items Store: thay vì tạo `/v2/catalog`, hệ thống tạo tài nguyên sạch mới `/products`."},{id:"B",text:"Global `/v1/` vi phạm chuẩn RFC 9110 của HTTP khiến trình duyệt không gọi được.",explanation:"Sai. Trình duyệt vẫn gọi bình thường, nhưng chi phí bảo trì và nhân bản phiên bản tăng vọt."},{id:"C",text:"Postel’s Law khuyên server hãy từ chối nghiêm ngặt mọi trường không biết và tự do xóa trường cũ trong response.",explanation:"Sai — ngược hoàn toàn với Postel’s Law (Robustness Principle)."},{id:"D",text:"Evolution-only nghĩa là cấm tuyệt đối việc thêm tính năng mới vào API sau khi go-live.",explanation:"Sai. Evolution-only tiến hóa liên tục bằng các thay đổi tương thích ngược (additive/optional)."}],correctId:"A"},{id:"api-q38",conceptTag:"Ch.13 • Stripe Acacia Hybrid Versioning",question:"Mô hình Hybrid Versioning nổi tiếng của Stripe (như bản phát hành **Acacia** ở Chương 13) vận hành theo cơ chế nào?",options:[{id:"A",text:"Không bao giờ phát hành breaking changes trong suốt lịch sử công ty.",explanation:"Sai. Stripe vẫn cần các bản major để hiện đại hóa nhưng tổ chức chúng theo nhịp điệu có thể dự báo."},{id:"B",text:"Phát hành breaking changes ngẫu nhiên mỗi tuần để ép lập trình viên cập nhật liên tục.",explanation:"Sai. Đây là phản mẫu gây mất niềm tin cộng đồng."},{id:"C",text:"Kết hợp cập nhật tương thích ngược (non-breaking) hàng tháng với các bản major release định kỳ 6 tháng có tên riêng (vd Acacia) đồng bộ chặt với SDK.",explanation:"Chính xác (Ch.13)! Giúp doanh nghiệp nhận tính năng mới liên tục mà vẫn lập kế hoạch nâng cấp major chủ động hai lần mỗi năm."},{id:"D",text:"Ép toàn bộ khách hàng trên thế giới tự động chuyển sang bản mới trong vòng 24 giờ sau khi thông báo.",explanation:"Sai. Stripe nổi tiếng với hỗ trợ đa phiên bản ghim theo tài khoản và thời gian chuyển đổi dài."}],correctId:"C"},{id:"api-q39",conceptTag:"Ch.13 • Dual-Channel Deprecation (RFC 8594 & 410 Gone)",question:"Trong quá trình khai tử `/catalog` chuyển sang `/products` của Magic Items Store, chiến lược Dual-Channel Deprecation & Sunsetting chuẩn xác gồm những yếu tố nào?",options:[{id:"A",text:"Chỉ cần đánh dấu `deprecated: true` trong file OpenAPI, không cần thêm HTTP headers vì không ai đọc headers.",explanation:"Sai. Cần tín hiệu kênh kép (Dual-Channel): cả runtime headers lẫn kênh tĩnh/DX để công cụ giám sát tự phát hiện."},{id:"B",text:'Gắn runtime headers `Deprecation: true`, `Sunset` (chuẩn RFC 8594) và `Link` (`rel="sunset"`/migration guide) song song kênh tĩnh (OAS/SDK/email), chỉ deprecate Narrowest Viable Unit, duy trì ân hạn 6 tháng và trả mã `410 Gone` khi sunset chính thức.',explanation:"Chính xác (Ch.13)! Trả `410 Gone` kèm hướng dẫn di chuyển rõ ràng hơn hẳn `404 Not Found` vì khẳng định tài nguyên đã ngừng vĩnh viễn."},{id:"C",text:"Âm thầm tắt endpoint `/catalog` và trả mã `500 Internal Server Error` để ép khách hàng liên hệ bộ phận hỗ trợ.",explanation:"Sai. Gây gián đoạn nghiêm trọng và phá hủy uy tín sản phẩm API."},{id:"D",text:"Luôn khai tử toàn bộ API cùng lúc thay vì deprecate từng trường hay từng endpoint nhỏ nhất.",explanation:'Sai. Nguyên tắc vàng là "Deprecate Narrowest Viable Unit" để giảm thiểu ảnh hưởng tới consumer.'}],correctId:"B"},{id:"api-q40",conceptTag:"Ch.13 • Security Evolution (HMAC-SHA1) & Apideck Migration",question:"Về nâng cấp bảo mật API và quản trị di chuyển SDK thực tế ở Chương 13 (Twilio, Stripe, Apideck 2025), nhận định nào sau đây ĐÚNG?",options:[{id:"A",text:"Twilio bảo vệ webhook bằng chữ ký xác thực `HMAC-SHA1` kết hợp HTTPS/TLS; Stripe nâng cấp Idempotency v1→v2; và Apideck (2025) chuyển đổi sang Speakeasy SDK thành công nhờ 6 bước bắt đầu từ phân tích usage telemetry trước khi sunset.",explanation:'Chính xác (Ch.13)! Kết hợp bảo mật kênh bất đồng bộ, tài liệu migration viết cho "lập trình viên mệt mỏi lúc 5h chiều thứ Sáu" và theo dõi telemetry là chuẩn mực Change Management.'},{id:"B",text:"Webhooks chỉ cần gửi qua HTTP không mã hóa vì dữ liệu sự kiện không quan trọng.",explanation:"Sai. Webhook không có TLS và chữ ký HMAC rất dễ bị giả mạo (spoofing) hoặc nghe lén."},{id:"C",text:"Apideck (2025) tắt SDK cũ trước rồi mới gửi khảo sát hỏi xem có khách hàng nào bị ảnh hưởng không.",explanation:"Sai. Bước 1 của Apideck là phân tích usage telemetry để biết chính xác từng khách hàng đang gọi bản nào."},{id:"D",text:"Hệ thống legacy chỉ tiêu tốn khoảng 5% ngân sách IT nên nên viết lại big-bang toàn bộ thay vì tái cấu trúc lặp từng bước.",explanation:"Sai. Chương 13 nêu rõ hệ thống legacy ngốn 60–80% ngân sách IT và khuyến nghị hiện đại hóa lặp từng bước (iterative modernization) thay vì big-bang rewrite."}],correctId:"A"}],a=[{stage:1,chapterRef:"Ch. 3 & Ch. 4",title:"Lifecycle 7 Bước, Blueprint 8 Bước & DDD Experience Checkout",summary:"Chuyển đổi Magic Items Store từ tư duy dự án code-first lộ bảng DB sang vòng đời API 7 bước (Design-first với OAS làm SSOT) và áp dụng Domain-Driven Design (DDD) gom quy trình mua hàng thành Experience-based API nguyên tử.",beforeState:"Client (Web/Mobile) phải tự điều phối 4 lời gọi CRUD rời rạc (POST /cart/add → POST /shipping/cost → POST /discount/apply → POST /payment/process), dễ lệch trạng thái, không có kế hoạch deprecation và lộ khe hở OWASP API Top 10.",afterState:"Một giao dịch nghiệp vụ duy nhất `POST /checkout` có `Idempotency-Key`, ranh giới Bounded Context rõ ràng (Catalog, Checkout, Fulfillment, IAM) và Aggregate invariants chống scalper gom hàng.",keyDecisions:["Áp dụng Checklist Blueprint 8 bước cho Magic e-Store: đa kênh (Web/App/Marketplace), OAS làm SSOT, chuẩn JSON + RFC 9457 + HAL, OAuth 2.0/OIDC qua API Gateway.","Kiên định 4 quy tắc vàng Non-breaking Update (không xóa bớt, không đổi quy tắc xử lý, không biến optional thành required, mọi bổ sung phải optional theo Postel’s Law).","Xây dựng Ubiquitous Language dùng chung từ Business → Code → API, tách Entity (Order có immutable ID), Value Object (Money) và Aggregate Root kiểm soát toàn vẹn nghiệp vụ.","Chặn trực tiếp OWASP API Top 10: BOLA theo domain ownership, Property-Level Authorization qua Aggregate encapsulation và giới hạn số lượng mua chống scalper."],deliverables:["Magic e-Store 8-Step Lifecycle Blueprint","Bounded Context Map & Ubiquitous Language Glossary","Experience API Contract `POST /checkout` thay thế 4 CRUD endpoints"]},{stage:2,chapterRef:"Ch. 7 – Ch. 10",title:"Domain Model 6 Bước → OpenAPI 3.1 SSOT & 4-Gate Shift-Left CI/CD",summary:"Thiết kế mô hình miền 6 bước theo nguyên lý Minimal API Surface (YAGNI), biên dịch thành hợp đồng OpenAPI 3.1.0 + SLA4OAI 1.0.0 và khóa chặt chất lượng trên mọi Pull Request bằng Pipeline Shift-Left 4 cổng.",beforeState:"Payload sản phẩm bị over-engineered phơi bày cả tồn kho nội bộ, nhà cung cấp (Excessive Data Exposure), lỗi trả về không thống nhất, không có rate limit theo gói cước và kiểm tra breaking changes bằng mắt thường.",afterState:"Central API Design Repository làm Single Source of Truth với OpenAPI 3.1 + SLA4OAI (`base/free/pro`), lỗi chuẩn RFC 9457 `application/problem+json`, Cursor Pagination O(1), Async `202/303` + `callbacks`, được bảo vệ tự động bởi 4-Gate CI/CD.",keyDecisions:["Thực thi Minimal API Surface (YAGNI kiểu Adidas): `ProductSummary` chỉ phơi bày các trường tối cần thiết (`id`, `sku`, `name`, `category`, `price`, `currency`, `url`).","Mã hóa quy tắc kinh doanh trực tiếp trong OAS 3.1 (`multipleOf: 0.01`, `readOnly: true`, `deepObject` filter, OAuth2 scopes OR/AND, đa `examples` phân biệt Wand vs. Staff of Fireballs).","Gắn SLA4OAI 1.0.0 khai báo minh bạch Rate Limit vs. Quota và mã `429 Too Many Requests` kèm `Retry-After` cho gói `free` và `pro`.","Thiết lập 4-Gate Shift-Left CI/CD: Gate 1 (`spectral` + `OPA Rego`) → Gate 2 (`openapi-changes`) → Gate 3 (`prism`) → Gate 4 (`schemathesis --checks all`)."],deliverables:["magic-store-openapi-3.1.yaml & magic-store-sla4oai-1.0.yaml","rfc9457-problem-catalog.json (`400/403/409/429`)","shift-left-4gate-ci.yaml (GitHub Actions workflow)"]},{stage:3,chapterRef:"Ch. 11 & Ch. 12",title:"JSON Schema 2020-12 & AI-Navigable Hypermedia (HAL-FORMS)",summary:"Nâng cấp mô hình đối tượng bằng sức mạnh đầy đủ của JSON Schema Draft 2020-12 (hiệu năng & bảo mật chống DoS) và tiến hóa lên RMM Level 3 để phục vụ đồng thời Human Developers lẫn Autonomous AI Agents (LLMs).",beforeState:'API dừng ở mức "REST-ish" (RMM Level 2): client và AI Agent phải hardcode URL chuyển trạng thái, đọc tài liệu dài dòng gây phình context window và không phân biệt được hành động nào đang hợp lệ theo trạng thái đơn.',afterState:"Response Hypermedia-lite / HAL-FORMS (`application/prs.hal-forms+json`) phản ánh State Machine `brewing → ready`, cung cấp `_links`, `_actions` nhạy ngữ cảnh, `_templates` tự mô tả input và đối chiếu rõ vai trò với Arazzo 1.0.0.",keyDecisions:["Dùng Composition (`allOf/anyOf/oneOf`) và Conditional (`if/then/else`) trong JSON Schema 2020-12, xác thực trong CI bằng `ajv --spec=draft2020`, luôn đặt giới hạn chiều sâu chống Recursive Schema DoS & ReDoS.","Áp dụng Incremental Adoption (Hypermedia-lite) bằng Content Negotiation (`Accept: application/vnd.magicitems.hypermedia+json`) để không phá vỡ client cũ.","Thiết kế cho AI Agents: điểm vào gốc `/`, `/schema` tự mô tả, Progressive Disclosure giảm tải token, `_actions` giải thích lý do khóa (`available: false, reason`) và `_templates` chỉ rõ HTTP method + schema.","Phân định rạch ròi: dùng Arazzo 2024 cho chuỗi orchestration tĩnh định trước, dùng Hypermedia động cho AI Agents cần thích nghi trạng thái tại runtime."],deliverables:["JSON Schema 2020-12 Validation Suite (AJV CLI)","ai-navigable-hal-forms.json (State Machine `brewing → ready`)","arazzo-2024-checkout-workflow.yaml đối chiếu Static vs. Dynamic Navigation"]},{stage:4,chapterRef:"Ch. 13",title:"API Change Management, Versioning & Sunset (/catalog → /products → 410 Gone)",summary:"Giải quyết triệt để nợ kỹ thuật đời đầu của Magic Items Store (endpoint `/catalog` lẫn lộn banner/promotion, trộn `camelCase`/`snake_case`, đổi ad hoc) bằng quy trình Change Management bài bản, ân hạn 6 tháng và khai tử an toàn bằng `410 Gone`.",beforeState:"Endpoint cũ `/catalog` pha trộn sản phẩm với banner tiếp thị, dùng lẫn lộn quy ước đặt tên và trước đây từng thay đổi đột ngột gây gãy tích hợp đối tác.",afterState:"Chính sách 3 nguyên tắc (*Backward compatibility first*, *Consistent extension rules*, *Transparent deprecation*), chuyển dịch mượt mà `/catalog` → `/products` qua Dual-Channel Signaling và kết thúc bằng `410 Gone` chuẩn RFC 9457.",keyDecisions:["Tránh anti-pattern hardcode global `/v1/` toàn hệ thống; áp dụng Evolution-only dựa trên Postel’s Law và tạo tài nguyên mới `/products` cho mô hình đã chuẩn hóa.",'Áp dụng nguyên tắc Deprecate Narrowest Viable Unit và chu kỳ ân hạn tối thiểu 6 tháng kèm hướng dẫn migration viết cho "một lập trình viên mệt mỏi vào 5 giờ chiều thứ Sáu".',"Kích hoạt Dual-Channel Signaling: Runtime HTTP headers (`Deprecation: true`, `Sunset` chuẩn RFC 8594, `Link` rel `sunset`/`successor-version`) song song kênh tĩnh (OAS `deprecated: true`, SDK warnings, email, dashboard).","Theo dõi usage telemetry đến khi traffic `/catalog` về ngưỡng an toàn, sau đó trả mã `410 Gone` kèm `replacement_url` và `migration_guide` thay vì im lặng trả `404`."],deliverables:["3-Principle API Evolution & Deprecation Policy","Dual-Channel RFC 8594 Sunset Headers trên `/catalog`","Migration Playbook `/catalog → /products` & `410 Gone` Problem Response"]}],c=[{id:"case-adidas",company:"Adidas",title:"API-as-a-Product, Đào Tạo API PO 5 Bước & Minimal API Surface (YAGNI)",chapterRef:"Ch. 1, Ch. 2, Ch. 7 & Ch. 8",challenge:"Hệ thống tích hợp điểm-tới-điểm (point-to-point) cũ kỹ giữa bán lẻ trực tuyến, marketplace (Amazon/Zalando), trải nghiệm AR thử giày và logistics nội bộ gây nợ kỹ thuật lớn, thiếu chủ sở hữu sản phẩm API và phình payload dư thừa.",patternApplied:"Chuyển sang mô hình API-as-a-Product với lộ trình 5 bước đào tạo Product Owner nội bộ thành API PO; ban hành Adidas API Guidelines nhấn mạnh nguyên lý Minimal API Surface & YAGNI (chỉ phơi bày đúng thuộc tính hiện tại cần dùng) và quản trị qua hợp đồng tập trung.",measurableImpact:"Mở khóa tốc độ tích hợp đa kênh đối tác toàn cầu, ngăn chặn Excessive Data Exposure và giảm đáng kể chi phí bảo trì nhờ mở rộng dần theo nhu cầu thực thay vì phơi bày toàn bộ lược đồ CSDL.",takeaway:"Nội bộ cũng phải đạt chuẩn như API bên ngoài; trường dữ liệu đã phơi bày ra ngoài thì gần như không thể rút lại nếu không tạo breaking change."},{id:"case-stripe",company:"Stripe",title:"Acacia Hybrid Versioning, Video Soi DX Friction & Idempotency v1→v2",chapterRef:"Ch. 2, Ch. 4, Ch. 8 & Ch. 13",challenge:"Phục vụ hàng triệu nhà phát triển toàn cầu xử lý thanh toán thời gian thực: vừa phải ra mắt năng lực mới liên tục và nâng cấp bảo mật (idempotency), vừa không được phép làm gãy luồng thanh toán của doanh nghiệp đang chạy production.",patternApplied:"Kết hợp Hybrid Versioning Model (cập nhật non-breaking hàng tháng + major release định kỳ 6 tháng có tên riêng như Acacia release đồng bộ chặt với SDK), tổ chức API Portal theo Bounded Context bundles, quay video lập trình viên tích hợp thực tế để khử ma sát DX và nâng cấp Idempotency v1→v2 an toàn.",measurableImpact:"Thiết lập chuẩn mực vàng toàn ngành về Developer Experience (Time to Hello World tính bằng phút), giữ tỷ lệ giữ chân cao và giúp khách hàng dự đoán chính xác lịch trình nâng cấp thay vì bị đánh úp.",takeaway:"Hybrid Versioning kết hợp lộ trình phát hành có thể dự báo (predictable cadence) và quan sát hành vi thực tế của developer là chìa khóa cho API sống bền vững nhiều thập kỷ."},{id:"case-twilio-sendgrid",company:"Twilio & SendGrid",title:"API Packaging (Plans & Quotas), Pay-as-You-Go & Bảo Mật Webhook HMAC-SHA1",chapterRef:"Ch. 1, Ch. 2, Ch. 8 & Ch. 13",challenge:"Đóng gói dịch vụ nhắn tin (Twilio SMS/WhatsApp) và gửi email quy mô lớn (SendGrid) sao cho cả startup mới thử nghiệm lẫn tập đoàn lớn đều dễ tiếp cận, minh bạch chi phí và chống giả mạo webhook sự kiện bất đồng bộ.",patternApplied:"Xây dựng phân tầng API Packaging minh bạch (SendGrid: Free 100 email/ngày → Essentials $19.95 → Pro $89.95 kèm dedicated IP → Premier custom; Twilio Pay-as-you-go $0.0042/WhatsApp msg), phân rõ Rate Limit vs. Quota và bảo vệ kênh bất đồng bộ bằng HTTPS/TLS, HTTP Basic Auth cho media cùng chữ ký xác thực Webhook `HMAC-SHA1`.",measurableImpact:"Biến hạ tầng viễn thông phức tạp thành mô hình self-service dễ dự toán chi phí (giảm rào cản onboarding) trong khi bảo vệ khách hàng khỏi tấn công giả mạo callback và lạm dụng gói Free.",takeaway:"Đóng gói gói cước minh bạch đi đôi với bảo mật chữ ký HMAC cho webhook là trụ cột thương mại hóa API bền vững."},{id:"case-apideck-2025",company:"Apideck (2025)",title:"Chuyển Đổi Speakeasy SDK 6 Bước Dựa Trên Usage Telemetry",chapterRef:"Ch. 13",challenge:"Di chuyển hệ sinh thái khách hàng tích hợp đa nền tảng từ bộ SDK thế hệ cũ sang Speakeasy SDK mới sinh tự động từ OpenAPI mà không gây gián đoạn hệ thống production của các nhóm kỹ sư bận rộn.",patternApplied:"Thực thi quy trình 6 bước chuẩn mực: (1) Phân tích usage telemetry xác định chính xác ai đang dùng phiên bản nào → (2) Thông báo sớm đa kênh → (3) Viết tài liệu migration cụ thể từng bước → (4) Hỗ trợ trực tiếp khách hàng trọng yếu → (5) Theo dõi tiến độ chuyển đổi theo thời gian thực → (6) Sunset an toàn khi traffic cũ cạn.",measurableImpact:"Hoàn tất đợt chuyển đổi SDK quy mô lớn năm 2025 không xảy ra sự cố cắt đột ngột kiểu phản mẫu (như các vụ đóng API gây tranh cãi trong ngành), nâng cao niềm tin cộng đồng developer.",takeaway:"Không bao giờ sunset theo cảm tính — usage telemetry kết hợp đồng cảm kỹ thuật quyết định thành bại của mọi chiến dịch API migration."}],o=[{id:"finio-banking-api",name:"Finio Banking API (Nối Track 3 Figma → Track 4 DB → Track 5 Wallet)",trackLink:"#/backend/capstone",tagline:"Hợp đồng OpenAPI 3.1 chuẩn ngân hàng mở (PSD2 / Open Banking) với Bounded Contexts rõ ràng, chuyển tiền nguyên tử và độ chính xác tiền tệ tuyệt đối.",domainContext:"Banking Domain tách 3 Bounded Contexts độc lập: Accounts (số dư & hạn mức), Transactions (sổ cái bất biến) và Transfers (quy trình chuyển khoản Experience API).",recommendedStyle:"REST (Core Accounts & Transfers) + Webhooks có chữ ký HMAC (biến động số dư real-time)",securityScheme:"OAuth 2.0 Authorization Code + OIDC + Fine-grained Scopes (`accounts:read`, `transfers:write`) + BOLA ownership check",paginationStrategy:"Cursor-based Pagination (O(1), không lệch dòng trên lịch sử giao dịch liên tục)",errorStandard:"RFC 9457 `application/problem+json` (mã 409 InsufficientFunds, 422 LimitExceeded, không rò rỉ thông tin tài khoản)",versioningStrategy:"Hybrid Versioning (non-breaking hàng tháng + Major release định kỳ 6 tháng + RFC 8594 Sunset 12 tháng cho chuẩn tài chính)",starterEndpoints:[{method:"GET",path:"/accounts/{account_id}/transactions",summary:"Truy vấn lịch sử giao dịch theo cursor và filter deepObject",pattern:"Cursor Pagination + Minimal Surface + ETag Cache"},{method:"POST",path:"/transfers",summary:"Thực thi chuyển khoản nguyên tử kèm bắt buộc `Idempotency-Key`",pattern:"DDD Experience API + `multipleOf: 0.01` + Idempotency"},{method:"POST",path:"/statements/exports",summary:"Xuất sao kê PDF/CSV bất đồng bộ cho khối lượng lớn",pattern:"Async `202 Accepted` + `Location` + `303 See Other` + Callback"}],requiredGates:["Spectral + OPA Rego bắt buộc `Idempotency-Key` trên mọi POST tài chính và cấm `float` không có `multipleOf: 0.01`.","openapi-changes chặn 100% breaking changes làm gãy ứng dụng mobile banking.","AJV Draft 2020-12 khóa chặt `additionalProperties: false` cho payload chuyển khoản.","Schemathesis fuzz testing xác minh 0 lỗi `5xx` với biên số âm/tràn số học."]},{id:"focusly-saas-api",name:"Focusly SaaS API (Nối Track 3 Figma → Track 4 DB → Track 5 Multi-Tenant)",trackLink:"#/figma/projects/focusly",tagline:"API-as-a-Product đa tổ chức (B2B SaaS) với gói cước SLA4OAI Free/Pro, phân quyền theo tenant và thông báo sự kiện AsyncAPI 3.0.",domainContext:"Workspace Collaboration Domain gồm Organizations, Meetings, Action Items và Billing Plans phục vụ Web App, Slack/Calendar integrations và AI Meeting Assistants.",recommendedStyle:"Hybrid: REST (Quản trị Workspaces/Meetings) + GraphQL (BFF tổng hợp dashboard phức tạp) + AsyncAPI 3.0 Webhooks",securityScheme:"OAuth 2.0 + Tenant-scoped JWT (`org_id` claim validation) + API Keys cho tích hợp máy-tới-máy có rotation",paginationStrategy:"Cursor-based Pagination kèm Sparse Fieldsets (`fields=id,title,due_at`) tối ưu băng thông & context AI",errorStandard:"RFC 9457 `application/problem+json` kèm `429 Too Many Requests` + `Retry-After` đồng bộ từ SLA4OAI 1.0.0",versioningStrategy:"Evolution-only (Postel’s Law) cho thuộc tính mở rộng + Deprecate Narrowest Viable Unit bằng Dual-Channel RFC 8594",starterEndpoints:[{method:"GET",path:"/workspaces/{workspace_id}/action-items",summary:"Lọc đầu việc theo người phụ trách & trạng thái với deepObject",pattern:"deepObject Filter + Sparse Fieldsets + SLA4OAI Plans"},{method:"PATCH",path:"/action-items/{item_id}",summary:"Cập nhật một phần trạng thái/hạn chót bằng RFC 7396 Merge Patch",pattern:"Idempotent `application/merge-patch+json` + ETag If-Match"},{method:"POST",path:"/meetings/{meeting_id}/ai-summaries",summary:"Kích hoạt tóm tắt biên bản cuộc họp bất đồng bộ và đẩy webhook",pattern:"Async `202` + OAS `callbacks` + HMAC-SHA1 Webhook Signature"}],requiredGates:["SLA4OAI 1.0.0 đồng bộ giới hạn Free/Pro/Enterprise trực tiếp vào API Gateway.","Spectral kiểm tra chuẩn naming (`camelCase` operationId, `snake_case` properties, plural `kebab-case` paths).","Prism Mock Server tự động publish lên Developer Portal ngay khi chốt OAS Design.","OPA Rego kiểm tra mọi endpoint workspace đều khai báo OAuth2 scope chống truy cập chéo tenant."]},{id:"magic-store-checkout-api",name:"Magic Store Checkout API (Capstone Xuyên Suốt Track 6)",trackLink:"#/restapi/specs/magic-store-openapi-3.1",tagline:"Chuẩn mực thương mại điện tử 2025 thiết kế đồng thời cho lập trình viên con người lẫn Autonomous AI Shopping Agents với HAL-FORMS và lộ trình Sunset `/catalog`.",domainContext:"Magic Items Store gồm Catalog (`/products`), Checkout Experience (`/checkout`), Potion Brewing Async (`/orders/{id}/brew`) và Legacy Sunset (`/catalog` → `410 Gone`).",recommendedStyle:"REST RMM Level 3 (HAL-FORMS) + Arazzo 1.0.0 (Deterministic Checkout) + AsyncAPI 3.0 (Order/Account Events)",securityScheme:"OAuth 2.0 Fine-grained Scopes (`products:read`, `checkout:execute`, `catalog:admin`) + public `security: []` cho duyệt catalog",paginationStrategy:"Cursor-based Pagination + `filter[category]` deepObject + Progressive Disclosure cho AI Agents",errorStandard:"RFC 9457 `application/problem+json` đầy đủ `400`, `403`, `409 OutOfStock`, `429`, `410 Gone`",versioningStrategy:"Evolution-only + Resource Migration (`/catalog` → `/products`) ân hạn 6 tháng kèm RFC 8594 `Sunset`/`Deprecation`/`Link`",starterEndpoints:[{method:"GET",path:"/products",summary:"Duyệt danh mục Minimal Surface hỗ trợ đàm phán Hypermedia-lite",pattern:"Minimal Surface (YAGNI) + `Accept: application/prs.hal-forms+json`"},{method:"POST",path:"/checkout",summary:"Thanh toán & giữ kho nguyên tử trong 1 lời gọi Experience API",pattern:"DDD Experience API + `409 OutOfStock` + Anti-Scalper Invariant"},{method:"POST",path:"/orders/{order_id}/brew",summary:"Khởi chạy pha chế bất đồng bộ và điều hướng AI bằng `_templates`",pattern:"Async `202/303` + HAL-FORMS State Machine (`brewing → ready`)"}],requiredGates:["Pipeline Shift-Left 4 cổng đầy đủ: Spectral + OPA → openapi-changes → AJV 2020-12 + Prism → Schemathesis.","Kiểm chứng giới hạn chiều sâu schema chống Recursive DoS và loại bỏ regex gây ReDoS.","Xác nhận Dual-Channel Deprecation headers (`Deprecation`, `Sunset`, `Link`) trên `/catalog` trước khi chuyển sang `410 Gone`.","Kiểm thử song song Arazzo 1.0.0 workflow (static) và HAL-FORMS `_actions`/`_templates` (dynamic AI navigation)."]}],r=[{id:"api-gov-1",group:"Product & DDD",title:"Đánh giá lý do xây dựng API & chống API Sprawl bằng Governance tập trung",detail:"Kiểm tra 7 lý do không nên tạo API mới (tránh trùng lặp, trendiness, overengineering) và quản lý mọi API nội bộ/bên ngoài chung một danh mục có chủ sở hữu rõ ràng.",chapterRef:"Ch. 1 & Ch. 8",priority:"P0"},{id:"api-gov-2",group:"Product & DDD",title:"Chỉ định API Product Owner và phục vụ đủ 3 cấp độ Developer (Novice → Expert)",detail:"Quản trị API như sản phẩm dài hạn: tối ưu Time to Hello World cho Novice, tutorials thực tế cho Intermediate và tài liệu reference/tùy biến sâu cho Expert.",chapterRef:"Ch. 2",priority:"P1"},{id:"api-gov-3",group:"Product & DDD",title:"Áp dụng Design-First với OpenAPI làm Single Source of Truth (SSOT)",detail:"Chốt đặc tả OAS trước khi viết code backend để sinh sớm Mock Server (Prism), tài liệu và Client SDK nhằm thu nhận phản hồi nghiệp vụ sớm.",chapterRef:"Ch. 3 & Ch. 8",priority:"P0"},{id:"api-gov-4",group:"Product & DDD",title:"Thiết kế Experience-Based API theo Bounded Context thay vì phơi bày CRUD bảng DB",detail:"Gói quy trình nghiệp vụ đa bước (như `POST /checkout`) thành giao dịch nguyên tử và dùng Ubiquitous Language nhất quán xuyên suốt business, code và API.",chapterRef:"Ch. 4",priority:"P0"},{id:"api-gov-5",group:"Product & DDD",title:"Tuân thủ nguyên lý Minimal API Surface (YAGNI) để chống Excessive Data Exposure",detail:"Chỉ phơi bày đúng các thuộc tính consumer thực sự cần ở thời điểm hiện tại; tuyệt đối không trả thừa dữ liệu nội bộ (tồn kho gốc, nhà cung cấp, trường nhạy cảm).",chapterRef:"Ch. 7",priority:"P0"},{id:"api-gov-6",group:"Contract & Schema",title:"Chuẩn hóa Naming Conventions, `readOnly` và tái sử dụng qua `components/$ref`",detail:"Thống nhất `camelCase` cho `operationId`, `snake_case` cho properties/parameters, `PascalCase` cho schemas, plural `kebab-case` cho paths và đánh dấu `readOnly: true` cho trường server sinh.",chapterRef:"Ch. 9 & Ch. 10",priority:"P1"},{id:"api-gov-7",group:"Contract & Schema",title:"Bảo mật OAuth 2.0 Fine-Grained Scopes và kiểm soát chặt OWASP API Top 10",detail:"Ưu tiên OAuth2/OIDC thay vì API Key tĩnh; hiểu đúng logic `security` OR (mảng object) vs. AND (nhiều scope cùng object), gắn `security: []` rõ ràng cho endpoint public và chặn BOLA.",chapterRef:"Ch. 4 & Ch. 9",priority:"P0"},{id:"api-gov-8",group:"Contract & Schema",title:"Chuẩn hóa mọi phản hồi lỗi theo RFC 9457 (`application/problem+json`)",detail:"Khai báo tường minh từng mã lỗi `400/401/403/404/409/429` thay vì lạm dụng `default` mơ hồ; luôn trả `type`, `title`, `status`, `detail`, `instance` cùng extension fields hữu ích.",chapterRef:"Ch. 9 & Ch. 10",priority:"P0"},{id:"api-gov-9",group:"Contract & Schema",title:"Kích hoạt đủ 4 cổng Shift-Left CI/CD (Spectral/OPA, openapi-changes, Prism, Schemathesis)",detail:"Tự động chặn vi phạm style guide, policy bảo mật, breaking changes và lỗi `5xx` phát hiện bởi fuzz testing ngay trên Pull Request trước khi merge.",chapterRef:"Ch. 10",priority:"P0"},{id:"api-gov-10",group:"Contract & Schema",title:"Kiểm chứng JSON Schema 2020-12 (AJV CLI) & chặn Recursive Schema DoS / ReDoS",detail:"Compile & cache schema một lần khi khởi động, tránh regex gây backtracking (ReDoS), giới hạn chặt chiều sâu đệ quy (max nesting depth) và cân nhắc kỹ `additionalProperties`.",chapterRef:"Ch. 11",priority:"P0"},{id:"api-gov-11",group:"Resilience & Async",title:"Chọn đúng API Style hoặc Mixing Styles theo Decision Framework 8 chiều",detail:"Kết hợp có chủ đích REST (chuẩn hóa, cache HTTP), GraphQL (tổng hợp dữ liệu phức tạp) và Event-Driven/AsyncAPI 3.0 (thông báo real-time kèm Dead Letter Queue — DLQ).",chapterRef:"Ch. 5",priority:"P1"},{id:"api-gov-12",group:"Resilience & Async",title:"Đảm bảo đúng ngữ nghĩa HTTP Idempotency & chuẩn `PATCH` (RFC 6902 vs. 7396)",detail:"Bảo đảm `GET/PUT/DELETE` idempotent, bắt buộc `Idempotency-Key` cho `POST` nhạy cảm và ghi rõ media type `application/json-patch+json` (kèm `test` op) hoặc `application/merge-patch+json`.",chapterRef:"Ch. 6 & Ch. 13",priority:"P0"},{id:"api-gov-13",group:"Resilience & Async",title:"Dùng Cursor-based Pagination cho tập dữ liệu động & tránh Anti-pattern Bulk tùy tiện",detail:"Áp dụng cursor pagination để giữ hiệu năng O(1) và tránh lệch/trùng bản ghi khi dữ liệu thay đổi liên tục; không thiết kế endpoint bulk phá vỡ ngữ nghĩa HTTP và rate limiting.",chapterRef:"Ch. 10",priority:"P1"},{id:"api-gov-14",group:"Resilience & Async",title:"Thiết kế tác vụ dài hạn bất đồng bộ chuẩn `202 Accepted` → `303 See Other` + Callbacks",detail:"Trả `202` kèm `Location` và `Retry-After` khi nhận job, chuyển hướng `303` khi hoàn tất và hỗ trợ OAS `callbacks` / `webhooks` có chữ ký xác thực `HMAC` để loại bỏ polling thừa.",chapterRef:"Ch. 10 & Ch. 13",priority:"P0"},{id:"api-gov-15",group:"Resilience & Async",title:"Khai báo minh bạch Rate Limits, Quotas & SLA trong SLA4OAI 1.0.0",detail:"Phân rõ giới hạn tức thời (Rate Limit) với hạn mức chu kỳ (Quota), trả về `429` kèm `Retry-After` và tránh thay đổi ngầm giới hạn gây gãy ứng dụng đối tác.",chapterRef:"Ch. 2 & Ch. 8",priority:"P1"},{id:"api-gov-16",group:"Hypermedia, AI & Evolution",title:"Áp dụng Hypermedia-lite tăng dần & đàm phán bằng Vendor Media Types",detail:"Bổ sung `_links` chuẩn IANA Link Relations trên các endpoint lưu lượng cao hoặc đàm phán qua header `Accept: application/vnd...` để nâng lên RMM Level 3 không gây breaking change.",chapterRef:"Ch. 6 & Ch. 12",priority:"P1"},{id:"api-gov-17",group:"Hypermedia, AI & Evolution",title:"Thiết kế AI-Navigable APIs với Progressive Disclosure, `_actions` & HAL-FORMS `_templates`",detail:"Cung cấp root `/`, `/schema`, ẩn bớt chi tiết thừa tránh phình context window LLM và diễn đạt trạng thái/hành động hợp lệ tường minh (HTTP method, schema, lý do bị khóa).",chapterRef:"Ch. 12",priority:"P1"},{id:"api-gov-18",group:"Hypermedia, AI & Evolution",title:"Kết hợp đúng Arazzo 2024 (Static Workflow) và Hypermedia (Dynamic Navigation)",detail:"Dùng Arazzo 1.0.0 để mô tả luồng tích hợp nhiều bước cố định cho SDK/E2E testing, đồng thời duy trì Hypermedia động cho Autonomous AI Agents thích nghi theo trạng thái thực.",chapterRef:"Ch. 9 & Ch. 12",priority:"P1"},{id:"api-gov-19",group:"Hypermedia, AI & Evolution",title:"Tránh Anti-pattern Global `/v1/` cứng & tuân thủ 4 quy tắc vàng Non-breaking (Postel’s Law)",detail:"Ưu tiên Evolution-only (tạo resource variant mới khi buộc phải phá vỡ) hoặc Hybrid Model định kỳ như Stripe Acacia thay vì nhân bản toàn bộ API mỗi lần đổi một endpoint.",chapterRef:"Ch. 3 & Ch. 13",priority:"P0"},{id:"api-gov-20",group:"Hypermedia, AI & Evolution",title:"Thực thi Dual-Channel Deprecation (RFC 8594 `Sunset`/`Deprecation`/`Link`) & kết thúc bằng `410 Gone`",detail:"Chỉ deprecate Narrowest Viable Unit, báo trước đủ ân hạn qua cả runtime headers lẫn OAS/SDK/email, theo dõi usage telemetry trước khi chính thức sunset về `410 Gone`.",chapterRef:"Ch. 13",priority:"P0"}],s=[...n,...t,...e],g=[{partNumber:1,title:"Part 1: The Apprentice’s Study — Chiến lược, Sản phẩm, Vòng đời & DDD",chapters:[1,2,3,4]},{partNumber:2,title:"Part 2: The Wizard’s Grimoire — Nền tảng REST, Mô hình miền & Contract",chapters:[5,6,7,8]},{partNumber:3,title:"Part 3: The Archmage’s Circle — OpenAPI 3.1, JSON Schema, Hypermedia & Change Management",chapters:[9,10,11,12,13]}],p=[{id:1,title:"API Lab 1: Build-vs-Skip Decision, Packaging & DX Journey Studio",chapterRef:"Ch. 1–2",summary:"Thẩm định 7 lý do không nên xây API, phân biệt Singular vs. Global Standards, thiết kế gói cước Rate Limit vs. Quota (Magic Cloud / SendGrid) và tối ưu 6 giai đoạn Developer Journey.",skills:["API Strategy & Governance","API-as-a-Product","Rate Limit vs. Quota","Developer Experience (DX)"]},{id:2,title:"API Lab 2: Non-Breaking Guard, DDD Checkout & OWASP API Top 10 Lab",chapterRef:"Ch. 3–4",summary:"Kiểm chứng 4 quy tắc vàng Non-breaking Update, tái cấu trúc 4-call CRUD thành 1-call DDD Experience API (`POST /checkout`), ánh xạ Bounded Context và vá lỗ hổng BOLA / Scalper.",skills:["4 Non-Breaking Rules","Design-First SSOT","DDD Experience APIs","OWASP API Top 10"]},{id:3,title:"API Lab 3: Style Selector, PATCH RFC 6902/7396 & RMM/WADMM Grader",chapterRef:"Ch. 5–6",summary:"Chọn API Style & Mixing Styles theo 8 chiều (REST/GraphQL/gRPC/AsyncAPI 3.0), thực hành `PATCH` JSON Patch (`test` idempotent) vs. Merge Patch (`null` xóa trường) và chấm điểm RMM vs. WADMM.",skills:["Mixing Styles & AsyncAPI 3.0","RFC 6902 vs. RFC 7396","6 Fielding Constraints","RMM & WADMM Maturity"]},{id:4,title:"API Lab 4: Minimal Surface Trimmer (YAGNI) & SLA4OAI Contract Builder",chapterRef:"Ch. 7–8",summary:"Cắt tỉa payload over-engineered chống Excessive Data Exposure theo Adidas Guidelines, đi qua 6 bước DDD Modeling cho Magic Items Store và cấu hình gói `base`/`free`/`pro` chuẩn SLA4OAI 1.0.",skills:["Minimal API Surface","6-Step DDD Modeling","SLA4OAI 1.0.0","Central SSOT Governance"]},{id:5,title:"API Lab 5: OpenAPI 3.1 Contract Architect (Security OR/AND & deepObject)",chapterRef:"Ch. 9",summary:"Lắp ráp hợp đồng OpenAPI 3.1 chuẩn: server variables, `style: deepObject`, đa `examples`, quy tắc `Content-Type` header, logic `security` OAuth2 OR/AND, `components/$ref` và Arazzo 1.0.0.",skills:["OpenAPI 3.1.0","OAuth2 Security OR/AND","deepObject & $ref","Arazzo Spec 2024"]},{id:6,title:"API Lab 6: 4-Gate Shift-Left CI/CD, RFC 9457 & Async 202/303 Simulator",chapterRef:"Ch. 10",summary:"Chạy thử Pipeline 4 cổng (`spectral` + OPA → `openapi-changes` → `prism` → `schemathesis`), chuẩn hóa lỗi `application/problem+json`, đối chiếu Cursor vs. Offset và mô phỏng luồng Async `202 → 303` + callbacks.",skills:["Shift-Left 4-Gate CI/CD","RFC 9457 Problem Details","Cursor Pagination","Async 202/303 & Callbacks"]},{id:7,title:"API Lab 7: JSON Schema 2020-12 Workbench & Recursive DoS Guard",chapterRef:"Ch. 11",summary:'Thực chiến `allOf/anyOf/oneOf`, `if/then/else`, nullable OAS 3.1 (`["string", "null"]`), xác thực bằng AJV Draft 2020-12 và phát hiện/chặn lỗ hổng ReDoS cùng Recursive Schema DoS.',skills:["JSON Schema 2020-12","Composition & Conditional","AJV CLI Validation","ReDoS & Recursive DoS Defense"]},{id:8,title:"API Lab 8: AI-Navigable HAL-FORMS & RFC 8594 Sunset Simulator",chapterRef:"Ch. 12–13",summary:"Điều hướng AI Agent qua HAL-FORMS (`_links`, `_actions`, `_templates` trạng thái `brewing → ready`), so sánh chiến lược Versioning (Postel / Stripe Acacia) và thực thi Dual-Channel Sunset `/catalog → /products → 410 Gone`.",skills:["AI-Navigable HAL-FORMS","Progressive Disclosure","Stripe Acacia Hybrid","RFC 8594 Sunset & 410 Gone"]}];export{s as R,i as a,p as b,h as c,g as d,o as e,r as f,a as g,c as h};
