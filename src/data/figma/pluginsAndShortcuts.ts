import type { FigmaShortcut } from '../../types/curriculum';

export interface FigmaPluginInfo {
  id: string;
  name: string;
  category: 'Assets' | 'Systems & Handoff' | 'Accessibility' | 'Workflow';
  description: string;
  whenToUse: string;
}

export const FIGMA_PLUGINS: FigmaPluginInfo[] = [
  { id: 'pl-unsplash', name: 'Unsplash', category: 'Assets', description: 'Chèn trực tiếp hơn 3 triệu ảnh chụp độ phân giải cao miễn phí vào bất kỳ frame/shape nào.', whenToUse: 'Hero section, ảnh thẻ sản phẩm, avatar người dùng.' },
  { id: 'pl-iconify', name: 'Iconify', category: 'Assets', description: 'Hơn 200.000 icon từ 150+ thư viện mã nguồn mở (Lucide, Material, Phosphor...) chèn dạng SVG chỉnh sửa được.', whenToUse: 'Mọi dự án UI cần bộ icon đồng bộ sắc nét.' },
  { id: 'pl-tokens', name: 'Figma Tokens / Variables Studio', category: 'Systems & Handoff', description: 'Quản lý Design Tokens dưới dạng JSON có cấu trúc để đồng bộ hai chiều với mã nguồn Developer.', whenToUse: 'Dự án có Design System lớn, đa thương hiệu hoặc Dark/Light mode.' },
  { id: 'pl-stark', name: 'Stark', category: 'Accessibility', description: 'Đo độ tương phản WCAG, mô phỏng các dạng mù màu, chú thích thứ tự Focus Order và kiểm tra phóng to 200%.', whenToUse: 'Kiểm định Accessibility ngay từ bước thiết kế (Shift-Left).' },
  { id: 'pl-contentreel', name: 'Content Reel', category: 'Assets', description: 'Điền nhanh dữ liệu thực tế (tên, email, SĐT, chức danh, mô tả) thay thế hoàn toàn Lorem ipsum.', whenToUse: 'Kiểm tra độ dài chữ thực tế trong thẻ, bảng dữ liệu và form.' },
  { id: 'pl-noise', name: 'Noise and Texture', category: 'Assets', description: 'Tạo lớp phủ hạt nhiễu (grain/noise overlay) mang lại chiều sâu tinh tế cho bề mặt phẳng.', whenToUse: 'Card tài chính Dark Mode (Finio), hero gradient hiện đại.' },
  { id: 'pl-autoflow', name: 'Auto Flow', category: 'Workflow', description: 'Tự động vẽ mũi tên cong kết nối các frame trên canvas.', whenToUse: 'Tạo Flow Map, User Journey và tài liệu luồng màn hình.' },
  { id: 'pl-minimap', name: 'Minimap', category: 'Workflow', description: 'Hiển thị bản đồ thu nhỏ ở góc màn hình giúp nhảy nhanh trong các file khổng lồ.', whenToUse: 'File Design System (Orbit UI) hoặc app trên 30 màn hình.' },
];

export const FREE_ICON_LIBRARIES = [
  { name: 'Material Symbols', count: '3.000+ icons', note: 'Chuẩn Google Material, hỗ trợ biến thiên nét & fill.' },
  { name: 'Heroicons', count: '200+ icons', note: 'Từ đội ngũ Tailwind CSS — cực sạch cho web app.' },
  { name: 'Phosphor Icons', count: '7.000+ icons', note: '6 độ đậm (Thin, Light, Regular, Bold, Fill, Duotone).' },
  { name: 'Feather Icons', count: '~300 icons', note: 'Nét mảnh tối giản, rất nhẹ và tinh tế.' },
  { name: 'Lucide Icons', count: '1.500+ icons', note: 'Nhánh mở rộng của Feather — cực phổ biến trong React/Web.' },
];

export const ALL_FIGMA_SHORTCUTS: (FigmaShortcut & { id: string; keyCode: string; requireShift?: boolean; requireMod?: boolean; requireAlt?: boolean })[] = [
  { id: 'sc-frame', action: 'Frame Tool (Tạo khung màn hình)', mac: 'F', win: 'F', keyCode: 'f' },
  { id: 'sc-rect', action: 'Rectangle Tool (Vẽ hình chữ nhật)', mac: 'R', win: 'R', keyCode: 'r' },
  { id: 'sc-ellipse', action: 'Ellipse Tool (Vẽ hình tròn/elip)', mac: 'O', win: 'O', keyCode: 'o' },
  { id: 'sc-line', action: 'Line Tool (Vẽ đường thẳng)', mac: 'L', win: 'L', keyCode: 'l' },
  { id: 'sc-pen', action: 'Pen Tool (Vẽ vector tự do)', mac: 'P', win: 'P', keyCode: 'p' },
  { id: 'sc-text', action: 'Text Tool (Thêm văn bản)', mac: 'T', win: 'T', keyCode: 't' },
  { id: 'sc-comment', action: 'Comment Mode (Ghim nhận xét)', mac: 'C', win: 'C', keyCode: 'c' },
  { id: 'sc-autolayout', action: 'Auto Layout (Bố cục Flexbox tự động)', mac: 'Shift + A', win: 'Shift + A', keyCode: 'a', requireShift: true },
  { id: 'sc-zoomfit', action: 'Zoom to Fit All (Thu gọn thấy toàn bộ)', mac: 'Shift + 1', win: 'Shift + 1', keyCode: '1', requireShift: true },
  { id: 'sc-component', action: 'Create Component (Tạo thành phần tái sử dụng)', mac: 'Cmd + Option + K', win: 'Ctrl + Alt + K', keyCode: 'k', requireMod: true, requireAlt: true },
  { id: 'sc-flatten', action: 'Flatten Shapes (Gộp path vector)', mac: 'Cmd + E', win: 'Ctrl + E', keyCode: 'e', requireMod: true },
  { id: 'sc-mask', action: 'Use as Mask (Tạo mặt nạ hình ảnh)', mac: 'Cmd + Option + M', win: 'Ctrl + Alt + M', keyCode: 'm', requireMod: true, requireAlt: true },
  { id: 'sc-grid', action: 'Toggle Layout Grids (Ẩn/hiện lưới)', mac: 'Cmd + Shift + 4', win: 'Ctrl + Shift + 4', keyCode: '4', requireMod: true, requireShift: true },
  { id: 'sc-image', action: 'Place Image (Chèn nhiều ảnh)', mac: 'Shift + Cmd + K', win: 'Shift + Ctrl + K', keyCode: 'k', requireMod: true, requireShift: true },
  { id: 'sc-scale', action: 'Scale Tool (Co giãn giữ nguyên tỷ lệ chữ/nét)', mac: 'K', win: 'K', keyCode: 'k' },
  { id: 'sc-zoomsel', action: 'Zoom to Selection (Phóng sát vùng đang chọn)', mac: 'Shift + 2', win: 'Shift + 2', keyCode: '2', requireShift: true },
];
