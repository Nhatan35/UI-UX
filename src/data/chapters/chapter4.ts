import type { Chapter } from '../../types/curriculum';

export const chapter4: Chapter = {
  id: 4,
  code: 'CH.04',
  title: 'Information Architecture',
  vietnameseTitle: 'Kiến Trúc Thông Tin (Information Architecture)',
  tagline: '7 bài học chuyên sâu 1–1 theo sách: 3 định nghĩa nền tảng, tách sâu 4 hệ thống IA (Organization, Labeling, Navigation, Search), 8 Nguyên lý Dan Brown và Quy trình 9 bước.',
  color: 'emerald',
  labTitle: 'Lab 4: Card Sorting & Tree Test Simulator',
  labSummary: 'Tự tay phân loại 12 tính năng ứng dụng vào danh mục (hỗ trợ cả Kéo–Thả & Click), kiểm tra độ sâu Sitemap và chạy Tree Test đo Findability.',
  lessons: [
    {
      id: '4.1',
      chapterId: 4,
      title: 'Định nghĩa & Vai trò chiến lược của IA (Wurman, Rosenfeld/Morville, Garrett)',
      englishTitle: 'Definition and Importance of IA (4.1)',
      bookRef: 'Chapter 4.1 (pp. 67–69)',
      readingMinutes: 5,
      diagram: 'ch4-ia-components',
      objectives: [
        'Hiểu 3 góc nhìn kinh điển về IA của Richard Saul Wurman, Louis Rosenfeld & Peter Morville, và Jesse James Garrett.',
        'Giải thích cách IA xóa bỏ "Information Anxiety" và căn chỉnh hệ thống với Mental Models.',
      ],
      summary:
        'IA là xương sống chiến lược của UX, biến sự phức tạp thành cấu trúc rõ ràng nhằm tối ưu đồng thời Usability, Findability và Understanding.',
      sections: [
        {
          id: '4-1-thinkers',
          heading: '1. Ba nhà tư tưởng đặt nền móng cho IA (Mục 4.1)',
          paragraphs: ['Tác giả tổng hợp định nghĩa IA qua 3 công trình kinh điển:'],
          bullets: [
            'Richard Saul Wurman (1989, Information Anxiety; 1997): Khai sinh IA để giải quyết "nỗi lo âu thông tin", với sứ mệnh "make the complex clear" — so sánh chặt với kiến trúc vật lý.',
            'Louis Rosenfeld & Peter Morville (1998/2015 — "Polar Bear Bible"): Thiết kế cấu trúc các môi trường thông tin chia sẻ, tổng hợp 4 hệ thống (organization, labeling, search, navigation) hỗ trợ usability, findability và understanding.',
            'Jesse James Garrett (2002, The Elements of User Experience): Đặt IA vào khung UX rộng hơn (cả số lẫn biển chỉ dẫn vật lý), nơi con người vừa tiêu thụ vừa tạo nội dung.',
          ],
        },
      ],
      keyTakeaways: [
        'Ba mục tiêu tối hậu của IA: Usability (khả dụng), Findability (dễ tìm) và Understanding (dễ hiểu).',
      ],
    },
    {
      id: '4.2',
      chapterId: 4,
      title: 'Hệ thống Tổ chức Thông tin (Organizational Systems & Folksonomies)',
      englishTitle: 'Organizational Systems (4.2.1)',
      bookRef: 'Chapter 4.2.1 (pp. 70–74)',
      readingMinutes: 6,
      objectives: [
        'Nhận diện 4 thách thức khi tổ chức thông tin (Ambiguity, Heterogeneity, Perspective, Internal Politics).',
        'Phân biệt Exact vs. Ambiguous Schemes, Hierarchical/Database/Hypertext Structures và Social Classification.',
      ],
      summary:
        'Hệ thống tổ chức quyết định cách gom nhóm và thiết lập quan hệ giữa các mảnh thông tin để hỗ trợ cả Directed Searching lẫn Casual Browsing.',
      sections: [
        {
          id: '4-2-challenges',
          heading: '1. Bốn thách thức & Lược đồ Tổ chức (4.2.1.1 – 4.2.1.2)',
          paragraphs: [
            'Bốn thách thức lớn: Ambiguity (từ đa nghĩa như "pitch"), Heterogeneity (định dạng hỗn tạp PDF/video/tool), Differences in Perspective (khác Mental Model chuyên gia vs. người mới) và Internal Politics (tranh chấp phòng ban).',
          ],
          table: {
            title: 'So sánh Exact Schemes và Ambiguous Schemes (Mục 4.2.1.2)',
            leftHeader: 'Exact Schemes (Khách quan — Directed Search)',
            rightHeader: 'Ambiguous Schemes (Ngữ nghĩa — Browsing)',
            rows: [
              { aspect: 'Các dạng chính', left: 'Alphabetical (A–Z), Chronological (Thời gian), Geographical (Địa lý)', right: 'Topical (Chủ đề), Task-Oriented (Tác vụ), Audience-Specific (Đối tượng), Metaphor-Driven, Hybrid' },
              { aspect: 'Ưu điểm', left: 'Rõ ràng, loại trừ lẫn nhau, tìm cực nhanh khi biết chính xác tên/ngày', right: 'Hỗ trợ khám phá, học hỏi khi nhu cầu chưa định hình rõ' },
            ],
          },
        },
        {
          id: '4-2-structures',
          heading: '2. Cấu trúc Tổ chức & Social Classification (4.2.1.3 – 4.2.1.5)',
          paragraphs: ['Tiếp cận thực dụng (Pragmatic Approach) luôn kết hợp linh hoạt nhiều cấu trúc:'],
          bullets: [
            'Hierarchical (Top-Down): Cây cha–con; chú ý Polyhierarchy (1 mục nằm nhiều nhánh) và cân bằng Breadth vs. Depth.',
            'Database (Bottom-Up): Bản ghi có trường metadata hỗ trợ lọc, sắp xếp đa chiều (TMĐT, CMS).',
            'Hypertext: Liên kết phi tuyến bổ trợ (tránh lạm dụng gây lạc hướng).',
            'Social Classification: Tagging tạo folksonomies mang lại Social Navigation, Vocabulary Capture và lớp tổ chức bottom-up linh hoạt.',
          ],
        },
      ],
      keyTakeaways: [
        'Kết hợp Hierarchy làm khung chính + Database cho nội dung có cấu trúc + Hypertext liên kết bổ trợ là công thức thực tế hiệu quả nhất.',
      ],
    },
    {
      id: '4.3',
      chapterId: 4,
      title: 'Hệ thống Gắn nhãn (Labeling Systems & Case Study Starbucks)',
      englishTitle: 'Labeling Systems (4.2.2)',
      bookRef: 'Chapter 4.2.2 (pp. 74–77)',
      readingMinutes: 5,
      objectives: [
        'Phân tích Case Study website Starbucks (Menu, Coffeehouse, Card) để tránh nhãn mơ hồ.',
        'Phân biệt 5 loại nhãn (Hình 4.2) và nắm quy trình thiết kế/bảo trì hệ thống nhãn.',
      ],
      summary:
        'Labeling là lớp giao tiếp (communicative layer) đóng vai trò lối tắt đại diện tiết kiệm không gian màn hình và năng lượng nhận thức.',
      sections: [
        {
          id: '4-3-starbucks',
          heading: '1. Case Study Starbucks & 5 Loại nhãn trong môi trường số (4.2.2.1 – 4.2.2.2)',
          paragraphs: [
            'Case Study Starbucks trong sách: khi tách riêng các nhãn điều hướng khỏi giao diện, nhiều nhãn lộ rõ sự mơ hồ — "Menu" (thực đơn đồ ăn hay menu web?), "Coffeehouse" (ngôn ngữ nội bộ khó hiểu), "Card" (thẻ quà tặng, thẻ thành viên hay thẻ thanh toán?) → gây bỏ trang và tổn hại thương hiệu.',
          ],
          bullets: [
            '1. Contextual Links: Anchor text trong thân bài phải dự đoán chính xác trang đích.',
            '2. Headings: Tiêu đề mô tả đoạn nội dung và tạo phân cấp thị giác.',
            '3. Navigation Labels: Mục menu toàn cục/cục bộ — đòi hỏi tính nhất quán cao nhất.',
            '4. Index Terms: Từ khóa, thẻ tag, metadata hậu trường phục vụ tìm kiếm & faceted browsing.',
            '5. Iconic Labels: Biểu tượng tiết kiệm chỗ nhưng dễ mơ hồ → chỉ dùng cho hành động phổ quát (giỏ hàng, kính lúp, hamburger).',
          ],
        },
        {
          id: '4-3-design',
          heading: '2. Thiết kế & Bảo trì Hệ thống Nhãn (4.2.2.3 – 4.2.2.4)',
          paragraphs: [
            'Xây dựng nhãn dựa trên Scope Definition, Systemic Consistency (thống nhất cú pháp, độ chi tiết) và nguồn người dùng thật (Card Sorting, Free-listing, Search-log analysis). Bảo trì liên tục để tránh tạo danh mục "tạp nham" (catch-all) và phình to hệ thống.',
          ],
        },
      ],
      keyTakeaways: [
        'Môi trường số thiếu phản hồi trực diện — nhãn phải tự giải thích rõ ràng ngay từ ánh nhìn đầu tiên.',
      ],
    },
    {
      id: '4.4',
      chapterId: 4,
      title: 'Hệ thống Điều hướng (Embedded, Supplemental & Advanced Navigation)',
      englishTitle: 'Navigation Systems (4.2.3)',
      bookRef: 'Chapter 4.2.3 (pp. 77–82)',
      readingMinutes: 6,
      objectives: [
        'Phân biệt Embedded Navigation (Global, Local, Contextual) và Supplemental Navigation (Sitemaps, Indexes, Guides, Wizards, Search).',
        'Hiểu 3 mô thức điều hướng nâng cao (Personalization vs. Customization, Visual, Social & rủi ro Filter Bubbles).',
      ],
      summary:
        'Nếu hệ thống tổ chức xây các "căn phòng" của ngôi nhà số, thì hệ thống điều hướng lắp "cửa, cửa sổ và hành lang" giúp người dùng luôn biết mình đang ở đâu và đi đâu tiếp.',
      sections: [
        {
          id: '4-4-categories',
          heading: '1. Embedded & Supplemental Navigation Systems (4.2.3.2)',
          paragraphs: ['Một chiến lược điều hướng gắn kết luôn kết hợp hài hòa cả hai lớp:'],
          bullets: [
            'Embedded (Nhúng trực tiếp — Hình 4.3): Global Navigation (cố định mọi trang, mở rộng bằng mega-menus & fat footers), Local Navigation (trong phân khu), và Contextual Navigation ("Related Articles", "People Also Bought" thúc đẩy serendipitous discovery).',
            'Supplemental (Bổ trợ — Hình 4.4): Sitemaps (toàn cảnh dạng cây), Indexes (từ khóa A–Z bỏ qua phân cấp), Guides (lộ trình hướng dẫn), Configurators / Wizards (ra quyết định nhiều bước kèm tiến độ) và Search.',
          ],
        },
        {
          id: '4-4-advanced',
          heading: '2. Mô thức Điều hướng Nâng cao (4.2.3.3)',
          paragraphs: ['Mở rộng khả năng thích ứng cho các nền tảng hiện đại:'],
          bullets: [
            'Personalization (hệ thống tự điều chỉnh theo hành vi) vs. Customization (người dùng tự tùy biến).',
            'Visual Navigation: Tối ưu cho ngành mà ngoại hình quyết định (TMĐT, nội thất, thời trang).',
            'Social Navigation: Lọc theo hành vi đám đông (Reddit, Facebook) — cần thiết kế cẩn trọng để tránh tạo "filter bubbles" và echo chambers.',
          ],
        },
      ],
      keyTakeaways: [
        'Embedded Navigation giữ ổn định định vị; Supplemental Navigation mở nhiều lối đi thay thế phù hợp từng thói quen tìm kiếm.',
      ],
    },
    {
      id: '4.5',
      chapterId: 4,
      title: 'Hệ thống Tìm kiếm (Berrypicking, Search Interface & Search Zones)',
      englishTitle: 'Search Systems (4.2.4)',
      bookRef: 'Chapter 4.2.4 (pp. 82–85)',
      readingMinutes: 6,
      objectives: [
        'Biết 2 điều kiện khiến Site Search trở thành bắt buộc: Scale (quy mô) và Dynamism (tốc độ biến đổi).',
        'Hiểu 4 mục đích tìm kiếm, hành vi "Berrypicking" và kỹ thuật lập chỉ mục thông minh bằng Search Zones.',
      ],
      summary:
        'Tìm kiếm không phải "miếng dán thẩm mỹ" chữa IA hỏng — nó là một cuộc đối thoại chiến lược lặp lại đan xen chặt chẽ với duyệt menu.',
      sections: [
        {
          id: '4-5-mindset',
          heading: '1. Tâm lý tìm kiếm & Hành vi "Berrypicking" (4.2.4.1 – 4.2.4.2)',
          paragraphs: [
            '4 mục đích tìm kiếm: (1) Known-Item Search (tìm đích danh, thành công nhị phân); (2) Exploratory Search (khám phá so sánh rộng); (3) Comprehensive Research (ưu tiên độ phủ recall hơn độ chính xác precision); (4) Re-finding (tìm lại trang từng xem).',
            'Hành vi "Berrypicking": Người dùng hiếm khi gõ 1 truy vấn là xong — họ tìm → duyệt → lọc → đổi từ khóa → nhặt nhạnh thông tin từ nhiều lối, đòi hỏi đan xen mượt giữa Search và Browsing.',
          ],
        },
        {
          id: '4-5-zones',
          heading: '2. Thiết kế Giao diện Tìm kiếm & Search Zones (4.2.4.3 – 4.2.4.5)',
          paragraphs: [
            'Dùng Progressive Disclosure (ô tìm đơn giản + liên kết Advanced Search), đồng bộ UI trang kết quả, minh bạch tiêu chí sắp xếp, và KHÔNG tạo ngõ cụt khi 0 kết quả.',
            'Search Zones (4.2.4.4): Tránh đánh chỉ mục văn bản lặp ở footer/sidebar và tránh trộn "fruit salad" — chia vùng chỉ mục riêng theo Content Type (sản phẩm/blog/hỗ trợ), Audience (sinh viên/giảng viên), Topic ("Search within Digital Cameras") và Chronology (7/30/90 ngày gần nhất).',
          ],
        },
      ],
      keyTakeaways: [
        'Chia Search Zones giúp tăng vọt độ liên quan của kết quả tìm kiếm trên các website quy mô lớn.',
      ],
    },
    {
      id: '4.6',
      chapterId: 4,
      title: '8 Nguyên lý Tổ chức Thông tin của Dan Brown (2010)',
      englishTitle: 'Eight Principles of Information Architecture (4.3.1–4.3.8)',
      bookRef: 'Chapter 4.3 (pp. 85–92)',
      readingMinutes: 8,
      objectives: [
        'Nắm trọn vẹn 8 Nguyên lý Dan Brown: Objects, Choices, Disclosure, Exemplars, Front Doors, Multiple Classification, Focused Navigation và Growth.',
        'Hiểu ví dụ Exemplars (Hiking Boots/Tents), Front Doors (EPPO ≥ 50% side doors) và 3 chiều tăng trưởng (Volume, Format, Scope).',
      ],
      summary:
        'Tám nguyên lý của Dan Brown (EightShapes) là bộ quy tắc vàng giúp cấu trúc thông tin rõ ràng hôm nay và sẵn sàng cho tương lai.',
      sections: [
        {
          id: '4-6-eight',
          heading: '1. Trọn bộ 8 Nguyên lý IA chuẩn sách (Mục 4.3.1 – 4.3.8)',
          paragraphs: ['Mỗi nguyên lý gắn với ví dụ cụ thể trong Chương 4.3:'],
          bullets: [
            '4.3.1 Principle of Objects: Coi nội dung như thực thể sống có vòng đời, hành vi và thuộc tính (VD: "recipe object" có nguyên liệu, bình luận, độ liên quan theo mùa).',
            '4.3.2 Principle of Choices: Giữ lựa chọn ngắn gọn, có ý nghĩa theo Hick’s Law & The Paradox of Choice (Barry Schwartz).',
            '4.3.3 Principle of Disclosure: Chỉ tiết lộ vừa đủ thông tin để người dùng đoán đúng điều ở tầng sâu hơn.',
            '4.3.4 Principle of Exemplars: Dùng ví dụ cụ thể đại diện danh mục ("Hiking Boots", "Tents", "Backpacks", "Headlamps") thay vì nhãn mơ hồ ("Land-Based / Water-Based Activities").',
            '4.3.5 Principle of Front Doors (EPPO): ≥ 50% người dùng vào qua trang con (side doors) — mọi trang phải trả lời "What is this place?" và "What else can I do here?".',
            '4.3.6 Principle of Multiple Classification: Cung cấp 2–3 lối phân loại song song khớp nhiều Mental Models (cân bằng với Miller/Hick bằng chunking).',
            '4.3.7 Principle of Focused Navigation: Không trộn "apples and oranges" — tách Main Navigation, Utility Menu (Login/Search/Help) và Footer Menu (Careers/Privacy).',
            '4.3.8 Principle of Growth: Dự trù tăng trưởng theo 3 chiều: Volume (số lượng), Format (định dạng mới như video/podcast) và Scope (chủ đề mới hoàn toàn).',
          ],
        },
      ],
      keyTakeaways: [
        'Front Doors lo điểm vào (entry points), còn Jakob’s Law lo tương tác bên trong sau khi đã vào site.',
      ],
    },
    {
      id: '4.7',
      chapterId: 4,
      title: 'Quy trình 9 Bước Xây dựng Kiến trúc Thông tin (IA Process)',
      englishTitle: 'The 9-Step Information Architecture Process (4.4.1–4.4.9 & 4.5)',
      bookRef: 'Chapter 4.4–4.5 (pp. 92–97)',
      readingMinutes: 7,
      objectives: [
        'Thực hiện đúng quy trình 9 bước IA (mở rộng từ Donna Spencer 2010) cùng đầu ra cụ thể của từng bước.',
        'Phân biệt Quantitative Inventory vs. Qualitative Audit, Open vs. Closed Card Sort và Tree Testing.',
      ],
      summary:
        'Quy trình 9 bước giúp đội ngũ đi từ bối cảnh kinh doanh đến Sitemap đã kiểm chứng bằng Tree Testing và chiến lược quản trị nội dung dài hạn.',
      sections: [
        {
          id: '4-7-nine',
          heading: '1. Chi tiết 9 Bước xây dựng IA & Đầu ra (Mục 4.4.1 – 4.4.9)',
          paragraphs: ['Mỗi bước tạo ra một tài liệu/đầu ra rõ ràng:'],
          bullets: [
            'Step 1 — Context & Constraints: Mục tiêu kinh doanh, ngân sách, CMS → Đầu ra: Project Charter / BRD.',
            'Step 2 — User Research: Phỏng vấn, Personas, Journey Maps, Card Sorting (Open cho dự án mới; Closed để kiểm chứng cấu trúc sẵn).',
            'Step 3 — Content Inventory & Audit: Quantitative inventory ("Có gì?") + Qualitative audit ("Có tốt không?") → keep / revise / consolidate / discard.',
            'Step 4 — Define the IA (Blueprint): Schemes/structures (hierarchical, sequential, matrix), Sitemap, Taxonomy & Metadata Schema, Low-fi Wireframes.',
            'Step 5 — Labeling Systems: Đổi ngôn ngữ nội bộ sang ngôn ngữ người dùng ("Asset Management" → "Photo Gallery", "Solutions" → "Services") + Style Guide.',
            'Step 6 — Navigation Design: Thiết kế đồng bộ Global, Local, Utility navigation, Breadcrumbs và Search.',
            'Step 7 — Test & Validate: Tree Testing thuần chữ (đo độc lập Findability) + Usability Testing trên wireframes.',
            'Step 8 — Implementation & Documentation: Bộ tài liệu IA (Single Source of Truth) + Content Migration Plan.',
            'Step 9 — Maintenance & Iteration: Theo dõi analytics, từ khóa tìm kiếm, phản hồi và Content Governance.',
          ],
        },
      ],
      keyTakeaways: [
        'IA là hệ thống sống — thiếu Step 9 (Content Governance), cấu trúc tốt đến đâu cũng sẽ xuống cấp sau 1–2 năm.',
      ],
      crossLinks: [
        { label: 'Thực hành Card Sorting & Tree Testing tại Lab 4', targetHash: '#/chapter/4/lab', reason: 'Tự phân loại 12 tính năng ngân hàng và kiểm chứng Findability.' },
      ],
    },
  ],
  quiz: [
    {
      id: 'q4-1',
      question: 'Ai là người khởi xướng khái niệm Information Architecture để giải quyết "Information Anxiety" với sứ mệnh "make the complex clear" (Mục 4.1)?',
      options: [
        { id: 'A', text: 'Richard Saul Wurman (1989)', explanation: 'Chính xác! Wurman so sánh chặt chẽ IA với kiến trúc vật lý để tạo bản đồ dẫn lối tới tri thức.' },
        { id: 'B', text: 'Jakob Nielsen', explanation: 'Sai — Nielsen nổi tiếng với 10 Usability Heuristics và Jakob’s Law.' },
        { id: 'C', text: 'Paul Fitts', explanation: 'Sai — Fitts là tác giả Fitts’s Law.' },
        { id: 'D', text: 'Brad Frost', explanation: 'Sai — Brad Frost là tác giả Atomic Design.' },
      ],
      correctId: 'A',
      conceptTag: 'IA History (4.1)',
    },
    {
      id: 'q4-2',
      question: 'Trong Case Study website Starbucks (Mục 4.2.2.1), vì sao các nhãn "Menu", "Coffeehouse" và "Card" bị đánh giá là nhãn kém?',
      options: [
        { id: 'A', text: 'Vì chúng mơ hồ, dùng ngôn ngữ nội bộ hoặc quá rộng khiến người dùng phải đoán nghĩa (VD: Card là thẻ quà tặng, thành viên hay thanh toán?).', explanation: 'Chính xác! Nhãn thiếu rõ ràng gây tăng tỷ lệ bỏ trang và tổn hại thương hiệu.' },
        { id: 'B', text: 'Vì chúng viết bằng tiếng Anh quá dài.', explanation: 'Sai — Ngắn nhưng mơ hồ còn nguy hiểm hơn.' },
        { id: 'C', text: 'Vì chúng không có icon đi kèm.', explanation: 'Sai — Bản thân từ ngữ nhãn đã không tự giải thích được nội dung bên trong.' },
        { id: 'D', text: 'Vì chúng nằm ở footer.', explanation: 'Sai — Vấn đề nằm ở hệ thống Labeling.' },
      ],
      correctId: 'A',
      conceptTag: 'Labeling (4.2.2)',
    },
    {
      id: 'q4-3',
      question: 'Nguyên lý Dan Brown nào khuyên thay các nhãn trừu tượng như "Land-Based Activities" bằng ví dụ cụ thể như "Hiking Boots", "Tents", "Headlamps" (Mục 4.3.4)?',
      options: [
        { id: 'A', text: 'The Principle of Exemplars (Nguyên lý Ví dụ điển hình)', explanation: 'Chính xác! Dựa trên khái niệm prototypes trong khoa học nhận thức, ví dụ cụ thể giúp nhận diện danh mục tức thì.' },
        { id: 'B', text: 'The Principle of Objects', explanation: 'Sai — Principle of Objects coi nội dung như thực thể sống có vòng đời & thuộc tính.' },
        { id: 'C', text: 'The Principle of Front Doors', explanation: 'Sai — Front Doors nói về việc ≥ 50% người dùng vào qua trang con.' },
        { id: 'D', text: 'The Principle of Growth', explanation: 'Sai — Growth nói về mở rộng Volume, Format và Scope.' },
      ],
      correctId: 'A',
      conceptTag: 'Exemplars (4.3.4)',
    },
    {
      id: 'q4-4',
      question: 'Nguyên lý "Front Doors" (Every Page is Page One — Mục 4.3.5) yêu cầu mọi trang con phải trả lời được 2 câu hỏi nào?',
      options: [
        { id: 'A', text: '"What is this place?" (Đây là đâu?) và "What else can I do here?" (Tôi có thể làm gì khác ở đây?)', explanation: 'Chính xác! Vì ít nhất 50% lượng truy cập đi vào từ "side doors" (Google, link chia sẻ) chứ không qua trang chủ.' },
        { id: 'B', text: '"Trang này code bằng ngôn ngữ gì?" và "Ai là CEO?"', explanation: 'Sai — Không liên quan đến định hướng người dùng.' },
        { id: 'C', text: '"Giá bao nhiêu?" và "Có mã giảm giá không?"', explanation: 'Sai — Quá hẹp, chỉ áp dụng cho bán hàng.' },
        { id: 'D', text: '"Làm sao đăng xuất?" và "Báo lỗi ở đâu?"', explanation: 'Sai — Không giải quyết định vị tổng thể trang.' },
      ],
      correctId: 'A',
      conceptTag: 'Front Doors (4.3.5)',
    },
    {
      id: 'q4-5',
      question: 'Trong Search Systems (Mục 4.2.4.4), mục đích của "Search Zones" (tránh trộn "fruit salad") là gì?',
      options: [
        { id: 'A', text: 'Tách chỉ mục tìm kiếm theo vùng thuộc tính chung (Content Type, Audience, Topic, Chronology) để trả kết quả chính xác hơn.', explanation: 'Chính xác! Giúp người dùng lọc tìm đúng trong phạm vi quan tâm (VD: chỉ tìm trong Digital Cameras hoặc 30 ngày gần nhất).' },
        { id: 'B', text: 'Ẩn ô tìm kiếm khỏi trang chủ.', explanation: 'Sai — Không liên quan đến việc ẩn search.' },
        { id: 'C', text: 'Đánh chỉ mục cả văn bản lặp lại trong footer và sidebar.', explanation: 'Sai — Sách khuyến cáo TRÁNH đánh chỉ mục văn bản thừa ở footer/sidebar.' },
        { id: 'D', text: 'Chỉ cho phép tìm kiếm bằng giọng nói.', explanation: 'Sai — Search Zones là kỹ thuật lập chỉ mục dữ liệu.' },
      ],
      correctId: 'A',
      conceptTag: 'Search Zones (4.2.4)',
    },
    {
      id: 'q4-6',
      question: 'Theo Mục 4.3.7 (Principle of Focused Navigation), vì sao không nên đặt chung "Our Products", "Client Login", "Job Openings" vào cùng một thanh menu?',
      options: [
        { id: 'A', text: 'Vì đó là lỗi trộn "apples and oranges" — nên tách rõ Main Navigation (nội dung chính), Utility Menu (Login/Search/Help) và Footer Menu (Careers/Privacy).', explanation: 'Chính xác! Mỗi thanh điều hướng chỉ nên phục vụ một mục đích phân loại duy nhất.' },
        { id: 'B', text: 'Vì trình duyệt không hiển thị được quá 3 link.', explanation: 'Sai — Đây là nguyên tắc tổ chức nhận thức, không phải giới hạn trình duyệt.' },
        { id: 'C', text: 'Vì người dùng không bao giờ cần đăng nhập.', explanation: 'Sai — Login rất cần, nhưng nên đặt ở Utility Menu riêng biệt.' },
        { id: 'D', text: 'Vì điều đó vi phạm Fitts’s Law.', explanation: 'Sai — Đây là lỗi kiến trúc điều hướng.' },
      ],
      correctId: 'A',
      conceptTag: 'Focused Navigation (4.3.7)',
    },
  ],
  caseStudy: {
    title: 'Case Study 4: Tái cấu trúc Cổng Intranet & Trang Bán đồ Dã ngoại bằng 8 Nguyên lý Dan Brown',
    scenario:
      'Một website bán đồ dã ngoại có menu chính trộn lẫn "Land-Based Activities", "Asset Management", "Client Login", "Job Openings", "Privacy Policy". Người truy cập từ Google vào thẳng trang chi tiết sản phẩm không có breadcrumbs hay menu ngữ cảnh nên thoát trang ngay lập tức.',
    challenge:
      'Áp dụng quy trình 9 bước (4.4) và 8 Nguyên lý Dan Brown (4.3) để tái thiết kế toàn bộ IA.',
    guidingQuestions: [
      'Áp dụng Exemplars, Focused Navigation và Front Doors như thế nào vào tình huống này?',
      'Làm sao kiểm chứng cấu trúc mới trước khi code bằng Card Sorting và Tree Testing?',
    ],
    expertSolution: [
      'Focused Navigation: Tách Main Navigation (sản phẩm dã ngoại), Utility Menu (Login, Search, Help) và Footer Menu (Job Openings, Privacy Policy).',
      'Exemplars & Labeling: Đổi "Land-Based Activities" thành các danh mục ví dụ cụ thể ("Hiking Boots", "Tents", "Backpacks", "Headlamps"); đổi thuật ngữ nội bộ "Asset Management" thành tên thân thiện người dùng.',
      'Front Doors (EPPO) & Validation: Bổ sung thanh điều hướng toàn cục, Breadcrumbs và liên kết ngữ cảnh ("Related Gear") trên mọi trang đích; kiểm chứng bằng Open Card Sorting → Tree Testing thuần chữ trước khi vẽ UI.',
    ],
    metricsToTrack: [
      'Tỷ lệ tìm đúng mục tiêu trong Tree Testing (Findability ≥ 85%).',
      'Tỷ lệ thoát trang (Bounce Rate) của người dùng vào từ Google (side doors).',
    ],
  },
};
