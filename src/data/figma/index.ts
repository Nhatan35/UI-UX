export { FIGMA_CHAPTERS } from './chapters';
export { FIGMA_PROJECTS } from './projects';
export {
  FIGMA_PLUGINS,
  FREE_ICON_LIBRARIES,
  ALL_FIGMA_SHORTCUTS,
  type FigmaPluginInfo,
} from './pluginsAndShortcuts';
export { FIGMA_QUIZ } from './quiz';

export interface FigmaLabMeta {
  id: number;
  title: string;
  chapterRef: string;
  summary: string;
}

export const FIGMA_LABS: FigmaLabMeta[] = [
  {
    id: 1,
    title: 'Figma Lab 1: Live Auto Layout Sandbox',
    chapterRef: 'Chapter 8',
    summary: 'Thực hành Direction (Row/Column), Padding, 8pt Gap, 9-point Alignment, Hug/Fixed/Fill & CSS Flexbox.',
  },
  {
    id: 2,
    title: 'Figma Lab 2: Responsive Constraints & Grid Lab',
    chapterRef: 'Chapter 4 & 8',
    summary: 'Kéo rộng/hẹp màn hình 390px → 768px → 1440px, bật Layout Grid 4/8/12 cột và gắn Constraints.',
  },
  {
    id: 3,
    title: 'Figma Lab 3: Vector Boolean & Masking Playground',
    chapterRef: 'Chapter 4 & 7',
    summary: 'Thử 4 phép toán Boolean (Union, Subtract, Intersect, Exclude), Flatten và Image Fill / Masking.',
  },
  {
    id: 4,
    title: 'Figma Lab 4: Color, Gradient, Blend & Elevation Studio',
    chapterRef: 'Chapter 6 & 10',
    summary: 'Chỉnh Gradient, Blend Modes, Shadow/Glass Blur và 2-tier Semantic Color Tokens cập nhật tức thì.',
  },
  {
    id: 5,
    title: 'Figma Lab 5: Component Variants & Variables Logic',
    chapterRef: 'Chapter 9 & 12',
    summary: 'Thiết kế Orbit UI Button Set (Variant/Size/State/Boolean) và chạy logic If/Else biến CartItemCount.',
  },
  {
    id: 6,
    title: 'Figma Lab 6: Motion Easing & Smart Animate Lab',
    chapterRef: 'Chapter 11 & 12.1',
    summary: 'So sánh Transition/Easing/Duration và trải nghiệm Smart Animate khi trùng tên vs. lệch tên Layer.',
  },
  {
    id: 7,
    title: 'Figma Lab 7: Shortcut Trainer & Dev Handoff Inspect',
    chapterRef: 'Chapter 3, 14 & 15',
    summary: 'Luyện phản xạ 14 phím tắt thật (Mac/Win) và soi thông số Dev Handoff (W/H/8pt/HEX/CSS) trên Finio.',
  },
];

export const FIGMA_PARTS = [
  { partNumber: 1, title: 'Part 1: Welcome to Figma', chapters: [1, 2, 3] },
  { partNumber: 2, title: 'Part 2: Core Design Skills', chapters: [4, 5, 6, 7] },
  { partNumber: 3, title: 'Part 3: Design Thinking in Figma', chapters: [8, 9, 10] },
  { partNumber: 4, title: 'Part 4: Bringing Designs to Life', chapters: [11, 12] },
  { partNumber: 5, title: 'Part 5: Collaboration and Handoff', chapters: [13, 14] },
  { partNumber: 6, title: 'Part 6: Real-World Projects', chapters: [15, 16, 17, 18] },
  { partNumber: 7, title: 'Part 7: Growing as a Designer', chapters: [19, 20] },
];
