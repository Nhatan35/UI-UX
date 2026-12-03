import type { Ux101Group } from '../../types/curriculum';

export const UX101_GROUPS: Ux101Group[] = [
  { id: 'ux-field', order: 1, title: 'UX Field', vietnameseTitle: 'Tư duy & Chiến lược Nghề UX', rangeLabel: '#01–#07', summary: 'Thấu cảm, khách quan, chiến lược làm UX trong doanh nghiệp, Agile đơn giản vs. phức tạp cho chuyên gia, A/B testing và kiểm thử 5 người dùng thật.', recommendedLabId: 1 },
  { id: 'typography', order: 2, title: 'Typography', vietnameseTitle: 'Nghệ thuật Chữ & System Fonts', rangeLabel: '#08–#11', summary: 'Giới hạn 2 họ chữ, tận dụng System Font Stack tránh FOUT, phân cấp 2–3 cỡ chữ và chuẩn 16px / line-height 1.5.', recommendedLabId: 1 },
  { id: 'controls', order: 3, title: 'Controls', vietnameseTitle: 'Các Thành phần Điều khiển UI', rangeLabel: '#12–#22', summary: 'Dấu ba chấm (…), affordance, Fitts’s Law, toàn bộ nút bấm được, Slider vs. Numeric Input, Undo cho "ohnosecond" và tối ưu Mobile.', recommendedLabId: 2 },
  { id: 'content', order: 4, title: 'Content', vietnameseTitle: 'Trình bày Nội dung & Bảng tin', rangeLabel: '#23–#28', summary: 'Infinite Scroll chỉ cho feed, Pagination cho danh sách hữu hạn, Cookie 1-click, Empty States dẫn hướng và mẹo mở đầu dễ tắt.', recommendedLabId: 3 },
  { id: 'navigation', order: 5, title: 'Navigation', vietnameseTitle: 'Điều hướng & Phân loại Cài đặt', rangeLabel: '#29–#33', summary: 'Tránh giấu vào Hamburger menu, làm link trông giống link, chia nhóm theo Miller 7±2, Settings theo JTBD và lặp menu ở Footer.', recommendedLabId: 3 },
  { id: 'iconography', order: 6, title: 'Iconography', vietnameseTitle: 'Biểu tượng & Nhãn chữ', rangeLabel: '#34–#38', summary: 'Nhất quán bộ icon, bỏ icon lỗi thời (đĩa mềm), không gán nghĩa mới cho icon cũ, không vẽ chữ trong icon và luôn kèm nhãn chữ.', recommendedLabId: 4 },
  { id: 'input', order: 7, title: 'Input', vietnameseTitle: 'Nhập liệu, Mật khẩu & Chatbot', rangeLabel: '#39–#49', summary: 'Native input, Show Password, cho phép Paste mật khẩu, đừng tự regex email, chống xóa form, tránh element shunt, không phân biệt hoa–thường và người thật thay Chatbot.', recommendedLabId: 5 },
  { id: 'forms', order: 8, title: 'Forms', vietnameseTitle: 'Biểu mẫu & Xác thực Dữ liệu', rangeLabel: '#50–#54', summary: 'Form tốt = sản phẩm tốt, inline validation tức thì, chỉ đích danh ô lỗi (WCAG G85), chấp nhận định dạng tự do và chọn đúng control HTML5.', recommendedLabId: 5 },
  { id: 'user-data', order: 9, title: 'User Data', vietnameseTitle: 'SĐT, Ngày, Thẻ, Tiền tệ & Ảnh', rangeLabel: '#55–#60', summary: 'Nhập SĐT tự do, ngày sinh thông minh, thẻ thanh toán tối giản (Stripe), mã bưu chính, không tự chèn .00 tiền tệ và tải ảnh hỗ trợ HEIC/WebP.', recommendedLabId: 5 },
  { id: 'progress', order: 10, title: 'Progress', vietnameseTitle: 'Thanh Tiến trình & Spinner', rangeLabel: '#61–#63', summary: 'Linear Progress Bar khi biết thời lượng, hiện % số chính xác và dùng Spinner (tắt khi lỗi) cho tác vụ không xác định thời gian.', recommendedLabId: 3 },
  { id: 'accessible-design', order: 11, title: 'Accessible Design', vietnameseTitle: 'Thiết kế Tiếp cận Thực chiến', rangeLabel: '#64–#73', summary: 'Tương phản 4.5:1+, affordance cho Flat Design, tránh biểu tượng đa nghĩa, link rõ ngoài ngữ cảnh, Skip-to-content, cấm tắt zoom, Tab order và vùng chạm ngón tay.', recommendedLabId: 1 },
  { id: 'journeys-state', order: 12, title: 'Journeys and State', vietnameseTitle: 'Hành trình, Trạng thái & Bộ lọc', rangeLabel: '#74–#88', summary: 'Tắt từng thông báo, điểm đầu–cuối rõ, Breadcrumbs, chuẩn phễu TMĐT 25 năm, dấu hiệu chưa lưu, Skeleton Screen thay Splash, Favicon 16px, Create From Existing & Faceted Search.', recommendedLabId: 6 },
  { id: 'terminology', order: 13, title: 'Terminology', vietnameseTitle: 'Ngôn ngữ & Thuật ngữ Giao diện', rangeLabel: '#89–#94', summary: 'Nhất quán thuật ngữ, dùng Sign In/Sign Out thay Log In, tách rõ Đăng ký vs. Đăng nhập, chuẩn hóa Forgot password, viết như con người & dùng câu chủ động.', recommendedLabId: 4 },
  { id: 'expectations', order: 14, title: 'Expectations', vietnameseTitle: 'Đáp ứng Kỳ vọng Người dùng', rangeLabel: '#95–#100', summary: 'Kết quả tìm kiếm liên quan nhất lên đầu, chọn mặc định 80/20, Modal chỉ cho hành động chặn, phân tầng Obvious/Easy/Possible và Mobile-First mặc định.', recommendedLabId: 7 },
  { id: 'ux-philosophy', order: 15, title: 'UX Philosophy', vietnameseTitle: 'Triết lý & Đạo đức UX (#101 + Bonus)', rangeLabel: '#101 + Bonus', summary: 'Từ chối Dark Patterns & thiết kế gây nghiện (Don’t Join the Dark Side) và hướng tới sự đơn giản, tử tế (Bonus: Strive for Simplicity).', recommendedLabId: 8 },
];

