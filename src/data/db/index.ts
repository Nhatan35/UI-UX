import { DB_CHAPTERS_PART1 } from './chaptersPart1';
import { DB_CHAPTERS_PART2 } from './chaptersPart2';
import { DB_CHAPTERS_PART3 } from './chaptersPart3';
import type { DbChapter } from '../../types/curriculum';

export { DB_REFERENCE_ERDS } from './erds';
export {
  DB_CASESTUDY_STAGES,
  DB_CAPSTONE_TEMPLATES,
  DB_PRODUCTION_CHECKLIST,
  type DbCaseStudyStage,
  type DbCapstoneTemplate,
} from './casestudy';
export { DB_QUIZ } from './quiz';

export const DB_CHAPTERS: DbChapter[] = [
  ...DB_CHAPTERS_PART1,
  ...DB_CHAPTERS_PART2,
  ...DB_CHAPTERS_PART3,
];

export const DB_PARTS = [
  { partNumber: 1, title: 'Part I: Approaching Modeling', chapters: [1, 2, 3] },
  { partNumber: 2, title: 'Part II: Designing Models & SQL', chapters: [4, 5, 6, 7, 8] },
  { partNumber: 3, title: 'Part III: Case Study (OLTP & DW)', chapters: [9, 10, 11, 12] },
  { partNumber: 4, title: 'Part IV: Advanced & Hardware', chapters: [13] },
];

export interface DbLabMeta {
  id: number;
  title: string;
  chapterRef: string;
  summary: string;
}

export const DB_LABS: DbLabMeta[] = [
  {
    id: 1,
    title: 'DB Lab 1: Workload Classifier & Paper Trail Extractor',
    chapterRef: 'Ch. 1, 2 & 9',
    summary: 'Phân loại 8 kiến trúc DB, khám nghiệm hóa đơn Invoice z0061843 & phân bổ Business Rules (DB vs. App Code).',
  },
  {
    id: 2,
    title: 'DB Lab 2: Crow’s Foot ERD & Referential Integrity Torture Lab',
    chapterRef: 'Ch. 3 & 10',
    summary: 'Tùy chỉnh Cardinality/Optionality/Identifying, giải quyết M:N và test lỗi Insert/Delete/Cascade RI trực tiếp.',
  },
  {
    id: 3,
    title: 'DB Lab 3: Normalization Workbench (0NF → 3NF & Beyond)',
    chapterRef: 'Ch. 4',
    summary: 'Gặp 3 Anomalies trên Sales 0NF, từng bước chuẩn hóa 1NF→2NF→3NF và kiểm chứng phép nối 5NF.',
  },
  {
    id: 4,
    title: 'DB Lab 4: Mini SQL Live Runner, 6 Joins & Transactions',
    chapterRef: 'Ch. 5',
    summary: 'Gõ & chạy SQL thật trên 7 bảng Online Bookstore, 8 bài tập Ch.5, 6 kiểu Join và COMMIT vs. ROLLBACK.',
  },
  {
    id: 5,
    title: 'DB Lab 5: Denormalization & Music Band 10→3 Benchmark',
    chapterRef: 'Ch. 6 & 10',
    summary: 'Gộp Music Band 10→3 bảng 2NF, sửa BCNF Join 8→3 bảng và giảm thời gian phản hồi từ 30s xuống <0.5s.',
  },
  {
    id: 6,
    title: 'DB Lab 6: Star Schema vs. Snowflake & Fact/Dim Designer',
    chapterRef: 'Ch. 7 & 11',
    summary: 'Lọc Fact Measures chuẩn, tính tích Đề-các 10¹⁵ vs. 10¹² và bật Materialized View + Query Rewrite.',
  },
  {
    id: 7,
    title: 'DB Lab 7: SQL Tuning, BTree/Bitmap & Left-Prefix Simulator',
    chapterRef: 'Ch. 8 & 13',
    summary: 'So sánh BTree vs. Bitmap, test thứ tự cột Composite Index và sửa 4 câu SQL chậm kinh điển.',
  },
  {
    id: 8,
    title: 'DB Lab 8: Datatypes, Proxy Bid, Partitioning & Hardware Lab',
    chapterRef: 'Ch. 11–13',
    summary: 'So sánh DECIMAL vs. FLOAT, mô phỏng VERIFY_BID + PROXY_BID, Partition List/Range & chọn RAID/Standby.',
  },
];

export function getDbChapterById(id: number): DbChapter | undefined {
  return DB_CHAPTERS.find((c) => c.id === id);
}
