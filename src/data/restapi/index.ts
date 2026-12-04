import { RESTAPI_CHAPTERS_PART1 } from './chaptersPart1';
import { RESTAPI_CHAPTERS_PART2 } from './chaptersPart2';
import { RESTAPI_CHAPTERS_PART3 } from './chaptersPart3';
import type { RestApiChapter } from '../../types/curriculum';

export { RESTAPI_SPEC_DOCS } from './specs';
export { RESTAPI_QUIZ } from './quiz';
export * from './capstone';

export const RESTAPI_CHAPTERS: RestApiChapter[] = [
  ...RESTAPI_CHAPTERS_PART1,
  ...RESTAPI_CHAPTERS_PART2,
  ...RESTAPI_CHAPTERS_PART3,
];

export interface RestApiPartMeta {
  partNumber: number;
  title: string;
  chapters: number[];
}

export const RESTAPI_PARTS: RestApiPartMeta[] = [
  {
    partNumber: 1,
    title: 'Part 1: The Apprentice’s Study — Chiến lược, Sản phẩm, Vòng đời & DDD',
    chapters: [1, 2, 3, 4],
  },
  {
    partNumber: 2,
    title: 'Part 2: The Wizard’s Grimoire — Nền tảng REST, Mô hình miền & Contract',
    chapters: [5, 6, 7, 8],
  },
  {
    partNumber: 3,
    title: 'Part 3: The Archmage’s Circle — OpenAPI 3.1, JSON Schema, Hypermedia & Change Management',
    chapters: [9, 10, 11, 12, 13],
  },
];

export interface RestApiLabMeta {
  id: number;
  title: string;
  chapterRef: string;
  summary: string;
  skills: string[];
}

export const RESTAPI_LABS: RestApiLabMeta[] = [
  {
    id: 1,
    title: 'API Lab 1: Build-vs-Skip Decision, Packaging & DX Journey Studio',
    chapterRef: 'Ch. 1–2',
    summary:
      'Thẩm định 7 lý do không nên xây API, phân biệt Singular vs. Global Standards, thiết kế gói cước Rate Limit vs. Quota (Magic Cloud / SendGrid) và tối ưu 6 giai đoạn Developer Journey.',
    skills: ['API Strategy & Governance', 'API-as-a-Product', 'Rate Limit vs. Quota', 'Developer Experience (DX)'],
  },
  {
    id: 2,
    title: 'API Lab 2: Non-Breaking Guard, DDD Checkout & OWASP API Top 10 Lab',
    chapterRef: 'Ch. 3–4',
    summary:
      'Kiểm chứng 4 quy tắc vàng Non-breaking Update, tái cấu trúc 4-call CRUD thành 1-call DDD Experience API (`POST /checkout`), ánh xạ Bounded Context và vá lỗ hổng BOLA / Scalper.',
    skills: ['4 Non-Breaking Rules', 'Design-First SSOT', 'DDD Experience APIs', 'OWASP API Top 10'],
  },
  {
    id: 3,
    title: 'API Lab 3: Style Selector, PATCH RFC 6902/7396 & RMM/WADMM Grader',
    chapterRef: 'Ch. 5–6',
    summary:
      'Chọn API Style & Mixing Styles theo 8 chiều (REST/GraphQL/gRPC/AsyncAPI 3.0), thực hành `PATCH` JSON Patch (`test` idempotent) vs. Merge Patch (`null` xóa trường) và chấm điểm RMM vs. WADMM.',
    skills: ['Mixing Styles & AsyncAPI 3.0', 'RFC 6902 vs. RFC 7396', '6 Fielding Constraints', 'RMM & WADMM Maturity'],
  },
  {
    id: 4,
    title: 'API Lab 4: Minimal Surface Trimmer (YAGNI) & SLA4OAI Contract Builder',
    chapterRef: 'Ch. 7–8',
    summary:
      'Cắt tỉa payload over-engineered chống Excessive Data Exposure theo Adidas Guidelines, đi qua 6 bước DDD Modeling cho Magic Items Store và cấu hình gói `base`/`free`/`pro` chuẩn SLA4OAI 1.0.',
    skills: ['Minimal API Surface', '6-Step DDD Modeling', 'SLA4OAI 1.0.0', 'Central SSOT Governance'],
  },
  {
    id: 5,
    title: 'API Lab 5: OpenAPI 3.1 Contract Architect (Security OR/AND & deepObject)',
    chapterRef: 'Ch. 9',
    summary:
      'Lắp ráp hợp đồng OpenAPI 3.1 chuẩn: server variables, `style: deepObject`, đa `examples`, quy tắc `Content-Type` header, logic `security` OAuth2 OR/AND, `components/$ref` và Arazzo 1.0.0.',
    skills: ['OpenAPI 3.1.0', 'OAuth2 Security OR/AND', 'deepObject & $ref', 'Arazzo Spec 2024'],
  },
  {
    id: 6,
    title: 'API Lab 6: 4-Gate Shift-Left CI/CD, RFC 9457 & Async 202/303 Simulator',
    chapterRef: 'Ch. 10',
    summary:
      'Chạy thử Pipeline 4 cổng (`spectral` + OPA → `openapi-changes` → `prism` → `schemathesis`), chuẩn hóa lỗi `application/problem+json`, đối chiếu Cursor vs. Offset và mô phỏng luồng Async `202 → 303` + callbacks.',
    skills: ['Shift-Left 4-Gate CI/CD', 'RFC 9457 Problem Details', 'Cursor Pagination', 'Async 202/303 & Callbacks'],
  },
  {
    id: 7,
    title: 'API Lab 7: JSON Schema 2020-12 Workbench & Recursive DoS Guard',
    chapterRef: 'Ch. 11',
    summary:
      'Thực chiến `allOf/anyOf/oneOf`, `if/then/else`, nullable OAS 3.1 (`["string", "null"]`), xác thực bằng AJV Draft 2020-12 và phát hiện/chặn lỗ hổng ReDoS cùng Recursive Schema DoS.',
    skills: ['JSON Schema 2020-12', 'Composition & Conditional', 'AJV CLI Validation', 'ReDoS & Recursive DoS Defense'],
  },
  {
    id: 8,
    title: 'API Lab 8: AI-Navigable HAL-FORMS & RFC 8594 Sunset Simulator',
    chapterRef: 'Ch. 12–13',
    summary:
      'Điều hướng AI Agent qua HAL-FORMS (`_links`, `_actions`, `_templates` trạng thái `brewing → ready`), so sánh chiến lược Versioning (Postel / Stripe Acacia) và thực thi Dual-Channel Sunset `/catalog → /products → 410 Gone`.',
    skills: ['AI-Navigable HAL-FORMS', 'Progressive Disclosure', 'Stripe Acacia Hybrid', 'RFC 8594 Sunset & 410 Gone'],
  },
];

export function getRestApiChapterById(id: number): RestApiChapter | undefined {
  return RESTAPI_CHAPTERS.find((c) => c.id === id);
}
