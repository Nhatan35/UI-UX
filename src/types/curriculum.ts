export type LearningPathId = 'full' | 'dev-ba' | 'interview';
export type ChapterTab = 'lesson' | 'lab' | 'quiz';
export type FontSizePref = 'sm' | 'md' | 'lg';
export type ThemePref = 'light' | 'dark';
export type TrackId = 'foundation' | 'ux101' | 'figma' | 'db' | 'backend' | 'restapi';
export type ContentSource = 'sonowal' | 'ux101' | 'figma' | 'db' | 'backend' | 'restapi';

export interface ComparisonRow {
  aspect: string;
  left: string;
  right: string;
}

export interface ComparisonTableData {
  title: string;
  leftHeader: string;
  rightHeader: string;
  rows: ComparisonRow[];
}

export interface DoDontItem {
  title: string;
  doText: string;
  dontText: string;
  why: string;
}

export interface LessonSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    type: 'info' | 'tip' | 'warning' | 'example';
    title: string;
    content: string;
  };
  table?: ComparisonTableData;
  doDont?: DoDontItem[];
}

export interface CrossLink {
  label: string;
  targetHash: string;
  reason: string;
}

export type DiagramKey =
  | 'ch1-process'
  | 'ch2-synergy'
  | 'ch3-pillars'
  | 'ch3-hick-curve'
  | 'ch4-ia-components'
  | 'ch5-5d-ixd'
  | 'ch6-visual'
  | 'ch7-aui-venn';

export interface Lesson {
  id: string;
  chapterId: number;
  title: string;
  englishTitle: string;
  bookRef: string;
  readingMinutes: number;
  objectives: string[];
  summary: string;
  diagram?: DiagramKey;
  sections: LessonSection[];
  keyTakeaways: string[];
  crossLinks?: CrossLink[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: {
    id: 'A' | 'B' | 'C' | 'D';
    text: string;
    explanation: string;
  }[];
  correctId: 'A' | 'B' | 'C' | 'D';
  conceptTag: string;
}

export interface CaseStudy {
  title: string;
  scenario: string;
  challenge: string;
  guidingQuestions: string[];
  expertSolution: string[];
  metricsToTrack: string[];
}

export interface Chapter {
  id: number;
  code: string;
  title: string;
  vietnameseTitle: string;
  tagline: string;
  color: string;
  labTitle: string;
  labSummary: string;
  lessons: Lesson[];
  quiz: QuizQuestion[];
  caseStudy: CaseStudy;
}

// Track 2: 101 UX Principles (Will Grant)
export interface Ux101Group {
  id: string;
  order: number;
  title: string;
  vietnameseTitle: string;
  rangeLabel: string;
  summary: string;
  recommendedLabId: number;
}

export interface Ux101Principle {
  id: number; // 1..101, 102 = Bonus
  code: string; // '#01'..'#101', 'BONUS'
  groupId: string;
  englishTitle: string;
  vietnameseTitle: string;
  rule: string;
  example: string;
  badUx: string;
  goodUx: string;
  crossLink?: { label: string; targetHash: string };
}

// Track 3: Figma Mastery (TechMastery Hub)
export interface FigmaShortcut {
  action: string;
  mac: string;
  win: string;
}

export interface FigmaChapter {
  id: number; // 1..20
  partNumber: number; // 1..7
  partTitle: string;
  title: string;
  vietnameseTitle: string;
  pages: string;
  readingMinutes: number;
  summary: string;
  sections: {
    heading: string;
    points: string[];
  }[];
  practicePrompt: string;
  designerNote: string;
  commonMistake: string;
  shortcuts?: FigmaShortcut[];
  recommendedLabId?: number;
  crossLink?: { label: string; targetHash: string };
}

export interface FigmaProjectToken {
  name: string;
  value: string;
  usage: string;
  isColor?: boolean;
}

export interface FigmaProject {
  id: string;
  chapterRef: string;
  name: string;
  tagline: string;
  brief: string;
  specs: string[];
  tokens: FigmaProjectToken[];
  textStyles: { name: string; spec: string }[];
  steps: { id: string; phase: string; task: string }[];
}

// Track 4: Beginning Database Design (Gavin Powell)
export interface DbChapterSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  sqlSnippet?: string;
  academicVsEasy?: {
    academic: string;
    easy: string;
  };
  modernBridge?: string;
}

