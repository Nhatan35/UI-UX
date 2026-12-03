import type { QuizQuestion } from '../../types/curriculum';

export const FIGMA_QUIZ: QuizQuestion[] = [
  {
    id: 'fgq-1', conceptTag: 'Ch.4 Frame vs Group',
    question: 'Vì sao trong Figma bạn nên dùng Frame (F) thay vì Group (Ctrl+G) cho các khu vực bố cục và màn hình?',
    options: [
      { id: 'A', text: 'Frame hỗ trợ Clipping, Layout Grids, Auto Layout, Constraints và là nền tảng duy nhất để nối Prototype; Group chỉ gom tạm.', explanation: 'Chính xác! Frame là smart container phản ánh đúng cấu trúc DOM/Component thực tế.' },
      { id: 'B', text: 'Group không thể đổi tên trong Layers Panel.', explanation: 'Sai — Group vẫn đổi tên được, nhưng thiếu toàn bộ tính năng bố cục & prototype.' },
      { id: 'C', text: 'Frame tự động xuất ra file Word.', explanation: 'Sai — Không liên quan đến file Word.' },
      { id: 'D', text: 'Group chỉ hoạt động trên gói trả phí.', explanation: 'Sai — Cả hai đều có ở Starter Plan miễn phí.' },
    ],
    correctId: 'A',
  },
  {
    id: 'fgq-2', conceptTag: 'Ch.4 Boolean',
    question: 'Phép toán Boolean nào trong Figma dùng để "đục bỏ" phần hình phía trên khỏi hình phía dưới (như tạo vòng donut hoặc lỗ ổ khóa)?',
    options: [
      { id: 'A', text: 'Subtract', explanation: 'Chính xác! Union = gộp, Subtract = đục bỏ, Intersect = giữ phần giao, Exclude = giữ phần không giao.' },
      { id: 'B', text: 'Union', explanation: 'Sai — Union gộp toàn bộ diện tích 2 hình.' },
      { id: 'C', text: 'Intersect', explanation: 'Sai — Intersect chỉ giữ phần giao nhau.' },
      { id: 'D', text: 'Exclude', explanation: 'Sai — Exclude giữ tất cả trừ phần chồng lấn.' },
    ],
    correctId: 'A',
  },
  {
    id: 'fgq-3', conceptTag: 'Ch.3 Scale vs Move',
    question: 'Khi muốn phóng to/thu nhỏ một nhóm có chứa chữ và icon mà giữ nguyên tỷ lệ cỡ chữ lẫn độ dày viền bên trong, bạn nên dùng công cụ nào?',
    options: [
      { id: 'A', text: 'Scale Tool (K)', explanation: 'Chính xác! Move Tool chỉ kéo khung chứa còn cỡ chữ bên trong không tự đổi tỷ lệ theo.' },
      { id: 'B', text: 'Pen Tool (P)', explanation: 'Sai — Pen Tool dùng vẽ điểm neo vector.' },
      { id: 'C', text: 'Comment Tool (C)', explanation: 'Sai — Dùng ghim nhận xét.' },
      { id: 'D', text: 'Line Tool (L)', explanation: 'Sai — Dùng vẽ đường thẳng.' },
    ],
    correctId: 'A',
  },
  {
    id: 'fgq-4', conceptTag: 'Ch.5 Typography',
    question: 'Khi tạo văn bản bằng Text Tool (T), sự khác biệt giữa "Click đơn" và "Click & Kéo tạo hộp" là gì?',
    options: [
      { id: 'A', text: 'Click đơn tạo Auto-width text (giãn ngang 1 dòng — hợp nhãn/tiêu đề); Click & kéo tạo Auto-height text (cố định rộng, tự xuống dòng — hợp đoạn văn).', explanation: 'Chính xác! Hiểu đúng 2 chế độ giúp văn bản không bao giờ tràn ngoài thẻ.' },
      { id: 'B', text: 'Click đơn chỉ gõ được chữ in hoa.', explanation: 'Sai — Text Transform chỉnh riêng ở Typography Panel.' },
      { id: 'C', text: 'Click & kéo không đổi được font.', explanation: 'Sai — Đổi font bình thường ở cả 2 chế độ.' },
      { id: 'D', text: 'Không có gì khác nhau.', explanation: 'Sai — Hành vi tự xuống dòng (wrapping) khác hẳn nhau.' },
    ],
    correctId: 'A',
  },
  {
    id: 'fgq-5', conceptTag: 'Ch.6 Color & Opacity',
    question: 'Khi đang chọn một layer trong Figma, nhấn nhanh phím số `5` trên bàn phím sẽ thực hiện lệnh gì?',
    options: [
      { id: 'A', text: 'Đặt Layer Opacity thành 50% (nhấn `0` để về 100%, nhấn `55` để đặt 55%).', explanation: 'Chính xác! Phím tắt cực nhanh giúp thử độ trong suốt tức thì.' },
      { id: 'B', text: 'Tạo 5 bản sao của layer.', explanation: 'Sai — Nhân bản dùng Cmd/Ctrl+D.' },
      { id: 'C', text: 'Chuyển sang Page số 5.', explanation: 'Sai — Không chuyển trang.' },
      { id: 'D', text: 'Đổi cỡ chữ thành 5px.', explanation: 'Sai — Không đổi cỡ chữ.' },
    ],
    correctId: 'A',
  },
  {
    id: 'fgq-6', conceptTag: 'Ch.8 8-Point Grid',
    question: 'Thiết lập thực hành nào trong Figma Preferences được Chương 8.1 khuyến nghị để làm việc chuẩn hệ 8-Point Grid?',
    options: [
      { id: 'A', text: 'Đổi Shift Nudge Amount từ 10px mặc định sang 8px để mỗi lần bấm Shift + Mũi tên dịch đúng 8px.', explanation: 'Chính xác! Giúp mọi khoảng cách tự động khớp bội số của 8.' },
      { id: 'B', text: 'Tắt hoàn toàn Layout Grid.', explanation: 'Sai — Layout Grid rất hữu ích để căn gióng.' },
      { id: 'C', text: 'Đổi màu Canvas sang màu đỏ.', explanation: 'Sai — Canvas nên giữ màu xám trung tính.' },
      { id: 'D', text: 'Đặt Line Height về 8px.', explanation: 'Sai — Line Height cho body text nên là 150–160%.' },
    ],
    correctId: 'A',
  },
  {
    id: 'fgq-7', conceptTag: 'Ch.8 Auto Layout',
    question: 'Trong Auto Layout (`Shift + A`), 3 chế độ kích thước (Resizing) `Hug`, `Fixed` và `Fill` hoạt động thế nào?',
    options: [
      { id: 'A', text: 'Hug = ôm sát kích thước nội dung bên trong; Fixed = giữ nguyên số pixel cố định; Fill = tự giãn đầy không gian khung cha.', explanation: 'Chính xác! Nắm chắc 3 chế độ này là chìa khóa tạo UI co giãn chuẩn CSS Flexbox.' },
      { id: 'B', text: 'Cả 3 đều cố định kích thước 100px.', explanation: 'Sai — Chỉ Fixed cố định kích thước.' },
      { id: 'C', text: 'Fill dùng để tô màu nền đỏ.', explanation: 'Sai — Trong Resizing, Fill Container là giãn đầy không gian.' },
      { id: 'D', text: 'Hug chỉ dùng cho hình ảnh PNG.', explanation: 'Sai — Hug dùng phổ biến nhất cho nút bấm và khung chứa văn bản.' },
    ],
    correctId: 'A',
  },
  {
    id: 'fgq-8', conceptTag: 'Ch.8 Constraints',
    question: 'Để một nút Floating Action Button (FAB) luôn bám gọn ở góc dưới-phải khi khung màn hình thay đổi kích thước, cần đặt Constraints thế nào?',
    options: [
      { id: 'A', text: 'Horizontal: Right + Vertical: Bottom', explanation: 'Chính xác! Trong khi đó Navigation Bar trên cùng sẽ dùng Left and Right + Top.' },
      { id: 'B', text: 'Horizontal: Left + Vertical: Top', explanation: 'Sai — Nút sẽ bị giữ cứng ở góc trên-trái.' },
      { id: 'C', text: 'Horizontal: Scale + Vertical: Scale', explanation: 'Sai — Scale làm méo kích thước hình tròn của FAB.' },
      { id: 'D', text: 'Horizontal: Center + Vertical: Center', explanation: 'Sai — Nút sẽ nằm giữa màn hình.' },
    ],
    correctId: 'A',
  },
  {
    id: 'fgq-9', conceptTag: 'Ch.9 Components',
    question: 'Đặt tên các Component bằng dấu gạch chéo `/` (VD: `Button/Primary`, `Button/Secondary`, `Button/Ghost`) có tác dụng gì?',
    options: [
      { id: 'A', text: 'Tự động gom nhóm có cấu trúc phân cấp trong Assets Panel để tìm kiếm và kéo thả cực nhanh.', explanation: 'Chính xác! Quy ước `/` áp dụng hiệu quả cho cả Components lẫn Styles.' },
      { id: 'B', text: 'Tự động xuất ra 3 file PNG.', explanation: 'Sai — Chỉ phục vụ tổ chức thư viện trong Figma.' },
      { id: 'C', text: 'Ngăn không cho chỉnh sửa chữ trên Instance.', explanation: 'Sai — Instance vẫn override chữ bình thường.' },
      { id: 'D', text: 'Xóa bỏ Main Component.', explanation: 'Sai — Không xóa component.' },
    ],
    correctId: 'A',
  },
  {
    id: 'fgq-10', conceptTag: 'Ch.9 Component Properties',
    question: '4 loại Component Properties trong Figma (Mục 9.5) gồm những gì?',
    options: [
      { id: 'A', text: 'Boolean (ẩn/hiện layer), Text (chữ), Instance Swap (đổi component con/icon), Variant (đổi biến thể).', explanation: 'Chính xác! Giúp người dùng tùy chỉnh Instance ngay ở thanh bên phải mà không cần chui sâu vào cây layer.' },
      { id: 'B', text: 'Solid, Linear, Radial, Angular', explanation: 'Sai — Đây là các kiểu Fill & Gradient.' },
      { id: 'C', text: 'Union, Subtract, Intersect, Exclude', explanation: 'Sai — Đây là 4 phép toán Boolean.' },
      { id: 'D', text: 'PNG, SVG, JPG, PDF', explanation: 'Sai — Đây là 4 định dạng Export.' },
    ],
    correctId: 'A',
  },
  {
    id: 'fgq-11', conceptTag: 'Ch.10 Semantic Colors',
    question: 'Lợi ích của kiến trúc màu 2 tầng (Tầng 1: `Indigo/500` → Tầng 2 Semantic alias: `Brand/Primary`) trong Chương 10 & Orbit UI là gì?',
    options: [
      { id: 'A', text: 'Khi đổi màu chủ đạo thương hiệu hoặc hỗ trợ Dark Mode, chỉ cần đổi ánh xạ ở tầng Semantic là toàn bộ hàng trăm component tự cập nhật.', explanation: 'Chính xác! Tách biệt vai trò chức năng khỏi mã màu thô.' },
      { id: 'B', text: 'Làm file Figma nặng gấp đôi.', explanation: 'Sai — Variables/Styles rất nhẹ và giúp bảo trì cực nhanh.' },
      { id: 'C', text: 'Chặn Developer xem mã màu HEX.', explanation: 'Sai — Dev Mode hiển thị cả tên token Semantic lẫn mã HEX.' },
      { id: 'D', text: 'Chỉ dùng được cho font Serif.', explanation: 'Sai — Dùng cho mọi màu nền, chữ, viền, trạng thái.' },
    ],
    correctId: 'A',
  },
  {
    id: 'fgq-12', conceptTag: 'Ch.11 Prototyping',
    question: 'Thời lượng chuyển cảnh (Duration) và đường cong gia tốc (Easing) nào được Chương 11.3 khuyên dùng làm mặc định cho phần tử đi vào màn hình?',
    options: [
      { id: 'A', text: '300ms với Ease Out (vào nhanh rồi hãm mượt tự nhiên; tránh Linear cứng và tránh >500ms chậm chạp).', explanation: 'Chính xác! Ngược lại Ease In phù hợp cho phần tử rời khỏi màn hình.' },
      { id: 'B', text: '1200ms với Linear', explanation: 'Sai — Vừa quá chậm vừa cứng như máy móc.' },
      { id: 'C', text: '20ms Instant', explanation: 'Sai — Quá đột ngột cho chuyển cảnh cần cảm giác không gian.' },
      { id: 'D', text: '3000ms với Bounce', explanation: 'Sai — Chậm đến mức gây ức chế cho người dùng.' },
    ],
    correctId: 'A',
  },
  {
    id: 'fgq-13', conceptTag: 'Ch.12 Smart Animate',
    question: 'Điều kiện kỹ thuật BẮT BUỘC để Smart Animate (Mục 12.1) nội suy mượt một thẻ phóng to giữa 2 Frame là gì?',
    options: [
      { id: 'A', text: 'Tên layer và cấu trúc phân cấp ở cả 2 Frame phải khớp nhau chính xác 100% (nếu lệch tên sẽ rơi về Dissolve).', explanation: 'Chính xác! Ví dụ phải cùng đặt `CardContainer`, không được đặt `CardContainer` và `ExpandedCard`.' },
      { id: 'B', text: 'Hai Frame phải khác kích thước hoàn toàn.', explanation: 'Sai — Cùng kích thước thiết bị vẫn Smart Animate bình thường.' },
      { id: 'C', text: 'Phải Flatten toàn bộ hình trước khi nối dây.', explanation: 'Sai — Không cần Flatten.' },
      { id: 'D', text: 'Chỉ hoạt động với màu trắng đen.', explanation: 'Sai — Nội suy được cả màu sắc, kích thước, vị trí, góc xoay, opacity.' },
    ],
    correctId: 'A',
  },
  {
    id: 'fgq-14', conceptTag: 'Ch.12 Variables Logic',
    question: 'Trong Figma Variables (Mục 12.4), để xây logic "Nếu `CartItemCount > 0` thì mở Checkout, ngược lại mở Overlay Giỏ hàng trống", ta cần kiểu biến nào?',
    options: [
      { id: 'A', text: 'Number Variable kết hợp Set Variable (+1/-1) và Conditional Interaction.', explanation: 'Chính xác! 4 kiểu biến trong Figma là Boolean, Number, String và Color.' },
      { id: 'B', text: 'Grid Style', explanation: 'Sai — Grid Style chỉ lưu bố cục cột/hàng.' },
      { id: 'C', text: 'Blend Mode Multiply', explanation: 'Sai — Blend Mode chỉ pha trộn màu sắc.' },
      { id: 'D', text: 'Shadow/High Effect Style', explanation: 'Sai — Không liên quan đến logic điều kiện.' },
    ],
    correctId: 'A',
  },
  {
    id: 'fgq-15', conceptTag: 'Ch.13 Version History',
    question: 'Khi bạn bấm "Restore This Version" để khôi phục một bản cũ trong Version History (Mục 13.4), điều gì xảy ra với công việc hiện tại?',
    options: [
      { id: 'A', text: 'Figma tự động lưu trạng thái hiện tại thành một version mới trước khi khôi phục, nên không bao giờ bị mất dữ liệu.', explanation: 'Chính xác! Version History là lưới an toàn tuyệt đối cho cả cá nhân lẫn đội nhóm.' },
      { id: 'B', text: 'Công việc hiện tại bị xóa vĩnh viễn không thể lấy lại.', explanation: 'Sai — Figma luôn bảo toàn lịch sử an toàn.' },
      { id: 'C', text: 'Toàn bộ comment của nhóm bị xóa sạch.', explanation: 'Sai — Không làm mất lịch sử nhóm.' },
      { id: 'D', text: 'File bị chuyển về chế độ chỉ xem.', explanation: 'Sai — Bạn vẫn chỉnh sửa tiếp bình thường.' },
    ],
    correctId: 'A',
  },
  {
    id: 'fgq-16', conceptTag: 'Ch.14 Exporting',
    question: 'Định dạng xuất tài nguyên (Export — Mục 14.3) nào là lựa chọn TỐI ƯU NHẤT cho bộ Icon và Logo khi bàn giao cho Developer?',
    options: [
      { id: 'A', text: 'SVG (vector toán học sắc nét ở mọi kích thước & nhẹ)', explanation: 'Chính xác! Dùng PNG (2x/3x) cho đồ họa phức tạp cần nền trong suốt và JPG cho ảnh chụp lớn.' },
      { id: 'B', text: 'JPG 1x', explanation: 'Sai — JPG không có nền trong suốt và bị vỡ mờ trên màn hình Retina.' },
      { id: 'C', text: 'PDF nhiều trang', explanation: 'Sai — PDF dùng cho in ấn/tài liệu, không nhúng trực tiếp làm icon web.' },
      { id: 'D', text: 'BMP không nén', explanation: 'Sai — Dung lượng cực nặng và không phù hợp web/app.' },
    ],
    correctId: 'A',
  },
  {
    id: 'fgq-17', conceptTag: 'Ch.14 Annotations',
    question: 'Khi viết Design Annotations bàn giao cho Developer (Mục 14.4), bạn NÊN ghi chú nội dung nào?',
    options: [
      { id: 'A', text: 'Các hành vi không thấy trên ảnh tĩnh: sticky scroll, cắt tên >20 ký tự bằng `...`, min/max item, WCAG 4.5:1, animation 300ms và phụ thuộc API.', explanation: 'Chính xác! Không cần ghi lại kích thước/màu sắc vì Dev đã xem trực tiếp trong Inspect Tab.' },
      { id: 'B', text: 'Ghi tay lại toàn bộ mã HEX và chiều rộng từng nút bấm.', explanation: 'Sai — Lãng phí thời gian vì Inspect Mode đã tự sinh CSS chính xác.' },
      { id: 'C', text: 'Viết lời khen giao diện đẹp.', explanation: 'Sai — Không giúp ích cho việc lập trình.' },
      { id: 'D', text: 'Không cần ghi chú gì cả.', explanation: 'Sai — Thiếu annotations khiến Dev phải tự đoán edge cases và hành vi động.' },
    ],
    correctId: 'A',
  },
  {
    id: 'fgq-18', conceptTag: 'Ch.15 Polish',
    question: 'Trong Project 1 (Finio — Mục 15.5), phím tắt nào giúp đo nhanh khoảng cách (spacing) giữa phần tử đang chọn và các phần tử xung quanh?',
    options: [
      { id: 'A', text: 'Giữ phím Option (Mac) / Alt (Windows) và rê chuột sang các phần tử lân cận.', explanation: 'Chính xác! Còn giữ Cmd/Ctrl + click giúp chọn nhanh phần tử lồng sâu kiểm tra tọa độ tránh pixel lẻ.' },
      { id: 'B', text: 'Nhấn phím R', explanation: 'Sai — R là Rectangle Tool.' },
      { id: 'C', text: 'Nhấn Shift + 1', explanation: 'Sai — Shift + 1 là Zoom to Fit All.' },
      { id: 'D', text: 'Nhấn Cmd/Ctrl + E', explanation: 'Sai — Cmd/Ctrl + E là Flatten Shapes.' },
    ],
    correctId: 'A',
  },
  {
    id: 'fgq-19', conceptTag: 'Ch.18 Serene Onboarding',
    question: 'Trong Project 4 (Serene — Mục 18.3), tại sao màn hình `06-Notifications` dùng kiểu "soft ask" và màn `07-PlanReveal` đặt TRƯỚC `08-Trial`?',
    options: [
      { id: 'A', text: 'Không chặn người dùng nếu họ chọn "Maybe later", đồng thời chứng minh giá trị cá nhân hóa trước khi mời đăng ký dùng thử trả phí.', explanation: 'Chính xác! Tạo cảm giác được chăm sóc thay vì bị ép điền biểu mẫu.' },
      { id: 'B', text: 'Để ép người dùng bắt buộc bật thông báo mới được dùng app.', explanation: 'Sai — Cả 2 nút "Allow" và "Maybe later" đều dẫn mượt tới `07-PlanReveal`.' },
      { id: 'C', text: 'Để tiết kiệm 1 màn hình.', explanation: 'Sai — Đây là chiến lược tâm lý onboarding tăng chuyển đổi tự nhiên.' },
      { id: 'D', text: 'Vì Figma không nối được nút quay lại.', explanation: 'Sai — Màn 03–09 đều có nút Back đầy đủ.' },
    ],
    correctId: 'A',
  },
  {
    id: 'fgq-20', conceptTag: 'Ch.19–20 Career & Plugins',
    question: 'Theo Chương 20.1, một Portfolio UI/UX thuyết phục nhất cho người mới nên có cấu trúc như thế nào?',
    options: [
      { id: 'A', text: '3–5 case studies có chiều sâu (Problem → Constraints → Process → Final Design → Outcome), trình bày trung thực các dự án tự học.', explanation: 'Chính xác! Nhà tuyển dụng muốn thấy tư duy giải quyết vấn đề, không chỉ 10 bức ảnh UI rời rạc.' },
      { id: 'B', text: '15 ảnh màn hình đẹp copy từ template cộng đồng không cần chữ giải thích.', explanation: 'Sai — Thiếu quy trình và không chứng minh được năng lực giải quyết vấn đề.' },
      { id: 'C', text: 'Chỉ gửi CV chữ 3 trang, không cần Portfolio.', explanation: 'Sai — Sách khẳng định Portfolio quan trọng hơn cả CV và bằng cấp.' },
      { id: 'D', text: 'Giấu việc dự án là bài tự học và nhận vơ là dự án khách hàng lớn.', explanation: 'Sai — Luôn trung thực gắn nhãn learning/self-initiated project.' },
    ],
    correctId: 'A',
  },
];
