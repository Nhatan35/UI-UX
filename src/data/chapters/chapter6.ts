import type { Chapter } from '../../types/curriculum';

export const chapter6: Chapter = {
  id: 6,
  code: 'CH.06',
  title: 'Visual Design and Branding',
  vietnameseTitle: 'Thiết Kế Thị Giác & Nhận Diện Thương Hiệu',
  tagline: '5 Nguyên tắc Thiết kế Thị giác (Gordon 2020), Aesthetic-Usability Effect, 6 loại Logo, Kiến trúc Màu thương hiệu, 4 Trụ cột Typography (Kahn & Lenk) và kết nối Branding.',
  color: 'rose',
  labTitle: 'Lab 6: Live Visual Hierarchy & Design Tokens Studio',
  labSummary: 'Trực tiếp tinh chỉnh Type Scale, Line-height, 8pt Spacing, bảng màu 60-30-10, bo góc & đổ bóng trên UI thật, so sánh Before/After và copy CSS Design Tokens tự sinh.',
  lessons: [
    {
      id: '6.1',
      chapterId: 6,
      title: '5 Nguyên tắc Thiết kế Thị giác & Hiệu ứng Aesthetic-Usability',
      englishTitle: 'Principles of Visual Design (6.1.1–6.1.5)',
      bookRef: 'Chapter 6.1 (pp. 127–135) — Principles of Visual Design',
      readingMinutes: 8,
      diagram: 'ch6-visual',
      objectives: [
        'Nắm vững 5 nguyên tắc thiết kế thị giác (Gordon, 2020): Scale, Visual Hierarchy, Balance, Contrast và Gestalt.',
        'Hiểu 4 cấp độ Phân cấp Thị giác (Level 0 → Level 3), 3 loại Cân bằng và Hiệu ứng Aesthetic-Usability.',
      ],
      summary:
        'Thẩm mỹ trong UI/UX phục vụ trực tiếp cho chức năng: Scale giảm 40–60% thời gian tìm kiếm, Visual Hierarchy giảm tới 80% thời gian ra quyết định, và Aesthetic-Usability Effect khiến người dùng tin cậy và bao dung hơn với lỗi nhỏ.',
      sections: [
        {
          id: '6-1-five',
          heading: '1. Năm Nguyên tắc Thị giác chuẩn sách (Mục 6.1.1 – 6.1.5)',
          paragraphs: ['Tác giả phân tích sâu cơ sở tâm vật lý (psychophysics) và ví dụ thực tế cho từng nguyên tắc:'],
          bullets: [
            '6.1.1 Scale (Tỷ lệ/Kích thước): Phần tử lớn tạo kích thích mạnh ở vỏ não thị giác (pre-attentive processing), giúp giảm 40–60% thời gian tìm thông tin (VD: biển "Zone H" bãi đỗ xe lớn gấp 3–5 lần chữ hướng dẫn). Giới hạn tối đa 3 cấp (small/medium/large) trong 1 khung nhìn để tránh "Scale inflation".',
            '6.1.2 Visual Hierarchy (Phân cấp Thị giác): So sánh Uber (ô "Where to?" thu hút mắt trong 200ms) vs. Dropbox bản cũ phẳng như bảng tính. Gồm 4 cấp: Level 0 (Visual chaos) → Level 1 (Basic organization) → Level 2 (Clear flow) → Level 3 (Invisible guidance — Airbnb, Uber, Apple). Giảm tới 80% thời gian quyết định; kiểm tra bằng "5-second test".',
            '6.1.3 Balance (Cân bằng — 3 loại): Symmetrical (đối xứng, đáng tin — The Hub), Asymmetrical (bất đối xứng cân bằng trọng lượng thị giác, năng động — Nike), Radial (hướng tâm, ấn tượng nhưng hiếm dùng UI — Spotify Wrapped).',
            '6.1.4 Contrast (Tương phản): Qua Màu, Kích thước, Hình dáng, Chữ. Ví dụ tốt: iOS Reminders tách "Delete List" màu đỏ rõ nét; phản ví dụ: bao bì Greenhouse Juice Co. thiếu tương phản với màu nước ép làm chữ khó đọc.',
            '6.1.5 Gestalt & Aesthetic-Usability Effect: Kết hợp Gestalt (proximity/similarity) tạo 3 tác động lớn — tăng Usability, kích hoạt Aesthetic-Usability Effect (giao diện đẹp khiến người dùng dễ bỏ qua lỗi nhỏ hơn) và củng cố niềm tin thương hiệu.',
          ],
        },
      ],
      keyTakeaways: [
        'Tránh "Scale inflation" và "Hierarchy overload" — chỉ chọn 1 hành động quan trọng nhất cho mỗi màn hình và kiểm tra bằng "5-second test".',
        'Aesthetic-Usability Effect không thay thế UX tốt, nhưng tạo lợi thế tâm lý và sự hài lòng rõ rệt.',
      ],
    },
    {
      id: '6.2',
      chapterId: 6,
      title: 'Nhận diện Thị giác: 6 Loại Logo & Kiến trúc Bảng màu Thương hiệu',
      englishTitle: 'Visual Identity: Logo (6.2.1) & Brand Color Palette (6.2.2)',
      bookRef: 'Chapter 6.2.1–6.2.2 (pp. 135–142) — Logo & Color Palette',
      readingMinutes: 8,
      objectives: [
        'Phân biệt 6 loại Logo (Emily Stevens, 2023) và nguyên tắc cốt lõi: Logo để "nhận diện" (identify), không phải "giải thích" (explain).',
        'Hiểu Kiến trúc 4 tầng màu thương hiệu, Hue/Saturation/Value, Tint/Shade/Tone, 4 Color Schemes và quy trình 5 bước xây dựng Brand Palette.',
      ],
      summary:
        'Logo và Bảng màu là hai trụ cột thị giác đầu tiên trả lời câu hỏi "Thương hiệu trông như thế nào?" một cách nhất quán trên mọi điểm chạm số và in ấn.',
      sections: [
        {
          id: '6-2-logo',
          heading: '1. Sáu loại Logo phổ biến (Mục 6.2.1 — Stevens, 2023)',
          paragraphs: ['Vai trò của logo là nhận diện nhanh và khắc sâu vào trí nhớ:'],
          bullets: [
            '1. Wordmark / Logotype: Tên thương hiệu cách điệu bằng typography riêng (Google, Coca-Cola).',
            '2. Lettermark / Monogram: Chữ cái viết tắt gọn gàng cho tên dài (IBM, HBO).',
            '3. Pictorial Mark: Biểu tượng hình ảnh trực quan vượt rào cản ngôn ngữ (Apple, Twitter).',
            '4. Abstract Mark: Hình khối trừu tượng truyền đạt năng lượng/khái niệm (Nike Swoosh, quả cầu Pepsi).',
            '5. Combination Mark: Kết hợp biểu tượng + tên chữ thành một khối thống nhất (Adidas, Burger King).',
            '6. Emblem: Tên lồng trong huy hiệu mang chất di sản, uy tín (Stella Artois, Harley-Davidson).',
          ],
        },
        {
          id: '6-2-color',
          heading: '2. Kiến trúc Chiến lược Màu thương hiệu & Lý thuyết Màu (Mục 6.2.2)',
          paragraphs: [
            'Kiến trúc 4 tầng: Primary Color (màu nhận diện chủ đạo: Coca-Cola red, Tiffany blue) • Secondary Colors (bổ trợ phân mục) • Neutral Colors (nền tảng dễ đọc: trắng, đen, xám) • Accent Color (tương phản cao dùng tiết chế cho CTA).',
            'Lý thuyết Màu: 3 thuộc tính Hue (sắc độ), Saturation (bão hòa), Value (sáng tối). Biến thể Value gồm Tint (+ trắng → dịu nhẹ), Shade (+ đen → sang trọng sâu sắc), Tone (+ xám → trầm tinh tế). Màu Nóng (Warm: đỏ/cam/vàng) mang tính tiến lại gần (advancing); Màu Lạnh (Cool: xanh dương/xanh lá/tím) mang tính lùi ra xa (receding, bình tĩnh).',
          ],
          bullets: [
            '4 Phối màu chiến lược (Color Schemes): Monochromatic (hài hòa 1 họ màu — app tài chính), Complementary (đối diện vòng tròn màu tạo tương phản mạnh — xanh dương & cam của PayPal), Analogous (3–5 màu liền kề êm dịu — wellness), Neutral-Base with Accent (nền trung tính + 1 điểm nhấn CTA nổi bật).',
            'Quy trình 5 bước xây Brand Palette (6.2.2.5): Anchor in Brand Attributes → Analyze Competitive Landscape → Define System Hierarchy → Test Versatility & WCAG Compliance (dark mode, in ấn, contrast) → Document Rigorously (HEX/RGB cho số, CMYK/Pantone cho in ấn).',
          ],
        },
      ],
      keyTakeaways: [
        'Bối cảnh và văn hóa quyết định ý nghĩa màu sắc (trái tim đỏ = tình yêu vs. tam giác đỏ = nguy hiểm; màu trắng có nghĩa khác nhau giữa các nền văn hóa).',
        'Luôn tài liệu hóa đầy đủ mã HEX/RGB (kỹ thuật số) và CMYK/Pantone (in ấn) trong Brand Style Guide.',
      ],
    },
    {
      id: '6.3',
      chapterId: 6,
      title: 'Hệ thống Typography: 3 Mục tiêu & 4 Trụ cột Thiết kế Chữ (Kahn & Lenk)',
      englishTitle: 'Typography: Goals & The Four Pillars (6.2.3)',
      bookRef: 'Chapter 6.2.3 (pp. 142–146) — Typography',
      readingMinutes: 7,
      objectives: [
        'Hiểu 3 mục tiêu thiết kế chữ (Perceptual framing, Cognitive engagement, Efficient transmission).',
        'Làm chủ 4 Trụ cột Typography (Kahn & Lenk, 1998): Legibility, Similarity & Alignment, Uniformity và Contrast & Hierarchy.',
      ],
      summary:
        'Typography định hình cảm nhận uy tín và logic tổ chức ngay ở mức tiền ý thức — đòi hỏi sự kỷ luật chặt chẽ về khả năng đọc rõ, tam giác khoảng cách và phân cấp 5 biến số.',
      sections: [
        {
          id: '6-3-pillars',
          heading: '1. Ba mục tiêu & Bốn Trụ cột của Typography (Mục 6.2.3.1 – 6.2.3.2)',
          paragraphs: [
            'Ba mục tiêu (6.2.3.1): (1) Perceptual framing (Serif → truyền thống/đáng tin, Sans-serif → hiện đại/rõ ràng, Script → thanh lịch); (2) Cognitive engagement (đọc nhẹ nhàng, giảm mỏi mắt); (3) Efficient information transmission (tối ưu điều hướng & ghi nhớ).',
          ],
          bullets: [
            'Trụ cột 1 — Legibility (Khả năng đọc rõ): Serif phân biệt tốt các ký tự giống nhau (I, l, 1); Sans-serif sắc nét ở cỡ nhỏ trên màn hình. Cân nhắc lão thị (presbyopia: người trẻ ~10pt, trên 65 tuổi ≥ 12pt), nhưng tránh phóng chữ đoạn dài quá >16pt làm vỡ "typographic color". Cân bằng tam giác Tracking (letter-spacing), Word-spacing (tránh tạo "rivers" khoảng trắng khi căn đều Justified) và Leading (line-spacing). Căn trái (Left-aligned / ragged-right) dễ đọc nhất.',
            'Trụ cột 2 — Similarity & Alignment: Căn gióng theo trục vô hình tạo "visual parallelism" (Edward Tufte), giảm tải nhận thức.',
            'Trụ cột 3 — Uniformity & Font Selection: Dùng 1 họ font (concordance) biến tấu size/weight hoặc 2 font tương phản có chủ đích (Serif tiêu đề + Sans-serif nội dung); tuyệt đối tránh "conflict" (2 font na ná nhau gây căng thẳng thị giác).',
            'Trụ cột 4 — Contrast & Hierarchy: Thực thi qua 5 biến số phụ thuộc: Size, Weight, Color, Spacing và Position — tạo ra "understandability through pattern recognition" (Richard Saul Wurman).',
          ],
        },
      ],
      keyTakeaways: [
        'Căn trái (Left-aligned) luôn dễ đọc hơn căn đều (Justified dễ sinh "rivers" ở cột hẹp) và căn giữa (chỉ dùng cho tiêu đề ngắn).',
        'Đừng phối 2 font giống giống nhau (Conflict) — hoặc 1 font đa trọng lượng (Concordance), hoặc 2 font tương phản rõ rệt.',
      ],
      crossLinks: [
        { label: 'Chỉnh live Type Scale & Design Tokens ở Lab 6', targetHash: '#/chapter/6/lab', reason: 'Thử nghiệm trực tiếp cỡ chữ, line-height, 8pt spacing và bảng màu.' },
      ],
    },
    {
      id: '6.4',
      chapterId: 6,
      title: 'Phong cách Hình ảnh, Bố cục & Kết nối Thị giác với Thương hiệu',
      englishTitle: 'Imagery, Layout Composition & Connecting to Branding (6.2.4–6.4)',
      bookRef: 'Chapter 6.2.4–6.4 (pp. 146–150) — Imagery, Layout & Branding',
      readingMinutes: 6,
      objectives: [
        'Xây dựng phong cách hình ảnh nhất quán qua 4 chiều (Tonal quality, Authenticity, Color treatment, Subject matter).',
        'Hiểu cách hệ thống Visual Design biến thành tài sản thương hiệu dài hạn và bàn giao nhất quán qua Design Tokens & Atomic Design.',
      ],
      summary:
        'Khi Logo, Màu sắc, Typography, Hình ảnh và Bố cục vận hành đồng bộ theo một Brand Style Guide & Design System, mọi màn hình sản phẩm đều củng cố lòng tin thương hiệu.',
      sections: [
        {
          id: '6-4-imagery-brand',
          heading: '1. Imagery, Layout & Kết nối với Branding (Mục 6.2.4 – 6.3)',
          paragraphs: [
            'Imagery & Photography Style (6.2.4): Cần đồng nhất 4 chiều — Tonal quality (sáng thoáng vs. tối trầm), Authenticity (tự nhiên chân thực vs. cách điệu ý niệm), Color treatment (chỉnh màu đồng bộ bảng màu thương hiệu) và Subject matter focus (bệnh viện dùng ảnh ấm áp chân thực → cảm thông; công ty công nghệ dùng đồ họa sắc nét → đổi mới).',
            'Iconography & Layout Composition (6.2.4 – 6.2.5): Giữ thống nhất stroke weight, corner radius và level of detail; dùng 8pt Grid & 12-Column Grid để đảm bảo nhịp điệu thoáng và cân bằng trên mọi màn hình.',
            'Connecting Foundational Elements to Branding (6.3): Tính nhất quán (consistency) trên tất cả điểm chạm số–vật lý thông qua Atomic Design (Atoms → Molecules → Organisms → Templates → Pages) và Design Tokens biến thẩm mỹ thị giác thành niềm tin, độ nhận diện tức thì và lòng trung thành khách hàng dài hạn.',
          ],
        },
      ],
      keyTakeaways: [
        'Thương hiệu mạnh không chỉ là một chiếc logo đẹp — đó là sự cộng hưởng nhất quán của màu sắc, chữ, ảnh, bố cục và cảm xúc tương tác.',
        'Design Tokens và Brand Style Guide là công cụ biến nhận diện thương hiệu thành tài sản có thể mở rộng cùng đội ngũ.',
      ],
    },
  ],
  quiz: [
    {
      id: 'q6-1',
      question: 'Theo Mục 6.1.1 (The Principle of Scale), nên giới hạn tối đa bao nhiêu cấp kích thước trong một khung nhìn để tránh hiện tượng "Scale inflation"?',
      options: [
        { id: 'A', text: 'Tối đa 3 cấp rõ ràng (small, medium, large)', explanation: 'Chính xác! Quá nhiều cỡ chữ/phần tử lớn làm sụp đổ phân cấp thị giác.' },
        { id: 'B', text: 'Ít nhất 10 cấp kích thước khác nhau', explanation: 'Sai — Gây nhiễu thị giác và bất nhất (inconsistent progression).' },
        { id: 'C', text: 'Chỉ dùng đúng 1 kích thước cho mọi thứ', explanation: 'Sai — Phá hủy hoàn toàn Visual Hierarchy.' },
        { id: 'D', text: 'Tối đa 7 cấp theo Miller’s Law', explanation: 'Sai — Trong khung nhìn thị giác, 3 cấp tỷ lệ là chuẩn để nhận diện tức thì.' },
      ],
      correctId: 'A',
      conceptTag: 'Scale (6.1.1)',
    },
    {
      id: 'q6-2',
      question: 'Hiệu ứng "Aesthetic-Usability Effect" được đề cập ở Mục 6.1.5 nói về hiện tượng tâm lý nào?',
      options: [
        { id: 'A', text: 'Người dùng có xu hướng đánh giá giao diện đẹp mắt là dễ dùng hơn và dễ tha thứ hơn cho các lỗi khả dụng nhỏ.', explanation: 'Chính xác! Thẩm mỹ tốt tạo phản ứng cảm xúc tích cực hỗ trợ trải nghiệm tổng thể (nhưng không thay thế được UX lỗi nặng).' },
        { id: 'B', text: 'Giao diện càng xấu thì người dùng càng tin là phần mềm chuyên nghiệp.', explanation: 'Sai — Ngược lại hoàn toàn.' },
        { id: 'C', text: 'Màu sắc rực rỡ luôn làm tăng tốc độ tải trang.', explanation: 'Sai — Không liên quan đến hiệu năng kỹ thuật.' },
        { id: 'D', text: 'Chữ càng nhỏ thì người dùng càng dễ đọc.', explanation: 'Sai — Vi phạm Legibility và Accessibility.' },
      ],
      correctId: 'A',
      conceptTag: 'Aesthetic-Usability (6.1.5)',
    },
    {
      id: 'q6-3',
      question: 'Trong 6 loại Logo (Mục 6.2.1), Nike Swoosh và quả cầu Pepsi thuộc loại nào?',
      options: [
        { id: 'A', text: 'Abstract Mark (hình khối hình học trừu tượng biểu đạt khái niệm/cảm xúc)', explanation: 'Chính xác! Wordmark là Google/Coca-Cola; Lettermark là IBM/HBO; Pictorial là Apple; Emblem là Harley-Davidson.' },
        { id: 'B', text: 'Wordmark / Logotype', explanation: 'Sai — Wordmark là tên công ty cách điệu bằng chữ.' },
        { id: 'C', text: 'Lettermark / Monogram', explanation: 'Sai — Lettermark dùng chữ cái viết tắt.' },
        { id: 'D', text: 'Emblem', explanation: 'Sai — Emblem lồng tên thương hiệu trong huy hiệu cổ điển.' },
      ],
      correctId: 'A',
      conceptTag: 'Logo Types (6.2.1)',
    },
    {
      id: 'q6-4',
      question: 'Trong Lý thuyết Màu thương hiệu (Mục 6.2.2.2), sự khác biệt giữa Tint, Shade và Tone là gì?',
      options: [
        { id: 'A', text: 'Tint = pha thêm Trắng; Shade = pha thêm Đen; Tone = pha thêm Xám.', explanation: 'Chính xác! Tint tạo cảm giác dịu nhẹ hiện đại; Shade tạo độ sâu sang trọng; Tone tạo vẻ trầm tinh tế.' },
        { id: 'B', text: 'Tint = pha Đỏ; Shade = pha Xanh; Tone = pha Vàng.', explanation: 'Sai — Tint/Shade/Tone là các biến thể của Value (độ sáng tối/trung hòa).' },
        { id: 'C', text: 'Cả ba đều chỉ độ bão hòa màu.', explanation: 'Sai — Đó là Saturation.' },
        { id: 'D', text: 'Chỉ dùng cho in ấn CMYK, không dùng cho web.', explanation: 'Sai — Cực kỳ hữu ích khi xây dựng bảng màu UI (từ 50 đến 950).' },
      ],
      correctId: 'A',
      conceptTag: 'Color Theory (6.2.2)',
    },
    {
      id: 'q6-5',
      question: 'Trong 4 Trụ cột Typography (Mục 6.2.3.2), vì sao căn đều hai lề (Justified) trên cột hẹp lại không được khuyến khích cho đoạn văn bản dài?',
      options: [
        { id: 'A', text: 'Vì dễ tạo ra các khoảng trống word-spacing loang lổ chạy dọc trang gọi là "rivers", làm gián đoạn nhịp đọc.', explanation: 'Chính xác! Căn trái (Left-aligned / ragged-right) giữ khoảng cách từ đều đặn và dễ đọc nhất.' },
        { id: 'B', text: 'Vì trình duyệt không hỗ trợ text-align: justify.', explanation: 'Sai — Trình duyệt có hỗ trợ, nhưng ảnh hưởng xấu tới khả năng đọc ở cột hẹp.' },
        { id: 'C', text: 'Vì làm chữ bị nghiêng.', explanation: 'Sai — Không liên quan đến kiểu nghiêng (italic).' },
        { id: 'D', text: 'Vì không thể dùng với font Sans-serif.', explanation: 'Sai — Vấn đề "rivers" xảy ra ở mọi font khi cột hẹp.' },
      ],
      correctId: 'A',
      conceptTag: 'Typography (6.2.3)',
    },
    {
      id: 'q6-6',
      question: 'Trong Mục 6.1.2, "Level 3 — Invisible guidance" của Visual Hierarchy (như Uber, Airbnb, Apple) có đặc trưng gì?',
      options: [
        { id: 'A', text: 'Dẫn dắt ánh mắt vô hình giúp người dùng đạt mục tiêu nhẹ nhàng (vượt qua "5-second test" và giảm tới 80% thời gian quyết định).', explanation: 'Chính xác! Ví dụ Uber đặt ô "Where to?" nổi bật thu hút mắt ngay trong 200ms.' },
        { id: 'B', text: 'Ẩn toàn bộ chữ và nút khỏi màn hình.', explanation: 'Sai — "Invisible guidance" nghĩa là phân cấp tự nhiên đến mức người dùng không phải suy nghĩ vẫn đi đúng hướng.' },
        { id: 'C', text: 'Mọi phần tử cùng tranh giành sự chú ý như web thập niên 1990.', explanation: 'Sai — Đó là Level 0 (Visual chaos).' },
        { id: 'D', text: 'Chỉ dùng 1 màu xám nhạt cho toàn trang.', explanation: 'Sai — Thiếu tương phản và vi phạm WCAG.' },
      ],
      correctId: 'A',
      conceptTag: 'Visual Hierarchy (6.1.2)',
    },
  ],
  caseStudy: {
    title: 'Case Study 6: Nâng cấp giao diện "Level 0 Visual Chaos" lên "Level 3 Invisible Guidance"',
    scenario:
      'Một ứng dụng đặt dịch vụ hiển thị trang chủ như bảng tính phẳng: 6 cỡ chữ tùy tiện (Scale inflation), 2 font Serif na ná nhau (Conflict), văn bản căn đều 2 bên trên màn hình điện thoại hẹp sinh đầy "rivers", và nút Hủy cùng màu xanh nổi bật với nút Đặt ngay.',
    challenge:
      'Áp dụng 5 Nguyên tắc Thị giác (6.1) và 4 Trụ cột Typography (6.2.3) để tái thiết kế giao diện đạt "5-second test".',
    guidingQuestions: [
      'Bạn sẽ rút gọn thang tỷ lệ (Scale) và cặp font theo nguyên tắc Concordance/Contrast ra sao?',
      'Làm sao áp dụng Neutral-Base with Accent và Asymmetrical Balance cho cảm giác hiện đại?',
    ],
    expertSolution: [
      'Scale & Hierarchy: Rút về tối đa 3 cấp kích thước (Small/Medium/Large) trong 1 viewport, làm nổi bật 1 ô hành động chính (như ô "Where to?" 200ms của Uber).',
      'Typography: Bỏ cặp font Conflict, dùng 1 họ Sans-serif hỗ trợ tiếng Việt đa trọng lượng (Concordance), đổi toàn bộ đoạn văn sang Left-aligned (xóa "rivers"), line-height 1.5.',
      'Color & Contrast: Chuyển sang phối màu Neutral-Base with Accent (60-30-10), chỉ dùng 10% Accent cho nút "Đặt ngay" và kiểm tra đạt WCAG ≥ 4.5:1.',
    ],
    metricsToTrack: [
      'Kết quả "5-second test" (≥ 90% người tham gia nói đúng hành động chính của trang).',
      'Thời gian tìm đúng nút hành động (giảm 40–60% theo dữ liệu Chương 6.1.1).',
    ],
  },
};
