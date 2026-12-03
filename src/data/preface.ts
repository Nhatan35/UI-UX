import type { LearningPathId } from '../types/curriculum';

export interface LearningPath {
  id: LearningPathId;
  title: string;
  subtitle: string;
  duration: string;
  audience: string;
  recommendedChapters: number[];
  highlight: string;
}

export const LEARNING_PATHS: LearningPath[] = [
  {
    id: 'full',
    title: 'Toàn diện từ gốc (Ch.1 → Ch.7 + Capstone)',
    subtitle: 'Học trọn vẹn 100% giáo trình Gunikhan Sonowal theo đúng trình tự 7 chương trong sách',
    duration: '6–8 giờ học + thực hành',
    audience: 'Người mới bắt đầu, sinh viên CNTT/Thiết kế, người muốn nắm vững nền tảng bài bản',
    recommendedChapters: [1, 2, 3, 4, 5, 6, 7],
    highlight: 'Đầy đủ 39 bài học chuẩn sách gốc, 7 Phòng Lab tương tác và Dự án Capstone 5 chặng',
  },
  {
    id: 'dev-ba',
    title: 'Tối ưu UI/Product nhanh cho Dev & BA',
    subtitle: 'Tập trung vào 3 trụ cột Tâm lý học, IA, 5D IxD, Visual Design & Bộ công cụ AUI',
    duration: '3–4 giờ thực chiến',
    audience: 'Frontend/Fullstack Developer, Business Analyst, Product Manager',
    recommendedChapters: [3, 4, 5, 6, 7],
    highlight: 'Ưu tiên Gestalt, Hick/Fitts, 10 Heuristics, 8pt Grid, WCAG/ARIA & Production Checklist',
  },
  {
    id: 'interview',
    title: 'Ôn tập Phỏng vấn & Case Study',
    subtitle: 'Hệ thống hóa nhanh định luật kinh điển, bảng ánh xạ chuẩn và thực chiến audit',
    duration: '2–3 giờ cô đọng',
    audience: 'Ứng viên vị trí UI/UX Designer, Product Designer, BA muốn ôn thi/phỏng vấn',
    recommendedChapters: [1, 2, 3, 5, 7],
    highlight: 'Kết hợp Flashcards, Cheat Sheet 1 trang, 7 Case Study & Capstone 5 chặng',
  },
];

export const PREFACE_CONTENT = {
  bookTitle: 'User Interface and User Experience: Foundational Principles for Interactive Design',
  author: 'Gunikhan Sonowal (Assam Down Town University, Guwahati, India)',
  publisher: 'CRC Press / Taylor & Francis Group (First edition 2027 • A Science Publishers Book)',
  isbn: 'ISBN 978-1-041-14446-5 (hbk) • 978-1-041-20246-2 (pbk) • 978-1-003-71576-4 (ebk) • DOI: 10.1201/9781003715764',
  introParagraphs: [
    'Lời mở đầu (Preface — trang iii–iv) của Gunikhan Sonowal xuất phát từ một quan sát rất thực tế: dù thiết bị số phủ kín đời sống hàng ngày, rất nhiều sản phẩm vẫn gây khó chịu, bối rối hoặc vô tình loại trừ người dùng. Để thu hẹp khoảng cách giữa ý định của nhà thiết kế và trải nghiệm thực tế của người dùng, ta cần nhiều hơn kỹ năng công cụ — đó là sự thấu hiểu tâm lý học con người, tư duy hòa nhập và quy trình có hệ thống nhằm tạo ra những trải nghiệm "trực quan thay vì phải hướng dẫn" (intuitive rather than instructional).',
    'Cuốn sách không hứa hẹn những công thức tắt hời hợt. Thay vào đó, 7 chương sách xây dựng một hệ thống khung tư duy (thinking frameworks), nguyên tắc đánh giá (evaluation principles) và quy trình phát triển (development processes) có giá trị bền vững ngay cả khi công nghệ thay đổi — đồng thời nhấn mạnh trách nhiệm đạo đức của người làm UX trong việc xóa bỏ rào cản và trao quyền cho con người.',
  ],
  howToUseSteps: [
    {
      step: '01',
      title: 'Đọc đầy đủ 39 bài học sát 100% sách gốc',
      desc: 'Tất cả 7 chương đều được biên soạn sát từng tiểu mục (1.1 → 7.4), giữ trọn trích dẫn gốc, công thức, bảng ánh xạ và ví dụ thực tế của Gunikhan Sonowal.',
    },
    {
      step: '02',
      title: 'Trải nghiệm ngay tại 7 Phòng Lab',
      desc: 'Mỗi chương đi kèm 1 Phòng Lab tương tác (Gestalt, đo phản xạ Hick/Fitts, Card Sorting + Tree Test, soi 10 lỗi Nielsen, Design Tokens, WCAG & Color Blindness).',
    },
    {
      step: '03',
      title: 'Kiểm chứng bằng 42 câu Quiz & 7 Case Study',
      desc: 'Làm 6 câu Quiz mỗi chương (giải thích chi tiết từng phương án đúng/sai + chế độ Review Mistakes) và giải 7 tình huống thực tế.',
    },
    {
      step: '04',
      title: 'Thực chiến Capstone & Checklist 35 tiêu chí',
      desc: 'Hoàn thành Dự án Capstone 5 chặng và dùng UI/UX Production Checklist để kiểm định chính sản phẩm thật của bạn.',
    },
  ],
};