export interface DbExerciseAnswer {
  question: string;
  answer: string;
  sql?: string;
}

export interface DbChapter {
  id: number; // 1..13
  partNumber: number; // 1..4
  partTitle: string;
  title: string;
  vietnameseTitle: string;
  pages: string;
  readingMinutes: number;
  objectives: string[];
  summary: string;
  sections: DbChapterSection[];
  tryItOut?: {
    title: string;
    steps: string[];
  };
  authorWarning: string;
  recommendedLabId: number;
  exercises?: DbExerciseAnswer[];
  crossLink?: { label: string; targetHash: string };
}

export interface DbErdTable {
  name: string;
  role: 'entity' | 'fact' | 'dimension' | 'join';
  x: number;
  y: number;
  w?: number;
  columns: {
    name: string;
    datatype: string;
    modernType?: string;
    key?: 'PK' | 'FK' | 'PK/FK' | 'UK';
    nullable?: boolean;
  }[];
}

export interface DbErdRelation {
  from: string;
  to: string;
  label: string;
  type: '1:N' | '1:0..N' | '1:0..1' | 'M:N' | 'self';
  identifying?: boolean;
}

export interface DbReferenceErd {
  id: string;
  figureRef: string;
  title: string;
  modelType: 'OLTP' | 'Data Warehouse';
  domain: 'Bookstore' | 'Musicians' | 'Auction House';
  summary: string;
  tables: DbErdTable[];
  relations: DbErdRelation[];
  ddlPreview: string;
}

// Track 5: Backend Developer in 30 Days (Pedro Marquez-Soto)
export type BackendDiagramKey =
  | 'be-7-blocks'
  | 'be-thread-stateless'
  | 'be-oauth2-flow'
  | 'be-elk-pipeline'
  | 'be-cache-patterns'
  | 'be-pizza-v2-hld';

export interface BackendChapterSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  codeSnippet?: {
    language: string;
    title: string;
    code: string;
  };
  tradeOffTable?: ComparisonTableData;
  caseNote?: string;
}

export interface BackendChapter {
  id: number; // 1..12
  partNumber: number; // 1..3
  partTitle: string;
  title: string;
  vietnameseTitle: string;
  pages: string;
  readingMinutes: number;
  objectives: string[];
  summary: string;
  diagram?: BackendDiagramKey;
  sections: BackendChapterSection[];
  productionPitfall: string;
  recommendedLabId: number;
  bookQuestions?: {
    question: string;
    answer: string;
  }[];
  crossLink?: { label: string; targetHash: string };
}

// Track 6: RESTful API Design Patterns and Best Practices (Andrzej Jarzyna & Samir Amzani, 2025)
export type RestApiDiagramKey =
  | 'api-7-lifecycle'
  | 'api-ddd-experience'
  | 'api-maturity-matrix'
  | 'api-4gate-cicd'
  | 'api-async-202-303'
  | 'api-ai-hypermedia';

export interface RestApiChapterSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  codeSnippet?: {
    language: string;
    title: string;
    code: string;
  };
  patternVsAntiPattern?: {
    pattern: string;
    antiPattern: string;
  };
  caseStudyBox?: string;
}

export interface RestApiChapter {
  id: number; // 1..13
  partNumber: number; // 1..3
  partTitle: string;
  title: string;
  vietnameseTitle: string;
  pages: string;
  readingMinutes: number;
  rfcBadges?: string[];
  objectives: string[];
  summary: string;
  diagram?: RestApiDiagramKey;
  sections: RestApiChapterSection[];
  architectWarning: string;
  recommendedLabId: number;
  crossLink?: { label: string; targetHash: string };
}

export interface RestApiSpecDoc {
  id: string;
  filename: string;
  standard: string;
  chapterRef: string;
  title: string;
  summary: string;
  highlights: string[];
  language: 'yaml' | 'json';
  content: string;
}

export interface GlossaryItem {
  id: string;
  term: string;
  vietnamese: string;
  definition: string;
  example: string;
  chapterId: number;
  targetHash: string;
  source?: ContentSource;
}

