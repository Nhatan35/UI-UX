import type { ChecklistItem } from '../types/curriculum';

export const PRODUCTION_CHECKLIST: ChecklistItem[] = [
  // Group 1: UX Strategy & HCD (Ch.1-2)
  { id: 'ck-1', group: '1. Chiến lược UX & Nghiên cứu (Ch.1–2)', chapterId: 1, priority: 'P0', title: 'Mục tiêu chính của trang rõ ràng trong 5 giây đầu', description: 'Người dùng mới mở trang biết ngay sản phẩm làm gì và bước tiếp theo cần bấm vào đâu.' },
  { id: 'ck-2', group: '1. Chiến lược UX & Nghiên cứu (Ch.1–2)', chapterId: 2, priority: 'P0', title: 'Giải quyết đúng Problem Statement từ người dùng thật', description: 'Tính năng xuất phát từ pain point xác thực thay vì giả định chủ quan.' },
  { id: 'ck-3', group: '1. Chiến lược UX & Nghiên cứu (Ch.1–2)', chapterId: 1, priority: 'P1', title: 'Có chỉ số đo lường UX rõ ràng (HEART / Task Success)', description: 'Định nghĩa sẵn thước đo thành công trước khi phát hành.' },
  { id: 'ck-4', group: '1. Chiến lược UX & Nghiên cứu (Ch.1–2)', chapterId: 2, priority: 'P1', title: 'Đã test nguyên mẫu với ít nhất 5 người dùng mục tiêu', description: 'Phát hiện sớm ~85% lỗi khả dụng nghiêm trọng trước khi code toàn bộ.' },
  { id: 'ck-5', group: '1. Chiến lược UX & Nghiên cứu (Ch.1–2)', chapterId: 2, priority: 'P1', title: 'Hành trình người dùng (Journey) không có bước thừa ép buộc', description: 'Không bắt đăng ký tài khoản sớm khi người dùng chỉ muốn xem trước sản phẩm.' },

  // Group 2: Psychology & Cognitive Load (Ch.3)
  { id: 'ck-6', group: '2. Tâm lý học & Tải nhận thức (Ch.3)', chapterId: 3, priority: 'P0', title: 'Áp dụng Gestalt Proximity cho mọi nhóm nhãn – nội dung', description: 'Khoảng cách trong nhóm luôn nhỏ hơn khoảng cách giữa các nhóm khác nhau.' },
  { id: 'ck-7', group: '2. Tâm lý học & Tải nhận thức (Ch.3)', chapterId: 3, priority: 'P0', title: 'Giới hạn số lựa chọn cùng cấp theo Hick’s Law', description: 'Menu chính tối đa 5–7 mục; bảng giá có làm nổi bật gói khuyên dùng.' },
  { id: 'ck-8', group: '2. Tâm lý học & Tải nhận thức (Ch.3)', chapterId: 3, priority: 'P0', title: 'Chia nhóm thông tin dài theo Miller’s Law (Chunking)', description: 'Số thẻ, số điện thoại, form nhiều bước được tách thành các cụm dễ quét.' },
  { id: 'ck-9', group: '2. Tâm lý học & Tải nhận thức (Ch.3)', chapterId: 3, priority: 'P1', title: 'Tôn trọng quy ước quen thuộc (Jakob’s Law)', description: 'Logo dẫn về trang chủ, icon tìm kiếm/giỏ hàng ở vị trí quen thuộc.' },
  { id: 'ck-10', group: '2. Tâm lý học & Tải nhận thức (Ch.3)', chapterId: 3, priority: 'P1', title: 'Có chỉ báo tiến độ cho tác vụ nhiều bước (Zeigarnik)', description: 'Hiển thị "Bước 2/4" hoặc thanh tiến độ để người dùng biết còn bao xa.' },

  // Group 3: Information Architecture (Ch.4)
  { id: 'ck-11', group: '3. Kiến trúc Thông tin — IA (Ch.4)', chapterId: 4, priority: 'P0', title: 'Nhãn điều hướng (Labeling) dùng ngôn ngữ của người dùng', description: 'Tránh từ lóng nội bộ/kỹ thuật; nhãn ngắn gọn, không trùng lặp ý nghĩa.' },
  { id: 'ck-12', group: '3. Kiến trúc Thông tin — IA (Ch.4)', chapterId: 4, priority: 'P0', title: 'Độ sâu điều hướng không vượt quá 3 tầng chính', description: 'Người dùng luôn biết mình đang ở đâu (Active state / Breadcrumbs).' },
  { id: 'ck-13', group: '3. Kiến trúc Thông tin — IA (Ch.4)', chapterId: 4, priority: 'P1', title: 'Tìm kiếm có gợi ý (Autocomplete) & xử lý không có kết quả', description: 'Trạng thái 0 kết quả gợi ý từ khóa thay thế thay vì trang trắng.' },
  { id: 'ck-14', group: '3. Kiến trúc Thông tin — IA (Ch.4)', chapterId: 4, priority: 'P1', title: 'Cấu trúc URL/Tiêu đề trang phản ánh đúng vị trí trong Sitemap', description: 'Bấm F5 hoặc chia sẻ đường link vẫn quay đúng ngữ cảnh đang xem.' },
  { id: 'ck-15', group: '3. Kiến trúc Thông tin — IA (Ch.4)', chapterId: 4, priority: 'P1', title: 'Đã kiểm chứng bằng Card Sorting hoặc Tree Testing', description: 'Phân loại danh mục khớp với Mental Model của đa số người dùng.' },

  // Group 4: Interaction Design & Heuristics (Ch.5)
  { id: 'ck-16', group: '4. Thiết kế Tương tác & Heuristics (Ch.5)', chapterId: 5, priority: 'P0', title: 'Mọi hành động đều có phản hồi tức thì (System Status)', description: 'Nút bấm có trạng thái loading/disabled khi đang gửi, toast thông báo kết quả.' },
  { id: 'ck-17', group: '4. Thiết kế Tương tác & Heuristics (Ch.5)', chapterId: 5, priority: 'P0', title: 'Có cơ chế Undo hoặc xác nhận trước hành động phá hủy', description: 'Xóa dữ liệu quan trọng luôn có hộp thoại xác nhận rõ hậu quả hoặc nút Hoàn tác.' },
  { id: 'ck-18', group: '4. Thiết kế Tương tác & Heuristics (Ch.5)', chapterId: 5, priority: 'P0', title: 'Form có Inline Validation & thông báo lỗi chỉ rõ cách sửa', description: 'Không báo chung chung "Lỗi nhập liệu"; chỉ rõ trường sai và định dạng đúng.' },
  { id: 'ck-19', group: '4. Thiết kế Tương tác & Heuristics (Ch.5)', chapterId: 5, priority: 'P0', title: 'Đầy đủ 5 trạng thái màn hình (Ideal/Loading/Empty/Partial/Error)', description: 'Empty state có hướng dẫn & CTA; Error state có nút Thử lại rõ ràng.' },
  { id: 'ck-20', group: '4. Thiết kế Tương tác & Heuristics (Ch.5)', chapterId: 5, priority: 'P0', title: 'Touch Target trên di động tối thiểu 44×44px (Fitts’s Law)', description: 'Các nút nằm gần nhau có khoảng hở ≥ 8px tránh bấm nhầm.' },

  // Group 5: Visual Design & Branding (Ch.6)
  { id: 'ck-21', group: '5. Thiết kế Thị giác & Thương hiệu (Ch.6)', chapterId: 6, priority: 'P0', title: 'Phân cấp thị giác (Visual Hierarchy) rõ 3 tầng (Chính–Phụ–Bổ trợ)', description: 'Mỗi màn hình chỉ có 1 Primary CTA nổi bật nhất.' },
  { id: 'ck-22', group: '5. Thiết kế Thị giác & Thương hiệu (Ch.6)', chapterId: 6, priority: 'P0', title: 'Độ dài dòng văn bản nằm trong 50–75ch, line-height 1.5–1.75', description: 'Đảm bảo khả năng đọc lướt thoải mái, không bị trải dài hết màn hình rộng.' },
  { id: 'ck-23', group: '5. Thiết kế Thị giác & Thương hiệu (Ch.6)', chapterId: 6, priority: 'P1', title: 'Tuân thủ bảng màu 60-30-10 & thống nhất Design Tokens', description: 'Không dùng màu sắc tùy tiện; màu ngữ nghĩa (đỏ/xanh/vàng) nhất quán toàn app.' },
  { id: 'ck-24', group: '5. Thiết kế Thị giác & Thương hiệu (Ch.6)', chapterId: 6, priority: 'P1', title: 'Khoảng cách tuân thủ hệ lưới 8pt Grid & căn thẳng hàng (Alignment)', description: 'Mọi phần tử thẳng trục, có đủ Whitespace để bố cục thoáng.' },
  { id: 'ck-25', group: '5. Thiết kế Thị giác & Thương hiệu (Ch.6)', chapterId: 6, priority: 'P1', title: 'Đầy đủ 5 trạng thái component (Default/Hover/Active/Focus/Disabled)', description: 'Bộ icon thống nhất phong cách (stroke weight, bo góc, kích thước).' },

  // Group 6: Accessibility & Inclusion (Ch.7)
  { id: 'ck-26', group: '6. Accessibility — WCAG 2.2 (Ch.7)', chapterId: 7, priority: 'P0', title: 'Độ tương phản chữ thường ≥ 4.5:1 và chữ lớn/icon ≥ 3.0:1', description: 'Kiểm tra đạt WCAG AA trên cả chế độ Sáng (Light) và Tối (Dark).' },
  { id: 'ck-27', group: '6. Accessibility — WCAG 2.2 (Ch.7)', chapterId: 7, priority: 'P0', title: 'Điều hướng hoàn toàn bằng bàn phím (Tab / Shift+Tab / Enter / Esc)', description: 'Viền focus-visible hiển thị rõ ràng, không bao giờ bị bẫy bàn phím.' },
  { id: 'ck-28', group: '6. Accessibility — WCAG 2.2 (Ch.7)', chapterId: 7, priority: 'P0', title: 'Mọi ô input đều có <label> gắn kết tường minh (không chỉ dùng placeholder)', description: 'Placeholder biến mất khi gõ nên không thể thay thế nhãn cố định.' },
  { id: 'ck-29', group: '6. Accessibility — WCAG 2.2 (Ch.7)', chapterId: 7, priority: 'P0', title: 'Không chỉ dùng màu sắc để phân biệt lỗi hoặc trạng thái', description: 'Luôn kết hợp màu + icon + chữ để người mù màu vẫn nhận diện chính xác.' },
  { id: 'ck-30', group: '6. Accessibility — WCAG 2.2 (Ch.7)', chapterId: 7, priority: 'P1', title: 'Ảnh có alt text có nghĩa, dùng đúng HTML ngữ nghĩa & ARIA Landmarks', description: 'Heading theo thứ tự H1 → H2 → H3, nút bấm dùng <button> thay vì <div>.' },

  // Group 7: UX Ethics & Modern Readiness (Ch.7)
  { id: 'ck-31', group: '7. Đạo đức UX & Sẵn sàng Hiện đại (Ch.7)', chapterId: 7, priority: 'P0', title: 'Không có Dark Patterns (Confirmshaming, Hidden Costs, Pre-checked opt-in)', description: 'Chi phí, điều khoản và nút từ chối trình bày trung thực, ngang hàng.' },
  { id: 'ck-32', group: '7. Đạo đức UX & Sẵn sàng Hiện đại (Ch.7)', chapterId: 7, priority: 'P0', title: 'Hủy gói / Xóa tài khoản dễ ngang bằng lúc đăng ký', description: 'Loại bỏ hoàn toàn bẫy Roach Motel để xây dựng niềm tin thương hiệu dài hạn.' },
  { id: 'ck-33', group: '7. Đạo đức UX & Sẵn sàng Hiện đại (Ch.7)', chapterId: 7, priority: 'P1', title: 'Tính năng AI (nếu có) minh bạch nguồn & cho phép người dùng chỉnh sửa', description: 'Đảm bảo Human-in-the-loop và xử lý an toàn khi AI trả kết quả chưa chính xác.' },
  { id: 'ck-34', group: '7. Đạo đức UX & Sẵn sàng Hiện đại (Ch.7)', chapterId: 7, priority: 'P1', title: 'Responsive mượt ở 3 mốc 375px (Mobile) / 768px (Tablet) / 1440px (Desktop)', description: 'Không bị tràn ngang (horizontal overflow) hoặc che mất nút hành động.' },
  { id: 'ck-35', group: '7. Đạo đức UX & Sẵn sàng Hiện đại (Ch.7)', chapterId: 7, priority: 'P1', title: 'Tôn trọng quyền riêng tư & giải thích rõ lý do xin quyền thiết bị', description: 'Chỉ xin quyền vị trí/thông báo đúng thời điểm cần thiết kèm lợi ích rõ ràng.' },
];