export interface Ux101LabMeta {
  id: number;
  title: string;
  range: string;
  summary: string;
}

export const UX101_LABS: Ux101LabMeta[] = [
  { id: 1, title: 'UX Lab 1: Complexity, Typography & Screen Reader Link-Skim', range: '#01–#11, #64–#73', summary: 'So sánh UI thoáng vs. chuyên gia mật độ cao, System Font vs. FOUT, Flat Affordance và trình đọc link tách ngữ cảnh.' },
  { id: 2, title: 'UX Lab 2: Controls & Micro-UI Torture Test', range: '#12–#22', summary: 'Thử chọn số 86 bằng Slider vs. Numeric Input, nút dead-click vs. full button, Undo Toast "ohnosecond" & Dropdown vs. Toggle.' },
  { id: 3, title: 'UX Lab 3: Content, Navigation & Progress Lab', range: '#23–#33, #61–#63', summary: 'So sánh Infinite Scroll vs. Pagination, Empty State, Hamburger vs. Bottom Tab và Linear Progress % vs. Spinner.' },
  { id: 4, title: 'UX Lab 4: Iconography 5-Second Test & Human Copy Makeover', range: '#34–#38, #89–#94', summary: 'Thử đoán 6 icon không chữ (NN/g 5s rule) và biến 6 câu UI kiểu lập trình/bị động sang ngôn ngữ con người.' },
  { id: 5, title: 'UX Lab 5: Forms & User Data Forgiveness Lab', range: '#39–#60', summary: 'Sửa trực tiếp 7 lỗi ác mộng (chặn Paste, SĐT kiểu Mỹ, tự chèn .00 tiền tệ, xóa form khi lỗi, gợi ý gmail.con).' },
  { id: 6, title: 'UX Lab 6: Journeys, State & Faceted Search Lab', range: '#74–#88', summary: 'So sánh Vanity Splash vs. Skeleton Screen, lọc tìm kiếm đa chiều, tắt từng thông báo, dấu chưa lưu & Create From Existing.' },
  { id: 7, title: 'UX Lab 7: Modal, Defaults & Obvious/Easy/Possible Sorter', range: '#95–#100', summary: 'Phân loại 9 tính năng thật vào 3 tầng Obvious/Easy/Possible và kiểm thử quyết định dùng Modal cho hành động chặn.' },
  { id: 8, title: 'UX Lab 8: Anti-Dark-Pattern & Cookie 1-Click Ethics Lab', range: '#25, #101 + Bonus', summary: 'Trải nghiệm 4 Dark Patterns thực tế trong sách Will Grant và chuyển đổi sang thiết kế minh bạch 1-click.' },
];
