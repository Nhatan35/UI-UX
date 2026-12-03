import type { FigmaChapter } from '../../types/curriculum';

export const FIGMA_CHAPTERS: FigmaChapter[] = [
  // PART 1: WELCOME TO FIGMA
  {
    id: 1, partNumber: 1, partTitle: 'Part 1: Welcome to Figma',
    title: 'What Is Figma?', vietnameseTitle: 'Figma là gì & Vì sao thống trị ngành UI/UX?',
    pages: 'pp. 30–37', readingMinutes: 5,
    summary: 'Hiểu lịch sử Figma (WebGL trên trình duyệt, cộng tác thời gian thực), so sánh với Sketch/Adobe XD/Canva và những sản phẩm bạn có thể tạo ra.',
    sections: [
      { heading: '1.1 Lịch sử & Cuộc cách mạng WebGL', points: ['Thành lập năm 2012 bởi Dylan Field (Thiel Fellowship) và Evan Wallace, xây dựng rendering engine WebGL chạy trực tiếp trên trình duyệt, ra mắt 9/2016.', 'Thương vụ 20 tỷ USD với Adobe (2022) bị hủy tháng 12/2023; Figma tiếp tục độc lập và mở rộng sang FigJam, Figma Slides & Dev Mode.'] },
      { heading: '1.2 So sánh Figma vs. Sketch, Adobe XD & Canva', points: ['Sketch: từng dẫn đầu với Symbols nhưng chỉ chạy Mac-only và cộng tác kém hơn.', 'Adobe XD: Adobe đã ngừng phát triển tích cực từ 2023.', 'Canva: công cụ đồ họa/template cho người không chuyên; Figma là product design tool chuẩn mực cho app, web, design system và handoff.'] },
    ],
    practicePrompt: 'Liệt kê 3 loại sản phẩm số bạn muốn tự tay thiết kế trong Figma sau khóa học (VD: Mobile App, SaaS Landing Page, Design System).',
    designerNote: 'Đừng nhầm Canva với Figma: Canva tối ưu tốc độ đăng bài mạng xã hội, còn Figma sinh ra để thiết kế sản phẩm phần mềm chính xác tới từng pixel và bàn giao cho lập trình viên.',
    commonMistake: 'Nghĩ rằng phải có máy Mac đắt tiền hoặc biết lập trình mới học được Figma — thực tế Figma chạy mượt trên trình duyệt của mọi máy tính.',
  },
  {
    id: 2, partNumber: 1, partTitle: 'Part 1: Welcome to Figma',
    title: 'Getting Started', vietnameseTitle: 'Tạo tài khoản, Gói cước & Giao diện đầu tiên',
    pages: 'pp. 38–43', readingMinutes: 4,
    summary: 'Thiết lập tài khoản miễn phí Starter Plan, chọn Browser vs. Desktop App và nắm 4 khu vực cốt lõi của giao diện Figma.',
    sections: [
      { heading: '2.1–2.2 Tài khoản & Gói cước', points: ['Starter Plan (Miễn phí): tối đa 3 active design files và 3 FigJam files, đầy đủ editor, prototyping và real-time collaboration — đủ hoàn thành toàn bộ giáo trình.', 'Professional / Organization: không giới hạn file, shared team libraries, version history quá 30 ngày và branching.'] },
      { heading: '2.3–2.4 Browser vs. Desktop App & 4 Khu vực Giao diện', points: ['Desktop App (Mac/Windows) nhận diện local fonts ổn định hơn và tránh bị tab trình duyệt làm phân tâm.', '4 vùng chính: Canvas (giữa), Toolbar (trên), Layers Panel (trái), Properties / Design Panel (phải).'] },
    ],
    practicePrompt: 'Tạo tài khoản tại figma.com, cài Desktop App (hoặc mở trên trình duyệt) và tạo 1 file Draft mới mang tên "My First Sandbox".',
    designerNote: 'Toàn bộ file Figma được lưu tự động trên cloud — bạn không bao giờ phải lo quên bấm Ctrl+S mất bài như các phần mềm truyền thống.',
    commonMistake: 'Lo lắng giới hạn 3 file ở gói miễn phí: bạn có thể tạo nhiều Pages bên trong cùng 1 file để tổ chức thoải mái.',
  },
  {
    id: 3, partNumber: 1, partTitle: 'Part 1: Welcome to Figma',
    title: 'Navigating the Workspace', vietnameseTitle: 'Làm chủ Canvas, Toolbar, Layers & Pages',
    pages: 'pp. 44–50', readingMinutes: 6,
    summary: 'Di chuyển nhanh trên canvas vô hạn, phân biệt Move vs. Scale, tổ chức Layers sạch sẽ và quản lý hệ thống Pages/Projects.',
    sections: [
      { heading: '3.1–3.2 Canvas & Toolbar', points: ['Canvas là bảng vẽ vô hạn nền xám trung tính (medium grey) giúp dễ nhìn thành phần màu trắng.', 'Move Tool thay đổi kích thước (giữ Shift để giữ tỷ lệ); Scale Tool co giãn cả nội dung & cỡ chữ bên trong theo tỷ lệ.', 'Công cụ lõi: Frame (F), Rectangle (R), Line (L), Ellipse (O), Pen (P), Text (T), Resources Panel và Avatar cộng tác.'] },
      { heading: '3.3–3.5 Layers, Properties Panel & Pages', points: ['Đổi tên layer có nghĩa ngay từ đầu (VD: Hero Section, Navigation Bar, Submit Button) thay vì để Rectangle 1, Frame 2.', 'Dùng icon con mắt để ẩn và ổ khóa để khóa layer nền; 3 tab phải gồm Design, Prototype và Inspect.', 'Chia file lớn thành các Pages rõ ràng: Wireframes, Final UI, Component Library, Prototyping Flows.'] },
    ],
    practicePrompt: 'Tạo 3 Pages (Wireframes, Components, Final UI), thử vẽ 4 hình bất kỳ, phóng to/thu nhỏ, bấm Shift+1 để căn vừa màn hình và đặt tên rõ cho từng layer.',
    designerNote: 'Thói quen đặt tên layer sạch sẽ ngay từ ngày đầu là dấu hiệu dễ nhận biết nhất giữa designer chuyên nghiệp và người mới.',
    commonMistake: 'Dùng Move Tool kéo thu nhỏ một icon có text bên trong làm chữ bị lệch thay vì dùng Scale Tool (K).',
    shortcuts: [
      { action: 'Zoom to Fit All', mac: 'Shift + 1', win: 'Shift + 1' },
      { action: 'Pan Canvas', mac: 'Space + Kéo', win: 'Space + Kéo' },
      { action: 'Frame / Rect / Ellipse / Text', mac: 'F / R / O / T', win: 'F / R / O / T' },
    ],
    recommendedLabId: 7,
  },

  // PART 2: CORE DESIGN SKILLS
  {
    id: 4, partNumber: 2, partTitle: 'Part 2: Core Design Skills',
    title: 'Frames and Shapes', vietnameseTitle: 'Frames, Kích thước màn hình, Vector & Boolean Operations',
    pages: 'pp. 52–59', readingMinutes: 7,
    summary: 'Hiểu bản chất Frame vs. Group, các preset màn hình chuẩn, vẽ vector bằng Pen Tool và làm chủ 4 phép toán Boolean không phá hủy.',
    sections: [
      { heading: '4.1–4.2 Frame vs. Group & Screen Presets', points: ['Frame là "smart container" hỗ trợ Clipping, Layout Grids, Auto Layout, Constraints và là nền tảng duy nhất để nối Prototype; Group chỉ gom tạm.', 'Presets chuẩn: iPhone 16 Pro (393×852), Android (360×800), iPad Pro (1024×1366), Desktop (1440×960 / 1280×800).'] },
      { heading: '4.3–4.5 Shapes, Vector Editing & 4 Boolean Operations', points: ['Nhấn Enter (hoặc double-click) vào Vector Editing Mode chỉnh Bézier handles (Corner, Mirrored, Asymmetric); Flatten bằng Cmd/Ctrl+E.', '4 Boolean Operations (non-destructive): Union (gộp), Subtract (đục lỗ), Intersect (giữ phần giao), Exclude (giữ phần không giao).'] },
    ],
    practicePrompt: 'Dùng 2 hình tròn & phép Subtract để tự vẽ một icon mặt trăng khuyết và một vòng tròn donut mà chưa bấm Flatten.',
    designerNote: 'Boolean operations trong Figma hoàn toàn non-destructive — bạn vẫn chỉnh lại từng hình con bên trong được. Chỉ bấm Flatten (Cmd/Ctrl+E) khi chốt xuất SVG cuối cùng.',
    commonMistake: 'Lạm dụng Group (Ctrl+G) thay cho Frame (Ctrl+Alt+G) rồi thắc mắc vì sao không bật được Auto Layout, Grid hay Prototype.',
    shortcuts: [
      { action: 'Vector Edit Mode', mac: 'Enter', win: 'Enter' },
      { action: 'Flatten Shapes', mac: 'Cmd + E', win: 'Ctrl + E' },
    ],
    recommendedLabId: 3,
  },
  {
    id: 5, partNumber: 2, partTitle: 'Part 2: Core Design Skills',
    title: 'Working With Text', vietnameseTitle: 'Typography, Font Pairing, Optical Alignment & Google Fonts',
    pages: 'pp. 60–67', readingMinutes: 6,
    summary: 'Phân biệt Auto-width vs. Auto-height, ghép cặp font tương phản hài hòa, chuẩn phân cấp H1–Caption và tận dụng >1.000 Google Fonts tích hợp sẵn.',
    sections: [
      { heading: '5.1–5.3 Tạo chữ, Font Pairing & Căn gióng', points: ['Click đơn = Auto-width (tiêu đề/nhãn); Click & kéo = Auto-height (đoạn văn tự xuống dòng).', 'Font Pairing (tối đa 2 typefaces): Playfair Display + Inter, Merriweather + Source Sans Pro, Space Grotesk + Inter.', 'Optical Alignment: chữ tiêu đề lớn bắt đầu bằng T, A, W có khoảng trống nội tại — cần nhích nhẹ tọa độ X để thẳng hàng bằng mắt.'] },
      { heading: '5.4–5.5 Thang phân cấp chữ & Google Fonts', points: ['H1: Mobile 28–40px / Desktop 48–96px; H2: 22–48px; H3: 18–24px; Body: 14–18px (Mobile) / 16–20px (Desktop), Line Height 150–160%, màu xám đậm #1F2937/#374151 thay vì đen tuyền.', 'Gợi ý Google Fonts: Inter, DM Sans, Outfit (UI); Lora, Merriweather (Editorial); JetBrains Mono (Code); Variable Fonts có thanh trượt độ đậm liên tục.'] },
    ],
    practicePrompt: 'Tạo một thẻ bài viết mẫu có H1, H2, Body 16px (Line Height 150%, màu #1F2937) và Caption 12px dùng cặp font Playfair Display + Inter.',
    designerNote: 'Đừng dùng màu đen tuyệt đối #000000 cho văn bản dài trên nền trắng — độ tương phản gắt dễ gây mỏi mắt hơn so với #1F2937 hoặc #374151.',
    commonMistake: 'Căn giữa (Center align) một đoạn văn dài 6–8 dòng làm mắt người đọc phải dò lại đầu dòng liên tục.',
    crossLink: { label: 'Xem 4 Trụ cột Typography (Sonowal Ch.6.3)', targetHash: '#/chapter/6/lesson/6.3' },
  },
  {
    id: 6, partNumber: 2, partTitle: 'Part 2: Core Design Skills',
    title: 'Color and Fills', vietnameseTitle: 'Màu sắc, Gradients, Blend Modes & Style Guide',
    pages: 'pp. 68–76', readingMinutes: 7,
    summary: 'Làm chủ 4 loại Fill, Color Picker (HEX/RGB/HSL), kiến trúc bảng màu 4 nhóm, Opacity nhanh bằng phím số, Blend Modes và xây dựng Style Guide.',
    sections: [
      { heading: '6.1–6.3 Fills, Gradients & Bảng màu 4 nhóm', points: ['4 loại Fill: Solid, Gradient (Linear, Radial, Angular, Diamond), Image Fill (Fill, Fit, Crop, Tile), None.', 'HSL trực quan cho designer hơn RGB khi chỉnh sáng/tối của cùng 1 họ màu; tổ chức bảng màu: Primary, Secondary, Neutral (6–8 sắc độ) và Semantic (Success/Error/Warning/Info).'] },
      { heading: '6.4–6.5 Opacity, Blend Modes & Living Style Guide', points: ['Layer Opacity nhanh bằng phím số (5 = 50%, 0 = 100%, 55 = 55%).', 'Blend Modes: Multiply (phủ màu lên ảnh giữ chi tiết), Screen (tạo hiệu ứng phát sáng glow), Overlay (nhuộm tint nhẹ), Color (tô màu ảnh đen trắng).', 'Xây Style Guide trên 1 Page riêng như một "living document" gồm 6 phần (Color, Type, Spacing/Grid, Components, Icons, Imagery).'] },
    ],
    practicePrompt: 'Tạo 1 bảng màu gồm Primary, 6 bậc Neutral và 4 màu Semantic rồi lưu toàn bộ thành Color Styles với cú pháp Primary/500, Neutral/900...',
    designerNote: 'Coi Style Guide là tài liệu sống (living document) — hãy cập nhật nó ngay khoảnh khắc bạn quyết định một màu mới thay vì đợi cuối dự án mới gom lại.',
    commonMistake: 'Nhầm lẫn giữa Layer Opacity (làm mờ cả chữ và bóng đổ bên trong) với Fill Opacity (chỉ làm mờ riêng nền).',
    shortcuts: [{ action: 'Chỉnh Layer Opacity nhanh', mac: 'Phím 1–9, 0', win: 'Phím 1–9, 0' }],
    recommendedLabId: 4,
  },
  {
    id: 7, partNumber: 2, partTitle: 'Part 2: Core Design Skills',
    title: 'Images and Icons', vietnameseTitle: 'Nhập Ảnh, Cropping vs. Masking, SVG & Plugin Tài nguyên',
    pages: 'pp. 77–85', readingMinutes: 6,
    summary: 'Nhập ảnh hàng loạt, phân biệt Clipping vs. Masking, khai thác 5 bộ icon miễn phí tốt nhất, xử lý SVG và 5 plugin tìm tài nguyên.',
    sections: [
      { heading: '7.1–7.2 Nhập ảnh, Cropping & Masking', points: ['4 cách nhập ảnh: Kéo thả, Place Image (Shift+Cmd/Ctrl+K đặt nhiều ảnh liên tiếp), Paste (Cmd/Ctrl+V), kéo trực tiếp vào shape thành Image Fill.', 'Clipping (Frame tự cắt hình chữ nhật) vs. Masking (Cmd+Option+M / Ctrl+Alt+M dùng bất kỳ hình tròn/ngôi sao/chữ nào làm mặt nạ).'] },
      { heading: '7.3–7.5 Community Icons, SVG & Asset Plugins', points: ['5 bộ icon miễn phí hàng đầu: Material Symbols (>3k), Heroicons, Phosphor (>7k, 6 weights), Feather, Lucide.', 'Chỉnh màu hàng loạt trong file SVG phức tạp bằng Edit > Select All With > Same Fill Color; dùng Unsplash, Iconify, Storyset/Blush, Pexels và Content Reel (dữ liệu thật thay Lorem ipsum).'] },
    ],
    practicePrompt: 'Dùng Place Image chèn ảnh chân dung, tạo mặt nạ hình tròn (Use as Mask) và chèn 3 icon SVG đồng bộ từ Iconify/Lucide.',
    designerNote: 'Thay Lorem ipsum bằng Content Reel ngay từ sớm: văn bản thật phơi bày ngay các lỗi tràn dòng, tên dài hoặc tiêu đề 2 dòng mà chữ giả luôn che giấu.',
    commonMistake: 'Xuất icon dưới dạng ảnh PNG 1x bị mờ nhòe thay vì xuất SVG sắc nét ở mọi mật độ màn hình.',
    shortcuts: [
      { action: 'Place Image (chọn nhiều ảnh)', mac: 'Shift + Cmd + K', win: 'Shift + Ctrl + K' },
      { action: 'Use as Mask', mac: 'Cmd + Option + M', win: 'Ctrl + Alt + M' },
    ],
    recommendedLabId: 3,
  },

  // PART 3: DESIGN THINKING IN FIGMA
  {
    id: 8, partNumber: 3, partTitle: 'Part 3: Design Thinking in Figma',
    title: 'Layout and Spacing', vietnameseTitle: '8-Point Grid, Layout Grids, Auto Layout (Flexbox) & Constraints',
    pages: 'pp. 87–95', readingMinutes: 8,
    summary: 'Làm chủ kỹ năng quan trọng bậc nhất trong Figma: 8pt Grid, Layout Grids (12/8/4 cột), Auto Layout (Hug/Fixed/Fill) và Responsive Constraints.',
    sections: [
      { heading: '8.1–8.2 Hệ lưới 8pt & Layout Grids', points: ['8-Point Grid (8, 16, 24, 32, 48, 64px) + biến thể 4pt; chỉnh Shift Nudge Amount từ 10px thành 8px trong Preferences (Cmd+,).', 'Column Grids chuẩn: Desktop 12 cột (margin 80–120px), Tablet 8 cột, Mobile 4 cột (margin 16–24px), Gutter 16–32px; kết hợp Baseline Grid 8px.'] },
      { heading: '8.3–8.5 Auto Layout (Shift+A) & Constraints', points: ['Auto Layout hoạt động giống CSS Flexbox: Direction (Row/Col), Gap, Padding và 3 chế độ Resizing: Hug (ôm nội dung), Fixed (cố định), Fill (giãn đầy khung cha).', 'Padding chuẩn 8pt: Button tiêu chuẩn 12/24px, Input 12–16px (đạt tap target 40–48px), Card 16–32px.', 'Constraints (Left, Right, Left & Right, Center, Scale): Navbar dùng Left & Right, FAB dùng Right + Bottom — luôn kéo thử cạnh Frame để kiểm chứng Responsive.'] },
    ],
    practicePrompt: 'Đổi Shift Nudge về 8px, dựng 1 Navigation Bar dùng Auto Layout + Constraints rồi kéo thử độ rộng Frame từ 1440px xuống 768px.',
    designerNote: 'Thành thạo Auto Layout (Hug / Fixed / Fill) giúp bạn thiết kế nhanh gấp 5 lần và nói chung một ngôn ngữ CSS Flexbox với Developer.',
    commonMistake: 'Để toàn bộ phần tử con ở chế độ Fixed Width bên trong Auto Layout khiến khi thu hẹp màn hình nội dung bị cắt mất thay vì tự co giãn (Fill Container).',
    shortcuts: [
      { action: 'Thêm Auto Layout', mac: 'Shift + A', win: 'Shift + A' },
      { action: 'Bật/tắt Layout Grids', mac: 'Cmd + Shift + 4', win: 'Ctrl + Shift + 4' },
    ],
    recommendedLabId: 1,
  },
  {
    id: 9, partNumber: 3, partTitle: 'Part 3: Design Thinking in Figma',
    title: 'Components — The Heart of Figma', vietnameseTitle: 'Main Components, Instances, Libraries & 4 Component Properties',
    pages: 'pp. 96–101', readingMinutes: 7,
    summary: 'Thiết kế 1 lần, tái sử dụng mọi nơi ("design once, use everywhere") với Main Components, Local Overrides, quy ước đặt tên `/` và 4 loại Component Properties.',
    sections: [
      { heading: '9.1–9.3 Main Component vs. Instance', points: ['Tạo bằng Cmd+Option+K / Ctrl+Alt+K (biểu tượng kim cương tím ❖); đặt tên dùng `/` để tự gom nhóm trong Assets Panel (Button/Primary, Button/Secondary).', 'Đặt tất cả Main Components trên trang riêng `_Components`; Instances hỗ trợ local overrides (chữ, màu, ẩn/hiện) nhưng vẫn nhận cập nhật cấu trúc từ Main.'] },
      { heading: '9.4–9.5 Tổ chức Library & 4 Component Properties', points: ['Mở Assets Panel bằng Option+2 để kéo thả & tìm nhanh; xuất bản Shared Library trên gói Team.', '4 Component Properties chỉnh trực tiếp ở thanh phải: (1) Boolean (bật/tắt layer), (2) Text, (3) Instance Swap (đổi icon), (4) Variant.'] },
    ],
    practicePrompt: 'Tạo Button/Primary dùng Auto Layout (12/24px, radius 8px), gắn Boolean Property cho Leading Icon và kéo ra 4 Instance ghi đè chữ khác nhau.',
    designerNote: 'Đặt dấu gạch dưới `_Components` cho trang chứa Main Components giúp nó tự xếp lên đầu danh sách trang và tách biệt khỏi các màn hình đang thiết kế.',
    commonMistake: 'Bấm "Detach Instance" tùy tiện mỗi khi muốn đổi màu/chữ — làm đứt liên kết khiến sau này không thể cập nhật đồng bộ toàn bộ ứng dụng.',
    shortcuts: [
      { action: 'Create Component', mac: 'Cmd + Option + K', win: 'Ctrl + Alt + K' },
      { action: 'Mở Assets Panel', mac: 'Option + 2', win: 'Alt + 2' },
    ],
    recommendedLabId: 5,
  },
  {
    id: 10, partNumber: 3, partTitle: 'Part 3: Design Thinking in Figma',
    title: 'Styles and Design Tokens', vietnameseTitle: 'Text, Color (2-Tier Semantic), Effect & Grid Styles',
    pages: 'pp. 102–107', readingMinutes: 6,
    summary: 'Xây dựng hệ thống Style đồng bộ toàn file: Text Styles, Color Styles 2 tầng (Base → Semantic), Elevation Shadows, Background Blur và Grid Styles.',
    sections: [
      { heading: '10.1–10.2 Text Styles & 2-Tier Semantic Colors', points: ['Text Styles đặt tên phân cấp: Heading/H1..H3, Body/Regular, Body/Small, Caption/Default.', 'Màu 2 tầng: Tầng 1 Base (`Indigo/500`, `Neutral/900`) → Tầng 2 Semantic alias (`Brand/Primary`, `Text/Primary`, `Background/Surface`). Đổi màu thương hiệu chỉ sửa 1 chỗ ở tầng Semantic.'] },
      { heading: '10.3–10.5 Effect Styles, Grid Styles & Tính nhất quán', points: ['Hệ Elevation chuẩn: Shadow/Low (Y=2, Blur=4, 8% đen) cho Card → Shadow/Medium (Y=8, Blur=24, 12%) cho Dropdown → Shadow/High (Y=24, Blur=48, 20%) cho Modal.', 'Background Blur tạo kính mờ (frosted glass); lưu Grid Styles (`Grid/Desktop-12col`, `Grid/Mobile-4col`) áp 1-click.'] },
    ],
    practicePrompt: 'Tạo đủ 3 bậc Shadow (Low, Medium, High) và hệ màu Semantic 2 tầng rồi áp dụng lên 1 màn hình Card + Modal.',
    designerNote: 'Hãy tạo style system ngay từ frame đầu tiên của mọi dự án — kể cả dự án nhỏ; sự nhất quán tạo ra tốc độ và đẳng cấp tay nghề.',
    commonMistake: 'Lưu màu theo tên sắc tố (`Blue`, `DarkGray`) thay vì vai trò ngữ nghĩa (`Brand/Primary`, `Text/Subtle`) khiến rất khó đổi theme hoặc Dark Mode.',
    recommendedLabId: 4,
  },

  // PART 4: BRINGING DESIGNS TO LIFE
  {
    id: 11, partNumber: 4, partTitle: 'Part 4: Bringing Designs to Life',
    title: 'Prototyping Basics', vietnameseTitle: 'Nối Frame, Triggers, Animations, Scrolling & Overlays',
    pages: 'pp. 109–116', readingMinutes: 7,
    summary: 'Biến màn hình tĩnh thành bản mẫu tương tác để User Testing, trình bày Stakeholder và bàn giao đặc tả hành vi cho Developer.',
    sections: [
      { heading: '11.1–11.3 Interactions, Triggers & Easing', points: ['Triggers: On Click, On Drag, While Hovering, While Pressing, Key/Gamepad, After Delay (splash screen).', 'Actions: Navigate To, Open/Swap/Close Overlay, Back, Scroll To. Transitions: Instant, Dissolve, Move In/Out, Push, Slide In/Out.', 'Easing chuẩn: Ease Out (phần tử đi vào), Ease In (rời đi), Ease In & Out (tự nhiên), tránh Linear cứng; Duration chuẩn 300ms (<150ms gắt, >500ms chậm).'] },
      { heading: '11.4–11.5 Scrolling, Overlays & Presentation Mode', points: ['Overflow Behavior: Vertical Scrolling cho màn hình dài, Horizontal Scrolling cho carousel/chip row.', 'Bottom Sheet Pattern: Open Overlay + vị trí Bottom + Slide In từ dưới + dimmed background + click ngoài để đóng.', 'Present Mode: R (khởi động lại), F (toàn màn hình), Esc (thoát); tích hợp Maze / UserTesting / Lyssna để đo time-on-task.'] },
    ],
    practicePrompt: 'Nối 3 màn hình (Home → Detail → Bottom Sheet Confirm) dùng Move In 300ms Ease Out và test trên Present Mode.',
    designerNote: 'Không cần đợi xong 100% màn hình mới làm prototype — hãy nối prototype ngay từ giai đoạn wireframe để kiểm thử luồng với người dùng thật.',
    commonMistake: 'Đặt thời lượng animation 800ms–1000ms cho chuyển trang thường khiến người dùng có cảm giác ứng dụng bị chậm chạp.',
    shortcuts: [{ action: 'Restart / Fullscreen / Exit Present', mac: 'R / F / Esc', win: 'R / F / Esc' }],
    recommendedLabId: 6,
  },
  {
    id: 12, partNumber: 4, partTitle: 'Part 4: Bringing Designs to Life',
    title: 'Advanced Prototyping', vietnameseTitle: 'Smart Animate, Variants, Interactive Components & Variables Logic',
    pages: 'pp. 117–124', readingMinutes: 8,
    summary: 'Làm chủ kỹ thuật prototype nâng cao ngang tầm sản phẩm thật: Smart Animate, Interactive Components tự chạy và rẽ nhánh điều kiện bằng Variables.',
    sections: [
      { heading: '12.1–12.3 Smart Animate, Variants & Interactive Components', points: ['Smart Animate tự nội suy vị trí, kích thước, opacity mượt mà với điều kiện BẮT BUỘC: tên layer và cấu trúc phân cấp giữa 2 frame phải khớp 100% (lệch tên sẽ rơi về Dissolve).', 'Combine as Variants tạo Component Set; gắn tương tác `Change To` trực tiếp trong Main Component (Interactive Components) cho checkbox, toggle, tab bar, star rating.'] },
      { heading: '12.4–12.5 Conditional Logic With Variables & Quy trình 5 bước Demo', points: ['4 kiểu Variables: Boolean (`IsLoggedIn`), Number (`CartItemCount`), String (`SelectedTab`), Color (`ThemeColor`).', 'Dùng `Set Variable` (+1/-1) và nhánh điều kiện: `If CartItemCount > 0 → Checkout else Open Empty Cart Overlay`.', 'Luôn mở link prototype trong cửa sổ trình duyệt ẩn danh (private browser window) để kiểm tra ngõ cụt như người dùng thật.'] },
    ],
    practicePrompt: 'Tạo Expanding Card dùng Smart Animate (trùng tên layer `CardContainer`) và 1 nút giỏ hàng tăng biến `CartItemCount`.',
    designerNote: 'Interactive Components tiết kiệm hàng giờ nối dây lặp đi lặp lại — chỉ nối 1 lần trong Main Component là mọi màn hình tự chạy.',
    commonMistake: 'Đặt tên `CardContainer` ở Frame A và `ExpandedCard` ở Frame B rồi thắc mắc vì sao Smart Animate không phóng to mượt mà.',
    recommendedLabId: 5,
  },

  // PART 5: COLLABORATION AND HANDOFF
  {
    id: 13, partNumber: 5, partTitle: 'Part 5: Collaboration and Handoff',
    title: 'Working With a Team', vietnameseTitle: 'Cộng tác thời gian thực, Comments, Version History & Team Workflow',
    pages: 'pp. 126–132', readingMinutes: 6,
    summary: 'Làm việc nhóm chuyên nghiệp trên Figma: phân quyền Can View/Can Edit, Follow Mode, Comment Threads, Named Versions và quy trình Solo vs. Team.',
    sections: [
      { heading: '13.1–13.3 Sharing, Follow Mode & Comments', points: ['Can View (xem, Inspect, comment, chạy prototype — cho Dev/Client) vs. Can Edit (toàn quyền sửa).', 'Follow Mode: bấm vào avatar đồng đội trên toolbar để bám theo màn hình họ theo thời gian thực khi review.', 'Nhấn C để ghim comment đúng tọa độ pixel (zoom 200%+ cho chi tiết nhỏ); bấm Resolve lưu lại làm audit trail.'] },
      { heading: '13.4–13.5 Version History & Solo vs. Team', points: ['Version History (Cmd+Option+S): lưu Named Versions cho các mốc quan trọng ("V1 — Stakeholder Review", "V3 — Dev Handoff"); Restore an toàn không mất bản hiện tại.', 'Solo Designer: giữ 1 file "master kit" nhân bản cho mọi dự án. Team: quy ước naming, Shared Libraries, Branching và trang Changelog.'] },
    ],
    practicePrompt: 'Tạo 1 Named Version cho file hiện tại ("V1 — Practice Checkpoint") và thử ghim 2 comment giải thích quyết định thiết kế.',
    designerNote: 'Kỷ luật lưu Named Version trước mỗi buổi họp review lớn là lưới an toàn tuyệt đối giúp bạn thử nghiệm táo bạo mà không sợ hỏng bản đã duyệt.',
    commonMistake: 'Cấp quyền Can Edit cho khách hàng hoặc stakeholder không rành Figma khiến họ vô tình kéo lệch layout.',
    shortcuts: [
      { action: 'Comment Mode', mac: 'C', win: 'C' },
      { action: 'Version History', mac: 'Cmd + Option + S', win: 'File > Show Version History' },
    ],
  },
  {
    id: 14, partNumber: 5, partTitle: 'Part 5: Collaboration and Handoff',
    title: 'Developer Handoff', vietnameseTitle: 'Dev Mode, Inspect Mode, Export Assets & Design Annotations',
    pages: 'pp. 133–140', readingMinutes: 7,
    summary: 'Bàn giao thiết kế không phát sinh câu hỏi thừa: hiểu tư duy lập trình viên, Inspect Mode, xuất đúng định dạng SVG/PNG/JPG/PDF và viết Annotations chuẩn.',
    sections: [
      { heading: '14.1–14.3 Dev Mental Model, Inspect Mode & Exporting', points: ['Ánh xạ tư duy: Figma Component = React/Vue component; Text Style = CSS class; Color Style = CSS token; Auto Layout = Flexbox + gap.', 'Inspect Tab cung cấp W/H/X/Y, CSS snippets, HEX/RGB/HSL; Export: SVG cho icon/logo, PNG (1x/2x/3x) cho đồ họa trong suốt, JPG cho ảnh chụp lớn, PDF cho in ấn.'] },
      { heading: '14.4–14.5 Design Annotations & 5 Nguyên tắc File thân thiện với Dev', points: ['Chỉ ghi chú hành vi không thấy trên ảnh tĩnh: sticky header, cắt chữ >20 ký tự bằng `...`, min/max item, WCAG 4.5:1, animation 300ms ease-out, phụ thuộc API — KHÔNG lặp lại kích thước/màu đã có trong Inspect.', '5 nguyên tắc: Dùng dữ liệu thật • 1 nguồn sự thật duy nhất • 100% dùng Components • Tổ chức layer để Dev tìm dưới 10 giây • Tự kiểm tra bằng Inspect Tab trước khi bàn giao.'] },
    ],
    practicePrompt: 'Tạo 1 Component Annotation màu vàng đặt trên layer riêng, ghi chú 3 edge cases (tên quá dài, empty state, error state) rồi tự kiểm tra bằng Inspect Tab.',
    designerNote: 'Chất lượng handoff là sự tôn trọng thời gian của developer: một thiết kế chỉ thật sự hoàn thành khi nó có thể được lập trình mà không cần hỏi lại.',
    commonMistake: 'Để lẫn 5 phiên bản màn hình ("Final", "Final_v2", "Final_REAL") trên cùng một trang khiến lập trình viên code nhầm bản cũ.',
    recommendedLabId: 7,
  },

  // PART 6: REAL-WORLD PROJECTS
  {
    id: 15, partNumber: 6, partTitle: 'Part 6: Real-World Projects',
    title: 'Project 1: Finio Mobile App Screen', vietnameseTitle: 'Dự án 1: Màn hình Home App Tài chính Finio (Dark Mode)',
    pages: 'pp. 143–146', readingMinutes: 6,
    summary: 'Thực chiến từ thiết lập 4 trang, 7 màu Dark Mode (#0F1923 / #0FBCB6), wireframe 5 khối đến 3 Component lõi và kiểm tra pixel chẵn.',
    sections: [
      { heading: '15.1–15.3 Setup, Wireframe & 3 Core Components', points: ['iPhone 16 Pro (393×852), 4-column grid (16px margin/gutter), 4 pages: Wireframes, Final Design, Components, Assets.', '3 Components: Transaction Item (361×64 Auto Layout), Quick Action Button (72×72, 4 instances Send/Receive/Pay/More), Balance Card (361×180, radius 16px, teal gradient 8%).'] },
      { heading: '15.4–15.5 Hoàn thiện & Kiểm tra Polish', points: ['Lắp ghép màn hình Home, vẽ icon chuông bằng Boolean operations + chấm unread 8×8px, thêm biểu đồ 7 cột bar chart.', 'Tắt grid (Cmd+Shift+4), giữ Option/Alt đo spacing (24px giữa các section, 8pt nội bộ), giữ Cmd/Ctrl kiểm tra tránh pixel lẻ (X: 16.5), lưu Named Version "Finio Home — V1 Complete".'] },
    ],
    practicePrompt: 'Mở tab "4 Dự án Portfolio" trong app này để copy bộ mã màu Finio và tick từng bước dựng hoàn chỉnh trên Figma!',
    designerNote: 'Kiểm tra wireframe bằng cách zoom out nhỏ lại: số dư tổng phải là thứ nổi bật nhất và người dùng phải hiểu màn hình trong dưới 2 giây.',
    commonMistake: 'Bỏ qua bước thiết lập Grid, Color Styles và Text Styles ban đầu rồi vẽ trực tiếp làm cả màn hình thiếu đồng bộ.',
    crossLink: { label: 'Mở Workspace Dự án Finio (Copy HEX 1-click)', targetHash: '#/figma/projects/finio' },
  },
  {
    id: 16, partNumber: 6, partTitle: 'Part 6: Real-World Projects',
    title: 'Project 2: Focusly Landing Page', vietnameseTitle: 'Dự án 2: Landing Page SaaS Focusly (AIDA & Responsive)',
    pages: 'pp. 149–153', readingMinutes: 6,
    summary: 'Thiết kế trang đích chuyển đổi Free Trial trên 2 breakpoints Desktop (1440px, 12 cột) và Mobile (390px, 4 cột) theo cấu trúc 10 phần AIDA.',
    sections: [
      { heading: '16.1–16.4 Cấu trúc 10 phần AIDA trên Desktop 1440px', points: ['8 Color Styles (#FAFAFA, #0F0F1A, #4F46E5 Indigo, #A3E635 Lime...) và 6 Desktop Text Styles (Display/Hero 72/80px → Label/Nav 16px).', '10 phần AIDA: Nav (72px) → Hero (7/5 cột + Browser mockup) → Social Proof (5 wordmark) → 3 Feature xen kẽ ảnh trái/phải → Testimonials 3 cột → Pricing 3 gói (nổi bật Pro) → Final CTA → Footer 4 cột.'] },
      { heading: '16.5 Chuyển đổi Responsive Mobile 390px', points: ['4-column grid, 20px margins; xếp dọc toàn bộ (Nav thành logo + hamburger; Hero chữ trên/mockup dưới; Feature ảnh trên/chữ dưới; Pricing & Footer 1 cột).', 'Tạo bộ Mobile Text Styles thu gọn: Display/Hero 42px, H2 32px, H3 24px.'] },
    ],
    practicePrompt: 'Mở Workspace Dự án Focusly để dựng đủ 10 phần Desktop và chuyển sang Mobile 390px không vỡ bố cục.',
    designerNote: 'Một landing page hiệu quả chỉ phục vụ 1 mục tiêu chuyển đổi duy nhất (ở đây là Free Trial) — mọi phần đều dẫn dắt theo nhịp AIDA.',
    commonMistake: 'Giữ nguyên cỡ chữ Display/Hero 72px từ Desktop bê sang Mobile 390px làm 1 tiêu đề chiếm hết cả màn hình điện thoại.',
    crossLink: { label: 'Mở Workspace Dự án Focusly (Copy HEX 1-click)', targetHash: '#/figma/projects/focusly' },
  },
  {
    id: 17, partNumber: 6, partTitle: 'Part 6: Real-World Projects',
    title: 'Project 3: Orbit UI Design System', vietnameseTitle: 'Dự án 3: Xây dựng Design System Orbit UI từ con số 0',
    pages: 'pp. 156–160', readingMinutes: 7,
    summary: 'Kiến trúc 5 trang chuẩn doanh nghiệp, Foundation Variables đầy đủ, 7 Core Components, 5 Composite Components, 4 Patterns và quy trình Audit/Publish.',
    sections: [
      { heading: '17.1–17.3 Kiến trúc 5 trang, Foundations & 12 Nhóm Component', points: ['5 trang: Cover, Foundations, Components, Patterns, Documentation.', 'Foundations: 12 sắc độ Blue/Purple, 8 Neutral, 5 Semantic + Aliases; 15 Text Styles Inter (11–72px); 19 biến Spacing 4pt (0–160px).', '7 Core (Button, Input, Badge, Card, Avatar, Checkbox/Toggle, Navigation) + 5 Composite (Modal, Form Field Group, Empty State, Data Table Row, Toast 360px).'] },
      { heading: '17.4–17.5 Patterns, Documentation & Final Audit', points: ['4 Patterns: Settings Page, Data Table, Authentication Form, Dashboard Overview.', 'Mỗi component có tài liệu Usage, Properties Table, Do/Don’t và Accessibility/ARIA notes; Final Audit kiểm tra 0 raw hex, 100% Text Style → Publish Shared Library.'] },
    ],
    practicePrompt: 'Mở Workspace Orbit UI, xây tối thiểu 3 Core Components (Button, Input, Badge) kèm khung Documentation Do/Don’t & ARIA.',
    designerNote: 'Kiểm toán cuối (Final Audit) đảm bảo không còn bất kỳ mã màu hex thô nào lọt trong component trước khi Publish Library cho cả công ty.',
    commonMistake: 'Xây Design System mà thiếu trang Patterns và Documentation — khiến đồng đội không biết khi nào nên dùng Variant nào.',
    crossLink: { label: 'Mở Workspace Orbit UI Design System', targetHash: '#/figma/projects/orbit' },
  },
  {
    id: 18, partNumber: 6, partTitle: 'Part 6: Real-World Projects',
    title: 'Project 4: Serene Onboarding Flow', vietnameseTitle: 'Dự án 4: Luồng Onboarding 10 Màn hình & Prototype Hoàn chỉnh',
    pages: 'pp. 162–168', readingMinutes: 7,
    summary: 'Thiết kế và nối prototype tương tác 10 màn hình cho app sức khỏe tinh thần Serene bằng After Delay, Interactive Components, Boolean Property và Smart Animate.',
    sections: [
      { heading: '18.1–18.3 Luồng 10 màn hình (01-Splash → 10-Home)', points: ['Đặt tên đánh số `01-Splash` đến `10-Home` (393×852) xếp lưới 2×5; bảng màu Dawn (#FFF9F3) & Dusk (#1A0D2E) + Sage/Lavender/Warm; font Playfair Display + Inter.', 'Xin quyền thông báo dạng "soft ask" (nút "Allow" & "Maybe later" đều đi tiếp, không chặn người dùng); chứng minh giá trị ở `07-PlanReveal` trước khi mời Free Trial ở `08-Trial`.'] },
      { heading: '18.4–18.5 Nối Prototype & Kiểm thử 5 Tiêu chí', points: ['01-Splash dùng After Delay 2500ms → Dissolve 600ms; chuyển bước dùng Move In 350ms Ease Out; Goal (multi-select) & Mood (5 biến thể + Boolean hiện nút Continue); Smart Animate từ 07→08; nút Back ở màn 03–09.', 'Kiểm thử trong trình duyệt ẩn danh theo 5 tiêu chí: Flow continuity, Animation quality, Interactive components, Back navigation và Emotional arc.'] },
    ],
    practicePrompt: 'Mở Workspace Dự án Serene để xem đủ spec 10 màn hình và tự test luồng trong chế độ Present Mode.',
    designerNote: 'Trình tự tâm lý rất quan trọng: luôn cho người dùng thấy giá trị cá nhân hóa (Plan Reveal) TRƯỚC khi đưa ra lời mời dùng thử trả phí (Trial Offer).',
    commonMistake: 'Bắt người dùng tạo tài khoản hoặc bật thông báo ở ngay màn hình 02 khiến tỷ lệ rời bỏ tăng vọt.',
    crossLink: { label: 'Mở Workspace Dự án Serene Onboarding', targetHash: '#/figma/projects/serene' },
  },

  // PART 7: GROWING AS A DESIGNER
  {
    id: 19, partNumber: 7, partTitle: 'Part 7: Growing as a Designer',
    title: 'Figma Plugins and the Community', vietnameseTitle: '8 Plugin Thiết yếu, Reverse Engineering & Cộng đồng Figma',
    pages: 'pp. 172–178', readingMinutes: 6,
    summary: 'Làm chủ 8 plugin tăng tốc quy trình, kỹ thuật Reverse Engineering trên Figma Community, quy tắc dùng Template và thói quen chia sẻ công khai.',
    sections: [
      { heading: '19.1 Tám Plugin Must-Have cho Người mới', points: ['Unsplash (ảnh), Iconify (>200k SVG icons), Figma Tokens/Variables Studio (JSON đồng bộ code), Stark (WCAG/mù màu/focus order), Content Reel (dữ liệu thật), Noise and Texture (chiều sâu nền), Auto Flow (mũi tên flow), Minimap (điều hướng file lớn).'] },
      { heading: '19.2–19.4 Community, Templates & Đóng góp', points: ['Reverse Engineering: mở file từ Material Design / Atlassian / IBM Carbon để học cách đặt tên layer & cấu trúc variant; tự dựng lại (Visual Deconstruction) để học thông số thật.', 'Quy tắc Template: chỉ dùng cho wireframing & tham khảo cấu trúc — tự xây thiết kế thị giác từ đầu bằng hệ style của riêng mình.'] },
    ],
    practicePrompt: 'Cài 3 plugin cốt lõi (Iconify, Stark, Content Reel) và mở 1 file UI Kit cộng đồng để giải cấu trúc (Visual Deconstruction) 1 thẻ card.',
    designerNote: 'Đừng chỉ ngắm giao diện đẹp một cách thụ động — hãy tạo file "Inspiration Library" và tự dựng lại từ đầu những chi tiết bạn thích để thật sự hiểu thông số đằng sau.',
    commonMistake: 'Cài hàng chục plugin không dùng tới hoặc chép nguyên template vào portfolio mà không hiểu vì sao nó được thiết kế như vậy.',
    crossLink: { label: 'Xem Kho 8 Plugin & 5 Bộ Icon miễn phí', targetHash: '#/figma/plugins' },
  },
  {
    id: 20, partNumber: 7, partTitle: 'Part 7: Growing as a Designer',
    title: 'What Comes Next?', vietnameseTitle: 'Xây dựng Portfolio, Xin việc/Freelance & 4 Tư duy Designer',
    pages: 'pp. 179–185', readingMinutes: 6,
    summary: 'Lộ trình biến kỹ năng Figma thành sự nghiệp: 3–5 Case Studies sắc nét, chiến lược tìm việc/freelance, thói quen Daily Looking 15 phút/ngày và 4 tư duy cốt lõi.',
    sections: [
      { heading: '20.1–20.2 Portfolio & Tìm việc / Freelance', points: ['3–5 case studies sâu (Problem → Constraints → Process → Final Design → Outcome) thắng 10 dự án hời hợt; trình bày trung thực các dự án tự học trên Framer/Webflow/Figma.', 'Xin việc: chuyên môn hóa sớm (UI / UX / Product), chủ động xin "informational conversations". Freelance: bắt đầu từ mối quan hệ ấm (warm connections) và định giá công bằng ngay từ đầu.'] },
      { heading: '20.3–20.4 Tài nguyên học tiếp & 4 Tư duy Thiết kế', points: ['15 phút/ngày Daily Looking trên Mobbin, Screenlane, Nicelydone, Awwwards; theo dõi Config YouTube & 4 sách kinh điển (Don Norman, Ellen Lupton, Alan Cooper, Jake Knapp).', '4 Tư duy cốt lõi: (1) Design Is Problem Solving, Not Decoration • (2) Embrace Iteration • (3) Stay Uncomfortable • (4) See People, Not Users.'] },
    ],
    practicePrompt: 'Dùng công cụ Portfolio Case Study Builder trong mục "4 Dự án Portfolio" để viết khung case study đầu tiên cho Finio hoặc Serene!',
    designerNote: 'Hãy luôn nhìn thấy "con người thật" đằng sau từ "user": người dùng Finio đang lo tiền thuê nhà cuối tháng; người dùng Serene đang đi qua một giai đoạn áp lực.',
    commonMistake: 'Đăng ảnh màn hình cuối đẹp long lanh lên Portfolio mà không giải thích vấn đề, ràng buộc, quá trình thử sai và bài học rút ra.',
    crossLink: { label: 'Mở Portfolio Case Study Builder', targetHash: '#/figma/projects' },
  },
];

export function getFigmaChapterById(id: number) {
  return FIGMA_CHAPTERS.find((c) => c.id === id);
}