export interface FlashcardItem {
  id: string;
  chapterId: number;
  category: string;
  front: string;
  back: string;
  formulaOrRule?: string;
  source?: ContentSource;
}

export interface ChecklistItem {
  id: string;
  group: string;
  chapterId: number;
  title: string;
  description: string;
  priority: 'P0' | 'P1';
}

export interface QuizRecord {
  bestScore: number;
  total: number;
  wrongQuestionIds: string[];
  attempts: number;
}

export interface LearningProgressState {
  schemaVersion: 4;
  activeTrack: TrackId;
  selectedPath: LearningPathId | null;
  lastVisitedHash: string;
  // Track 1: Sonowal
  completedLessons: string[];
  completedLabs: number[];
  labDrafts: Record<string, unknown>;
  capstoneCompletedStages: number[];
  quizResults: Record<number, QuizRecord>;
  bookmarks: string[];
  notes: Record<string, string>;
  checklistCheckedIds: string[];
  // Track 2: 101 UX Principles
  ux101MasteredIds: number[];
  ux101BookmarkedIds: number[];
  ux101CompletedLabs: number[];
  ux101QuizResult?: QuizRecord;
  // Track 3: Figma Mastery
  figmaCompletedChapters: number[];
  figmaCompletedLabs: number[];
  figmaProjectSteps: Record<string, string[]>;
  figmaShortcutBestStreak: number;
  figmaQuizResult?: QuizRecord;
  // Track 4: Beginning Database Design
  dbCompletedChapters: number[];
  dbCompletedLabs: number[];
  dbCaseStudyCompletedStages: number[];
  dbChecklistCheckedIds: string[];
  dbQuizResult?: QuizRecord;
  // Track 5: Backend Developer in 30 Days
  beCompletedChapters: number[];
  beCompletedLabs: number[];
  beCapstoneCompletedStages: number[];
  beChecklistCheckedIds: string[];
  beQuizResult?: QuizRecord;
  // Track 6: RESTful API Design Patterns (2025)
  apiCompletedChapters: number[];
  apiCompletedLabs: number[];
  apiCapstoneCompletedStages: number[];
  apiChecklistCheckedIds: string[];
  apiQuizResult?: QuizRecord;
  preferences: {
    theme: ThemePref;
    fontSize: FontSizePref;
    focusMode: boolean;
  };
}

export type AppRoute =
  | { view: 'dashboard' }
  | { view: 'preface' }
  | { view: 'chapter'; chapterId: number; tab: ChapterTab; lessonId?: string }
  | { view: 'capstone' }
  | { view: 'checklist' }
  | { view: 'review' }
  | { view: 'glossary' }
  | { view: 'references' }
  // Track 2: 101 UX
  | { view: 'ux101-overview' }
  | { view: 'ux101-group'; groupId: string; highlightId?: number }
  | { view: 'ux101-lab'; labId: number }
  | { view: 'ux101-quiz' }
  // Track 3: Figma Mastery
  | { view: 'figma-overview' }
  | { view: 'figma-chapter'; chapterId: number }
  | { view: 'figma-lab'; labId: number }
  | { view: 'figma-projects'; projectId?: string }
  | { view: 'figma-plugins' }
  | { view: 'figma-quiz' }
  // Track 4: Beginning Database Design
  | { view: 'db-overview' }
  | { view: 'db-chapter'; chapterId: number; sectionId?: string }
  | { view: 'db-lab'; labId: number }
  | { view: 'db-erd'; erdId?: string }
  | { view: 'db-casestudy' }
  | { view: 'db-quiz' }
  // Track 5: Backend Engineering
  | { view: 'backend-overview' }
  | { view: 'backend-chapter'; chapterId: number; sectionId?: string }
  | { view: 'backend-lab'; labId: number }
  | { view: 'backend-capstone' }
  | { view: 'backend-quiz' }
  // Track 6: RESTful API Design Patterns
  | { view: 'restapi-overview' }
  | { view: 'restapi-chapter'; chapterId: number; sectionId?: string }
  | { view: 'restapi-lab'; labId: number }
  | { view: 'restapi-specs'; specId?: string }
  | { view: 'restapi-capstone' }
  | { view: 'restapi-quiz' };
