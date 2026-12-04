import { BACKEND_CHAPTERS_PART1 } from './chaptersPart1';
import { BACKEND_CHAPTERS_PART2 } from './chaptersPart2';
import { BACKEND_CHAPTERS_PART3 } from './chaptersPart3';
import type { BackendChapter } from '../../types/curriculum';

export { BACKEND_QUIZ } from './quiz';
export * from './capstone';

export const BACKEND_CHAPTERS: BackendChapter[] = [
  ...BACKEND_CHAPTERS_PART1,
  ...BACKEND_CHAPTERS_PART2,
  ...BACKEND_CHAPTERS_PART3,
];

export interface BackendPartMeta {
  partNumber: number;
  title: string;
  chapters: number[];
}

export const BACKEND_PARTS: BackendPartMeta[] = [
  { partNumber: 1, title: 'Phần 1: Nền tảng Backend', chapters: [1, 2, 3, 4] },
  { partNumber: 2, title: 'Phần 2: Chất lượng, Bảo mật & Frameworks', chapters: [5, 6, 7, 8] },
  { partNumber: 3, title: 'Phần 3: Triển khai, Hiệu năng, System Design & Sự nghiệp', chapters: [9, 10, 11, 12] },
];

export interface BackendLabMeta {
  id: number;
  title: string;
  chapterRef: string;
  summary: string;
  skills: string[];
}

export const BACKEND_LABS: BackendLabMeta[] = [
  {
    id: 1,
    title: 'BE Lab 1: Thread Pool, HTTPS & Stateless Session Simulator',
    chapterRef: 'Ch. 1–2',
    summary:
      'Mô phỏng hàng đợi Single-Thread vs. ThreadPoolExecutor, kiểm chứng chịu lỗi Crash Node giữa Sticky Session và Stateless + Redis Cluster, và phân tách Server vs. Client Logic + HTTPS/TLS.',
    skills: ['ThreadPoolExecutor', 'HTTPS/TLS', 'Stateless Architecture', 'Redis Session Store'],
  },
  {
    id: 2,
    title: 'BE Lab 2: Remote API Picker, Polyglot DB & SQLite O(logN) Benchmark',
    chapterRef: 'Ch. 3–4',
    summary:
      'Chọn đúng giao thức API (REST/gRPC/GraphQL/SOAP) & loại CSDL (SQL/Document/Graph/S3), trực quan hóa Linear Scan O(n) vs. B-Tree Index O(logN) tới 100K dòng và thiết kế Hybrid Backup.',
    skills: ['REST/gRPC/GraphQL', 'Polyglot Persistence', 'B-Tree Indexing', 'Hybrid Backup'],
  },
  {
    id: 3,
    title: 'BE Lab 3: Test Doubles Workbench & TDD Red-Green Studio',
    chapterRef: 'Ch. 5',
    summary:
      'Ghép chuẩn 4 loại Test Doubles (Stub, Mock, Fake, Spy) & nhận diện code smell Over-mocking, phân tích điểm bão hòa Test Coverage (80–90%) và thực hành 3 bước TDD Red → Green → Refactor.',
    skills: ['Test Doubles', 'Unit Testing', 'Coverage 80–90%', 'TDD Red-Green-Refactor'],
  },
  {
    id: 4,
    title: 'BE Lab 4: NIST Password Auditor, OAuth2 Flow & STRIDE/DREAD Lab',
    chapterRef: 'Ch. 6',
    summary:
      'Kiểm định mật khẩu chuẩn NIST 14-Rule + SHA-256 Random Salt, đối chiếu ma trận phân quyền RBAC + luồng OAuth2 Code/Implicit và chấm điểm rủi ro STRIDE / OWASP Top 10 bằng thang DREAD.',
    skills: ['NIST Password & Salt', 'RBAC & Least Privilege', 'OAuth2 / OIDC', 'STRIDE & DREAD'],
  },
  {
    id: 5,
    title: 'BE Lab 5: Error Recovery, ELK Grok Filter & Gradual Rollout Lab',
    chapterRef: 'Ch. 7',
    summary:
      'Khắc phục 3 anti-pattern xử lý lỗi kinh điển (cấm Error Swallowing), cấu hình Logstash multiline + Grok filter cho Python stack trace và vận hành Gradual Rollout/Rollback an toàn.',
    skills: ['Error Recovery', 'Structured Logging', 'ELK & Grok Filter', 'Gradual Rollout'],
  },
  {
    id: 6,
    title: 'BE Lab 6: DI Decoupler, ORM EAGER/LAZY & Docker + Nginx Builder',
    chapterRef: 'Ch. 8–9',
    summary:
      'Tách phụ thuộc bằng IoC/DI, diệt lỗi FetchType.EAGER & N+1 Query trên ORM, và đóng gói cụm Pizza Place Stateless với Docker Compose + Nginx Upstream Load Balancer.',
    skills: ['IoC & Dependency Injection', 'ORM LAZY vs EAGER', 'Docker Stateless', 'Nginx Upstream LB'],
  },
  {
    id: 7,
    title: 'BE Lab 7: Caching Patterns, p99 Latency & Async Promise.all Lab',
    chapterRef: 'Ch. 10',
    summary:
      'Mô phỏng 4 chiến lược Cache (Cache-aside, Read/Write-through, Write-behind) + Eviction (LRU/LFU/FIFO), bóc tách bẫy Average vs. p99 Latency và so sánh tốc độ Tuần tự vs. Song song (`Promise.all`).',
    skills: ['4 Cache Patterns & LRU', 'RUM & p99 Percentiles', 'Replication & Sharding', 'Async Promise.all'],
  },
  {
    id: 8,
    title: 'BE Lab 8: Pizza Place v2 Scale Estimator & 7-SPOF Chaos Simulator',
    chapterRef: 'Ch. 11–12',
    summary:
      'Tính nhanh Back-of-the-Envelope (Storage, Redis Pareto 80/20, Server Capacity 60–70%), mô phỏng Consistent Hashing và chống chịu 7 Single Points of Failure bằng Circuit Breaker, Sidecar & Chaos Testing.',
    skills: ['Back-of-the-Envelope Math', 'Consistent Hashing', 'Circuit Breaker & Sidecar', '7 SPOF & Chaos Testing'],
  },
];

export function getBackendChapterById(id: number): BackendChapter | undefined {
  return BACKEND_CHAPTERS.find((c) => c.id === id);
}
