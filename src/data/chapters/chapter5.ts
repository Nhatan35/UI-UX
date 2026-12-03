import type { Chapter } from '../../types/curriculum';

export const chapter5: Chapter = {
  id: 5,
  code: 'CH.05',
  title: 'Interaction Design',
  vietnameseTitle: 'Thiết Kế Tương Tác (Interaction Design)',
  tagline: '7 bài học chuyên sâu 1–1 theo sách: Khung 5D + 1D Words, 2D Visuals, 3D Space, 4D Time & 5D Behavior, IA vs. IxD, 7 Nguyên tắc Don Norman và 10 Heuristics (Table 5.11).',
  color: 'sky',
  labTitle: "Lab 5: Nielsen's 10 Heuristics Audit Challenge",
  labSummary: 'Đóng vai UX Auditor tìm và sửa trực tiếp 10 lỗi UX kinh điển trên một giao diện ứng dụng thật, sau đó xuất Heuristic Audit Report (.md).',
  lessons: [
    {
      id: '5.1',
      chapterId: 5,
      title: 'Khung 5 Chiều IxD & Chiều 1D: Words (UX Writing thực chiến)',
      englishTitle: 'Five Dimensions Framework & 1D Words (5.1–5.2)',
      bookRef: 'Chapter 5.1–5.2 (pp. 99–105)',
      readingMinutes: 8,
      diagram: 'ch5-5d-ixd',
      objectives: [
        'Hiểu khung 5 Chiều IxD (Table 5.1) cần được đánh giá ĐỒNG THỜI (concurrently).',
        'Làm chủ 5 phẩm chất UX Writing, Table 5.2 (theo bối cảnh UI) và quy trình 5 bước triển khai (gồm Cloze test).',
      ],
      summary:
        'IxD tập trung vào cơ chế tương tác trực tiếp giữa người dùng và sản phẩm — bắt đầu từ chiều 1D Words, cầu nối giữa ý định người dùng và phản hồi hệ thống.',
      sections: [
        {
          id: '5-1-words',
          heading: '1. Năm phẩm chất UX Writing & Quy trình 5 bước (Mục 5.2.1 – 5.2.7)',
          paragraphs: ['Mỗi từ thừa đều tạo ma sát; ngôn từ tốt dẫn dắt hành động và xây dựng niềm tin:'],
          bullets: [
            '5.2.1 Clarity & Simplicity: Đổi "Incorrect credentials" → "The email or password you entered is incorrect"; "Nomenclature" → "Full Name"; "Initiate sync protocol" → "Sync now".',
            '5.2.2 Conciseness: Rút cảnh báo dài xuống "Permanently delete this file?" (giảm 87%), "Request received. Processing..." (giảm 60%), "Complete all required fields to continue." (giảm 50%).',
            '5.2.3 Action-Oriented Language: Nhãn nút verb-first: "Save Changes", "Create Account", "Download Report", "Pay Invoice" thay vì "Process" / "Submit" / "Go".',
            '5.2.4 Voice vs. Tone: Voice là cá tính thương hiệu ổn định dài hạn; Tone điều chỉnh theo ngữ cảnh (cảm thông khi lỗi, chúc mừng khi xong, khẩn cấp khi cảnh báo).',
            '5.2.5 Consistency: Phân biệt rõ "Delete" (xóa vĩnh viễn) vs. "Archive" (ẩn tạm); thống nhất "Account Settings" bằng Content Dictionary & Consistency Audits tránh terminology drift.',
            '5.2.6–5.2.7 Kỹ thuật (Table 5.2) & Quy trình 5 bước: Không dùng placeholder thay nhãn cố định; Error message không đổ lỗi người dùng; kiểm chứng ngôn từ bằng Cloze tests, Comprehension tests và A/B testing.',
          ],
        },
      ],
      keyTakeaways: [
        'Empty States và Error Messages là 2 nơi UX Writing tạo khác biệt cảm xúc lớn nhất.',
      ],
    },
    {
      id: '5.2',
      chapterId: 5,
      title: 'Chiều 2D: Visual Representations (Chữ, Icon, Ảnh, Màu & Lưới)',
      englishTitle: 'The Second Dimension — Visual Representations (5.3.1–5.3.5)',
      bookRef: 'Chapter 5.3 (pp. 105–114)',
      readingMinutes: 8,
      objectives: [
        'Nắm thông số chuẩn Table 5.3–5.4 (Typography), Table 5.5 (Icons), Table 5.6–5.7 (Màu sắc & Tâm lý màu) và Table 5.8 (Spacing Scale).',
        'Phân biệt Functional vs. Emotional visuals và 3 loại lưới (Column, Modular, Hierarchical).',
      ],
      summary:
        'Biểu diễn thị giác chuyển cấu trúc ngôn từ thành ngôn ngữ hình ảnh rõ ràng, dẫn dắt sự chú ý và tạo cảm giác tin cậy tức thì.',
      sections: [
        {
          id: '5-2-type-icon',
          heading: '1. Typography, Icons & Images (Mục 5.3.1 – 5.3.3)',
          paragraphs: [
            'Typography (Table 5.3 & 5.4): H1 32px Bold → H2 24px SemiBold → H3 18px Medium → Body 16px Regular (Line-height 1.4–1.6, Line-length 45–75 ký tự, Contrast ≥ 4.5:1) → Caption 14px.',
            'Icons (5.3.2): Quy tắc tối thượng "clarity over originality"; đồng bộ line weight, corner styling và phong cách (filled/outlined/two-toned). Images (5.3.3): Kết hợp Functional visuals (screenshot, sơ đồ, ảnh sản phẩm) và Emotional visuals (hero image, minh họa onboarding).',
          ],
        },
        {
          id: '5-2-color-grid',
          heading: '2. Màu ngữ nghĩa, Tâm lý Màu & Grid/Spacing (Mục 5.3.4 – 5.3.5)',
          paragraphs: [
            'Màu ngữ nghĩa chuẩn (Table 5.6): Red `#DC3545` (Error), Yellow `#FFC107` (Warning), Green `#28A745` (Success), Blue `#007BFF` (Info), Gray `#6C757D` (Disabled) — luôn kèm icon/text cho người khiếm thị màu.',
          ],
          table: {
            title: 'Table 5.8 (Sách trang 113) — Thang Khoảng cách Chuẩn & 3 Loại Lưới',
            leftHeader: 'Bậc Spacing Scale',
            rightHeader: 'Ứng dụng bố cục & 3 loại Grid (5.3.5)',
            rows: [
              { aspect: '4px / 8px', left: 'Internal padding, icon spacing', right: 'Column Grid: blog, bài viết, website nhiều chữ' },
              { aspect: '16px / 24px', left: 'Khoảng cách giữa các phần tử liên quan', right: 'Modular Grid: e-commerce, gallery, dashboard' },
              { aspect: '32px / 48px', left: 'Phân tách các phần nội dung lớn', right: 'Hierarchical Grid: trang tin tức, editorial layout' },
              { aspect: '64px / 96px', left: 'Lề trang/màn hình tạo cảm giác cao cấp', right: 'Quy tắc vàng: đồng bộ qua Design System (Single Source of Truth)' },
            ],
          },
        },
      ],
      keyTakeaways: [
        'White space không phải khoảng trống lãng phí mà là công cụ nhóm nội dung và tạo nhịp đọc thoải mái.',
      ],
    },
    {
      id: '5.3',
      chapterId: 5,
      title: 'Chiều 3D: Physical Objects & Environmental Space (Thiết bị & Bối cảnh)',
      englishTitle: 'The Third Dimension — Physical Objects/Space (5.4.1–5.4.2)',
      bookRef: 'Chapter 5.4 (pp. 114–116)',
      readingMinutes: 5,
      objectives: [
        'Hiểu câu châm ngôn "The method is defined by the medium" qua giải phẫu tay, chuột, VUI và VR.',
        'Thiết kế thích ứng theo 5 yếu tố môi trường thực tế (ánh sáng, tiếng ồn, riêng tư, di động, phân tán chú ý).',
      ],
      summary:
        'Giao diện số luôn gắn với cơ thể con người, phần cứng tương tác và không gian vật lý xung quanh — không bao giờ tồn tại trong chân không.',
      sections: [
        {
          id: '5-3-physical',
          heading: '1. Phần cứng (5.4.1) & Không gian Môi trường (5.4.2)',
          paragraphs: [
            'Đầu ngón tay trung bình rộng ~10 mm → vùng chạm tối thiểu trên cảm ứng phải đạt 44 × 44 px. Ngược lại, chuột có độ chính xác cao nhờ vận động tinh nên hỗ trợ mục tiêu nhỏ, hover states và menu chuột phải. Giao diện giọng nói (VUI) cần chống ồn & phục hồi hội thoại; VR cần cảm nhận độ sâu 3D.',
          ],
          bullets: [
            'Ánh sáng (nắng gắt → phòng tối): High-contrast, dark theme, tự điều chỉnh độ sáng.',
            'Âm thanh (ồn/yên tĩnh): Thay phản hồi âm thanh bằng tín hiệu thị giác hoặc rung haptic.',
            'Xã hội & riêng tư: Protected screen views, nút thoát nhanh.',
            'Di động hạn chế (đi bộ, tàu đông): Thao tác một tay (one-handed), thông tin lướt nhanh (glanceable), rảnh tay (hands-free).',
            'Chú ý phân tán: Progressive disclosure và xử lý gián đoạn thông minh.',
          ],
        },
      ],
      keyTakeaways: [
        'Responsive không chỉ là co giãn kích thước — mà là tư duy lại mô hình tương tác, phản hồi và dung sai lỗi theo từng thiết bị & bối cảnh.',
      ],
    },
    {
      id: '5.4',
      chapterId: 5,
      title: 'Chiều 4D (Time) & Chiều 5D (Behavior — Đối thoại Cảm xúc)',
      englishTitle: '4D Time (5.5) & 5D Behavior (5.6)',
      bookRef: 'Chapter 5.5–5.6 (pp. 116–119)',
      readingMinutes: 6,
      objectives: [
        'Làm chủ 4 thành phần của 4D Time: Animation & Sound, Duration, Pacing và History.',
        'Hiểu vòng lặp User Actions ↔ System Responses (5D Behavior, Table 5.9) và Emotive Design.',
      ],
      summary:
        'Thời gian biến các màn hình tĩnh thành câu chuyện mạch lạc, còn Hành vi biến 4 chiều trước thành cuộc đối thoại sống động, thông minh và đầy trấn an.',
      sections: [
        {
          id: '5-4-time',
          heading: '1. Chiều 4D Time — 4 Yếu tố (Mục 5.5.1 – 5.5.4)',
          paragraphs: ['Ví dụ chuỗi gửi email: "Sending..." → "Message Sent!" → mờ dần nhẹ nhàng:'],
          bullets: [
            '5.5.1 Animation & Sound: Truyền đạt thay đổi trạng thái mượt mà (menu trượt vào, tiếng click nhẹ).',
            '5.5.2 Duration: Báo tiến độ bằng progress bar/loading animation khi tác vụ không tức thì.',
            '5.5.3 Pacing: Cho phép người dùng pause, rewind, skip theo nhịp cá nhân.',
            '5.5.4 History: Undo/Redo làm lưới an toàn trên dòng thời gian tương tác.',
          ],
        },
        {
          id: '5-4-behavior',
          heading: '2. Chiều 5D Behavior & Emotive Design (Mục 5.6 — Table 5.9)',
          paragraphs: [
            'Well-designed behavior tạo niềm tin và sự hào hứng (bản đồ tự đổi lộ trình tránh tắc đường, con trỏ cộng tác Google Docs, pull-to-refresh đàn hồi, biểu tượng autosave, "Undo send" của Gmail). Poorly-designed behavior phá vỡ dòng chảy và gây bỏ cuộc (form xóa sạch dữ liệu đã nhập chỉ vì 1 lỗi xác thực).',
          ],
        },
      ],
      keyTakeaways: [
        'Tính năng "Undo Send" của Gmail là minh họa mẫu mực cho việc dùng 4D Time + 5D Behavior để giải tỏa lo âu người dùng.',
      ],
    },
    {
      id: '5.5',
      chapterId: 5,
      title: 'Mối quan hệ & Bảng đối chiếu giữa IA và Interaction Design',
      englishTitle: 'Relationship Between IA and Interaction Design (5.7)',
      bookRef: 'Chapter 5.7 (p. 120)',
      readingMinutes: 4,
      objectives: [
        'Phân biệt chính xác vai trò, công việc và đầu ra của IA vs. IxD theo bảng so sánh trang 120.',
      ],
      summary:
        'IA cung cấp bộ khung cấu trúc nội dung có trật tự, còn IxD định nghĩa các lộ trình hành động và chuyển tiếp nhạy bén bên trong khung đó.',
      sections: [
        {
          id: '5-5-compare',
          heading: '1. Bảng so sánh IA vs. IxD (Sách trang 120)',
          paragraphs: ['Hai lĩnh vực phối hợp chặt chẽ nhưng giải quyết 2 câu hỏi khác nhau:'],
          table: {
            title: 'Đối chiếu Information Architecture (IA) và Interaction Design (IxD)',
            leftHeader: 'Information Architecture (IA)',
            rightHeader: 'Interaction Design (IxD)',
            rows: [
              { aspect: 'Mục tiêu cốt lõi', left: 'Định nghĩa cấu trúc giúp người dùng TÌM THÔNG TIN', right: 'Định nghĩa hành vi hệ thống chỉ ra cách THỰC HIỆN HÀNH ĐỘNG' },
              { aspect: 'Thành phần chính', left: 'Layout, navigation, search systems, content structure', right: 'User actions, triggered reactions, task completion' },
              { aspect: 'Trọng tâm giao diện', left: 'Liên quan đến NỘI DUNG (content) của giao diện', right: 'Liên quan đến LUỒNG & CHUYỂN TIẾP (flow & transition)' },
            ],
          },
        },
      ],
      keyTakeaways: [
        'IA = Content & Structure (Tĩnh); IxD = Flow, Action & Transition (Động).',
      ],
    },
    {
      id: '5.6',
      chapterId: 5,
      title: '7 Nguyên tắc Thiết kế Tương tác của Don Norman (2013)',
      englishTitle: "Don Norman's 7 Principles of Effective IxD (5.8.1–5.8.8)",
      bookRef: 'Chapter 5.8 (pp. 120–122)',
      readingMinutes: 6,
      objectives: [
        'Phân biệt 7 nguyên tắc Don Norman: Discoverability, Feedback, Conceptual Model, Affordances, Signifiers, Mappings và 4 loại Constraints.',
        'Hiểu cách cả 7 nguyên tắc phối hợp thành một hệ thống thống nhất (5.8.8).',
      ],
      summary:
        'Bảy nguyên tắc của Don Norman giải thích cơ chế khiến sản phẩm trở nên trực quan tự nhiên mà không cần hướng dẫn dài dòng.',
      sections: [
        {
          id: '5-6-seven',
          heading: '1. Trọn bộ 7 Nguyên tắc Don Norman (Mục 5.8.1 – 5.8.8)',
          paragraphs: ['Mỗi nguyên tắc đi kèm ví dụ kinh điển trong sách:'],
          bullets: [
            '5.8.1 Discoverability: Hiểu ngay "Tôi có thể làm gì ở đây?" (nút có nhãn rõ vs. cánh cửa ẩn trên tường phẳng).',
            '5.8.2 Feedback: Vòng lặp tức thì xác nhận lệnh (rung haptic, thanh tiến trình, tiếng "ding" thang máy).',
            '5.8.3 Conceptual Model: Ẩn dụ đơn giản ("shopping cart", "desktop/files/folders").',
            '5.8.4 Affordances: Khả năng hành động vốn có giữa vật thể & con người (ghế để ngồi, nút để nhấn) — KHÔNG tự đưa chỉ dẫn tường minh.',
            '5.8.5 Signifiers: Dấu hiệu cảm nhận được chỉ rõ affordance nằm ở đâu và dùng thế nào (chữ "PULL", viền nút, link tô sáng).',
            '5.8.6 Mappings: Quan hệ tự nhiên giữa điều khiển & tác động (núm bếp xếp đúng sơ đồ mặt bếp; xoay vô-lăng trái để rẽ trái).',
            '5.8.7 Constraints (4 loại): Physical (đầu USB 1 chiều), Logical (không chọn cùng lúc Shut Down & Restart), Cultural (đỏ = dừng, xanh = đi), Semantic (đựng nước trong cốc chứ không trên đĩa).',
          ],
          callout: {
            type: 'tip',
            title: 'Cách 7 nguyên tắc phối hợp (Mục 5.8.8)',
            content:
              'Signifiers làm cho Affordances trở nên Discoverable → Mappings & Constraints xây dựng Conceptual Model vững chắc → Feedback củng cố mô hình đó.',
          },
        },
      ],
      keyTakeaways: [
        'Signifiers chỉ đường cho Affordances; Constraints ngăn lỗi từ gốc.',
      ],
    },
    {
      id: '5.7',
      chapterId: 5,
      title: 'Đánh giá Heuristic: 10 Nguyên tắc Nielsen & Bảng ánh xạ Table 5.11',
      englishTitle: "Heuristic Evaluation: Nielsen's 10 Principles (5.9–5.10)",
      bookRef: 'Chapter 5.9–5.10 (pp. 122–125)',
      readingMinutes: 7,
      objectives: [
        'Thuộc lòng 10 Usability Heuristics của Jakob Nielsen (Table 5.10) và bảng ánh xạ Table 5.11.',
        'Thực thi Discount Usability Method (3–5 chuyên gia đánh giá độc lập & xếp hạng Severity).',
      ],
      summary:
        'Nielsen’s 10 Heuristics vận hành hóa (operationalize) 5D IxD và 7 nguyên tắc Don Norman thành bộ kính hiển vi kiểm định khả dụng chi phí thấp.',
      sections: [
        {
          id: '5-7-mapping',
          heading: '1. Bảng ánh xạ 10 Heuristics với 5D IxD & Don Norman (Table 5.11)',
          paragraphs: ['Kết nối toàn bộ lý thuyết Chương 5 vào thực hành kiểm định:'],
          table: {
            title: 'Table 5.11 (Sách trang 123–124) — Liên kết Nielsen Heuristics với Nguyên tắc Nền tảng',
            leftHeader: "Nielsen's Usability Heuristic",
            rightHeader: 'Liên kết 5D IxD & Don Norman',
            rows: [
              { aspect: '#1 Visibility of System Status', left: 'Thông báo kịp thời chuyện gì đang diễn ra', right: "Norman's Feedback & 4D (Time)" },
              { aspect: '#2 Match System & Real World', left: 'Ngôn ngữ quen thuộc đời thực', right: 'Affordances, Signifiers & 1D (Words: Clarity)' },
              { aspect: '#3 User Control & Freedom', left: 'Lối thoát khẩn cấp (Undo / Redo)', right: '5D (Behavior) — khám phá & khôi phục' },
              { aspect: '#4 Consistency & Standards', left: 'Nhất quán nội bộ & chuẩn nền tảng', right: '1D (Words: Consistency) & Conceptual Model' },
              { aspect: '#5 Error Prevention', left: 'Loại bỏ điều kiện gây lỗi hoặc xác nhận', right: "Norman's Constraints & Mappings" },
              { aspect: '#6 Recognition Over Recall', left: 'Hiển thị rõ tùy chọn giảm tải trí nhớ', right: 'Signifiers & 2D (Visual Representations)' },
              { aspect: '#7 Flexibility & Efficiency', left: 'Phím tắt (shortcuts) & tùy biến', right: '5D (Behavior) — phục vụ đa trình độ' },
              { aspect: '#8 Aesthetic & Minimalist', left: 'Loại bỏ thông tin thừa/hiếm dùng', right: '2D (Visual Representations)' },
              { aspect: '#9 Recover from Errors', left: 'Báo lỗi dễ hiểu, chỉ cách sửa', right: 'Hoàn tất #1 bằng 1D (Words)' },
              { aspect: '#10 Help & Documentation', left: 'Trợ giúp dễ tìm theo tác vụ', right: 'Lớp hỗ trợ cuối trong 5D (Behavior)' },
            ],
          },
        },
      ],
      keyTakeaways: [
        'Dùng 3–5 chuyên gia đánh giá độc lập theo 10 Heuristics (Discount Usability Method) giúp bắt phần lớn lỗi trước khi User Testing.',
      ],
      crossLinks: [
        { label: 'Thực chiến soi & sửa 10 lỗi ở Lab 5', targetHash: '#/chapter/5/lab', reason: 'Làm UX Auditor bắt đủ 10 lỗi Nielsen Heuristics trên giao diện thật.' },
      ],
    },
  ],
  quiz: [
    {
      id: 'q5-1',
      question: 'Theo Mục 5.4.1 (Chiều 3D Physical Objects), kích thước vùng chạm tối thiểu 44 × 44 px trên màn hình cảm ứng xuất phát từ lý do giải phẫu nào?',
      options: [
        { id: 'A', text: 'Đầu ngón tay trung bình của con người rộng khoảng 10 mm, khác với độ chính xác tinh của con trỏ chuột.', explanation: 'Chính xác! "The method is defined by the medium" — thiết kế phải xuất phát từ khả năng sinh lý con người và giới hạn phần cứng.' },
        { id: 'B', text: 'Vì màn hình điện thoại chỉ hiển thị được bội số của 44.', explanation: 'Sai — Xuất phát từ công thái học ngón tay con người.' },
        { id: 'C', text: 'Vì chuột máy tính không thể bấm mục tiêu nhỏ hơn 44px.', explanation: 'Sai — Chuột có độ chính xác cao hơn nhiều và hỗ trợ hover.' },
        { id: 'D', text: 'Vì đó là quy định của WCAG cho cỡ chữ H1.', explanation: 'Sai — H1 trong Table 5.3 là 32px.' },
      ],
      correctId: 'A',
      conceptTag: '3D Space (5.4.1)',
    },
    {
      id: 'q5-2',
      question: 'Trong 4 loại Constraints của Don Norman (Mục 5.8.7), việc hộp thoại không cho chọn đồng thời "Shut Down" và "Restart" thuộc loại ràng buộc nào?',
      options: [
        { id: 'A', text: 'Physical Constraint', explanation: 'Sai — Physical là giới hạn vật lý (như đầu cắm USB chỉ cắm 1 chiều).' },
        { id: 'B', text: 'Logical Constraint', explanation: 'Chính xác! Ràng buộc logic ngăn các lựa chọn mâu thuẫn nhau về mặt chức năng.' },
        { id: 'C', text: 'Cultural Constraint', explanation: 'Sai — Cultural dựa trên quy ước xã hội (đỏ = dừng, xanh = đi).' },
        { id: 'D', text: 'Semantic Constraint', explanation: 'Sai — Semantic dựa trên ý nghĩa tình huống (đựng nước trong cốc chứ không trên đĩa).' },
      ],
      correctId: 'B',
      conceptTag: 'Constraints (5.8.7)',
    },
    {
      id: 'q5-3',
      question: 'Theo Table 5.11 của sách, Heuristic #5 (Error Prevention) vận hành hóa trực tiếp cặp nguyên tắc nào của Don Norman?',
      options: [
        { id: 'A', text: 'Constraints và Mappings (nhằm loại bỏ slips & mistakes)', explanation: 'Chính xác! Ràng buộc thông minh và ánh xạ tự nhiên ngăn lỗi xảy ra ngay từ gốc.' },
        { id: 'B', text: 'Feedback và 4D Time', explanation: 'Sai — Cặp này tương ứng với Heuristic #1 (Visibility of System Status).' },
        { id: 'C', text: 'Signifiers và 2D Visuals', explanation: 'Sai — Cặp này tương ứng với Heuristic #6 (Recognition Rather than Recall).' },
        { id: 'D', text: '1D Words Consistency', explanation: 'Sai — Tương ứng với Heuristic #4 (Consistency & Standards).' },
      ],
      correctId: 'A',
      conceptTag: 'Table 5.11 (5.9.1)',
    },
    {
      id: 'q5-4',
      question: 'Theo Mục 5.2.4, sự khác biệt chính xác giữa Brand Voice và Tone trong UX Writing là gì?',
      options: [
        { id: 'A', text: 'Voice là cá tính nhất quán, dài hạn của thương hiệu; còn Tone là sự điều chỉnh sắc thái tạm thời theo từng bối cảnh (lỗi, chúc mừng, cảnh báo).', explanation: 'Chính xác! Voice giữ bản sắc ổn định, còn Tone thể hiện trí tuệ cảm xúc phù hợp hoàn cảnh.' },
        { id: 'B', text: 'Voice chỉ dùng cho giao diện giọng nói (VUI), Tone chỉ dùng cho văn bản.', explanation: 'Sai — Cả Voice và Tone đều là khái niệm cốt lõi của UX Writing (1D Words).' },
        { id: 'C', text: 'Tone cố định mãi mãi, còn Voice thay đổi ở mọi màn hình.', explanation: 'Sai — Ngược lại hoàn toàn.' },
        { id: 'D', text: 'Voice và Tone là hai tên gọi giống hệt nhau.', explanation: 'Sai — Sách phân tách rất rõ dài hạn (Voice) và tạm thời theo ngữ cảnh (Tone).' },
      ],
      correctId: 'A',
      conceptTag: 'Voice & Tone (5.2.4)',
    },
    {
      id: 'q5-5',
      question: 'Trong Mục 5.2.7, "Cloze test" được sử dụng trong bước nào của quy trình triển khai 1D Words?',
      options: [
        { id: 'A', text: 'Testing & Iteration — kiểm tra mức độ dễ hiểu và dự đoán ngôn từ của người dùng thật (điền vào chỗ trống).', explanation: 'Chính xác! Kết hợp cùng comprehension tests và A/B testing để tìm ma sát ngôn ngữ.' },
        { id: 'B', text: 'Content Audit ban đầu.', explanation: 'Sai — Content Audit là bước rà soát văn bản hiện có.' },
        { id: 'C', text: 'Thiết kế lưới cột 12 cột.', explanation: 'Sai — Thuộc chiều 2D Layout.' },
        { id: 'D', text: 'Cấu hình bảng màu #DC3545.', explanation: 'Sai — Thuộc chiều 2D Color.' },
      ],
      correctId: 'A',
      conceptTag: 'UX Writing (5.2.7)',
    },
    {
      id: 'q5-6',
      question: 'Theo Mục 5.7, ranh giới cốt lõi giữa Information Architecture (IA) và Interaction Design (IxD) là gì?',
      options: [
        { id: 'A', text: 'IA liên quan đến nội dung & cấu trúc giúp TÌM THÔNG TIN; còn IxD liên quan đến luồng & chuyển tiếp giúp THỰC HIỆN HÀNH ĐỘNG.', explanation: 'Chính xác! IA dựng bộ khung trật tự, còn IxD định nghĩa cuộc đối thoại nhạy bén bên trong khung đó.' },
        { id: 'B', text: 'IA chỉ làm trên Desktop, IxD chỉ làm trên Mobile.', explanation: 'Sai — Cả hai cần cho mọi nền tảng.' },
        { id: 'C', text: 'IA thiết kế màu sắc nút bấm, IxD viết câu truy vấn SQL.', explanation: 'Sai — Không đúng phạm vi của cả hai.' },
        { id: 'D', text: 'IxD hoàn toàn thay thế IA trong sản phẩm hiện đại.', explanation: 'Sai — Hai lĩnh vực cộng tác mật thiết với nhau.' },
      ],
      correctId: 'A',
      conceptTag: 'IA vs IxD (5.7)',
    },
  ],
  caseStudy: {
    title: 'Case Study 5: Sửa biểu mẫu xóa sạch dữ liệu & nút lỗi kỹ thuật bằng 5D IxD và Don Norman',
    scenario:
      'Trên ứng dụng đặt vé di động, khi người dùng nhập thiếu 1 trường và bấm "Process", hệ thống báo "ERR_INVALID_PAYLOAD" và xóa sạch toàn bộ 8 trường họ vừa gõ. Ngoài ra nút "Hủy vé" màu đỏ 20×20px nằm ngay cạnh nút "Xác nhận".',
    challenge:
      'Phân tích qua cả 5 chiều IxD (Words, Visuals, Space, Time, Behavior) và 7 nguyên tắc Don Norman để đề xuất bản sửa chuẩn.',
    guidingQuestions: [
      'Những chiều nào trong 5D IxD đang hỏng nặng nhất?',
      'Áp dụng UX Writing (5.2), 3D Touch Target (5.4), Constraints (5.8.7) và Heuristic #5/#9 như thế nào?',
    ],
    expertSolution: [
      '1D Words: Đổi "Process" → "Xác nhận đặt vé"; đổi "ERR_INVALID_PAYLOAD" thành thông báo inline cụ thể không đổ lỗi người dùng.',
      '3D Space & 5.8 Constraints: Tăng vùng chạm lên ≥ 44×44px, tách xa nút "Hủy vé" và thêm hộp thoại xác nhận trước khi hủy (Logical Constraint + Heuristic #5).',
      '4D Time & 5D Behavior: Giữ nguyên toàn bộ dữ liệu hợp lệ đã nhập, cuộn mượt tới đúng trường thiếu, tự focus và thêm nút "Hoàn tác" nếu hủy nhầm.',
    ],
    metricsToTrack: [
      'Tỷ lệ hoàn tất biểu mẫu đặt vé (Form Completion Rate).',
      'Tỷ lệ lỗi nhập liệu và số ca bấm nhầm nút Hủy vé.',
    ],
  },
};
