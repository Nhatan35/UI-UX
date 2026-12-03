import type { Chapter } from '../../types/curriculum';

export const chapter1: Chapter = {
  id: 1,
  code: 'CH.01',
  title: 'Introduction to UI/UX',
  vietnameseTitle: 'Nhập Môn UI/UX & Quy Trình 10 Bước Thiết Kế',
  tagline: 'Phân biệt bản chất UI vs. UX, 9 cột mốc lịch sử từ Phong Thủy đến AI, 6 giá trị cốt lõi (gồm Localization & Accessibility) và quy trình thiết kế 10 bước chuẩn sách.',
  color: 'indigo',
  labTitle: 'Lab 1: UI vs. UX Dissector & Redesign Studio',
  labSummary: 'Trải nghiệm trực tiếp 4 trạng thái UI/UX trên màn hình thanh toán thực tế và thử thách phân loại 6 tình huống sản phẩm.',
  lessons: [
    {
      id: '1.1',
      chapterId: 1,
      title: 'Định nghĩa & Phân biệt sâu UI vs. UX (Ví dụ Nhà hàng & Mobile Banking)',
      englishTitle: 'Definition of UI vs. UX (1.1, 1.1.1, 1.1.2)',
      bookRef: 'Chapter 1.1 (pp. 1–4) — Definition of UI vs UX',
      readingMinutes: 6,
      objectives: [
        'Hiểu chính xác mối quan hệ: UI là tập hợp con tách biệt (distinct subset) của UX.',
        'Đối chiếu 5 tiêu chí khác biệt giữa UX và UI theo Mads Soegaard (Table 1.1).',
        'Phân tích được ví dụ thực tế Đi ăn nhà hàng và Ứng dụng Mobile Banking trong sách.',
      ],
      summary:
        'Dù thường đi liền nhau, UI là các thành phần thị giác & tương tác bề mặt mà người dùng nhìn/chạm trực tiếp, còn UX bao trùm toàn bộ hành trình, bối cảnh, cảm xúc và mức độ hiệu quả.',
      sections: [
        {
          id: '1-1-core',
          heading: '1. Bản chất của UI và UX (Mục 1.1)',
          paragraphs: [
            'User Interface (UI — Giao diện người dùng) đề cập đến các thành phần tương tác và thị giác (interactive and visual components) của sản phẩm số như bảng màu (color palettes), kiểu chữ (typography), nút bấm (buttons) và biểu tượng (icons). Mục tiêu chính của UI là tạo ra giao diện thẩm mỹ, thân thiện nhằm khuyến khích tương tác và tăng tính khả dụng.',
            'User Experience (UX — Trải nghiệm người dùng) là trải nghiệm tổng thể (overall experience) của người dùng xuyên suốt hành trình tương tác với sản phẩm — bao gồm nghiên cứu người dùng (user research), wireframes, prototyping, usability testing và cải tiến lặp lại (iterative improvements).',
          ],
          callout: {
            type: 'info',
            title: 'Trích dẫn gốc trong sách — Hugo Raymond (Figma Designer Advocate, 2024)',
            content:
              '"Effective user interface design brings together usability and interactive design to build an emotive connection between users and products." (Thiết kế UI hiệu quả kết hợp tính khả dụng và thiết kế tương tác để xây dựng kết nối cảm xúc giữa người dùng và sản phẩm.)',
          },
        },
        {
          id: '1-1-table',
          heading: '2. Bảng đối chiếu UX Design vs. UI Design (Mục 1.1.1 — Table 1.1)',
          paragraphs: [
            'Theo tổng hợp của Mads Soegaard (2023) được trích dẫn trong Table 1.1 của sách, UX và UI khác nhau rõ rệt ở 5 phương diện:',
          ],
          table: {
            title: 'Table 1.1 (Sách trang 2) — So sánh UX Design và UI Design',
            leftHeader: 'UX Design (Trải nghiệm)',
            rightHeader: 'UI Design (Giao diện)',
            rows: [
              { aspect: 'Trọng tâm (Focus)', left: 'Trải nghiệm toàn diện của người dùng (holistic experience)', right: 'Các điểm chạm thị giác cụ thể (specific visual touchpoints)' },
              { aspect: 'Cốt lõi (Core)', left: 'Chiến lược (strategy), cấu trúc (structure) và thiết kế tương tác (interaction design)', right: 'Các khía cạnh bề mặt (surface-level aspects), bao gồm hình ảnh & thẩm mỹ' },
              { aspect: 'Hoạt động chính', left: 'Nghiên cứu hành trình người dùng (user journey) và thiết kế Kiến trúc Thông tin (IA)', right: 'Thiết kế yếu tố hữu hình (tangible elements): chọn component và cách chúng tương tác' },
              { aspect: 'Đầu ra (Outputs)', left: 'Personas, user journey maps, wireframes, prototypes', right: 'Mockups, high-fidelity layouts, interactive prototypes' },
              { aspect: 'Bối cảnh (Context)', left: 'Bao gồm môi trường (environment), tâm trạng (mood) và ngữ cảnh sử dụng', right: 'Mang tính hữu hình cao hơn, nơi người dùng thao tác trực tiếp trên màn hình' },
            ],
          },
        },
        {
          id: '1-1-examples',
          heading: '3. Hai ví dụ kinh điển của tác giả: Nhà hàng & Mobile Banking (Mục 1.1.2)',
          paragraphs: [
            'Ẩn dụ Đi ăn nhà hàng (Restaurant Visit): UI là cách trang trí không gian (decor), bày biện bàn ăn và thiết kế thực đơn tạo ấn tượng thị giác ban đầu. UX là toàn bộ trải nghiệm dùng bữa: ghế ngồi có êm không, phục vụ có chu đáo không, món ăn có ngon và luồng gọi món–thanh toán có mượt không. Nhà hàng trang trí lộng lẫy nhưng phục vụ tệ cũng giống một ứng dụng giao diện đẹp nhưng điều hướng rối rắm.',
            'Ví dụ Ứng dụng Ngân hàng Di động (Mobile Banking App): UX Designer lập bản đồ hành trình từ đăng nhập → kiểm tra số dư → chuyển tiền, nghiên cứu tìm điểm đau (pain points), vẽ wireframes, tạo personas/journey maps và test prototypes trên người dùng thật. UI Designer chọn font chữ, bộ icon (iconography), bảng màu, bố cục màn hình và thiết kế phản hồi trực quan khi bấm nút (clicks) hoặc vuốt màn hình (swipes).',
          ],
          doDont: [
            {
              title: 'Kết hợp UI và UX khi khởi động dự án',
              doText: 'Xây luồng UX (chức năng & tính khả dụng) vững chắc trước, rồi dùng UI nâng tầm thẩm mỹ & kết nối cảm xúc.',
              dontText: 'Đầu tư toàn bộ thời gian làm UI bóng bẩy nhưng bỏ qua nghiên cứu người dùng và luồng tác vụ.',
              why: 'UI nhấn mạnh visual appeal & interactivity, còn UX đảm bảo functionality & usability — thiếu một trong hai sản phẩm sẽ thất bại.',
            },
          ],
        },
      ],
      keyTakeaways: [
        'UI là một tập hợp con tách biệt (distinct subset) của UX.',
        'UX lo "Chiến lược – Cấu trúc – Hành trình – Bối cảnh"; UI lo "Điểm chạm thị giác hữu hình & phản hồi bề mặt".',
        'Sản phẩm số thành công phải cân bằng cả thẩm mỹ trực quan (UI) lẫn trí tuệ chức năng (UX).',
      ],
      crossLinks: [
        { label: 'Thực hành ngay tại Lab 1', targetHash: '#/chapter/1/lab', reason: 'Bật/tắt 4 trạng thái UI/UX trên màn hình thanh toán thật.' },
      ],
    },
    {
      id: '1.2',
      chapterId: 1,
      title: '9 Cột mốc Lịch sử & Tiến hóa của UI/UX (4000 BC → Kỷ nguyên AI)',
      englishTitle: 'A Brief History and Evolution of UI and UX Design (1.2.1–1.2.9)',
      bookRef: 'Chapter 1.2 (pp. 4–9) — A Brief History and Evolution of UI and UX Design',
      readingMinutes: 7,
      objectives: [
        'Nắm trọn vẹn 9 cột mốc lịch sử UX/UI theo dòng thời gian trong sách (Emily Stevens, 2021).',
        'Hiểu di sản từ Phong Thủy, Công thái học Hy Lạp, Taylorism, Toyota 5S, Henry Dreyfuss, Engelbart, Walt Disney đến Don Norman.',
      ],
      summary:
        'UX không bắt đầu từ máy tính! Tác giả lần ngược 6.000 năm lịch sử qua 9 cột mốc — từ nghệ thuật sắp đặt không gian cổ đại cho đến smartphone, AI và thiết kế đạo đức hiện đại.',
      sections: [
        {
          id: '1-2-ancient',
          heading: '1. Từ Cổ đại đến Cách mạng Công nghiệp (1.2.1 – 1.2.5)',
          paragraphs: [
            'Theo Uddin (2023) và Emily Stevens (2021), tư duy tối ưu trải nghiệm con người đã tồn tại hàng nghìn năm trước khi máy tính ra đời:',
          ],
          bullets: [
            '4000 BC — Phong Thủy (Feng Shui & Importance of Space): Triết lý cổ đại hài hòa con người với môi trường, cân bằng Âm–Dương (Yin & Yang) qua Ngũ Hành (Wu Xing: Thủy, Mộc, Hỏa, Thổ, Kim) — ví dụ cách sắp xếp phòng ngủ ảnh hưởng trực tiếp tới sức khỏe và tinh thần.',
            '500 BC — Người Hy Lạp cổ đại & Công thái học (Ergonomics): Sáng tạo cối xay nước, vít Archimedes; đặc biệt Hippocrates mô tả cách bố trí phòng mổ lý tưởng để bác sĩ dễ lấy dụng cụ mà không cản trở thao tác — tiền thân trực tiếp của công thái học và UX.',
            'Đầu thập niên 1900 — Frederick Winslow Taylor & Quản trị khoa học (Scientific Management, 1911): Nghiên cứu cơ sinh học và đồng hồ bấm giờ cải tiến cách công nhân bốc gang thỏi (pig iron) lên toa tàu, giúp tăng gần gấp đôi sản lượng ngay ngày đầu — tương đồng với tối ưu Conversion Rate trong UX.',
            'Thập niên 1940 — Toyota (TPS & Phương pháp 5S): Toyoda Kiichiro, Ohno Taiichi và Eiji Toyoda tạo ra Toyota Production System loại bỏ lãng phí (như decluttering trong UI), cùng phương pháp 5S (Taiichi Ohno & Shigeo Shingo): Seiri (Sort – Sàng lọc), Seiton (Set in Order – Sắp xếp), Seiso (Shine – Sạch sẽ), Seiketsu (Standardize – Chuẩn hóa), Shitsuke (Sustain – Duy trì) dựa trên đối thoại nhóm.',
            '1955 — Henry Dreyfuss ("Designing for People", 1959): Nhà thiết kế công nghiệp Mỹ tạo ra điện thoại bàn, máy hút bụi Hoover, máy đánh chữ Royal; nhấn mạnh user research là bước bắt buộc trước khi thiết kế.',
          ],
          callout: {
            type: 'info',
            title: 'Trích dẫn kinh điển của Henry Dreyfuss (1959) trong sách',
            content:
              '"When the point of contact between the product and the people becomes a source of friction, then the industrial designer has failed." (Khi điểm tiếp xúc giữa sản phẩm và con người trở thành nguồn gây ma sát, nhà thiết kế đã thất bại.)',
          },
        },
        {
          id: '1-2-modern',
          heading: '2. Từ Chuột máy tính, Disneyland đến Don Norman & Kỷ nguyên số (1.2.6 – 1.2.9)',
          paragraphs: [
            'Từ thập niên 1960, tư duy lấy con người làm trung tâm bước vào kỷ nguyên điện toán và trải nghiệm nhập vai:',
          ],
          bullets: [
            '1960 — Douglas Engelbart & Con trỏ chuột (Mouse-driven Cursor): Lấy cảm hứng từ "memex" (1945) của Vannevar Bush, Engelbart tạo ra hệ thống NLS tại SRI International (đa cửa sổ, hypertext, chuột) — mở đường cho Xerox PARC tạo ra máy tính Alto (1973) với desktop metaphor & GUI, truyền cảm hứng cho Apple Lisa, Macintosh và Sun.',
            '1966 — Walt Disney ("The First UX Designer"): Mở Disneyland (1955) và Disney World tạo trải nghiệm nhập vai liền mạch; gọi đội ngũ thiết kế là "Imagineers" và đề ra 10 nguyên tắc dẫn đường mang tên "Mickey’s 10 Commandments".',
            '1995 — Donald Norman đặt tên cho UX Design: Nhà khoa học nhận thức đầu tiên mang chức danh "User Experience Architect" tại Apple, tác giả The Psychology of Everyday Things (1988) / The Design of Everyday Things (1990) với các khái niệm affordances, signifiers, feedback.',
            '2000 đến Thế giới Hiện đại: iPhone (2007) khai sinh giao diện cảm ứng trực quan; tiếp nối là sự chuyển dịch từ Web 2.0/Flash sang AI, AR/VR và Thiết kế có đạo đức & hòa nhập (Ethical & Inclusive Design).',
          ],
          callout: {
            type: 'example',
            title: 'Trích dẫn gốc của Donald Norman trong sách (Mục 1.2.8)',
            content:
              '"I wanted to cover all aspects of a person’s experience with a system, including industrial design, graphics, the interface, the physical interaction, and the manual. I thought human interface and usability were too narrow, so I came up with the term."',
          },
        },
      ],
      keyTakeaways: [
        'Lịch sử UX trải dài 9 cột mốc từ 4000 BC (Phong Thủy) → 500 BC (Hippocrates) → Taylor → Toyota 5S → Dreyfuss → Engelbart/Xerox Alto → Walt Disney → Don Norman → iPhone & AI.',
        'Điểm chung xuyên suốt 6.000 năm: loại bỏ ma sát giữa con người và công cụ/môi trường xung quanh.',
      ],
    },
    {
      id: '1.3',
      chapterId: 1,
      title: '6 Giá trị cốt lõi của UI/UX trong Sản phẩm số (gồm Localization & Accessibility)',
      englishTitle: 'Importance of UI/UX in Digital Products (1.3.1–1.3.6)',
      bookRef: 'Chapter 1.3 (pp. 9–13) — Importance of UI/UX in Digital Products',
      readingMinutes: 6,
      objectives: [
        'Nắm đầy đủ 6 trụ cột giá trị của UI/UX theo Shashi Shekhar Shukla (2023) trong sách.',
        'Hiểu sâu vai trò của Bản địa hóa (Localization, gồm hỗ trợ RTL) và 8 thực hành Accessibility thiết yếu.',
      ],
      summary:
        'UI/UX không chỉ làm đẹp mà trực tiếp quyết định 6 giá trị sống còn: giúp đạt mục tiêu, tăng gắn kết, xây niềm tin, tăng hài lòng, bản địa hóa toàn cầu và mở rộng tiếp cận cho người khuyết tật.',
      sections: [
        {
          id: '1-3-six',
          heading: '1. Sáu trụ cột giá trị của UI/UX (Mục 1.3.1 – 1.3.6)',
          paragraphs: [
            'Theo tổng hợp trong Chương 1.3 (Figure 1.3), đầu tư nghiêm túc vào UI/UX mang lại 6 tác động trực tiếp:',
          ],
          bullets: [
            '1.3.1 Giúp người dùng đạt mục tiêu (Achieve Goals): UI cung cấp nút rõ ràng, bố cục trực quan; UX tinh gọn luồng làm việc, giảm ma sát (tốc độ tải, responsiveness) và cung cấp phản hồi (progress indicators, confirmation messages).',
            '1.3.2 Tăng mức độ tương tác (User Engagement): Như cửa hàng vật lý — UI là kiến trúc/nội thất thu hút ánh nhìn đầu, UX là hành trình mua sắm mượt mà biến công cụ thành niềm thích thú (delight) và lòng trung thành.',
            '1.3.3 Xây dựng niềm tin (Builds User Trust): Giao diện nhất quán, minh bạch giao tiếp, thanh tiến trình giảm lo âu và bảo vệ quyền riêng tư/bảo mật dữ liệu giúp người dùng cảm thấy làm chủ (in control).',
            '1.3.4 Tăng sự hài lòng (User Satisfaction): Tối ưu mọi điểm chạm (touchpoints) và đơn giản hóa quy trình phức tạp (như thanh toán tinh gọn) để khuyến khích người dùng quay lại.',
            '1.3.5 Bản địa hóa sản phẩm (Localization): Không chỉ dịch chữ mà còn điều chỉnh biểu tượng, màu sắc theo văn hóa, múi giờ, định dạng ngày/số/tiền tệ, luồng checkout địa phương và bố cục phải-sang-trái (RTL) cho tiếng Ả Rập và Do Thái.',
            '1.3.6 Khả năng tiếp cận (Accessibility): Hỗ trợ người khuyết tật thể chất, nhận thức và giác quan để mọi người đều bình đẳng sử dụng sản phẩm.',
          ],
        },
        {
          id: '1-3-a11y8',
          heading: '2. Tám thực hành Accessibility cốt lõi được liệt kê ở Mục 1.3.6',
          paragraphs: ['Ngay từ Chương 1, tác giả đã nhấn mạnh 8 tiêu chuẩn tiếp cận thực tế:'],
          bullets: [
            '1. Readable Text (chữ dễ đọc, chỉnh được cỡ chữ & tương phản) • 2. Keyboard Navigation (dùng trọn vẹn bằng bàn phím).',
            '3. Alternative Text for Images (alt text cho screen readers) • 4. Accessible Color Choices (không chỉ dựa vào màu sắc, kèm icon/hoa văn cho người mù màu).',
            '5. Clear & Consistent Navigation (hỗ trợ khuyết tật nhận thức) • 6. Form Accessibility (nhãn rõ ràng & ARIA landmarks).',
            '7. Voice & Gesture Support (hỗ trợ người suy giảm vận động) • 8. Captioning & Transcripts (phụ đề video & bản ghi âm thanh cho người khiếm thính).',
          ],
        },
      ],
      keyTakeaways: [
        'Bản địa hóa (Localization) bao gồm cả văn hóa màu sắc, tiền tệ, luồng thanh toán và bố cục RTL — không chỉ dịch từ ngữ.',
        'Đo lường UX bằng các chỉ số cụ thể (HEART: Happiness, Engagement, Adoption, Retention, Task Success) giúp chứng minh ROI thiết kế.',
      ],
      crossLinks: [
        { label: 'Đào sâu Accessibility & WCAG ở Chương 7', targetHash: '#/chapter/7/lesson/7.1', reason: 'Khám phá trọn vẹn bộ ba Accessibility – Usability – Inclusion.' },
      ],
    },
    {
      id: '1.4',
      chapterId: 1,
      title: 'Quy trình Thiết kế 10 Bước chuẩn sách (Product Definition → Post-Launch)',
      englishTitle: 'The 10-Step UI/UX Design Process (1.4.1–1.4.10 & 1.5)',
      bookRef: 'Chapter 1.4–1.5 (pp. 13–22) — Steps for Design Process & Conclusion',
      readingMinutes: 8,
      diagram: 'ch1-process',
      objectives: [
        'Thuộc và phân biệt rõ vai trò, đầu ra và công cụ của toàn bộ 10 bước trong quy trình thiết kế (Figure 1.4).',
        'Nắm ví dụ Table 1.2 (10 chặng E-Commerce Onboarding Journey Map) và phân biệt Moderated vs. Unmoderated Testing.',
        'Biết cách tránh update fatigue và thực hiện Development Handoff chính xác.',
      ],
      summary:
        'Chương 1.4 trình bày trọn vẹn 10 bước có hệ thống (theo Fathima, 2023) từ định nghĩa sản phẩm, nghiên cứu, phân tích, IA, thiết kế, kiểm thử, IxD, Visual, bàn giao Dev cho tới giám sát sau ra mắt.',
      sections: [
        {
          id: '1-4-steps1to5',
          heading: '1. Năm bước đầu: Từ Định nghĩa đến Nguyên mẫu (1.4.1 – 1.4.5)',
          paragraphs: ['Giai đoạn đặt nền móng chiến lược, cấu trúc và nguyên mẫu kiểm chứng:'],
          bullets: [
            'Bước 1 — Product Definition (1.4.1): Trả lời 3 câu hỏi (What is it? Who is it for? Why does it matter?). Đầu ra: Use case diagrams, personas, user stories. Công cụ: Confluence, Notion, Miro, Mural.',
            'Bước 2 — Research (1.4.2): Gồm 3 nhiệm vụ: Competitive Analysis (đối thủ), Domain Analysis (lĩnh vực & kỹ thuật), Strategy Assessment. Tham chiếu chuẩn WCAG, Material Design, Apple HIG. Công cụ: UserTesting, SurveyMonkey, Airtable.',
            'Bước 3 — Analysis (1.4.3): Chuyển dữ liệu thành Personas và User Journey Maps (sách nêu ví dụ Table 1.2 gồm 10 chặng E-Commerce Onboarding: Discover → Download → Sign Up → Onboard → Browse → Evaluate → Checkout → Purchase → Post-Purchase → Outcome). Công cụ: Miro, FigJam.',
            'Bước 4 — Information Architecture (1.4.4): Content audit → Sitemaps (Lucidchart) → Validate bằng Card Sorting & Tree Testing (Optimal Workshop); tránh quá tải thông tin bằng progressive disclosure.',
            'Bước 5 — Design (1.4.5): Đi tuần tự 4 nấc: Sketching (phác thảo tay) → Wireframes (Balsamiq, Figma) → Prototyping (InVision, Proto.io) → Design Specifications.',
          ],
        },
        {
          id: '1-4-steps6to10',
          heading: '2. Năm bước sau: Kiểm thử, Tương tác, Thị giác, Bàn giao & Hậu ra mắt (1.4.6 – 1.4.10)',
          paragraphs: ['Giai đoạn hoàn thiện chi tiết, kiểm chứng người dùng thật và vận hành cải tiến liên tục:'],
          bullets: [
            'Bước 6 — Validation / Testing (1.4.6): Kiểm thử với người dùng thật qua 2 hình thức: Moderated Testing (có điều phối trực tiếp → định tính sâu) và Unmoderated Testing (tự làm từ xa qua UserTesting, Lookback → định lượng rộng, tiết kiệm).',
            'Bước 7 — Interaction Design (1.4.7): User flows (FlowMapp), micro-interactions, interactive prototypes (Figma Smart Animate, ProtoPie, After Effects). Ví dụ: Spotify chuyển cảnh mượt khi thêm bài vào playlist mà không ngắt trải nghiệm; tránh lạm dụng animation gây rối.',
            'Bước 8 — Visual Design (1.4.8): Xây Design System (Storybook, Figma), Typography, Color Psychology (xanh dương tin cậy cho ngân hàng; cam năng lượng cho thể dục), Brand Identity (ví dụ Apple dùng bố cục tối giản & khoảng trắng hào phóng) và kiểm tra WCAG bằng Stark.',
            'Bước 9 — Development Handoff (1.4.9): Ghi chú Annotations (edge cases, hover, lỗi), xuất thông số & CSS snippets qua Zeplin / Figma Inspect Mode, gửi tệp Lottie mô tả timing/easing và duy trì giao tiếp liên tục (syncs, sprint planning).',
            'Bước 10 — Post-Launch Monitoring & Iteration (1.4.10): Theo dõi định lượng (Google Analytics, Amplitude, Hotjar) + định tính (Typeform, Intercom — hỏi "What almost stopped you from completing your purchase?"). Ví dụ: Instagram liên tục tiến hóa Stories & Reels; tránh "update fatigue" bằng triển khai dần kèm release notes/in-app tutorials.',
          ],
          callout: {
            type: 'tip',
            title: 'Trích dẫn gốc về Usability Testing (Mục 1.4.6 — Usability-Testing.org)',
            content:
              '"Usability testing is the practice of putting designs to the test with real people to gather information about the user experience and how difficult or easy it is to use the product."',
          },
        },
      ],
      keyTakeaways: [
        'Quy trình 10 bước chuẩn giúp ra quyết định dựa trên bằng chứng thực tế thay vì giả định chủ quan.',
        'Phân biệt rõ Moderated (định tính sâu) và Unmoderated Testing (mở rộng nhanh, định lượng).',
        'Công việc UX không kết thúc khi bàn giao Dev — Post-launch monitoring là vòng lặp giúp sản phẩm lớn mạnh bền vững.',
      ],
      crossLinks: [
        { label: 'Chuyển sang Chương 2: HCD & Design Thinking', targetHash: '#/chapter/2/lesson/2.1', reason: 'Hiểu sâu triết lý thấu cảm đằng sau quy trình 10 bước.' },
      ],
    },
  ],
  quiz: [
    {
      id: 'q1-1',
      question: 'Theo Mục 1.1 của sách, mối quan hệ chính xác giữa UI và UX là gì?',
      options: [
        { id: 'A', text: 'UI và UX là hai khái niệm đồng nghĩa hoàn toàn.', explanation: 'Sai — Sách khẳng định rõ tuy hay bị dùng lẫn lộn nhưng chúng có trọng tâm khác nhau.' },
        { id: 'B', text: 'UI là một tập hợp con tách biệt (distinct subset) của UX, tập trung vào các điểm chạm thị giác và tương tác bề mặt.', explanation: 'Chính xác! UI giúp tăng thẩm mỹ và khả năng tương tác, đóng góp vào trải nghiệm tổng thể (UX).' },
        { id: 'C', text: 'UX là tập hợp con của UI.', explanation: 'Sai — Ngược lại hoàn toàn; UX bao trùm toàn bộ hành trình end-to-end.' },
        { id: 'D', text: 'UI chỉ dành cho website, còn UX chỉ dành cho ứng dụng di động.', explanation: 'Sai — Cả UI và UX đều thiết yếu trên mọi sản phẩm số.' },
      ],
      correctId: 'B',
      conceptTag: 'UI vs UX (1.1)',
    },
    {
      id: 'q1-2',
      question: 'Trong 9 cột mốc lịch sử UX (Mục 1.2), ai là tác giả câu nói "When the point of contact between the product and the people becomes a source of friction, then the industrial designer has failed"?',
      options: [
        { id: 'A', text: 'Frederick Winslow Taylor (1911)', explanation: 'Sai — Taylor nổi tiếng với Quản trị khoa học (Scientific Management) và ví dụ bốc gang thỏi.' },
        { id: 'B', text: 'Henry Dreyfuss (Designing for People, 1955/1959)', explanation: 'Chính xác! Henry Dreyfuss đặt nền móng triết lý thiết kế vì con người qua điện thoại bàn, máy hút bụi Hoover và máy đánh chữ Royal.' },
        { id: 'C', text: 'Douglas Engelbart (1960)', explanation: 'Sai — Engelbart phát minh hệ thống NLS và con trỏ chuột máy tính.' },
        { id: 'D', text: 'Walt Disney (1966)', explanation: 'Sai — Walt Disney nổi tiếng với đội ngũ Imagineers và Mickey’s 10 Commandments.' },
      ],
      correctId: 'B',
      conceptTag: 'History (1.2.5)',
    },
    {
      id: 'q1-3',
      question: 'Phương pháp 5S của Toyota (Mục 1.2.4) liên hệ chặt chẽ với nguyên lý "decluttering" trong UI/UX gồm 5 chữ S nào?',
      options: [
        { id: 'A', text: 'Seiri (Sort), Seiton (Set in Order), Seiso (Shine), Seiketsu (Standardize), Shitsuke (Sustain)', explanation: 'Chính xác! Do Taiichi Ohno và Shigeo Shingo phát triển nhằm loại bỏ lãng phí thông qua đối thoại nhóm.' },
        { id: 'B', text: 'Sketch, Style, System, Ship, Scale', explanation: 'Sai — Đây không phải 5S của Toyota Production System.' },
        { id: 'C', text: 'Search, Sort, Save, Share, Sync', explanation: 'Sai — Đây là các thao tác ứng dụng thông thường.' },
        { id: 'D', text: 'Simple, Safe, Smart, Smooth, Strong', explanation: 'Sai — Không đúng 5 thuật ngữ gốc tiếng Nhật.' },
      ],
      correctId: 'A',
      conceptTag: 'Toyota 5S (1.2.4)',
    },
    {
      id: 'q1-4',
      question: 'Theo Mục 1.3.5 (Localization), bản địa hóa sản phẩm số cần chú ý điều nào ngoài việc dịch chữ giao diện?',
      options: [
        { id: 'A', text: 'Chỉ cần dịch tự động bằng công cụ dịch máy là đủ.', explanation: 'Sai — Dịch thuần túy bỏ qua yếu tố văn hóa và kỹ thuật địa phương.' },
        { id: 'B', text: 'Ý nghĩa văn hóa của màu sắc/biểu tượng, định dạng ngày–tiền tệ–múi giờ, luồng checkout địa phương và bố cục phải-sang-trái (RTL).', explanation: 'Chính xác! Sách nhấn mạnh hỗ trợ văn bản RTL (tiếng Ả Rập, Do Thái) và điều chỉnh văn hóa màu sắc/thói quen mua sắm.' },
        { id: 'C', text: 'Xóa bỏ toàn bộ hình ảnh khỏi ứng dụng.', explanation: 'Sai — Cần điều chỉnh hình ảnh phù hợp văn hóa chứ không xóa bỏ.' },
        { id: 'D', text: 'Bắt mọi người dùng quốc tế dùng chung đơn vị tiền tệ USD.', explanation: 'Sai — Gây rào cản và giảm niềm tin mua hàng.' },
      ],
      correctId: 'B',
      conceptTag: 'Localization (1.3.5)',
    },
    {
      id: 'q1-5',
      question: 'Trong quy trình 10 bước (Mục 1.4.6), điểm khác biệt chính giữa Moderated Testing và Unmoderated Testing là gì?',
      options: [
        { id: 'A', text: 'Moderated có người điều phối trực tiếp cho dữ liệu định tính sâu; Unmoderated người dùng tự làm từ xa nên dễ mở rộng và tiết kiệm chi phí.', explanation: 'Chính xác! Cả hai bổ trợ nhau rất tốt trong giai đoạn Validation.' },
        { id: 'B', text: 'Moderated chỉ dành cho Developer, Unmoderated chỉ dành cho khách hàng.', explanation: 'Sai — Cả hai đều kiểm thử trên người dùng thật.' },
        { id: 'C', text: 'Unmoderated không thể ghi lại màn hình thao tác.', explanation: 'Sai — Các nền tảng như UserTesting và Lookback ghi hình đầy đủ.' },
        { id: 'D', text: 'Moderated luôn rẻ và nhanh hơn Unmoderated.', explanation: 'Sai — Moderated tốn nhiều nguồn lực điều phối hơn.' },
      ],
      correctId: 'A',
      conceptTag: 'Testing (1.4.6)',
    },
    {
      id: 'q1-6',
      question: 'Ở Bước 10 — Post-Launch Monitoring (Mục 1.4.10), làm sao để tránh "update fatigue" (mệt mỏi vì cập nhật) cho người dùng?',
      options: [
        { id: 'A', text: 'Không bao giờ cập nhật sản phẩm sau khi ra mắt.', explanation: 'Sai — Sản phẩm cần tiến hóa liên tục dựa trên dữ liệu và phản hồi.' },
        { id: 'B', text: 'Triển khai thay đổi dần dần và thông báo minh bạch qua release notes hoặc in-app tutorials.', explanation: 'Chính xác! Giúp người dùng thích nghi nhẹ nhàng thay vì bị sốc bởi thay đổi đột ngột.' },
        { id: 'C', text: 'Đổi toàn bộ giao diện mỗi tuần mà không báo trước.', explanation: 'Sai — Đây chính là nguyên nhân gây update fatigue.' },
        { id: 'D', text: 'Chỉ sửa lỗi thẩm mỹ, bỏ qua lỗi nghiêm trọng.', explanation: 'Sai — Sách nhấn mạnh luôn ưu tiên sửa critical defects trước.' },
      ],
      correctId: 'B',
      conceptTag: 'Post-Launch (1.4.10)',
    },
  ],
  caseStudy: {
    title: 'Case Study 1 (Từ Table 1.2 trong sách): Tái thiết kế 10 chặng Onboarding của App Thương mại Điện tử',
    scenario:
      'Theo Table 1.2 của Chương 1, hành trình người dùng mới trên một app E-Commerce gặp liên tiếp các điểm gãy cảm xúc: Sign Up (Frustration — không có social login, luật mật khẩu phức tạp), Onboard (Resistance — bắt chọn sở thích/size không cho bỏ qua), Checkout (Anger — giấu phí ship, form dài), và Purchase (Anxiety — không có Guest Checkout).',
    challenge:
      'Áp dụng quy trình 10 bước Chương 1.4 để xác định những điểm chạm cần sửa ưu tiên cao nhất và công cụ kiểm chứng.',
    guidingQuestions: [
      'Trong 10 chặng của Table 1.2, 3 chặng nào gây rời bỏ (churn) nặng nhất?',
      'Bạn sẽ dùng công cụ nào ở bước Research/Analysis/Testing/Post-Launch để đo hiệu quả bản cải tiến?',
    ],
    expertSolution: [
      'Ưu tiên xử lý 3 chặng cảm xúc âm nặng nhất: Sign Up / Onboard (bổ sung Social Login & nút "Bỏ qua" cho onboarding), Checkout (minh bạch phí vận chuyển ngay từ giỏ hàng, rút gọn form), và Purchase (bổ sung Guest Checkout + huy hiệu bảo mật rõ ràng).',
      'Xác thực sớm bằng Unmoderated Testing (UserTesting/Lookback) trên Prototype Figma, bàn giao chuẩn bằng Figma Inspect/Zeplin + Lottie, sau đó theo dõi phễu bằng Google Analytics, Amplitude, Hotjar và khảo sát ngắn Intercom hỏi "What almost stopped you from completing your purchase?".',
    ],
    metricsToTrack: [
      'Tỷ lệ hoàn tất đăng ký & vượt qua Onboarding (Adoption).',
      'Tỷ lệ hoàn tất Checkout (Conversion Rate) và thời gian trung bình cho 1 đơn hàng.',
      'Tỷ lệ thoát trang (Bounce Rate) tại bước Checkout.',
    ],
  },
};
