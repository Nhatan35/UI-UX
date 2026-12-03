import type { Chapter } from '../../types/curriculum';

export const chapter3: Chapter = {
  id: 3,
  code: 'CH.03',
  title: 'Psychology of User Behavior',
  vietnameseTitle: 'Tâm Lý Học Hành Vi Người Dùng',
  tagline: '8 bài học chuyên sâu 1–1 theo sách: Mô hình 3 trụ cột, 7 nguyên lý Gestalt, Hick’s Law, Miller’s Law, Jakob’s Law, Fitts’s Law, Von Restorff Effect và Zeigarnik Effect.',
  color: 'amber',
  labTitle: 'Lab 3: Psychology Experiment Suite (3 Thực Nghiệm)',
  labSummary: 'Tương tác trực tiếp Gestalt Playground, tự đo tốc độ phản xạ thực tế của chính bạn với Hick’s Law (2 vs 8 vs 24 nút) và Fitts’s Law Target Test.',
  lessons: [
    {
      id: '3.1',
      chapterId: 3,
      title: 'Khung Tâm lý học Thiết kế — Mô hình 3 Trụ cột (Tripartite Model)',
      englishTitle: 'A Framework for Design Psychology (3.1.1–3.1.2)',
      bookRef: 'Chapter 3.1 (pp. 37–39)',
      readingMinutes: 5,
      diagram: 'ch3-pillars',
      objectives: [
        'Nắm vững Mô hình 3 trụ cột: Perception, Decision-Making và Action & Motivation.',
        'Biết cách phân tích tích hợp nhiều định luật trên cùng một thành phần UI.',
      ],
      summary:
        'Giai đoạn Thấu cảm đòi hỏi hiểu biết thực chứng về cách con người nhìn, suy nghĩ và hành động — được hệ thống hóa qua 3 trụ cột liên kết chặt chẽ.',
      sections: [
        {
          id: '3-1-pillars',
          heading: '1. Ba trụ cột của Tâm lý học Thiết kế (Mục 3.1.1)',
          paragraphs: ['Tác giả sắp xếp toàn bộ các định luật Chương 3 vào 3 trụ cột mạch lạc:'],
          bullets: [
            'Trụ cột 1 — Perception (Tri giác): Cách não tiếp nhận và tổ chức thông tin thị giác ban đầu qua 7 Nguyên lý Gestalt nhằm giảm cognitive load.',
            'Trụ cột 2 — Decision-Making (Ra quyết định): Hick’s Law (số lượng lựa chọn), Miller’s Law (trí nhớ làm việc & chunking) và Jakob’s Law (mô hình tâm trí sẵn có).',
            'Trụ cột 3 — Action & Motivation (Hành động & Động lực): Fitts’s Law (tốc độ tiếp cận mục tiêu), Von Restorff Effect (sự cô lập nổi bật) và Zeigarnik Effect (căng thẳng nhận thức thúc đẩy hoàn tất).',
          ],
          callout: {
            type: 'example',
            title: 'Phân tích tích hợp 1 nút bấm (Button) theo Mục 3.1.2',
            content:
              'Một nút bấm chuẩn hội tụ cả 3 trụ cột: Gestalt (Proximity & Figure/Ground) giúp nhận diện đúng đó là nút; Fitts’s Law tối ưu kích thước & khoảng cách để bấm nhanh; Von Restorff Effect tạo độ nổi bật kích thích hành động.',
          },
        },
      ],
      keyTakeaways: [
        'Các định luật tâm lý phát huy sức mạnh tối đa khi phối hợp liên trụ cột thay vì áp dụng rời rạc.',
      ],
    },
    {
      id: '3.2',
      chapterId: 3,
      title: '7 Nguyên lý Gestalt về Nhận thức Thị giác (gồm Symmetry & Common Fate)',
      englishTitle: 'Gestalt Principles of Visual Perception (3.2.1–3.2.7)',
      bookRef: 'Chapter 3.2 (pp. 39–48)',
      readingMinutes: 8,
      objectives: [
        'Nắm trọn vẹn 6 nguyên lý Gestalt gốc (Köhler 1920, Wertheimer 1923) + nguyên lý bổ sung Common Fate.',
        'Ghi nhớ ví dụ gốc: Spotify, Amazon carousels, WWF/IBM/Olympic, Form 4–8px vs 16–24px và Modal Figure/Ground.',
      ],
      summary:
        'Não người tự động đơn giản hóa các phần tử rời rạc thành một tổng thể có cấu trúc lớn hơn tổng các bộ phận.',
      sections: [
        {
          id: '3-2-seven',
          heading: '1. Trọn bộ 7 Nguyên lý Gestalt & Ví dụ gốc trong sách (3.2.1 – 3.2.7)',
          paragraphs: ['Mỗi nguyên lý là một công cụ bố cục mạnh mẽ giúp giảm tải nhận thức:'],
          bullets: [
            '3.2.1 Similarity (Tương đồng): Nhóm theo màu sắc, hình dáng, kích thước. Ví dụ sách: Spotify dùng ảnh tròn + chữ "Artist" cho Popular artists, ảnh vuông + tiêu đề đậm cho Trending songs.',
            '3.2.2 Continuation (Liên tục): Mắt bám theo đường thẳng/cong mượt kể cả qua khoảng trống (VD: horizontal sliders & product carousels trên Amazon).',
            '3.2.3 Closure (Đóng kín): Não tự điền nét khuyết — logo gấu trúc WWF, Adobe, NBC, các vạch ngang IBM; trong UI là carousel ló mép thẻ báo còn nội dung và skeleton screens.',
            '3.2.4 Proximity (Gần gũi): Vật gần nhau được nhóm chung. Chuẩn form trong sách: nhãn cách ô input 4–8px, các nhóm khác nhau cách 16–24px (First Name & Last Name gần nhau hơn so với Email).',
            '3.2.5 Figure/Ground (Hình/Nền): Modal trắng nổi bật làm figure trên nền bị làm tối (darkens) hoặc mờ (blurs); ô form đang nhập tăng tương phản.',
            '3.2.6 Symmetry & Order (Prägnanz): Não tối giản hình phức tạp về cấu trúc cân bằng — Logo Olympic luôn được nhận diện là 5 vòng tròn hoàn chỉnh.',
            '3.2.7 Common Fate (Số phận chung): Phần tử chuyển động cùng hướng thuộc cùng nhóm (đàn chim bay, dropdown menu mở đồng bộ, carousel trượt, progress indicators).',
          ],
        },
      ],
      keyTakeaways: [
        'Proximity (4–8px trong nhóm vs. 16–24px giữa các nhóm) là cách phân nhóm sạch nhất không cần thêm đường kẻ.',
        'Common Fate đóng vai trò then chốt trong thiết kế chuyển động (motion UI).',
      ],
      crossLinks: [
        { label: 'Thử nghiệm Gestalt Playground tại Lab 3', targetHash: '#/chapter/3/lab', reason: 'Kéo thanh trượt Column/Row Gap để cảm nhận mắt tự phân nhóm tức thì.' },
      ],
    },
    {
      id: '3.3',
      chapterId: 3,
      title: "Hick's Law — Định luật Ra quyết định & Nguyên lý K.I.S.S.",
      englishTitle: "Hick's Law / Hick–Hyman Law (3.3)",
      bookRef: 'Chapter 3.3 (pp. 48–52)',
      readingMinutes: 6,
      diagram: 'ch3-hick-curve',
      objectives: [
        'Hiểu và tính được thời gian phản ứng theo công thức RT = a + b · log₂(n).',
        'Áp dụng Hick’s Law qua 3 lĩnh vực ví dụ trong sách: Website (Google, Flipkart), Vật lý (Thomson TV remote) và Phần mềm (MS Office Ribbon).',
      ],
      summary:
        'William Edmund Hick và Ray Hyman (thập niên 1950) chứng minh thời gian ra quyết định tăng theo hàm logarit với số lượng và độ phức tạp của lựa chọn.',
      sections: [
        {
          id: '3-3-formula',
          heading: '1. Công thức, Nguyên lý K.I.S.S. & Bài toán tính toán',
          paragraphs: [
            'Công thức (3.1): RT = a + b · log₂(n), trong đó a là thời gian nền, b là hằng số xử lý mỗi bit thông tin và n là số lựa chọn. Liên hệ chặt với K.I.S.S. ("Keep It Short and Simple" — kỹ sư Kelly Johnson, Hải quân Mỹ thập niên 1960).',
            'Ví dụ tính toán trong sách (a = 0.5s, b = 0.2s): n = 2 ("Home", "Contact Us") → RT = 0.7s; n = 4 → RT = 0.9s; n = 8 → RT = 1.1s.',
          ],
        },
        {
          id: '3-3-examples',
          heading: '2. Ba lĩnh vực ví dụ chuẩn sách (Mục 3.3.1.1 – 3.3.1.3)',
          paragraphs: ['Tác giả minh họa Hick’s Law từ màn hình số đến thiết bị vật lý hàng ngày:'],
          bullets: [
            '3.3.1.1 Website Design: Trang chủ Google tối giản tuyệt đối; Flipkart nén hàng triệu sản phẩm vào 5–7 danh mục cấp cao kết hợp mega-menu & ô tìm kiếm.',
            '3.3.1.2 Physical Product Design: Điều khiển TV Thomson (~10 nút chính rõ ràng) dễ dùng vượt trội so với điều khiển đa năng 50+ nút giống hệt nhau.',
            '3.3.1.3 Software Design: Microsoft Office chuyển từ thanh công cụ dày đặc (2003) sang giao diện Ribbon (2007+) gom lệnh theo thẻ Home, Insert, Design.',
          ],
        },
      ],
      keyTakeaways: [
        'Giữ menu chính quanh 5–7 mục; dùng phân nhóm logic, Ribbon hoặc Progressive Disclosure cho hệ thống phức tạp.',
      ],
      crossLinks: [
        { label: "Đo phản xạ Hick's Law thật tại Lab 3", targetHash: '#/chapter/3/lab', reason: 'Tự đo tốc độ bấm của bạn giữa 2 vs. 8 vs. 24 lựa chọn.' },
      ],
    },
    {
      id: '3.4',
      chapterId: 3,
      title: "Miller's Law — Giới hạn Trí nhớ 7 ± 2 & Kỹ thuật Chunking",
      englishTitle: "Miller's Law & Chunking (3.4)",
      bookRef: 'Chapter 3.4 (pp. 53–56)',
      readingMinutes: 5,
      objectives: [
        'Hiểu giới hạn trí nhớ làm việc (7 ± 2 đơn vị) và sức mạnh của phân nhóm có nghĩa (Chunking).',
        'Áp dụng 4 nhóm ví dụ trong sách: UI/Amazon/Searchable Dropdown, Rule of Three, Đời sống và Product/SaaS Pricing.',
      ],
      summary:
        'Người bình thường chỉ giữ được khoảng 7 ± 2 mục trong trí nhớ làm việc — nhưng kỹ thuật Chunking giúp nén thông tin phức tạp thành các cụm nhỏ cực dễ xử lý và ghi nhớ.',
      sections: [
        {
          id: '3-4-examples',
          heading: '1. Bốn nhóm ứng dụng Miller’s Law trong sách (Mục 3.4.1.1 – 3.4.1.4)',
          paragraphs: ['Ví dụ: số điện thoại 123-456-7890 gồm 3 cụm thay vì 10 chữ số rời.'],
          bullets: [
            '3.4.1.1 UI & Website Design: Trang chủ Amazon gom tài khoản vào "Account & Lists", "Returns & Orders", banner smartphone chia đúng 4 chunks (Danh mục, Giá, No Cost EMI, Exchange Offer); khắc phục dropdown 195 quốc gia bằng searchable dropdown (gõ "uni" lọc nhanh).',
            '3.4.1.2 Communication & Public Speaking: Quy tắc Ba ("Rule of Three") gom thông điệp thành 3 luận điểm (ví dụ Benjamin Ball áp dụng 15 năm cho thuyết trình gọi vốn).',
            '3.4.1.3 Everyday Life & Memory: Định dạng số điện thoại (123) 555-7890 và tiền tệ $49,999.00 giúp quét mắt và so sánh tức thì.',
            '3.4.1.4 Product & Marketing: Gom 50 tính năng xe hơi thành gói "Safety Suite" (lane-keep assist, blind-spot monitoring, auto braking); bảng giá SaaS chỉ để 3–4 gói (Basic/Pro/Business) tránh "analysis paralysis".',
          ],
        },
      ],
      keyTakeaways: [
        'Đừng bắt người dùng cuộn danh sách 195 mục — hãy cung cấp ô tìm kiếm lọc nhanh ngay trong dropdown.',
        'Chunking là kỹ thuật cốt lõi biến dữ liệu thô thành thông tin dễ nhớ.',
      ],
    },
    {
      id: '3.5',
      chapterId: 3,
      title: "Jakob's Law — Tận dụng Mô hình Tâm trí & Quy ước Quen thuộc",
      englishTitle: "Jakob's Law (3.5)",
      bookRef: 'Chapter 3.5 (pp. 56–58)',
      readingMinutes: 5,
      objectives: [
        'Hiểu 3 động lực tâm lý đằng sau Jakob’s Law (Jakob Nielsen).',
        'Áp dụng 3 nguyên tắc ví dụ: Predictable Placement, Universal Symbols và Inherited Platform Conventions.',
      ],
      summary:
        'Người dùng dành phần lớn thời gian trên các sản phẩm khác, vì vậy họ kỳ vọng giao diện của bạn hoạt động theo những quy ước họ đã thuộc lòng.',
      sections: [
        {
          id: '3-5-jakob',
          heading: '1. Ba động lực & Ba ứng dụng chuẩn sách (Mục 3.5.1.1 – 3.5.1.3)',
          paragraphs: [
            'Do lựa chọn số phong phú, người dùng không muốn tốn công học lại giao diện kỳ dị; họ tích lũy Mental Model chung từ hàng trăm trang web và sẽ bực bội ngay khi quy ước bị phá vỡ.',
          ],
          bullets: [
            '3.5.1.1 Predictable Placement: Logo góc trên-trái (về trang chủ), ô tìm kiếm góc trên-phải, thanh điều hướng ngang trên cùng.',
            '3.5.1.2 Universal Symbols: Dùng biểu tượng Giỏ hàng (Shopping Cart) thay vì chữ lạ như "View Selections".',
            '3.5.1.3 Inherited Platform Conventions: Tận dụng thanh cuộn gốc (native scroll bar) và cử chỉ chụm-phóng (pinch-to-zoom) của iOS/Android/Windows/macOS thay vì tự chế cơ chế lạ.',
          ],
        },
      ],
      keyTakeaways: [
        'Đổi mới ở giá trị sản phẩm cốt lõi, nhưng giữ quen thuộc ở các quy ước điều hướng & tương tác nền tảng.',
      ],
    },
    {
      id: '3.6',
      chapterId: 3,
      title: "Fitts's Law — Kích thước, Khoảng cách & Lợi thế Mép Màn hình",
      englishTitle: "Fitts's Law (3.6)",
      bookRef: 'Chapter 3.6 (pp. 58–60)',
      readingMinutes: 5,
      objectives: [
        'Hiểu nguồn gốc từ buồng lái máy bay Thế chiến II (Paul Fitts) và công thức T = a + b · log₂(2D/W).',
        'Áp dụng 3 nguyên tắc (Button Size, Proximity, Edge Advantage) và 4 ví dụ: Google Search, Windows Taskbar, Amazon, YouTube.',
      ],
      summary:
        'Nhiều "lỗi người dùng" thực chất là lỗi thiết kế nút quá nhỏ hoặc đặt quá xa — Fitts’s Law lượng hóa chính xác thời gian di chuyển tay tới mục tiêu.',
      sections: [
        {
          id: '3-6-fitts',
          heading: '1. Công thức, Bài toán & 4 Ví dụ chuẩn sách (Mục 3.6.1.1 – 3.6.1.4)',
          paragraphs: [
            'Công thức (3.3): T = a + b · log₂(2D / W). Bài toán ví dụ trong sách: thanh công cụ có D = 400px, W = 50px, a = 0.1s, b = 0.2s → T = 0.1 + 0.2 · log₂(16) = 0.9s.',
          ],
          bullets: [
            '3 nguyên tắc ứng dụng: Button Size (lớn hơn → nhanh hơn, ít bấm trượt), Proximity (rút ngắn quãng di chuyển giữa tác vụ liên quan) và Edge Advantage (mép & góc màn hình có kích thước hiệu dụng vô hạn vì con trỏ không thể vượt ranh giới màn hình).',
            '4 ví dụ UI chuẩn sách: (1) Google Search đặt thanh tìm kiếm lớn ngay trung tâm; (2) Windows Taskbar / macOS Dock bám mép tận dụng Edge Advantage; (3) Vùng bấm rộng trên Amazon; (4) Nút Play/Pause/Volume lớn nhạy trên trình phát YouTube.',
          ],
        },
      ],
      keyTakeaways: [
        'Mép và góc màn hình là vùng dễ bấm nhất trên desktop (Edge Advantage); nửa dưới là vùng dễ chạm nhất trên mobile (Thumb Zone).',
      ],
      crossLinks: [
        { label: "Đo tốc độ bấm Fitts's Law tại Lab 3", targetHash: '#/chapter/3/lab', reason: 'So sánh thời gian click nút Lớn & Gần (56px) vs. Nhỏ & Xa (18px).' },
      ],
    },
    {
      id: '3.7',
      chapterId: 3,
      title: 'Von Restorff Effect — Hiệu ứng Cô lập (Isolation Effect)',
      englishTitle: 'Von Restorff Effect (3.7)',
      bookRef: 'Chapter 3.7 (pp. 60–63)',
      readingMinutes: 5,
      objectives: [
        'Hiểu phát hiện của nhà tâm lý học Đức Hedwig Von Restorff (1933).',
        'Áp dụng trọn vẹn 7 kịch bản UI chuẩn sách (theo Disha Mod, 2024).',
      ],
      summary:
        'Khi nhiều đối tượng tương tự đứng cạnh nhau, đối tượng khác biệt nhất sẽ thu hút sự chú ý mạnh nhất và được ghi nhớ lâu nhất.',
      sections: [
        {
          id: '3-7-seven',
          heading: '1. Bảy ứng dụng UI/UX của Hiệu ứng Von Restorff (Mục 3.7.1)',
          paragraphs: ['Tác giả liệt kê 7 ngữ cảnh phát huy tối đa hiệu ứng cô lập:'],
          bullets: [
            '1. Call-to-action buttons: Nút "Buy Now" trên Amazon tách biệt hẳn bằng màu tương phản, kích thước lớn và khoảng trắng.',
            '2. Visual hierarchy: Tạo ưu tiên qua Typography, Color và Depth/Drop shadow (VD: trang chủ Nature).',
            '3. Reduce cognitive load: Làm nổi bật ưu đãi/thông báo quan trọng giúp người dùng khỏi quét toàn bộ màn hình.',
            '4. Brand identity: Táo cắn dở Apple, xanh dương Facebook, đa sắc Google.',
            '5. Error handling: Viền/chữ đỏ tương phản cao + icon chấm than giúp không thể bỏ sót lỗi.',
            '6. Form fields: Tô nổi ô đang nhập (active field) và nút Submit rực rỡ như vạch đích.',
            '7. Progress indicators: Tô đậm bước hiện tại so với các bước xám còn lại trong quy trình checkout.',
          ],
        },
      ],
      keyTakeaways: [
        'Hiệu ứng cô lập chỉ hoạt động khi phần còn lại đủ đồng nhất — lạm dụng nổi bật sẽ triệt tiêu chính hiệu ứng này.',
      ],
    },
    {
      id: '3.8',
      chapterId: 3,
      title: 'Zeigarnik Effect — Sức kéo Hoàn tất & Quản lý Quá tải Tâm trí',
      englishTitle: 'Zeigarnik Effect & Negative Implications (3.8–3.9)',
      bookRef: 'Chapter 3.8–3.9 (pp. 63–65)',
      readingMinutes: 5,
      objectives: [
        'Hiểu cơ chế căng thẳng nhận thức (cognitive tension) từ thí nghiệm nhà hàng Vienna của Bluma Zeigarnik.',
        'Vận dụng 4 lĩnh vực ứng dụng và kiểm soát mặt trái (stress, mental clutter) bằng Trusted System.',
      ],
      summary:
        'Bluma Zeigarnik (thập niên 1920) nhận thấy phục vụ bàn ở Vienna nhớ đơn chưa thanh toán tốt hơn hẳn đơn đã thanh toán — tác vụ dang dở tạo "cơn ngứa tâm trí" thôi thúc hoàn tất.',
      sections: [
        {
          id: '3-8-apps',
          heading: '1. Bốn lĩnh vực ứng dụng & Quản lý tác động tiêu cực (Mục 3.8.1 – 3.8.2)',
          paragraphs: ['Vòng lặp mở (open loops) là con dao hai lưỡi cần được thiết kế tinh tế:'],
          bullets: [
            '3.8.1.1 Productivity & Procrastination: Chống trì hoãn bằng bước khởi đầu thật nhỏ; dùng to-do list; dừng ở điểm bước tiếp theo đã rõ.',
            '3.8.1.2 Marketing & Advertising: Thanh tiến độ game hóa thôi thúc hoàn thiện hồ sơ đạt 100%, và mô hình Free Trial.',
            '3.8.1.3 Learning & Education: Đặt câu hỏi gợi mở đầu bài và dừng ở đoạn hấp dẫn để kích thích trí nhớ.',
            '3.8.1.4 Storytelling & Media: Kết thúc lửng (cliffhangers) giữ chân khán giả quay lại tập sau.',
            '3.8.2 Negative Implications & Management: Quá nhiều việc dang dở gây stress, lo âu và mental clutter → khắc phục bằng ghi chép vào "hệ thống đáng tin cậy" (trusted system) kết hợp lập kế hoạch ưu tiên để giải phóng trí nhớ tức thời.',
          ],
        },
      ],
      keyTakeaways: [
        'Thanh tiến độ và checklist khai thác Zeigarnik Effect hiệu quả; đồng thời luôn cung cấp "trusted system" (lưu nháp tự động) để giảm lo âu cho người dùng.',
      ],
    },
  ],
  quiz: [
    {
      id: 'q3-1',
      question: 'Ba trụ cột trong Mô hình Tâm lý học Thiết kế (Mục 3.1.1) là gì?',
      options: [
        { id: 'A', text: 'Perception (Tri giác), Decision-Making (Ra quyết định), Action & Motivation (Hành động & Động lực)', explanation: 'Chính xác! Gestalt thuộc Perception; Hick/Miller/Jakob thuộc Decision-Making; Fitts/Von Restorff/Zeigarnik thuộc Action & Motivation.' },
        { id: 'B', text: 'Color, Typography, Layout', explanation: 'Sai — Đây là yếu tố Visual Design Chương 6.' },
        { id: 'C', text: 'Empathize, Define, Ideate', explanation: 'Sai — Đây là 3 bước đầu của Design Thinking.' },
        { id: 'D', text: 'Perceivable, Operable, Robust', explanation: 'Sai — Đây là các nguyên tắc WCAG POUR.' },
      ],
      correctId: 'A',
      conceptTag: '3 Pillars (3.1.1)',
    },
    {
      id: 'q3-2',
      question: 'Theo Mục 3.2.4 (Gestalt Proximity), khoảng cách chuẩn trong biểu mẫu giữa Label–Input và giữa các nhóm Input khác nhau được sách khuyến nghị là bao nhiêu?',
      options: [
        { id: 'A', text: 'Bằng nhau ở mức 16px.', explanation: 'Sai — Khoảng cách bằng nhau khiến não không phân biệt được nhãn thuộc ô nào.' },
        { id: 'B', text: 'Label cách ô Input của nó 4–8px, còn giữa các nhóm/phần khác nhau cách 16–24px.', explanation: 'Chính xác! Khoảng cách bên trong nhóm nhỏ hơn rõ rệt so với khoảng cách giữa các nhóm.' },
        { id: 'C', text: 'Label cách ô Input 40px và các nhóm cách nhau 4px.', explanation: 'Sai — Làm nhãn gắn nhầm sang ô phía trên.' },
        { id: 'D', text: 'Không cần khoảng cách, dính sát nhau 0px.', explanation: 'Sai — Gây ngột ngạt và tăng tải nhận thức.' },
      ],
      correctId: 'B',
      conceptTag: 'Gestalt Proximity (3.2.4)',
    },
    {
      id: 'q3-3',
      question: 'Nguyên lý Gestalt bổ sung "Common Fate" (Mục 3.2.7) mô tả hiện tượng nào trong giao diện động?',
      options: [
        { id: 'A', text: 'Các phần tử chuyển động cùng hướng hoặc cùng quy luật chuyển động được não nhóm lại với nhau (VD: menu dropdown, carousel).', explanation: 'Chính xác! Nếu một phần tử chuyển động ngược lại, nó lập tức nổi bật như một ngoại lệ (outlier).' },
        { id: 'B', text: 'Não tự điền nét khuyết của logo IBM.', explanation: 'Sai — Đó là nguyên lý Closure (3.2.3).' },
        { id: 'C', text: 'Logo Olympic được nhìn thành 5 vòng tròn.', explanation: 'Sai — Đó là nguyên lý Symmetry & Order / Prägnanz (3.2.6).' },
        { id: 'D', text: 'Modal trắng nổi trên nền mờ tối.', explanation: 'Sai — Đó là nguyên lý Figure/Ground (3.2.5).' },
      ],
      correctId: 'A',
      conceptTag: 'Common Fate (3.2.7)',
    },
    {
      id: 'q3-4',
      question: 'Trong Fitts’s Law (Mục 3.6.1), khái niệm "Edge Advantage" giải thích vì sao Windows Taskbar và macOS Dock bấm rất nhanh?',
      options: [
        { id: 'A', text: 'Vì mép và góc màn hình đóng vai trò mục tiêu có kích thước hiệu dụng vô hạn — con trỏ không thể chạy quá mép màn hình.', explanation: 'Chính xác! Người dùng có thể hất chuột nhanh về cạnh màn hình mà không sợ trượt quá đà (overshooting).' },
        { id: 'B', text: 'Vì biểu tượng trên Taskbar luôn có màu đỏ.', explanation: 'Sai — Không liên quan đến màu sắc.' },
        { id: 'C', text: 'Vì người dùng chỉ có 2 ứng dụng trên máy.', explanation: 'Sai — Đó sẽ liên quan tới Hick’s Law.' },
        { id: 'D', text: 'Vì màn hình không cần độ phân giải cao.', explanation: 'Sai — Edge Advantage xuất phát từ giới hạn vật lý của con trỏ ở rìa màn hình.' },
      ],
      correctId: 'A',
      conceptTag: "Fitts's Law (3.6.1)",
    },
    {
      id: 'q3-5',
      question: 'Hiệu ứng Von Restorff (Isolation Effect — Mục 3.7) được ứng dụng như thế nào cho nút "Buy Now" trên Amazon?',
      options: [
        { id: 'A', text: 'Làm nút khác biệt nhất so với các phần tử xung quanh bằng màu sắc tương phản, kích thước lớn và khoảng trắng.', explanation: 'Chính xác! Phần tử cô lập/khác biệt nhất sẽ thu hút chú ý mạnh nhất và dễ được ghi nhớ nhất.' },
        { id: 'B', text: 'Ẩn nút vào trong menu phụ để giảm số lựa chọn.', explanation: 'Sai — Giấu CTA chính làm giảm mạnh tỷ lệ chuyển đổi.' },
        { id: 'C', text: 'Thiết kế nút giống hệt màu chữ mô tả thông thường.', explanation: 'Sai — Làm mất hoàn toàn độ nổi bật.' },
        { id: 'D', text: 'Đặt 5 nút Buy Now giống nhau trên cùng một thẻ.', explanation: 'Sai — Phá hủy hiệu ứng cô lập và gây nhiễu.' },
      ],
      correctId: 'A',
      conceptTag: 'Von Restorff (3.7)',
    },
    {
      id: 'q3-6',
      question: 'Theo Mục 3.8.2, tác động tiêu cực của Hiệu ứng Zeigarnik (quá nhiều việc dang dở gây stress & mental clutter) được quản lý bằng cách nào?',
      options: [
        { id: 'A', text: 'Ghi chép tác vụ vào một "hệ thống đáng tin cậy" (trusted system) kết hợp lập kế hoạch ưu tiên để giải phóng trí nhớ làm việc.', explanation: 'Chính xác! Khi não biết việc đã được lưu lại an toàn, căng thẳng nhận thức sẽ dịu xuống.' },
        { id: 'B', text: 'Cố gắng nhớ tất cả mọi việc trong đầu không ghi chép.', explanation: 'Sai — Làm tăng mạnh mental clutter và lo âu.' },
        { id: 'C', text: 'Xóa bỏ mọi thanh tiến độ trong ứng dụng.', explanation: 'Sai — Thanh tiến độ được thiết kế tốt giúp định hướng rõ ràng.' },
        { id: 'D', text: 'Mở thêm 20 tác vụ mới cùng lúc.', explanation: 'Sai — Làm tình trạng quá tải nhận thức trầm trọng hơn.' },
      ],
      correctId: 'A',
      conceptTag: 'Zeigarnik (3.8.2)',
    },
  ],
  caseStudy: {
    title: 'Case Study 3: Tối ưu trang bảng giá & biểu mẫu đăng ký bằng Mô hình 3 Trụ cột',
    scenario:
      'Một nền tảng SaaS hiển thị 9 gói giá cạnh nhau (tất cả nút đều cùng màu xám nhạt), kèm form đăng ký có dropdown chọn 195 quốc gia không có ô tìm kiếm và nhãn form đặt cách đều 16px giữa các ô.',
    challenge:
      'Chẩn đoán toàn diện theo 3 trụ cột Perception – Decision-Making – Action & Motivation và đề xuất thiết kế lại.',
    guidingQuestions: [
      'Những nguyên lý nào trong Chương 3 (Gestalt, Hick, Miller, Von Restorff, Zeigarnik) đang bị vi phạm?',
      'Nếu giảm từ 8 lựa chọn xuống 4 lựa chọn theo công thức Hick’s Law (a=0.5s, b=0.2s), thời gian quyết định thay đổi ra sao?',
    ],
    expertSolution: [
      'Perception (Gestalt Proximity): Đặt nhãn form cách ô input 4–8px và giữa các nhóm 16–24px.',
      'Decision-Making (Hick & Miller): Rút 9 gói xuống 3–4 gói (tránh analysis paralysis); thay dropdown 195 quốc gia bằng searchable dropdown (như Hình 3.18 trong sách).',
      'Action & Motivation (Von Restorff & Zeigarnik): Áp dụng Von Restorff làm nổi bật gói "Pro" và nút CTA chính bằng màu tương phản + độ sâu; thêm thanh tiến độ "Bước 1/2" tận dụng Zeigarnik Effect.',
    ],
    metricsToTrack: [
      'Tỷ lệ chuyển đổi Pricing-to-Signup và thời gian chọn gói trung bình.',
      'Tỷ lệ bỏ dở biểu mẫu (Form Abandonment Rate).',
    ],
  },
};
