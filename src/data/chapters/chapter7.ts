import type { Chapter } from '../../types/curriculum';

export const chapter7: Chapter = {
  id: 7,
  code: 'CH.07',
  title: 'Designing for All: Accessibility, Usability & Inclusion',
  vietnameseTitle: 'Thiết Kế Cho Mọi Người: Bộ Ba Accessibility, Usability & Inclusion',
  tagline: 'Bộ ba AUI (Table 7.1–7.2 ánh xạ Nielsen ↔ ISO 9241-11), yêu cầu Đạo đức–Kinh doanh–Pháp lý (ADA, AODA, EAA, Purple Pound), tư duy Shift-left và Bộ công cụ Table 7.3.',
  color: 'teal',
  labTitle: 'Lab 7: Accessibility, Color Blindness & UX Ethics Lab',
  labSummary: 'Trải nghiệm 4 công cụ thực tế: WCAG Contrast Checker, Color Blindness Simulator, thử thách Fix-the-Form 5 lỗi và Dark Patterns Detector.',
  lessons: [
    {
      id: '7.1',
      chapterId: 7,
      title: 'Bộ ba AUI: Accessibility (POUR), Usability (Nielsen ↔ ISO 9241-11) & Inclusion',
      englishTitle: 'Defining the Core Concepts (7.1.1–7.1.3 — Tables 7.1 & 7.2)',
      bookRef: 'Chapter 7.1 (pp. 151–156) — Defining the Core Concepts',
      readingMinutes: 8,
      diagram: 'ch7-aui-venn',
      objectives: [
        'Hiểu hệ thống phân cấp trọng tâm của bộ ba AUI: Usability (có hiệu quả?), Accessibility (dùng được cho người khuyết tật?), Inclusion (mọi người có được cân nhắc từ đầu?).',
        'Nắm 5 nhóm khuyết tật, 4 nguyên tắc WCAG POUR, bảng ánh xạ Nielsen (1994b) ↔ ISO 9241-11 (2018) và triết lý "With, not for" của Inclusion.',
      ],
      summary:
        'Trải nghiệm số thực sự xuất sắc nằm ở giao điểm của 3 vòng tròn liên kết chặt chẽ: Accessibility (A11y), Usability và Inclusion.',
      sections: [
        {
          id: '7-1-a11y',
          heading: '1. Accessibility (A11y) & 4 Nguyên tắc WCAG POUR (Mục 7.1.1)',
          paragraphs: [
            'A11y (số 11 đại diện 11 chữ cái giữa A và y) nhằm loại bỏ rào cản cho 5 nhóm khuyết tật: Thị giác (mù, thị lực kém, mù màu), Thính giác (điếc/giảm thính lực), Vận động (run tay, liệt, hạn chế vận động tinh), Nhận thức (khó khăn học tập, trí nhớ, chú ý) và Ngôn ngữ/Lời nói.',
          ],
          bullets: [
            'Perceivable (Cảm nhận được): Alt text cho ảnh/biểu đồ, captions & transcripts cho audio/video, thích ứng bố cục (high-contrast mode), đủ tương phản màu & phóng to chữ không vỡ.',
            'Operable (Vận hành được): Full keyboard accessibility (không cần chuột), đủ thời gian thao tác (tránh timer quá gấp), tránh nhấp nháy gây co giật (photosensitive epilepsy), điều hướng rõ (headings logic, breadcrumbs, descriptive links).',
            'Understandable (Hiểu được): Tập trung cognitive accessibility — ngôn ngữ rõ ràng, điều hướng nhất quán dự đoán được, hỗ trợ nhập liệu & báo lỗi gợi ý cách sửa cụ thể.',
            'Robust (Vững chắc/Tương thích): Dùng valid, semantic HTML (như <button> thay vì <div>) để công nghệ hỗ trợ (screen readers, voice control) đọc đúng cấu trúc, vai trò (role) và trạng thái (state).',
          ],
        },
        {
          id: '7-1-usability-inclusion',
          heading: '2. Usability (Table 7.1 & 7.2: Nielsen ↔ ISO 9241-11) & Inclusion (7.1.2 – 7.1.3)',
          paragraphs: [
            'Sách đối chiếu 2 khung chuẩn Usability lớn nhất (qua nghiên cứu Van Welie et al., 1999): 5 thuộc tính của Jakob Nielsen (Learnability, Efficiency, Memorability, Errors/Safety, Satisfaction) và 3 trụ cột của tiêu chuẩn quốc tế ISO 9241-11 (2018):',
          ],
          table: {
            title: 'Table 7.2 (Sách trang 155) — Ánh xạ ISO 9241-11 (2018) và Jakob Nielsen (1994b)',
            leftHeader: 'Tiêu chuẩn ISO 9241-11 (2018)',
            rightHeader: '5 Thuộc tính Jakob Nielsen (1994b)',
            rows: [
              { aspect: 'Effectiveness (Hiệu quả)', left: 'Độ chính xác và đầy đủ khi đạt mục tiêu', right: 'Memorability (Dễ nhớ) & Errors / Safety (Ít lỗi, phục hồi dễ)' },
              { aspect: 'Efficiency (Hiệu suất)', left: 'Nguồn lực tiêu tốn (thời gian, công sức)', right: 'Efficiency (Tốc độ thành thạo) & Learnability (Dễ học lần đầu)' },
              { aspect: 'Satisfaction (Hài lòng)', left: 'Không khó chịu, thái độ tích cực khi dùng', right: 'Satisfaction (Dễ chịu, thoải mái)' },
            ],
          },
          bullets: [
            'Inclusion (7.1.3): Tư duy chủ động (proactive, not reactive — tránh vá lỗi retrofitting tốn kém), đồng thiết kế "With, not for" cùng các nhóm từng bị loại trừ, bao quát khác biệt Vĩnh viễn (Permanent) – Tạm thời (Temporary) – Tình huống (Situational), đa dạng thần kinh (neurodiversity) và tạo hiệu ứng lan tỏa Curb-cut effect.',
          ],
        },
      ],
      keyTakeaways: [
        'Usability hỏi "Có hiệu quả không?", Accessibility hỏi "Người khuyết tật dùng được không?", Inclusion hỏi "Mọi người có được nghĩ tới ngay từ đầu không?".',
        'Inclusion là tư duy đồng thiết kế ("With, not for") giúp khắc phục sự loại trừ ngay từ gốc.',
      ],
    },
    {
      id: '7.2',
      chapterId: 7,
      title: 'Vì sao Bộ ba AUI là Bắt buộc? (Đạo đức, Kinh doanh, Pháp lý & Shift-left)',
      englishTitle: 'Why This Trifecta is Non-Negotiable (7.2.1–7.2.4)',
      bookRef: 'Chapter 7.2 (pp. 156–162) — Why This Trifecta is Non-Negotiable',
      readingMinutes: 7,
      objectives: [
        'Nắm tác động nhân bội (multiplicative) của AUI qua 2 ví dụ chuẩn sách: Curb-cut effect và Closed captions.',
        'Trích dẫn được lập luận Đạo đức, Kinh doanh (1+ tỷ người, Purple Pound, SEO synergy) và Pháp lý (ADA, AODA, EAA).',
        'Hiểu tư duy "Shift-left" và 3 hệ quả nghiêm trọng khi bỏ qua AUI (bao gồm "digital prison").',
      ],
      summary:
        'AUI không phải "tính năng cộng thêm cho đẹp hồ sơ" — tác động của nó mang tính nhân bội và là yêu cầu bắt buộc về đạo đức, tăng trưởng kinh doanh lẫn tuân thủ pháp luật.',
      sections: [
        {
          id: '7-2-imperatives',
          heading: '1. Ba yêu cầu cấp thiết: Đạo đức – Kinh doanh – Pháp lý (Mục 7.2.1 – 7.2.2)',
          paragraphs: [
            'Hai ví dụ giao thoa trong sách: Lối vát vỉa hè (Curb-cut) và Phụ đề đóng (Closed captions) đều xuất phát từ Accessibility (xe lăn / khiếm thính), mở rộng thành Inclusion (xe nôi, vali / học ngoại ngữ, phòng gym ồn) và nâng cao Usability cho TẤT CẢ mọi người.',
          ],
          bullets: [
            'Đạo đức (Ethical): Mặc định chỉ thiết kế cho người trẻ khỏe mạnh, rành công nghệ là hành vi "phân biệt đối xử số" (digital discrimination).',
            'Kinh doanh (Business): Hơn 1 tỷ người toàn cầu sống cùng khuyết tật — một thị trường "có quy mô bằng Trung Quốc" với sức mua hàng nghìn tỷ đô la ("Purple Pound" / "Disability Dollar") khi tính cả gia đình & bạn bè. Ngoài ra Accessibility còn hiệp đồng trực tiếp với SEO (H1–H3 logic, alt text, descriptive links, transcripts).',
            'Pháp lý (Legal): Các đạo luật bắt buộc gồm ADA (Hoa Kỳ — website ngày càng được xem là "places of public accommodation"), AODA (Canada) và EAA (European Accessibility Act — Liên minh Châu Âu). Vi phạm dẫn đến phạt nặng, buộc thiết kế lại và tổn hại uy tín.',
          ],
        },
        {
          id: '7-2-shiftleft-conseq',
          heading: '2. Tư duy "Shift-Left" (7.2.3) & 3 Hệ quả khi bỏ qua AUI (7.2.4)',
          paragraphs: [
            'Thay vì vá lỗi chắp vá cuối dự án ("bolted-on" experience), tư duy "Shift-left" lồng ghép Inclusion ngay từ nghiên cứu và wireframing — đổi câu hỏi từ "Có dùng được cho user mục tiêu không?" sang "Ai có thể bị bỏ lại phía sau bởi quyết định này?".',
          ],
          bullets: [
            'Hệ quả 1 — Accessible nhưng không Usable: Đạt chuẩn kỹ thuật WCAG nhưng IA rối rắm, quy trình rườm rà → "đạt câu chữ của luật nhưng mất tinh thần của luật".',
            'Hệ quả 2 — Usable nhưng không Accessible: Đẹp, mượt cho người sáng mắt nhưng thiếu nhãn và ngữ nghĩa → trở thành "nhà tù số" (digital prison) với người dùng screen reader.',
            'Hệ quả 3 — Thiếu cả ba: Loại trừ người khuyết tật, gây ức chế người dùng phổ thông, rủi ro kiện tụng và thất bại thương mại.',
          ],
        },
      ],
      keyTakeaways: [
        'Accessibility + SEO cộng hưởng tự nhiên: cấu trúc HTML ngữ nghĩa, alt text và heading logic tốt cho cả người dùng lẫn Google.',
        'Đừng để sản phẩm trở thành "digital prison" — luôn áp dụng tư duy Shift-left từ ngày đầu.',
      ],
    },
    {
      id: '7.3',
      chapterId: 7,
      title: 'Bộ công cụ & Kỹ thuật Thực hành AUI (Table 7.3 — Practitioner’s Toolkit)',
      englishTitle: 'Essential Tools and Techniques (7.3.1–7.3.4)',
      bookRef: 'Chapter 7.3 (pp. 162–167) — Essential Tools and Techniques',
      readingMinutes: 8,
      objectives: [
        'Nắm trọn bộ 4 nhóm công cụ trong Table 7.3: Chuẩn quy tắc, Thiết kế, Phát triển/Kiểm thử và Kiểm chứng người dùng.',
        'Hiểu nguyên tắc vàng của WAI-ARIA (ưu tiên native HTML trước) và vì sao công cụ tự động chỉ bắt được 30–40% lỗi.',
      ],
      summary:
        'Chương 7.3 cung cấp lộ trình thực hành rõ ràng từ bộ quy tắc WCAG/ARIA, plugin Stark trong Figma, axe-core/WAVE trong CI/CD, kiểm thử thủ công bàn phím/Screen Reader đến Inclusive Usability Testing.',
      sections: [
        {
          id: '7-3-toolkit',
          heading: '1. Bốn nhóm Công cụ & Kỹ thuật chuẩn sách (Mục 7.3.1 – 7.3.4, Table 7.3)',
          paragraphs: ['Bộ công cụ hoàn chỉnh cho mọi vai trò (Designer, Developer, QA, Researcher):'],
          table: {
            title: "Table 7.3 (Sách trang 166) — The AUI Practitioner's Toolkit",
            leftHeader: 'Giai đoạn & Công cụ',
            rightHeader: 'Thực hành cốt lõi được sách nhấn mạnh',
            rows: [
              { aspect: '1. Standards (Rulebook)\nWCAG 2.1, WAI-ARIA', left: 'Bộ quy tắc W3C (tiêu chí 1.4.3 tương phản)', right: 'Đặt mục tiêu nền Level AA; coi ARIA (Roles, Properties, States) là "repair tool" — luôn ưu tiên native HTML (<button>, <nav>) trước!' },
              { aspect: '2. Design & Prototyping\nStark, Design Systems', left: 'Plugin Stark (Figma/Sketch/XD)', right: 'Kiểm tra contrast, mô phỏng mù màu, chú thích focus order, kiểm tra phóng to chữ 200%, tài liệu hóa ARIA/focus ngay trong Design System.' },
              { aspect: '3. Dev & Testing\naxe-core, WAVE, Screen Readers', left: 'axe-core / axe-linter (CI/CD), WAVE (WebAIM)', right: 'Tự động chỉ bắt được 30–40% lỗi! BẮT BUỘC test thủ công bằng bàn phím (Tab/Shift+Tab/Enter) & Screen Readers (NVDA+Firefox, VoiceOver+Safari, JAWS, Dragon, ZoomText).' },
              { aspect: '4. User Validation\nInclusive Testing & Audit', left: 'Kiểm thử người dùng khuyết tật & Expert Audit', right: 'Hợp tác tổ chức người khuyết tật, trả thù lao công bằng (fairly compensated), và thực hiện Formal Accessibility Audit có khuyến nghị ưu tiên.' },
            ],
          },
          callout: {
            type: 'warning',
            title: 'Con số thực tế cần nhớ (Mục 7.3.3)',
            content:
              'Các công cụ kiểm thử tự động như axe-core và WAVE chỉ phát hiện được khoảng 30–40% lỗi khả năng tiếp cận. Kiểm thử thủ công bằng bàn phím và trình đọc màn hình (NVDA / VoiceOver) là bước KHÔNG THỂ BỎ QUA.',
          },
        },
      ],
      keyTakeaways: [
        'Native HTML luôn ưu tiên số 1; chỉ bổ sung WAI-ARIA (role, aria-required, aria-expanded, aria-live) khi HTML thuần không đủ.',
        'Kết hợp CI/CD (`axe-linter`) + Test thủ công bàn phím/Screen Reader + Inclusive Usability Testing tạo lưới bảo vệ trọn vẹn.',
      ],
      crossLinks: [
        { label: 'Thực hành ngay 4 công cụ tại Lab 7', targetHash: '#/chapter/7/lab', reason: 'Kiểm tra WCAG Contrast, mô phỏng mù màu, sửa 5 lỗi Form và soi Dark Patterns.' },
      ],
    },
    {
      id: '7.4',
      chapterId: 7,
      title: 'Kết luận Toàn sách: Trách nhiệm Đạo đức & Cơ hội Kiến tạo',
      englishTitle: 'Conclusion: A Responsibility and an Opportunity (7.4)',
      bookRef: 'Chapter 7.4 (pp. 167–168) — Conclusion: A Responsibility and an Opportunity',
      readingMinutes: 4,
      objectives: [
        'Bác bỏ huyền thoại "người dùng điển hình" (typical user) để đón nhận sự đa dạng phong phú của nhân loại.',
        'Tổng hợp sợi chỉ đỏ kết nối trọn vẹn 7 chương sách và bước vào Dự án Thực Chiến Capstone.',
      ],
      summary:
        'Thiết kế theo AUI là một cuộc chuyển dịch tư duy nền tảng — không còn là kỹ năng ngách mà là năng lực nghề nghiệp cốt lõi của mọi người làm sản phẩm số hiện đại.',
      sections: [
        {
          id: '7-4-conclusion',
          heading: '1. Từ Kỹ thuật đến Trách nhiệm Nghề nghiệp (Mục 7.4)',
          paragraphs: [
            'Như Gunikhan Sonowal đúc kết ở trang cuối cùng của cuốn sách: khi chúng ta thiết kế khôn ngoan, ta xóa bỏ rào cản và trao quyền cho con người tiếp cận tri thức, dịch vụ và cơ hội; khi thiết kế vô trách nhiệm, ta tạo thêm trở ngại trong một thế giới vốn đã phức tạp.',
            'Bảy chương sách nối liền thành một hệ thống tư duy hoàn chỉnh: Hiểu UI/UX & 10 bước quy trình (Ch.1) → Triết lý HCD & 5 bước Design Thinking (Ch.2) → 3 Trụ cột Tâm lý học Hành vi (Ch.3) → 4 Hệ thống & 8 Nguyên lý IA (Ch.4) → 5 Chiều IxD, 7 Nguyên tắc Norman & 10 Heuristics (Ch.5) → 5 Nguyên tắc Thị giác & Nhận diện Thương hiệu (Ch.6) → Bộ ba AUI Thiết kế cho Mọi Người (Ch.7).',
          ],
        },
      ],
      keyTakeaways: [
        'Không tồn tại một "typical user" duy nhất — đón nhận sự đa dạng nhân loại là chất xúc tác mạnh nhất cho sáng tạo bền vững.',
        'Hãy hoàn thành Dự án Capstone 5 chặng và dùng UI/UX Production Checklist (35 tiêu chí) để áp dụng ngay vào dự án thật của bạn!',
      ],
      crossLinks: [
        { label: 'Chinh phục Dự án Capstone 5 chặng', targetHash: '#/capstone', reason: 'Xâu chuỗi toàn bộ 7 chương sách vào dự án tái thiết kế thực tế.' },
        { label: 'Xem Tài liệu Tham khảo gốc từ sách', targetHash: '#/references', reason: 'Tra cứu 19 nguồn học thuật chuẩn được Gunikhan Sonowal trích dẫn.' },
      ],
    },
  ],
  quiz: [
    {
      id: 'q7-1',
      question: 'Theo Table 7.2 của sách (Van Welie et al., 1999), 3 trụ cột Usability của tiêu chuẩn ISO 9241-11 (2018) là gì?',
      options: [
        { id: 'A', text: 'Effectiveness (Hiệu quả), Efficiency (Hiệu suất), Satisfaction (Sự hài lòng)', explanation: 'Chính xác! Trong đó Learnability, Memorability và Errors của Jakob Nielsen được ánh xạ vào Effectiveness và Efficiency.' },
        { id: 'B', text: 'Perceivable, Operable, Robust', explanation: 'Sai — Đây là 3 trong 4 nguyên tắc WCAG POUR.' },
        { id: 'C', text: 'Desirability, Feasibility, Viability', explanation: 'Sai — Đây là 3 trụ cột đổi mới của Design Thinking (IDEO).' },
        { id: 'D', text: 'Scale, Balance, Contrast', explanation: 'Sai — Đây là các nguyên tắc Visual Design Chương 6.' },
      ],
      correctId: 'A',
      conceptTag: 'ISO 9241-11 (7.1.2)',
    },
    {
      id: 'q7-2',
      question: 'Trong Mục 7.3.3, các công cụ kiểm thử khả năng tiếp cận tự động như axe-core và WAVE trung bình phát hiện được bao nhiêu phần trăm tổng số lỗi?',
      options: [
        { id: 'A', text: '100% mọi lỗi tiếp cận', explanation: 'Sai — Công cụ tự động không thể hiểu ngữ cảnh ý nghĩa alt text hay thứ tự đọc tự nhiên.' },
        { id: 'B', text: 'Chỉ khoảng 30–40% lỗi — vì vậy kiểm thử thủ công bằng bàn phím và Screen Reader (NVDA/VoiceOver) là bắt buộc.', explanation: 'Chính xác! Sách nhấn mạnh công cụ tự động chỉ là tuyến phòng thủ đầu tiên.' },
        { id: 'C', text: 'Khoảng 95% lỗi', explanation: 'Sai — Quá cao so với thực tế kiểm thử a11y.' },
        { id: 'D', text: '0%, không có tác dụng gì', explanation: 'Sai — axe-core / axe-linter rất hữu ích trong CI/CD để chặn lỗi nghiêm trọng ngay khi code.' },
      ],
      correctId: 'B',
      conceptTag: 'Testing Tools (7.3.3)',
    },
    {
      id: 'q7-3',
      question: 'Nguyên tắc vàng khi sử dụng WAI-ARIA (Roles, Properties, States — Mục 7.3.1) là gì?',
      options: [
        { id: 'A', text: 'Coi ARIA là công cụ bổ trợ ("repair tool") — luôn ưu tiên dùng native semantic HTML (<button>, <nav>) trước, chỉ dùng ARIA khi HTML thuần không đủ.', explanation: 'Chính xác! Thẻ HTML ngữ nghĩa chuẩn đã có sẵn vai trò và hành vi bàn phím ổn định.' },
        { id: 'B', text: 'Thay thế toàn bộ thẻ <button> bằng <div> gắn ARIA.', explanation: 'Sai — Làm tăng rủi ro thiếu sự kiện bàn phím và vi phạm nguyên tắc Robust.' },
        { id: 'C', text: 'Chỉ dùng ARIA cho mục đích làm đẹp CSS.', explanation: 'Sai — ARIA phục vụ công nghệ hỗ trợ (assistive technologies).' },
        { id: 'D', text: 'Không bao giờ dùng ARIA trong ứng dụng SPA.', explanation: 'Sai — SPA và widget động phức tạp rất cần ARIA đúng cách (như aria-expanded, aria-live).' },
      ],
      correctId: 'A',
      conceptTag: 'WAI-ARIA (7.3.1)',
    },
    {
      id: 'q7-4',
      question: 'Trong Mục 7.2.2 (Business Imperative), cụm từ "Purple Pound" / "Disability Dollar" đề cập đến điều gì?',
      options: [
        { id: 'A', text: 'Sức mua hàng nghìn tỷ đô la của hơn 1 tỷ người khuyết tật trên toàn cầu ("một thị trường cỡ Trung Quốc") cùng gia đình và bạn bè của họ.', explanation: 'Chính xác! Bỏ qua AUI đồng nghĩa với bỏ rơi một thị trường kinh tế khổng lồ.' },
        { id: 'B', text: 'Chi phí mua bản quyền plugin thiết kế màu tím.', explanation: 'Sai — Không liên quan đến phần mềm thiết kế.' },
        { id: 'C', text: 'Mức tiền phạt tối thiểu của đạo luật ADA.', explanation: 'Sai — Đây là thuật ngữ chỉ sức mua thị trường của cộng đồng người khuyết tật.' },
        { id: 'D', text: 'Tên một bảng màu trong Chương 6.', explanation: 'Sai — Thuộc mục Business Imperative của Chương 7.' },
      ],
      correctId: 'A',
      conceptTag: 'Business Case (7.2.2)',
    },
    {
      id: 'q7-5',
      question: 'Tư duy "Shift-left" trong Mục 7.2.3 khuyến nghị điều gì?',
      options: [
        { id: 'A', text: 'Lồng ghép tư duy hòa nhập (Inclusion) ngay từ giai đoạn nghiên cứu, lên ý tưởng và wireframing thay vì vá lỗi chắp vá ("bolted-on") ở cuối dự án.', explanation: 'Chính xác! Phát hiện rào cản sớm luôn dễ sửa hơn, rẻ hơn và tạo trải nghiệm liền mạch hơn.' },
        { id: 'B', text: 'Căn lề trái toàn bộ nút bấm trên màn hình.', explanation: 'Sai — Shift-left là thuật ngữ quy trình dịch chuyển kiểm định sang giai đoạn đầu.' },
        { id: 'C', text: 'Đẩy toàn bộ trách nhiệm Accessibility cho QA ở tuần cuối trước release.', explanation: 'Sai — Đó chính là cách làm "bolted-on" mà sách phê phán.' },
        { id: 'D', text: 'Bỏ qua người dùng khuyết tật khi phỏng vấn.', explanation: 'Sai — Trái ngược hoàn toàn với đồng thiết kế "With, not for".' },
      ],
      correctId: 'A',
      conceptTag: 'Shift-left (7.2.3)',
    },
    {
      id: 'q7-6',
      question: 'Trong Mục 7.2.4, một ứng dụng đẹp và mượt cho người sáng mắt nhưng thiếu nhãn ngữ nghĩa và alt text được tác giả ví với hình ảnh gì đối với người dùng Screen Reader?',
      options: [
        { id: 'A', text: 'Một "nhà tù số" (digital prison)', explanation: 'Chính xác! Đây là kịch bản "Usable but not Accessible", vừa gây loại trừ nặng nề vừa tiềm ẩn rủi ro pháp lý (ADA, AODA, EAA).' },
        { id: 'B', text: 'Hiệu ứng Curb-cut', explanation: 'Sai — Curb-cut là hiệu ứng tích cực khi giải pháp tiếp cận giúp ích cho mọi người.' },
        { id: 'C', text: 'Invisible guidance Level 3', explanation: 'Sai — Thuộc Visual Hierarchy Chương 6.' },
        { id: 'D', text: 'Search Zone', explanation: 'Sai — Thuộc IA Chương 4.' },
      ],
      correctId: 'A',
      conceptTag: 'Consequences (7.2.4)',
    },
  ],
  caseStudy: {
    title: 'Case Study 7: Thực thi kế hoạch "Shift-Left AUI" cho Cổng Dịch vụ Tài chính',
    scenario:
      'Một ngân hàng chuẩn bị mở rộng sang thị trường châu Âu (chịu điều chỉnh của European Accessibility Act — EAA). Kiểm tra sơ bộ thấy app di động đẹp mắt nhưng không dùng được bằng VoiceOver/NVDA, nhiều nút làm bằng <div> thay vì <button> và chỉ mới chạy 1 công cụ quét tự động.',
    challenge:
      'Áp dụng Table 7.3 (The AUI Practitioner’s Toolkit) để lập lộ trình đạt chuẩn WCAG Level AA thực chất.',
    guidingQuestions: [
      'Vì sao chỉ chạy công cụ tự động là chưa đủ để đáp ứng EAA và người dùng thật?',
      'Cần triển khai những công cụ gì ở 4 giai đoạn: Standards, Design, Dev/Testing và Validation?',
    ],
    expertSolution: [
      'Standards & Design: Đặt chuẩn WCAG 2.1/2.2 Level AA, dùng plugin Stark kiểm tra contrast/mù màu/focus order/phóng to 200% và tài liệu hóa ARIA + focus states ngay trong Design System.',
      'Dev & Testing: Thay toàn bộ <div> bấm được bằng semantic <button>, tích hợp axe-linter vào CI/CD để chặn lỗi mới, đồng thời chạy kiểm thử thủ công đầy đủ bằng bàn phím + NVDA/Firefox và VoiceOver/Safari (bắt 60–70% lỗi mà công cụ tự động bỏ sót).',
      'Validation: Tổ chức Inclusive Usability Testing với người dùng khuyết tật (có trả thù lao công bằng) và thực hiện Formal Accessibility Audit trước ngày ra mắt.',
    ],
    metricsToTrack: [
      '0 lỗi Critical/Serious trên axe-core CI/CD và 100% luồng giao dịch hoàn thành được bằng bàn phím + Screen Reader.',
      'Đạt tuân thủ WCAG Level AA đáp ứng EAA/ADA và điểm Usability ISO 9241-11 đạt mức xuất sắc.',
    ],
  },
};
